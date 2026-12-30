// FoldPop lightweight redemption codes, All-Access Pass, dynamic watermark & mobile trio carousel.
const SHOP_CONFIG={
 allPassCents:5900,
 pack3Cents:1880,
 // Optional external store links (e.g. Xiaohongshu, Mianbaoduo, Xianyu). Leave empty to show inline instructions.
 checkoutUrls:{
  all:'',
  single:'',
  series:''
 },
 channelNote:'在小红书、面包多或店铺订单获取兑换码后，输入即可解锁无水印原图与 5K 导出。更换设备重新输入同一兑换码即可恢复。'
};

Object.assign(symbols,{
 key:'<circle cx="8" cy="15" r="4.2"/><path d="m11.2 11.8 8.3-8.3m-2.5 2.5 2.4 2.4m-5.1.3 2.2 2.2"/>',
 shield:'<path d="M12 2.6 4.5 5.8v5.6c0 5 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.2 7.5-10.2V5.8L12 2.6Z"/><path d="m8.8 12.2 2.2 2.2 4.4-4.5"/>'
});

// Pure synchronous SHA-256 (works on https://, http://localhost, and file:// without Secure Context).
function fpSha256Hex24(ascii){
 const K=[
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
 ];
 const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const bytes=new TextEncoder().encode(ascii),bitLen=bytes.length*8;
 const total=(((bytes.length+9+63)>>6)<<6),buf=new Uint8Array(total);
 buf.set(bytes);buf[bytes.length]=0x80;
 const dv=new DataView(buf.buffer);
 dv.setUint32(total-4,bitLen>>>0,false);
 dv.setUint32(total-8,Math.floor(bitLen/0x100000000),false);
 const W=new Uint32Array(64),rotr=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let off=0;off<total;off+=64){
  for(let i=0;i<16;i++)W[i]=dv.getUint32(off+i*4,false);
  for(let i=16;i<64;i++){
   const s0=rotr(W[i-15],7)^rotr(W[i-15],18)^(W[i-15]>>>3);
   const s1=rotr(W[i-2],17)^rotr(W[i-2],19)^(W[i-2]>>>10);
   W[i]=(W[i-16]+s0+W[i-7]+s1)>>>0;
  }
  let [a,b,c,d,e,f,g,h]=H;
  for(let i=0;i<64;i++){
   const S1=rotr(e,6)^rotr(e,11)^rotr(e,25),ch=(e&f)^((~e)&g),temp1=(h+S1+ch+K[i]+W[i])>>>0;
   const S0=rotr(a,2)^rotr(a,13)^rotr(a,22),maj=(a&b)^(a&c)^(b&c),temp2=(S0+maj)>>>0;
   h=g;g=f;f=e;e=(d+temp1)>>>0;d=c;c=b;b=a;a=(temp1+temp2)>>>0;
  }
  H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;
  H[4]=(H[4]+e)>>>0;H[5]=(H[5]+f)>>>0;H[6]=(H[6]+g)>>>0;H[7]=(H[7]+h)>>>0;
 }
 return H.slice(0,3).map(n=>n.toString(16).padStart(8,'0')).join('');
}

function fpNormalizeCode(raw){
 return String(raw||'').trim().toUpperCase().replace(/[^0-9A-Z]/g,'');
}

const fpPaidWorks=()=>works.filter(w=>w.cents>0);
const fpRemainingPaid=()=>works.filter(w=>w.cents>0&&!owned.includes(w.id));
const fpOriginalTotalCents=()=>fpPaidWorks().reduce((sum,w)=>sum+w.cents,0);

function fpDeviceId(){
 try{
  let id=localStorage.getItem('zy:v1:devid');
  if(!id){
   const arr=new Uint8Array(8);
   if(typeof crypto!=='undefined'&&crypto.getRandomValues)crypto.getRandomValues(arr);
   else for(let i=0;i<8;i++)arr[i]=Math.floor(Math.random()*256);
   id=[...arr].map(b=>b.toString(16).padStart(2,'0')).join('');
   localStorage.setItem('zy:v1:devid',id);
  }
  return id;
 }catch{return 'anon'}
}

function fpTrack(eventName,props={}){
 try{
  if(typeof window!=='undefined'&&window.umami&&typeof window.umami.track==='function'){
   window.umami.track(eventName,props);
  }
  if(typeof window!=='undefined'&&typeof window.gtag==='function'){
   window.gtag('event',eventName,props);
  }
 }catch{}
}

let fpAllPass=false,fpCredits=0,fpRedeemed={};
try{
 fpAllPass=localStorage.getItem('zy:v1:allpass')==='1';
 fpCredits=Math.max(0,parseInt(localStorage.getItem('zy:v1:credits')||'0',10)||0);
 fpRedeemed=JSON.parse(localStorage.getItem('zy:v1:redeemed')||'{}')||{};
}catch{}

function fpSaveCommerce(){
 try{
  localStorage.setItem('zy:v1:allpass',fpAllPass?'1':'0');
  localStorage.setItem('zy:v1:credits',String(fpCredits));
  localStorage.setItem('zy:v1:redeemed',JSON.stringify(fpRedeemed));
 }catch{}
 persist();
}

function fpGrantIds(ids){
 const added=[];
 for(const id of ids){
  const w=work(id);
  if(!w)continue;
  if(!owned.includes(id)){owned.push(id);added.push(id)}
  if(bag.includes(id))toggle(bag,id);
 }
 if(fpRemainingPaid().length===0)fpAllPass=true;
 fpSaveCommerce();
 return added;
}

if(fpAllPass)fpGrantIds(fpPaidWorks().map(w=>w.id));

function fpHasAllUnlocked(){
 return fpAllPass||fpRemainingPaid().length===0;
}

function fpSyncHeaderCredits(){
 const btn=$('header [data-do="redeem"]');
 if(!btn)return;
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const badge=fpCredits>0?`<b>${fpCredits}</b>`:'';
 btn.innerHTML=icon('key',19)+`<span class="redeemLabel">${isEn?'Redeem':'兑换码'}</span>`+badge;
 btn.title=fpCredits>0
  ?(isEn?`Redeem code (${fpCredits} pick credits left)`:`兑换码解锁（当前剩余 ${fpCredits} 款任选额度）`)
  :(isEn?'Redeem code or restore purchases':'输入兑换码解锁或恢复已购壁纸');
}

function fpUseCreditFor(targetIds){
 const targets=targetIds.filter(id=>work(id)&&!access(work(id)));
 if(!targets.length){toast('所选壁纸已处于解锁状态');return false}
 if(fpCredits<=0){toast('当前没有可用的任选额度，请输入兑换码');return false}
 const count=Math.min(fpCredits,targets.length);
 const picked=targets.slice(0,count);
 fpCredits-=count;
 fpGrantIds(picked);
 fpRefreshAfterUnlock();
 const names=picked.map(id=>work(id).name).join('、');
 toast(`已解锁「${names}」`+(fpCredits>0?`，剩余 ${fpCredits} 款任选额度`:''));
 return true;
}

function fpRedeemCode(rawCode,contextIds=[]){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const norm=fpNormalizeCode(rawCode);
 if(norm.length<6)return {ok:false,error:isEn?'Please enter a complete redemption code (e.g. FP-ALL-XXXX-XXXX)':'请输入完整的兑换码（如 FP-ALL-XXXX-XXXX）'};
 const hash=fpSha256Hex24('FoldPop:v1:'+norm);
 const grant=(typeof FP_CODE_HASHES==='object'&&FP_CODE_HASHES)?FP_CODE_HASHES[hash]:null;
 if(!grant)return {ok:false,error:isEn?'Invalid redemption code. Please check letters and digits.':'兑换码无效，请核对字母与数字是否输入正确'};
 try{localStorage.setItem('zy:v1:lastcode',norm)}catch{}

 if(grant==='ALL'){
  fpAllPass=true;
  const allIds=fpPaidWorks().map(w=>w.id);
  fpRedeemed[hash]={type:'ALL',items:allIds,at:Date.now()};
  fpGrantIds(allIds);
  return {
   ok:true,
   title:isEn?'All-Access Pass Activated':'已激活全站买断通票',
   detail:isEn?`All ${works.length} Trio wallpaper sets and 5K unwatermarked exports are now unlocked.`:`全站 ${works.length} 款精选三屏壁纸与 5K 放大导出已全部解锁。`,
   items:allIds
  };
 }

 if(grant.startsWith('SERIES:')){
  const idx=parseInt(grant.slice(7),10);
  const group=series[idx];
  if(!group)return {ok:false,error:'系列配置不存在'};
  const sIds=group.slice(2).filter(id=>work(id)?.cents>0);
  fpRedeemed[hash]={type:grant,items:sIds,at:Date.now()};
  fpGrantIds(sIds);
  return {ok:true,title:`已解锁「${group[0]}」系列`,detail:`该系列全部作品已可下载无水印标准版与 5K 版。`,items:sIds};
 }

 if(grant.startsWith('WORK:')){
  const wid=grant.slice(5);
  const found=typeof anyWork==='function'?anyWork(wid):work(wid);
  if(!found)return {ok:false,error:isEn?'Artwork not found':'对应作品不存在'};
  if(!work(wid)){
   // Legacy single-work code from archived catalog grants 1 universal pick credit on the curated catalog
   fpCredits+=1;
   fpRedeemed[hash]={type:grant,items:[],credited:1,at:Date.now()};
   fpSaveCommerce();
   return {ok:true,title:isEn?'1 Pick Credit Restored':'已为你转换 1 款任选解锁额度',detail:isEn?'This legacy code has been upgraded to 1 universal credit for any curated set.':'原下架单品兑换码已自动升级为 1 款全站任选额度，可解锁任意精选壁纸。',items:[]};
  }
  fpRedeemed[hash]={type:grant,items:[wid],at:Date.now()};
  fpGrantIds([wid]);
  return {ok:true,title:isEn?`Unlocked "${fpWorkTitle(work(wid))}"`:`已解锁「${work(wid).name}」`,detail:isEn?'Cover, Inner Wide, Inner Tall and Trio sheet exports are ready.':'现在可直接下载外屏、展开横屏、展开竖屏及三屏合图。',items:[wid]};
 }

 if(grant.startsWith('CREDITS:')){
  const limit=Math.max(1,parseInt(grant.slice(8),10)||1);
  const prev=fpRedeemed[hash];
  const prevItems=Array.isArray(prev?.items)?prev.items.filter(work):[];
  if(prev){
   // Restore previously bound items if local storage was partially cleared, or use remaining slots
   if(prevItems.length)fpGrantIds(prevItems);
   const used=(prev.credited||0)+prevItems.length;
   if(used>=limit){
    const names=prevItems.map(id=>work(id).name).join('、')||'任选额度';
    return {ok:true,restored:true,title:'该兑换码已在本设备激活',detail:`对应权益（${names}）处于可用状态。`,items:prevItems};
   }
  }
  const candidates=contextIds.filter(id=>work(id)&&!access(work(id)));
  const autoPick=candidates.slice(0,limit);
  const leftover=limit-autoPick.length;
  if(autoPick.length)fpGrantIds(autoPick);
  if(leftover>0)fpCredits+=leftover;
  fpRedeemed[hash]={type:grant,items:autoPick,credited:leftover,at:Date.now()};
  fpSaveCommerce();
  if(autoPick.length&&leftover>0){
   const names=autoPick.map(id=>work(id).name).join('、');
   return {ok:true,title:`已解锁「${names}」`,detail:`同时存入剩余 ${leftover} 款任选额度，可在任意付费壁纸页一键解锁。`,items:autoPick};
  }
  if(autoPick.length){
   const names=autoPick.map(id=>work(id).name).join('、');
   return {ok:true,title:`已解锁「${names}」`,detail:'现在可直接导出无水印原图与 5K 尺寸。',items:autoPick};
  }
  return {ok:true,title:`已存入 ${leftover} 款任选解锁额度`,detail:'打开任意喜欢的付费壁纸，点击「使用任选额度解锁」即可直接下载。',items:[]};
 }

 return {ok:false,error:'暂不支持该类型的兑换码'};
}

function fpPassBannerHTML(compact=false){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const origTxt=typeof fpOrigTotalText==='function'?fpOrigTotalText():money(fpOriginalTotalCents());
 const passTxt=typeof fpPassPriceText==='function'?fpPassPriceText():money(SHOP_CONFIG.allPassCents);
 const saveTxt=typeof fpSaveTotalText==='function'?fpSaveTotalText():money(Math.max(0,fpOriginalTotalCents()-SHOP_CONFIG.allPassCents));
 const rem=fpRemainingPaid();
 if(fpHasAllUnlocked()){
  return `<aside class="fpPassBanner isUnlocked ${compact?'isCompact':''}" aria-label="${isEn?'All-Access Status':'全站通票状态'}">
   <div class="fpPassCopy"><span class="fpBadge ok">${icon('shield',15)}${isEn?'All Unlocked':'全站通票已激活'}</span><strong>${isEn?`All ${works.length} Trio sets unlocked · Future volume drops included`:`全部 ${works.length} 款三屏壁纸已解锁 · 后续新卷免费获取`}</strong><span>${isEn?'Standard & 5K lossless masters ready':'含标准尺寸与 5K 无水印母版'}</span></div>
   <div class="fpPassActs"><a class="btn light" href="#owned">${isEn?'My Downloads':'我的下载'}</a></div>
  </aside>`;
 }
 const remSum=rem.reduce((s,w)=>s+w.cents,0);
 return `<aside class="fpPassBanner ${compact?'isCompact':''}" aria-label="${isEn?'All-Access Pass':'全站买断通票'}">
  <div class="fpPassCopy">
   <div class="fpPassTop"><span class="fpBadge">${icon('spark',14)}${isEn?'All-Access Pass':'全站买断通票'}</span>${fpCredits>0?`<span class="fpCreditPill">${isEn?`${fpCredits} Pick Credits Left`:`剩余 ${fpCredits} 款任选额度`}</span>`:''}</div>
   <strong>${isEn?`Unlock all ${works.length} Trio sets + all future volume updates free`:`一次买断全站 ${works.length} 款三屏壁纸 + 后续上新系列永久免费解锁`}</strong>
   <p>${isEn?`Individually ${origTxt}, save ${saveTxt} · Includes 5K masters · Instant cross-device code restore`:`单买合计 ${origTxt}，通票立省 ${saveTxt}${rem.length<fpPaidWorks().length?` · 待解锁 ${rem.length} 款（单买 ${money(remSum)}）`:''} · 含 5K 无损母版与跨设备永久恢复`}</p>
  </div>
  <div class="fpPassPrice">
   <div class="fpPriceTag"><s>${origTxt}</s><strong>${passTxt}</strong></div>
   <div class="fpPassBtns">
    <button type="button" class="btn dark" data-do="openPass">${isEn?'Get All-Access':'通票解锁'}</button>
    <button type="button" class="btn light" data-do="redeem">${icon('key',16)}${isEn?'Redeem Code':'输入兑换码'}</button>
   </div>
  </div>
 </aside>`;
}

function fpRefreshAfterUnlock(){
 sync();
 fpSyncHeaderCredits();
 if(page==='detail'&&active){
  showMode();
  const priceEl=$('.priceLine strong');
  if(priceEl)priceEl.textContent=access(active)?(active.cents?'已解锁':'免费'):money(active.cents);
 }else if(['home','favorites','owned','series','search'].includes(page)){
  gallery();
 }else if(page==='sets'){
  showSets();
 }else if(page==='motion'){
  showMotion();
 }else if(page==='start'){
  showStart();
 }
}

function fpOpenRedeemModal(opts={}){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const mode=opts.mode||'general';
 fpTrack(mode==='pass'?'open_pass':'open_redeem',{mode,work:opts.work?.id||''});
 const origTxt=typeof fpOrigTotalText==='function'?fpOrigTotalText():money(fpOriginalTotalCents());
 const passTxt=typeof fpPassPriceText==='function'?fpPassPriceText():money(SHOP_CONFIG.allPassCents);
 const saveTxt=typeof fpSaveTotalText==='function'?fpSaveTotalText():money(Math.max(0,fpOriginalTotalCents()-SHOP_CONFIG.allPassCents));
 const fmtPrice=c=>typeof fpPriceText==='function'?fpPriceText(c):money(c);
 let targetIds=[];
 let summaryHTML='';
 let checkoutUrl='';

 if(mode==='work'&&opts.work){
  const w=opts.work;
  targetIds=[w.id];
  checkoutUrl=SHOP_CONFIG.checkoutUrls.single||SHOP_CONFIG.checkoutUrls.all;
  summaryHTML=`<div class="fpTargetCard">
   <img src="${thumbnail(w,1)}" alt="${isEn?w.en:w.name}">
   <div class="fpTargetMeta"><strong>${isEn?w.en:w.name}</strong><span>${isEn?`Trio Set (Cover + Wide + Tall) · ${fmtPrice(w.cents)}`:`单款三屏壁纸（外屏 + 横屏 + 竖屏） · ${fmtPrice(w.cents)}`}</span></div>
  </div>
  ${!fpHasAllUnlocked()?`<button type="button" class="fpUpsellRow" data-do="openPass">
   <span>${isEn?`Best value: <strong>All-Access ${works.length} Sets ${passTxt}</strong> (Save ${saveTxt})`:`或者一步到位：<strong>全站 ${works.length} 款买断通票 ${passTxt}</strong>（立省 ${saveTxt}）`}</span>${icon('arrow',16)}
  </button>`:''}`;
 }else if(mode==='bag'){
  targetIds=bag.filter(id=>work(id)&&!access(work(id)));
  const sum=targetIds.reduce((s,id)=>s+work(id).cents,0);
  checkoutUrl=SHOP_CONFIG.checkoutUrls.all||SHOP_CONFIG.checkoutUrls.single;
  summaryHTML=`<div class="fpTargetCard isSummary">
   <div class="fpTargetMeta"><strong>${isEn?`Bag Checkout · ${targetIds.length} Sets`:`购物袋待解锁 · ${targetIds.length} 款壁纸`}</strong><span>${isEn?`Accepts All-Access, Collection, or Pick codes`:`合计 ${money(sum)} · 支持输入全站通票码、系列码或任选兑换码`}</span></div>
  </div>
  ${!fpHasAllUnlocked()&&sum>=3900?`<button type="button" class="fpUpsellRow" data-do="openPass">
   <span>${isEn?`Upgrade: <strong>All ${works.length} Sets for ${passTxt}</strong> (Save ${saveTxt})`:`凑单推荐：<strong>全站 ${works.length} 款买断通票仅 ${passTxt}</strong>（比单买省 ${saveTxt}）`}</span>${icon('arrow',16)}
  </button>`:''}`;
 }else if(mode==='series'&&typeof opts.seriesIndex==='number'){
  const grp=series[opts.seriesIndex];
  const sIds=grp?grp.slice(2).filter(id=>work(id)&&!access(work(id))):[];
  targetIds=sIds;
  const sum=sIds.reduce((s,id)=>s+work(id).cents,0);
  const sName=typeof fpSeriesTitle==='function'?fpSeriesTitle(opts.seriesIndex):(grp?.[0]||'主题系列');
  checkoutUrl=SHOP_CONFIG.checkoutUrls.series||SHOP_CONFIG.checkoutUrls.all;
  summaryHTML=`<div class="fpTargetCard isSummary">
   <div class="fpTargetMeta"><strong>${isEn?`${sName} · ${sIds.length} Locked`:`「${sName}」待解锁 · ${sIds.length} 款`}</strong><span>${isEn?`Enter a Collection code or All-Access code`:`单买合计 ${money(sum)} · 可输入该系列兑换码或全站通票码`}</span></div>
  </div>`;
 }else if(mode==='pass'){
  targetIds=fpRemainingPaid().map(w=>w.id);
  checkoutUrl=SHOP_CONFIG.checkoutUrls.all;
  summaryHTML=`<div class="fpTargetCard isPass">
   <div class="fpTargetMeta">
    <span class="fpBadge">${icon('spark',13)}${isEn?'All-Access + Future Drops':'全站买断 + 后续免费上新'}</span>
    <strong>${isEn?`Unlock all ${works.length} Trio Sets & Future Volumes · ${passTxt}`:`解锁全站 ${works.length} 款三屏壁纸及后续上新 · ${passTxt}`}</strong>
    <span>${isEn?`Worth ${origTxt} individually · Includes 5K masters, speech bubbles & lifetime updates with one code`:`当前 ${fpPaidWorks().length} 款付费作单买合计 ${origTxt} · 含 5K 无损导出、波普对白及后续新系列永久免费解锁`}</span>
   </div>
  </div>`;
 }else{
  const unlockedCount=fpPaidWorks().length-fpRemainingPaid().length;
  checkoutUrl=SHOP_CONFIG.checkoutUrls.all||SHOP_CONFIG.checkoutUrls.single;
  summaryHTML=`<div class="fpTargetCard isSummary">
   <div class="fpTargetMeta"><strong>${isEn?'Redeem Code / Restore Purchases':'兑换码解锁 / 跨设备恢复'}</strong><span>${isEn?`Unlocked on this device: ${unlockedCount} / ${fpPaidWorks().length} paid sets`:`本设备已解锁 ${unlockedCount} / ${fpPaidWorks().length} 款付费壁纸`}${fpCredits>0?(isEn?` · ${fpCredits} credits left`:` · 剩余 ${fpCredits} 款任选额度`):''}</span></div>
  </div>`;
 }

 const canUseCredits=fpCredits>0&&targetIds.length>0&&(mode==='work'||mode==='bag');
 const creditBox=canUseCredits?`<div class="fpCreditUse">
  <div><strong>${isEn?`${fpCredits} Pick Credits Available`:`当前有 ${fpCredits} 款可用任选额度`}</strong><span>${isEn?'Unlock immediately without a new code':'无需输入新兑换码，可直接解锁所选壁纸'}</span></div>
  <button type="button" class="btn dark" id="fpApplyCredit">${isEn?'Use Credit':'立即消耗额度解锁'}</button>
 </div>`:'';

 const channelBox=typeof fpCheckoutChannelBoxHTML==='function'?fpCheckoutChannelBoxHTML(checkoutUrl):'';
 const trustRow=typeof fpTrustRowHTML==='function'?fpTrustRowHTML():'';

 const headingText=isEn
  ?(mode==='pass'?'Get All-Access Pass':mode==='work'?'Unlock Trio Wallpaper':mode==='bag'?'Unlock Shopping Bag':'Redeem Code')
  :(mode==='pass'?'解锁全站买断通票':mode==='work'?'解锁这款三屏壁纸':mode==='bag'?'结算并解锁购物袋':'兑换码解锁');
 popup('side fpRedeemDialog',`<h2 id="modalTitle">${headingText}</h2>
  ${summaryHTML}
  ${creditBox}
  ${channelBox}
  <form id="fpRedeemForm" class="fpForm" novalidate>
   <div class="fpField">
    <label for="fpCodeInput">${isEn?'Enter Redemption Code':'输入兑换码'}</label>
    <input id="fpCodeInput" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${isEn?'e.g. FP-ALL-XXXX-XXXX':'如 FP-ALL-XXXX-XXXX'}" aria-describedby="fpCodeHelp fpCodeError" autofocus>
    <p id="fpCodeHelp" class="fpFieldHelp">${isEn?'Re-enter the same code anytime to restore purchases on iPhone, iPad, or a new browser.':SHOP_CONFIG.channelNote}</p>
    <p id="fpCodeError" class="fpFieldError" role="alert" hidden></p>
   </div>
   <button type="submit" class="btn dark">${icon('key',18)}${isEn?'Verify & Unlock Now':'核销兑换码并解锁'}</button>
  </form>
  ${trustRow}`);

 const applyBtn=$('#fpApplyCredit');
 if(applyBtn){
  applyBtn.onclick=()=>{
   if(fpUseCreditFor(targetIds))modal.close();
  };
 }

 const form=$('#fpRedeemForm'),input=$('#fpCodeInput'),errEl=$('#fpCodeError');
 setTimeout(()=>input?.focus(),30);
 input.oninput=()=>{if(!errEl.hidden){errEl.hidden=true;errEl.textContent='';input.removeAttribute('aria-invalid')}};
 form.onsubmit=async e=>{
  e.preventDefault();
  const rawVal=input.value;
  if(SHOP_CONFIG.serverVerifyEnabled&&typeof fetch==='function'){
   try{
    const resp=await fetch('/api/verify',{
     method:'POST',
     headers:{'Content-Type':'application/json','X-FoldPop-Device':fpDeviceId()},
     body:JSON.stringify({code:rawVal})
    });
    if(resp.status===429||resp.status===403){
     const data=await resp.json().catch(()=>({}));
     if(data?.code==='DEVICE_LIMIT'){
      errEl.textContent=isEn?'This code has reached its 5-device activation limit. Contact store support to reset.':'该兑换码激活设备数已达上限（5 台），如需换机重置请联系店铺客服';
      errEl.hidden=false;input.setAttribute('aria-invalid','true');
      fpTrack('redeem_device_limit');
      return;
     }
    }
   }catch{}
  }
  const res=fpRedeemCode(rawVal,targetIds);
  if(!res.ok){
   fpTrack('redeem_fail',{mode});
   errEl.textContent=res.error;
   errEl.hidden=false;
   input.setAttribute('aria-invalid','true');
   input.focus();
   return;
  }
  fpTrack('redeem_success',{mode,count:(res.items||[]).length});
  fpRefreshAfterUnlock();
  const unlockedItems=(res.items||[]).map(work).filter(Boolean).slice(0,6);
  popup('side fpRedeemDialog',`<h2 id="modalTitle">${res.title}</h2>
   <p class="packInfo">${res.detail}</p>
   ${unlockedItems.length?`<div class="items">${unlockedItems.map(w=>`<div class="item"><button data-work="${w.id}"><img src="${thumbnail(w,1)}" alt=""><span><strong>${w.name}</strong><small>前往下载无水印三屏壁纸</small></span></button></div>`).join('')}</div>`:''}
   <button type="button" class="btn dark" data-do="${page==='detail'&&active&&access(active)?'close':'owned'}">${page==='detail'&&active&&access(active)?'立即下载当前壁纸':'查看已解锁壁纸'}</button>`);
 };
}

// --- Dynamic Anti-Theft Watermark for Unpurchased Paid Wallpapers ---
const fpWatermarkCache=new Map();
const fpWatermarkPending=new Map();

function fpDrawWatermarkPattern(ctx,width,height){
 ctx.save();
 const diag=Math.hypot(width,height);
 const stepX=Math.max(180,Math.round(Math.min(width,height)*0.34));
 const stepY=Math.max(120,Math.round(stepX*0.64));
 const fontSize=Math.max(14,Math.round(Math.min(width,height)*0.028));
 ctx.translate(width/2,height/2);
 ctx.rotate(-24*Math.PI/180);
 ctx.textAlign='center';
 ctx.textBaseline='middle';
 ctx.font=`700 ${fontSize}px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif`;

 // Subtle diagonal anti-rip lattice lines
 ctx.strokeStyle='rgba(255,255,255,0.09)';
 ctx.lineWidth=Math.max(1,fontSize*0.06);
 for(let y=-diag;y<=diag;y+=stepY){
  ctx.beginPath();ctx.moveTo(-diag,y+stepY*0.5);ctx.lineTo(diag,y+stepY*0.5);ctx.stroke();
 }

 let row=0;
 for(let y=-diag;y<=diag;y+=stepY,row++){
  const offset=(row%2)*Math.round(stepX/2);
  for(let x=-diag;x<=diag;x+=stepX){
   const label=row%2===0?'FoldPop 折派 · 预览样图':'FoldPop · 未解锁预览';
   ctx.lineWidth=Math.max(2,fontSize*0.16);
   ctx.strokeStyle='rgba(12,12,14,0.28)';
   ctx.strokeText(label,x+offset,y);
   ctx.fillStyle='rgba(255,255,255,0.24)';
   ctx.fillText(label,x+offset,y);
  }
 }
 ctx.restore();
}

function fpWatermarkedSrc(src){
 if(!src||src.startsWith('blob:'))return Promise.resolve(src);
 if(fpWatermarkCache.has(src))return Promise.resolve(fpWatermarkCache.get(src));
 if(fpWatermarkPending.has(src))return fpWatermarkPending.get(src);
 const job=openImg(src).then(img=>{
  const maxSide=1560;
  const scale=Math.min(1,maxSide/Math.max(img.naturalWidth||1,img.naturalHeight||1));
  const w=Math.max(1,Math.round(img.naturalWidth*scale));
  const h=Math.max(1,Math.round(img.naturalHeight*scale));
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  ctx.drawImage(img,0,0,w,h);
  fpDrawWatermarkPattern(ctx,w,h);
  return new Promise(resolve=>{
   c.toBlob(blob=>{
    c.width=0;
    if(!blob){resolve(src);return}
    const url=URL.createObjectURL(blob);
    fpWatermarkCache.set(src,url);
    resolve(url);
   },'image/webp',0.86);
  });
 }).catch(()=>src).finally(()=>fpWatermarkPending.delete(src));
 fpWatermarkPending.set(src,job);
 return job;
}

function fpProtectImages(container,w){
 if(!container||!w||access(w))return;
 container.classList.add('fpProtected');
 container.oncontextmenu=e=>e.preventDefault();
 $$('img[data-raw-src]',container).forEach(img=>{
  const raw=img.dataset.rawSrc;
  delete img.dataset.rawSrc;
  if(!raw)return;
  const host=img.parentElement;
  host?.classList.add('fpWmPending');
  fpWatermarkedSrc(raw).then(url=>{
   if(!img.isConnected)return;
   img.onload=()=>{img.classList.add('isLoaded');host?.classList.remove('fpWmPending');host?.classList.add('fpWmBaked')};
   img.src=url;
  });
 });
}

// --- Smooth Image Reveal Over Hue Gradient Placeholder ---
function fpEnhanceImageLoading(root=document){
 $$('.screen img, .poster > img',root).forEach(img=>{
  if(img.dataset.fpBound)return;
  img.dataset.fpBound='1';
  if(img.complete&&img.naturalWidth>0){
   img.classList.add('isLoaded');
  }else{
   img.addEventListener('load',()=>img.classList.add('isLoaded'),{once:true});
   img.addEventListener('error',()=>img.classList.add('isLoaded'),{once:true});
  }
 });
}

// --- Mobile Scroll-Snap Trio Carousel with Synced Pill Controls ---
function fpSetupMobileTrio(track,labels=modes,initialIndex=1){
 if(!track)return;
 const decorateSlides=()=>{
  const items=[...track.children];
  items.forEach((slide,i)=>{
   slide.classList.add('fpSnapSlide');
   slide.setAttribute('role','group');
   slide.setAttribute('aria-roledescription','slide');
   slide.setAttribute('aria-label',`${i+1} / ${items.length} · ${labels[i]||''}`);
  });
  return items;
 };
 if(track.dataset.fpCarousel){decorateSlides();return}
 track.dataset.fpCarousel='1';
 track.classList.add('fpSnapTrack');
 const slides=decorateSlides();
 if(slides.length<2)return;

 track.setAttribute('role','group');
 track.setAttribute('aria-label','三种屏幕形态预览');

 const nav=document.createElement('nav');
 nav.className='fpTrioTabs';
 nav.setAttribute('aria-label',typeof fpT==='function'?fpT('切换预览屏幕形态','Switch screen form'):'切换预览屏幕形态');
 nav.innerHTML=slides.map((_,i)=>`<button type="button" data-slide="${i}" aria-current="${i===initialIndex?'true':'false'}">${labels[i]}</button>`).join('');

 const live=document.createElement('p');
 live.className='fpSrOnly';
 live.setAttribute('role','status');
 live.setAttribute('aria-live','polite');

 track.before(nav);
 track.after(live);

 const btns=$$('button',nav);
 let activeIdx=initialIndex,rafId=0,pendingTarget=-1,settleTimer=0;

 function setMarker(idx,announce=false){
  if(idx<0||idx>=slides.length)return;
  activeIdx=idx;
  btns.forEach((b,i)=>b.setAttribute('aria-current',i===idx?'true':'false'));
  if(announce)live.textContent=`当前展示：${labels[idx]}（第 ${idx+1} 屏，共 ${slides.length} 屏）`;
 }

 function scrollToSlide(idx,instant=false){
  const currentSlides=[...track.children];
  const target=currentSlides[idx];
  if(!target)return;
  pendingTarget=idx;
  setMarker(idx,false);
  const offset=target.offsetLeft+target.offsetWidth/2-(track.scrollLeft+track.clientWidth/2);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollBy({left:offset,behavior:instant||reduced?'instant':'smooth'});
 }

 function nearestIndex(){
  const currentSlides=[...track.children];
  const center=track.scrollLeft+track.clientWidth/2;
  let best=0,minDist=Infinity;
  currentSlides.forEach((s,i)=>{
   const dist=Math.abs(s.offsetLeft+s.offsetWidth/2-center);
   if(dist<minDist){minDist=dist;best=i}
  });
  return best;
 }

 function onSettled(){
  pendingTarget=-1;
  const idx=nearestIndex();
  setMarker(idx,true);
 }

 btns.forEach((b,i)=>{
  b.onclick=()=>scrollToSlide(i,false);
 });

 track.addEventListener('scroll',()=>{
  if(pendingTarget>=0)return;
  if(rafId)return;
  rafId=requestAnimationFrame(()=>{
   rafId=0;
   const idx=nearestIndex();
   if(idx!==activeIdx)setMarker(idx,false);
  });
 },{passive:true});

 if('onscrollend'in window){
  track.addEventListener('scrollend',onSettled,{passive:true});
 }else{
  track.addEventListener('scroll',()=>{clearTimeout(settleTimer);settleTimer=setTimeout(onSettled,140)},{passive:true});
 }

 // Center the featured wide screen on mobile viewports upon mount
 if(matchMedia('(max-width:660px)').matches&&initialIndex>0){
  requestAnimationFrame(()=>scrollToSlide(initialIndex,true));
 }
}
