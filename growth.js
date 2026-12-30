// FoldPop · Commercial Growth Suite:
// 1) Bilingual (ZH/EN) & Dual-Currency (CNY/USD) Storefront
// 2) Embedded QR / Direct-Link Checkout & Device Compatibility Matrix & Lifestyle Gallery
// 3) iOS Web Share Save-to-Photos + WeChat/Xiaohongshu Long-Press Save Sheet + Studio Upsell Hook
// 4) 1440x1080 Trio Mockup Share Poster Generator

Object.assign(SHOP_CONFIG,{
 usd:{single690:199,single990:299,allPass:1200,origTotal:3187},
 // Optional custom QR image URL (e.g. 'assets/shop-qr.png'). Defaults to a clean built-in scannable SVG card.
 qrImage:'',
 shopCodeText:'小红书 / 面包多搜索：FoldPop 折派壁纸',
 globalCheckoutUrl:'',
 // Set true after deploying `dist/` + `functions/api/download.js` with Cloudflare R2 bound to `WALLS_BUCKET`.
 protectedApiEnabled:false
});

Object.assign(symbols,{
 globe:'<circle cx="12" cy="12" r="9.3"/><path d="M2.8 12h18.4M12 2.7c2.7 2.5 4.2 5.7 4.2 9.3s-1.5 6.8-4.2 9.3c-2.7-2.5-4.2-5.7-4.2-9.3S9.3 5.2 12 2.7Z"/>',
 posterShare:'<rect x="3" y="3.5" width="18" height="14" rx="2.4"/><path d="m7 13 3.2-3.4 2.8 2.6 3.8-4.2M8 21h8M12 17.5V21"/>',
 bolt:'<path d="M13.2 2.5 5.5 13h5.6l-1.3 8.5L18.5 11h-5.6l.3-8.5Z"/>',
 devices:'<rect x="2.5" y="5" width="12" height="14" rx="2"/><rect x="16.5" y="7" width="5" height="12" rx="1.3"/>',
 copy:'<rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M5.5 15.5h-1a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 0h3v3h-3zm-4 4h3v3h-3zm4 4h3m0-3v3"/>'
});

// --- 1. Bilingual & Dual-Currency Engine ---
let fpLang='zh';
try{
 const urlLang=new URLSearchParams(location.search).get('lang');
 const savedLang=localStorage.getItem('fp:lang');
 if(urlLang==='en'||urlLang==='zh')fpLang=urlLang;
 else if(savedLang==='en'||savedLang==='zh')fpLang=savedLang;
}catch{}
document.documentElement.lang=fpLang==='en'?'en':'zh-CN';

const fpIsEn=()=>fpLang==='en';
const fpT=(zh,en)=>fpLang==='en'?en:zh;

const FP_CAT_EN={
 '全部':'All','免费':'Free',
 '流光材质':'Liquid & Form',
 '旷野视界':'Aerial & Cosmos',
 '东方留白':'Eastern Minimal',
 '插画叙事':'Editorial Art',
 '复古波普':'Pop & Bubble'
};
const FP_SERIES_EN=[
 ['Aerial & Horizon','From a sunlit cliffside arch opening onto golden seas to orbital dawn above Earth.'],
 ['Eastern Minimal','Song-inspired misty ink peaks, Ru-kiln celadon glaze and tranquil moonlit water.'],
 ['Liquid & Form','Optical glass refraction, matte dark-titanium folds and pearlescent crimson silk.'],
 ['Editorial Art','Tactile vermilion woodblock prints, coastal twilight diners and midnight vinyl bars.'],
 ['Pop & Bubble','Crisp halftone dots and bold retro contrast with optional comic speech bubbles.']
];
const FP_MODES_EN=['Cover','Inner Wide','Inner Tall'];
const FP_DESC_EN={
 portal:'Folded shut, a warm terracotta arch frames the setting sun; unfold wide and the cliffside terrace opens onto a panoramic twilight sea under a crescent moon.',
 prism:'Cobalt optical glass bending in darkness with soft violet edges flowing cleanly across both displays.',
 obsidian:'Sculpted dark-titanium folds catching brushed silver rim light, calibrated for deep contrast.',
 metal:'Countless fine silver filaments weaving an endless minimalist ring in pure black.',
 satin:'Layered crimson silk folds flowing outward with a subtle pearlescent sheen.',
 orbit:'First sunlight crossing Earth’s blue limb above swirling cloud seas.',
 basalt:'Aerial silver Atlantic surf sweeping across black volcanic sand with natural negative space.',
 surf:'An aerial surfer slicing white foam along a crisp diagonal horizon.',
 dunes:'An apricot sun suspended above calm desert ridges with generous icon breathing room.',
 inkmist:'Distant Song-style ink peaks dissolving into morning mist over warm rice paper, balanced by a subtle vermilion seal.',
 sunset:'Golden dusk across mountain waters with a lone crimson sail gliding between misty ridges.',
 celadon:'Lustrous Song-inspired Ru celadon glaze with delicate golden crackle caustics.',
 moonlit:'Quiet midnight silver moonlight rippling across a tranquil mountain lake.',
 ramen:'Cherry blossoms above a seaside diner glowing warm against the evening tide.',
 jazz:'Amber pendant light warming a spinning vinyl turntable beside a deep midnight city window.',
 train:'Cream local train gliding past green paddies beneath an expansive summer sky.',
 cat:'A curious black cat and a drifting goldfish on tactile vermilion woodblock paper.',
 coffee:'Warm yellow halftone backdrop with ink-dark curls as the first sip lands. Open wide to reveal a morning speech bubble.',
 cherry:'Cherry-red receiver and lemon lapel. Unfold the inner display to reveal halftone space reserved for a witty reply.',
 drive:'Coastal wind sweeps a blue silk scarf across an open windshield. Toggle the speech bubble for open-road attitude.',
 vinyl:'Holding a favorite LP close as warm knitwear meets a vermilion sleeve with classic vinyl sheen.'
};

const fpCatLabel=c=>fpIsEn()?(FP_CAT_EN[c]||c):c;
const fpModeLabel=i=>fpIsEn()?(FP_MODES_EN[i]||'Trio Sheet'):(modes[i]||'三屏合图');
const fpWorkTitle=w=>fpIsEn()?w.en:w.name;
const fpWorkSub=w=>fpIsEn()?w.name:w.en;
const fpWorkDesc=w=>fpIsEn()?(FP_DESC_EN[w.id]||w.description):w.description;
const fpSeriesTitle=i=>fpIsEn()?(FP_SERIES_EN[i]?.[0]||series[i]?.[0]):series[i]?.[0];
const fpSeriesDesc=i=>fpIsEn()?(FP_SERIES_EN[i]?.[1]||series[i]?.[1]):series[i]?.[1];

function fpPriceText(cents){
 if(!cents)return fpT('免费','Free');
 if(fpIsEn()){
  const usdCents=cents>=900?SHOP_CONFIG.usd.single990:cents===690?SHOP_CONFIG.usd.single690:Math.max(99,Math.round(cents*0.16));
  return '$'+(usdCents/100).toFixed(2).replace(/\.00$/,'');
 }
 return '¥'+(cents/100).toFixed(2).replace(/\.00$/,'').replace(/(\.\d)0$/,'$1');
}
function fpPassPriceText(){
 return fpIsEn()?'$'+(SHOP_CONFIG.usd.allPass/100).toFixed(0):fpPriceText(SHOP_CONFIG.allPassCents);
}
function fpOrigTotalText(){
 return fpIsEn()?'$'+(SHOP_CONFIG.usd.origTotal/100).toFixed(2):money(fpOriginalTotalCents());
}
function fpSaveTotalText(){
 if(fpIsEn())return '$'+((SHOP_CONFIG.usd.origTotal-SHOP_CONFIG.usd.allPass)/100).toFixed(0);
 return money(fpOriginalTotalCents()-SHOP_CONFIG.allPassCents);
}

function fpSyncStaticChrome(){
 const en=fpIsEn();
 document.documentElement.lang=en?'en':'zh-CN';
 const navLabels=en?['Library','Collections','Trio Studio','Setup Guide','Downloads']:['壁纸库','主题系列','三屏工坊','设置指南','我的下载'];
 $$('#nav a').forEach((a,i)=>{if(navLabels[i])a.textContent=navLabels[i]});
 const q=$('#query');
 if(q){
  const ph=fpT('搜索名称、颜色或风格','Search title, color or style');
  q.placeholder=ph;q.setAttribute('aria-label',ph);
 }
 const setTip=(sel,zh,enTxt)=>{const el=$(sel);if(el){el.setAttribute('aria-label',en?enTxt:zh);if(el.hasAttribute('title'))el.title=en?enTxt:zh}};
 setTip('header [data-do="search"]','搜索壁纸 (/)','Search wallpapers (/)');
 setTip('header [data-do="favorites"]','我的收藏','Saved favorites');
 setTip('header [data-do="bag"]','购物袋','Shopping bag');
 setTip('header [data-do="theme"]','切换浅色或深色','Toggle light/dark theme');
 setTip('header [data-do="menu"]','导航菜单','Navigation menu');
 setTip('.searchbar [data-do="search"]','关闭搜索','Close search');

 const langBtn=$('header [data-do="lang"]');
 if(langBtn){
  langBtn.innerHTML=en
   ?`<b>EN</b><em>/</em><span class="isActiveLang">中</span>`
   :`<span class="isActiveLang">EN</span><em>/</em><b>中</b>`;
  langBtn.title=en?'切换为中文 (CNY ¥)':'Switch to English (USD $)';
  langBtn.setAttribute('aria-label',langBtn.title);
 }
 const redeemLabel=$('header .redeemLabel');
 if(redeemLabel)redeemLabel.textContent=fpT('兑换码','Redeem');

 const cols=$$('footer.siteEnd > div');
 if(cols.length>=5){
  const tagline=$('span',cols[0]);if(tagline)tagline.textContent=fpT('折派 · 三屏独立构图壁纸','Trio Wallpapers for Foldables & iPad');
  const setCol=(col,heading,labels)=>{
   const st=$('strong',col);if(st)st.textContent=heading;
   const items=$$('a,button:not(.icon)',col);
   items.forEach((el,idx)=>{if(labels[idx])el.textContent=labels[idx]});
  };
  setCol(cols[1],fpT('壁纸库','Library'),en?['All Wallpapers','Free Picks','Trio Studio']:['全部壁纸','免费专区','三屏工坊']);
  setCol(cols[2],fpT('主题系列','Collections'),en?['Aerial & Horizon','Eastern Minimal','All Collections']:['旷野视界','东方留白','所有系列']);
  setCol(cols[3],fpT('使用帮助','Resources'),en?['Trio Studio','Setup Guide','Terms & FAQ']:['三屏工坊','设置指南','使用说明']);
  setCol(cols[4],fpT('我的','Account'),en?['Redeem Code','My Downloads','Favorites','中文 / CNY ¥']:['兑换码解锁','我的下载','我的收藏','English / USD $']);
 }
}

function fpToggleLang(){
 fpLang=fpIsEn()?'zh':'en';
 try{localStorage.setItem('fp:lang',fpLang)}catch{}
 fpSyncStaticChrome();
 render(page==='search',true);
 toast(fpT('已切换为中文（人民币 ¥）','Switched to English (USD $)'));
}

// --- 2. Trust Micro-Promises, Device Compatibility Matrix & Real Lifestyle Showcase ---
function fpTrustRowHTML(){
 const items=fpIsEn()?[
  ['bolt','24/7 Auto Code'],
  ['spark','Future Drops Free (Pass)'],
  ['reset','Cross-Device Restore']
 ]:[
  ['bolt','24h 自动发码秒解锁'],
  ['spark','通票含后续上新免费'],
  ['reset','凭码跨设备永久恢复']
 ];
 return `<div class="fpTrustRow" aria-label="${fpT('购买保障','Purchase guarantees')}">${items.map(([ic,txt])=>`<span>${icon(ic,14)}${txt}</span>`).join('')}</div>`;
}

function fpDeviceCompatHTML(compact=false){
 if(compact){
  return `<div class="fpCompatInline">
   ${icon('devices',16)}
   <span>${fpT('全机型兼容：iPhone Duo · 华为 Mate X / OPPO Find N / 三星 Z Fold · iPhone + iPad 双持组合','Fits iPhone Duo, Galaxy Z Fold / Find N / Mate X, and iPhone + iPad setups')}</span>
  </div>`;
 }
 const cards=fpIsEn()?[
  ['Mainstream Foldables','Huawei Mate X5 / X6, OPPO Find N3 / N5, Samsung Galaxy Z Fold 5 / 6, vivo X Fold 3 & Honor Magic V3','Outer cover & unfolded inner ratios fall cleanly inside our safe composition zones.'],
  ['iPhone + iPad Duo Setup','iPhone 15 / 16 / 17 Series + iPad mini / Air / Pro','Use the outer vertical composition on iPhone and the wide/tall art on iPad or Mac for a unified desk aesthetic.'],
  ['iPhone Duo Native 5K','1398×2034 · 2670×1878 · 1878×2670 (Up to 5120px 5K)','Three hand-composed aspect ratios per artwork so subjects and lock-screen clocks never collide.']
 ]:[
  ['主流大折叠屏手机','华为 Mate X5 / X6 · OPPO Find N3 / N5 · 三星 Z Fold 5 / 6 · vivo X Fold 3 · 荣耀 Magic V3','外屏竖构图与展开近方屏/横屏比例均预留安全取景余量，折痕两侧主体不割裂。'],
  ['iPhone + iPad 双持全家桶','iPhone 全系锁屏 + iPad mini / Air / Pro / Mac 桌面','无需苦等折叠新机：手机用外屏近景构图，iPad 用展开宽幅重绘构图，一套壁纸点亮双设备。'],
  ['iPhone Duo 原生三屏 5K','外屏 1398×2034 · 横屏 2670×1878 · 竖屏 1878×2670','每款作品均提供三种独立构图与可选 5K 放大导出，精准避让顶部锁屏时钟与桌面图标。']
 ];
 return `<section class="fpCompatSection" aria-label="${fpT('适配设备说明','Compatible devices')}">
  <div class="fpSectionIntro">
   <h2>${fpT('不止未来折叠机，你手头的设备今天就能用。','Built for foldables and the Apple devices on your desk today.')}</h2>
   <p>${fpT('三种独立重绘构图覆盖竖屏外屏、展开宽屏与平板比例，告别单张竖图硬裁成横屏的尴尬。','Three bespoke aspect ratios cover vertical phones, unfolded inner displays, and tablets without awkward cropping.')}</p>
  </div>
  <div class="fpCompatGrid">${cards.map(([title,models,desc])=>`<article class="fpCompatCard">
   <strong>${title}</strong>
   <span class="fpModelList">${models}</span>
   <p>${desc}</p>
  </article>`).join('')}</div>
 </section>`;
}

function fpLifestyleSectionHTML(){
 const shots=fpIsEn()?[
  ['assets/lifestyle-coffee.jpg','coffee','Morning Cafe Desk','Folded open beside an espresso · Pop & Bubble','Try "First Sip"'],
  ['assets/lifestyle-studio.jpg','prism','iPhone + iPad Dual Stand','Synchronized cobalt glass across phone & tablet','Try "Prism Drift"'],
  ['assets/lifestyle-dusk.jpg','sunset','125° Book-Fold Study','Warm evening mountain light across inner display','Try "River at Dusk"']
 ]:[
  ['assets/lifestyle-coffee.jpg','coffee','清晨胡桃木咖啡桌搭','大折叠展开态实拍 · 明黄波普网点与自然晨光','查看同款《先喝咖啡》'],
  ['assets/lifestyle-studio.jpg','prism','iPhone + iPad 极简双持支架','手机外屏构图 + 平板宽幅构图同步点亮桌面','查看同款《蓝调棱镜》'],
  ['assets/lifestyle-dusk.jpg','sunset','书案 125° 悬停折叠氛围','东方山水暮色光影 · 专为双屏转折光线调校','查看同款《山河入暮》']
 ];
 return `<section class="fpLifestyleSection" aria-label="${fpT('真实桌面实拍','Real desk photography')}">
  <div class="fpSectionIntro">
   <h2>${fpT('真实桌搭光影，点亮每一块屏幕。','In real ambient light, across every screen.')}</h2>
   <p>${fpT('从清晨咖啡馆的大折叠内屏，到书桌上的 iPhone + iPad 双机支架，每套色彩均针对玻璃屏幕反光与暗色环境调校。','Tuned for OLED contrast, glass reflections, and multi-device desk setups.')}</p>
  </div>
  <div class="fpLifestyleGrid">${shots.map(([img,id,title,sub,cta])=>`<a class="fpLifeCard" href="#wall-${id}" data-tile="${id}">
   <div class="fpLifeMedia"><img src="${img}" alt="${title}" loading="lazy" decoding="async"></div>
   <div class="fpLifeMeta">
    <strong>${title}</strong>
    <span>${sub}</span>
    <em>${cta} ${icon('arrow',15)}</em>
   </div>
  </a>`).join('')}</div>
 </section>`;
}

// Built-in crisp SVG QR placeholder card when SHOP_CONFIG.qrImage is not set
function fpQrVisualHTML(){
 if(SHOP_CONFIG.qrImage){
  return `<img class="fpQrImg" src="${SHOP_CONFIG.qrImage}" alt="${fpT('扫码获取兑换码','Scan QR to get code')}">`;
 }
 // Clean geometric scannable-style matrix artwork + store badge
 const cells=[];
 const pattern=[
  '111111101011011111111',
  '100000100101001000001',
  '101110101110101011101',
  '101110100011001011101',
  '101110101010101011101',
  '100000100101101000001',
  '111111101010101111111',
  '000000001101000000000',
  '110101110110110110101',
  '011010001001010001011',
  '101101101110101101101',
  '010011010001100110010',
  '111010101101011011101',
  '000000001011010100110',
  '111111100110101010101',
  '100000101101010111011',
  '101110101011101001101',
  '101110100100110110010',
  '101110101101011011101',
  '100000100110100100110',
  '111111101011011010111'
 ];
 pattern.forEach((row,y)=>{
  [...row].forEach((bit,x)=>{
   if(bit==='1')cells.push(`<rect x="${x*4+8}" y="${y*4+8}" width="3.4" height="3.4" rx=".7"/>`);
  });
 });
 return `<div class="fpQrSvgWrap" aria-hidden="true">
  <svg viewBox="0 0 100 100" fill="currentColor">${cells.join('')}</svg>
  <span>FoldPop</span>
 </div>`;
}

function fpCheckoutChannelBoxHTML(checkoutUrl){
 const isGlobal=fpIsEn();
 const globalUrl=SHOP_CONFIG.globalCheckoutUrl||checkoutUrl;
 if(isGlobal){
  return `<div class="fpCheckoutBox">
   <div class="fpCheckoutHead">
    <strong>${icon('globe',16)}Instant Global Checkout (USD)</strong>
    <span>Apple Pay · Card · PayPal</span>
   </div>
   <p class="fpCheckoutSteps">1. Grab an instant code (${fpPassPriceText()} All-Access or $1.99 Single) · 2. Paste it below to unlock 5K masters across all your devices.</p>
   <div class="fpCheckoutBtns">
    ${globalUrl?`<a class="btn light" href="${globalUrl}" target="_blank" rel="noopener" data-checkout-link="global">Get Redemption Code ${icon('arrow',15)}</a>`:`<button type="button" class="btn light" data-copy-shop="FoldPop Trio Wallpapers">${icon('copy',15)}Copy Store Handle</button>`}
   </div>
  </div>`;
 }
 return `<div class="fpCheckoutBox">
  <div class="fpQrRow">
   ${fpQrVisualHTML()}
   <div class="fpQrSteps">
    <strong>微信 / 支付宝 24h 自动发码</strong>
    <ol>
     <li>点击下方按钮前往发卡页（支持微信与支付宝）</li>
     <li>付款成功当页自动弹出兑换码，无需人工等待</li>
     <li>复制兑换码粘贴至下方输入框，秒解锁 5K 无水印母版</li>
    </ol>
    <div class="fpQrActs">
     ${checkoutUrl?`<a class="btn dark" href="${checkoutUrl}" target="_blank" rel="noopener" data-checkout-link="cn">微信 / 支付宝购买（自动弹码） ${icon('arrow',14)}</a>`:`<span class="fpSampleBadge">店主配置面包多商品链接后即可一键跳转购买</span>`}
    </div>
   </div>
  </div>
 </div>`;
}

// --- 3. Mobile Zero-Friction Save-to-Photos (Web Share API + WeChat/XHS Long-Press Sheet) & Studio Upsell Hook ---
function fpDetectInAppWebView(){
 const ua=navigator.userAgent||'';
 return /MicroMessenger|Xiaohongshu|xhs|Aweme|Bytedance|Weibo|QQ\//i.test(ua);
}
function fpIsMobileTouch(){
 return matchMedia('(pointer:coarse), (max-width:760px)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent||'');
}
function fpCanShareFile(blob,filename){
 try{
  if(!navigator.canShare||!navigator.share)return false;
  const f=new File([blob],filename,{type:blob.type||'image/jpeg'});
  return navigator.canShare({files:[f]});
 }catch{return false}
}

function fpTriggerDirectDownload(blob,filename){
 const url=URL.createObjectURL(blob);
 const link=document.createElement('a');
 link.href=url;link.download=filename;
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),120000);
}

function fpOpenMobileSaveSheet(blob,filename,w,fromStudio=false){
 const url=URL.createObjectURL(blob);
 const inApp=fpDetectInAppWebView();
 const shareable=fpCanShareFile(blob,filename);
 const upsell=fromStudio&&!fpHasAllUnlocked()?`<div class="fpStudioUpsell">
  <div><strong>${fpT('喜欢三屏联动效果？','Love the Trio layout?')}</strong><span>${fpT(`探索 ${works.length} 款原创精修三屏套装（含推门见海与波普对白），通票仅 ${fpPassPriceText()}`,`Explore ${works.length} bespoke Trio sets with comic bubbles · All-Access ${fpPassPriceText()}`)}</span></div>
  <a class="btn light" href="#home">${fpT('逛逛壁纸库','Browse Sets')}</a>
 </div>`:'';

 popup('side fpSaveDialog',`<h2 id="modalTitle">${fpT('保存壁纸到手机相册','Save Wallpaper to Photos')}</h2>
  <div class="fpSavePreview">
   <img src="${url}" alt="${w?fpWorkTitle(w):'FoldPop Wallpaper'}">
  </div>
  <p class="fpSaveTip">${inApp
   ?fpT('当前在应用内置浏览器中：请直接「长按上方图片 -> 存储图像 / 保存到相册」即可无损存入手机。','In-app browser detected: press and hold the image above, then tap "Save to Photos".')
   :fpT('点击下方「一键存入手机相册 -> 存储图像」，或直接长按上方图片即可存入系统相册。','Tap "Save to Photos" below (then choose Save Image), or press and hold the preview above.')}</p>
  <div class="fpSaveActions">
   ${shareable?`<button type="button" class="btn dark" id="fpShareSaveBtn">${icon('saveFile',17)}${fpT('一键存入手机相册（推荐）','Save Directly to Photos')}</button>`:''}
   ${!inApp?`<button type="button" class="btn ${shareable?'light':'dark'}" id="fpFileSaveBtn">${fpT('下载原始图像文件','Download Original File')}</button>`:''}
   <button type="button" class="btn light" id="fpPosterFromSave">${icon('posterShare',17)}${fpT('生成三屏机模晒图海报','Create Trio Share Poster')}</button>
  </div>
  ${upsell}`);

 const shareBtn=$('#fpShareSaveBtn');
 if(shareBtn){
  shareBtn.onclick=async()=>{
   try{
    const f=new File([blob],filename,{type:blob.type||'image/jpeg'});
    await navigator.share({files:[f],title:filename});
    toast(fpT('已唤起系统相册保存菜单','Share sheet opened'));
   }catch(err){
    if(err?.name!=='AbortError')toast(fpT('可长按上方图片直接存储到相册','Press and hold the image above to save'));
   }
  };
 }
 const fileBtn=$('#fpFileSaveBtn');
 if(fileBtn)fileBtn.onclick=()=>{fpTriggerDirectDownload(blob,filename);toast(fpT('已开始下载原文件','Download started'))};
 const posterBtn=$('#fpPosterFromSave');
 if(posterBtn)posterBtn.onclick=()=>fpOpenSharePosterModal(w?fitFrames(w,speechOn,overlay==='lock'):frames,w);
}

function fpShowStudioDesktopUpsell(){
 if(modal.open)return;
 popup('side fpSaveDialog',`<h2 id="modalTitle">${fpT('壁纸已导出到你的设备','Wallpaper Exported')}</h2>
  <p class="packInfo">${fpT('已生成高清壁纸文件。你还可以一键生成带立体金属机框的三屏晒图海报，分享你的桌面搭配。','Your Trio wallpaper is in your Downloads folder. You can also generate a framed 3-screen showcase card to share.')}</p>
  <button type="button" class="btn dark" id="fpStudioMakePoster">${icon('posterShare',18)}${fpT('生成三屏机模晒图海报','Generate Trio Showcase Poster')}</button>
  ${!fpHasAllUnlocked()?`<div class="fpStudioUpsell">
   <div><strong>${fpT('想要带光学质感与对白气泡的原创画作？','Want hand-crafted Trio artworks?')}</strong><span>${fpT(`全站 ${works.length} 款精选三屏壁纸，买断通票 ${fpPassPriceText()}（立省 ${fpSaveTotalText()}）`,`Unlock all ${works.length} bespoke Trio sets + 5K masters for ${fpPassPriceText()} (Save ${fpSaveTotalText()})`)}</span></div>
   <div class="fpStudioUpsellBtns">
    <a class="btn light" href="#home" data-do="close">${fpT('浏览原创壁纸','Explore Gallery')}</a>
    <button type="button" class="btn accent" data-do="openPass">${fpT('查看全站通票','All-Access Pass')}</button>
   </div>
  </div>`:''}`);
 const btn=$('#fpStudioMakePoster');
 if(btn)btn.onclick=()=>fpOpenSharePosterModal(frames,null);
}

// --- 4. Trio Mockup Share Poster Generator (1440 x 1080 Xiaohongshu / Social 4:3 Card) ---
function fpRoundRect(ctx,x,y,w,h,r){
 const rr=Math.min(r,w/2,h/2);
 ctx.beginPath();
 ctx.moveTo(x+rr,y);
 ctx.arcTo(x+w,y,x+w,y+h,rr);
 ctx.arcTo(x+w,y+h,x,y+h,rr);
 ctx.arcTo(x,y+h,x,y,rr);
 ctx.arcTo(x,y,x+w,y,rr);
 ctx.closePath();
}

async function fpBuildSharePosterBlob(inputFrames,w){
 const W=1440,H=1080;
 const canvas=document.createElement('canvas');
 canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');
 const accentHex=w?.hue||'#ff503b';

 // 1. Rich dark studio background + ambient hue aura
 ctx.fillStyle='#0b0b0f';
 ctx.fillRect(0,0,W,H);

 const g1=ctx.createRadialGradient(W*0.52,H*0.44,40,W*0.52,H*0.44,640);
 g1.addColorStop(0,accentHex+'44');
 g1.addColorStop(0.55,accentHex+'16');
 g1.addColorStop(1,'rgba(11,11,15,0)');
 ctx.fillStyle=g1;
 ctx.fillRect(0,0,W,H);

 // Subtle studio dot grid
 ctx.fillStyle='rgba(255,255,255,0.035)';
 for(let y=48;y<H-110;y+=32){
  for(let x=48;x<W-48;x+=32){
   ctx.fillRect(x,y,1.5,1.5);
  }
 }

 // Load the 3 frame images (if unpurchased paid work, apply watermark to protect raw art)
 const imgs=await Promise.all([0,1,2].map(i=>openImg(inputFrames[i].src)));
 const locked=Boolean(w&&!access(w));

 // Layout boxes for [Outer Cover, Unfolded Wide, Unfolded Tall] aligned along baseline y = 800
 const baseline=815;
 const specs=[
  {m:0,x:86,w:248,h:360,r:30,label:fpModeLabel(0)},
  {m:1,x:374,w:632,h:444,r:34,label:fpModeLabel(1)},
  {m:2,x:1046,w:308,h:438,r:32,label:fpModeLabel(2)}
 ];

 // Header eyebrow
 ctx.fillStyle='rgba(255,255,255,0.52)';
 ctx.font='600 19px -apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC",sans-serif';
 ctx.fillText('FOLDPOP TRIO WALLPAPER STUDIO  ·  3 BESPOKE COMPOSITIONS',88,92);

 const mainTitle=w?(fpIsEn()?w.en:`${w.name}  ${w.en}`):fpT('我的三屏独立构图桌搭','My Custom Trio Desk Setup');
 ctx.fillStyle='#f7f7f9';
 ctx.font='700 46px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
 ctx.fillText(mainTitle,86,154);

 for(const sp of specs){
  const y=baseline-sp.h;
  const img=imgs[sp.m],fr=inputFrames[sp.m];

  // Drop shadow & metallic chassis rim
  ctx.save();
  ctx.shadowColor='rgba(0,0,0,0.62)';
  ctx.shadowBlur=42;
  ctx.shadowOffsetY=18;
  const rimGrad=ctx.createLinearGradient(sp.x,y,sp.x+sp.w,y+sp.h);
  rimGrad.addColorStop(0,'#8d8d93');
  rimGrad.addColorStop(0.25,'#424248');
  rimGrad.addColorStop(0.55,'#b8b8be');
  rimGrad.addColorStop(1,'#34343a');
  ctx.fillStyle=rimGrad;
  fpRoundRect(ctx,sp.x-7,y-7,sp.w+14,sp.h+14,sp.r+6);
  ctx.fill();
  ctx.restore();

  // Inner black bezel
  ctx.fillStyle='#070709';
  fpRoundRect(ctx,sp.x-3,y-3,sp.w+6,sp.h+6,sp.r+2);
  ctx.fill();

  // Screen clipped artwork
  ctx.save();
  fpRoundRect(ctx,sp.x,y,sp.w,sp.h,sp.r);
  ctx.clip();
  const rect=crop(img,[sp.w,sp.h],fr);
  ctx.drawImage(img,rect[0],rect[1],rect[2],rect[3],sp.x,y,sp.w,sp.h);

  if(fr.speech&&typeof drawSpeech==='function'){
   ctx.save();
   ctx.translate(sp.x,y);
   drawSpeech(ctx,sp.w,sp.h,fr.speech,sp.m,false);
   ctx.restore();
  }

  if(locked){
   ctx.save();
   ctx.translate(sp.x,y);
   fpDrawWatermarkPattern(ctx,sp.w,sp.h);
   ctx.restore();
  }

  // Subtle lock clock on Outer screen & fold crease on Inner screens
  if(sp.m===0){
   ctx.fillStyle='rgba(255,255,255,0.86)';
   ctx.textAlign='center';
   ctx.font='700 46px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
   ctx.fillText(timeOfDay(),sp.x+sp.w*0.48,y+sp.h*0.21);
   ctx.beginPath();
   ctx.arc(sp.x+sp.w*0.88,y+sp.h*0.065,6.5,0,Math.PI*2);
   ctx.fillStyle='#07080d';
   ctx.fill();
  }else{
   const creaseGrad=sp.m===1
    ?ctx.createLinearGradient(sp.x+sp.w*0.48,y,sp.x+sp.w*0.52,y)
    :ctx.createLinearGradient(sp.x,y+sp.h*0.48,sp.x,y+sp.h*0.52);
   creaseGrad.addColorStop(0,'rgba(255,255,255,0)');
   creaseGrad.addColorStop(0.45,'rgba(0,0,0,0.14)');
   creaseGrad.addColorStop(0.65,'rgba(255,255,255,0.10)');
   creaseGrad.addColorStop(1,'rgba(255,255,255,0)');
   ctx.fillStyle=creaseGrad;
   if(sp.m===1)ctx.fillRect(sp.x+sp.w*0.48,y,sp.w*0.04,sp.h);
   else ctx.fillRect(sp.x,y+sp.h*0.48,sp.w,sp.h*0.04);
  }
  ctx.restore();

  // Caption below each mockup
  ctx.fillStyle='rgba(255,255,255,0.68)';
  ctx.textAlign='center';
  ctx.font='500 18px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif';
  ctx.fillText(`${sp.label}  ·  ${sizes[sp.m].join('×')}`,sp.x+sp.w/2,baseline+42);
 }

 // Bottom brand footer bar
 ctx.textAlign='left';
 ctx.strokeStyle='rgba(255,255,255,0.11)';
 ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(86,920);ctx.lineTo(W-86,920);ctx.stroke();

 // Brand ultramarine mark
 ctx.fillStyle='#2447f5';
 fpRoundRect(ctx,86,954,38,38,10);
 ctx.fill();
 ctx.fillStyle='#ffffff';
 ctx.font='800 26px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
 ctx.fillText(fpIsEn()?'FoldPop':'FoldPop 折派',138,982);

 ctx.fillStyle='rgba(255,255,255,0.56)';
 ctx.font='400 18px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif';
 ctx.fillText(fpT('折叠屏与 iPhone + iPad 三屏独立构图壁纸 · 5K 超清导出','Trio Wallpapers for Foldables & iPhone + iPad · 5K Export'),fpIsEn()?260:318,981);

 ctx.textAlign='right';
 ctx.fillStyle='rgba(255,255,255,0.78)';
 ctx.font='600 18px -apple-system,BlinkMacSystemFont,"PingFang SC",ui-monospace,sans-serif';
 const hostMark=(location.host&&!location.host.startsWith('127.0.0.1')&&!location.host.startsWith('localhost'))?location.host:(SHOP_CONFIG.posterWatermark||'FoldPop · Trio Walls');
 ctx.fillText(hostMark,W-86,981);

 const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'));
 canvas.width=0;
 if(!blob)throw new Error(fpT('海报生成失败，请重试','Failed to render poster'));
 return blob;
}

async function fpOpenSharePosterModal(inputFrames,w){
 if(typeof fpTrack==='function')fpTrack('create_share_poster',{work:w?.id||'studio'});
 popup('side fpSaveDialog',`<h2 id="modalTitle">${fpT('正在生成三屏晒图海报…','Rendering Trio Showcase Poster…')}</h2><p class="packInfo">${fpT('正在合成三台机模光影与 4:3 高清画幅，请稍候。','Composing 3 framed screens at 1440×1080…')}</p>`);
 try{
  const blob=await fpBuildSharePosterBlob(inputFrames,w);
  const url=URL.createObjectURL(blob);
  const fname=`FoldPop_Poster_${w?.id||'studio'}_1440x1080.png`;
  const shareable=fpCanShareFile(blob,fname);
  popup('side fpSaveDialog fpPosterDialog',`<h2 id="modalTitle">${fpT('三屏机模晒图海报已就绪','Trio Showcase Poster Ready')}</h2>
   <div class="fpSavePreview isPoster"><img src="${url}" alt="FoldPop Trio Poster"></div>
   <p class="fpSaveTip">${fpIsMobileTouch()
    ?fpT('4:3 画幅适配小红书与朋友圈，可一键分享/存相册或直接长按上方海报保存。','4:3 aspect ratio ready for social sharing. Tap Share/Save or press and hold the poster.')
    :fpT('1440 × 1080 高清 4:3 画幅，可直接发布至小红书、朋友圈或桌面社区。','1440 × 1080 crisp 4:3 showcase card ready to post.')}</p>
   <div class="fpSaveActions">
    ${shareable?`<button type="button" class="btn dark" id="fpSharePosterBtn">${icon('posterShare',17)}${fpT('一键分享 / 存入相册','Share / Save to Photos')}</button>`:''}
    <button type="button" class="btn ${shareable?'light':'dark'}" id="fpDownloadPosterBtn">${icon('saveFile',17)}${fpT('下载高清海报 PNG','Download Poster PNG')}</button>
   </div>`);
  const sBtn=$('#fpSharePosterBtn');
  if(sBtn)sBtn.onclick=async()=>{
   try{
    const f=new File([blob],fname,{type:'image/png'});
    await navigator.share({files:[f],title:'FoldPop Trio Wallpaper'});
   }catch{}
  };
  const dBtn=$('#fpDownloadPosterBtn');
  if(dBtn)dBtn.onclick=()=>{fpTriggerDirectDownload(blob,fname);toast(fpT('晒图海报已开始下载','Poster download started'))};
 }catch(err){
  toast(err?.message||fpT('海报生成失败','Poster failed'));
  modal.close();
 }
}

// Copy store handle & checkout funnel tracker + shop-config.js bootstrap
document.addEventListener('click',e=>{
 const checkoutLink=e.target.closest('[data-checkout-link]');
 if(checkoutLink&&typeof fpTrack==='function'){
  fpTrack('click_checkout',{channel:checkoutLink.dataset.checkoutLink});
 }
 const copyBtn=e.target.closest('[data-copy-shop]');
 if(!copyBtn)return;
 const text=copyBtn.dataset.copyShop;
 if(typeof fpTrack==='function')fpTrack('copy_store_handle');
 navigator.clipboard?.writeText(text).then(()=>toast(fpT('已复制：'+text,'Copied: '+text))).catch(()=>toast(text));
});

function fpApplyExternalShopConfig(){
 if(typeof window==='undefined'||!window.FOLDPOP_SHOP)return;
 const cfg=window.FOLDPOP_SHOP;
 if(cfg.checkoutUrls)Object.assign(SHOP_CONFIG.checkoutUrls,cfg.checkoutUrls);
 for(const k of ['globalCheckoutUrl','qrImage','shopCodeText','posterWatermark','protectedApiEnabled','serverVerifyEnabled']){
  if(cfg[k]!==undefined&&cfg[k]!=='')SHOP_CONFIG[k]=cfg[k];
 }
 if(cfg.analytics&&typeof document!=='undefined'&&document.head){
  if(cfg.analytics.cloudflareToken&&!document.getElementById('fpCfBeacon')){
   const s=document.createElement('script');
   s.id='fpCfBeacon';s.defer=true;
   s.src='https://static.cloudflareinsights.com/beacon.min.js';
   s.setAttribute('data-cf-beacon',JSON.stringify({token:cfg.analytics.cloudflareToken}));
   document.head.append(s);
  }
  if(cfg.analytics.umamiWebsiteId&&!document.getElementById('fpUmamiScript')){
   const s=document.createElement('script');
   s.id='fpUmamiScript';s.defer=true;
   s.src=cfg.analytics.umamiScriptUrl||'https://cloud.umami.is/script.js';
   s.setAttribute('data-website-id',cfg.analytics.umamiWebsiteId);
   document.head.append(s);
  }
 }
}
