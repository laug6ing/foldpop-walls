const main=$('#main'),modal=$('#modal'),query=$('#query');
let view='duo',cat='全部',price='全部价格',order='精选排序',page='home',collection=null,active=null,detailsMode=1,overlay='plain',angle=100,large=false,motion=false,compare=false;
try{if(localStorage.getItem('fp:view')==='poster')view='poster'}catch{}
let returnState=null,scrollPos=0,priorFocus='',turnId=0;
const categories=['全部','免费','旷野视界','东方留白','流光材质','插画叙事','复古波普'];
const groupMatch=(w,c)=>c==='全部'||(c==='免费'?!w.cents:c===w.cat);
function favButton(w,cls=''){
 const label=(typeof fpT==='function'?fpT('收藏','Save '):'收藏')+(typeof fpWorkTitle==='function'?fpWorkTitle(w):w.name);
 return `<button class="icon fav ${cls}" data-fav="${w.id}" aria-label="${label}" title="${label}" aria-pressed="${favorites.includes(w.id)}">${icon('heart',20)}</button>`
}
function sync(){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const keep=$('[data-do=collect] span');if(keep&&active)keep.textContent=favorites.includes(active.id)?(isEn?'Saved':'已收藏'):(isEn?'Save to Favorites':'收藏这款壁纸');
 const el=$('[data-do=bag]');el.innerHTML=icon('bag',22)+(bag.length?`<b>${bag.length}</b>`:'');
 $$('[data-fav]').forEach(b=>{b.setAttribute('aria-pressed',favorites.includes(b.dataset.fav));b.title=favorites.includes(b.dataset.fav)?(isEn?'Remove from saved':'取消收藏'):(isEn?'Save wallpaper':'加入收藏')});
 $$('[data-cart]').forEach(b=>{b.title=bag.includes(b.dataset.cart)?(isEn?'In shopping bag':'已加入购物袋'):(isEn?'Add to bag':'加入购物袋');b.innerHTML=icon(bag.includes(b.dataset.cart)?'check':'cart',20);b.classList.toggle('added',bag.includes(b.dataset.cart))});
 $$('[data-do=theme]').forEach(b=>b.innerHTML=icon(document.documentElement.dataset.theme==='day'?'moon':'sun',21));
 fpSyncHeaderCredits()
}
function modesUI(m,group,short=false){
 return `<div class="seg ${short?'compact':''}" role="group" aria-label="屏幕形态">${(short?[1,0,2]:[0,1,2]).map(i=>`<button title="${modes[i]}" aria-label="${modes[i]}" aria-pressed="${m===i}" data-${group}="${i}">${icon(modeKeys[i],short?20:18)}${short?'':modes[i]}</button>`).join('')}</div>`
}

function card(w,i=0,mode=view,caption=""){
 const lazy=i>=6,has=owned.includes(w.id),free=!w.cents;
 const cost=has&&w.cents?fpT('已解锁','Unlocked'):fpPriceText(w.cents);
 const priceCls=has&&w.cents?' isOwned':free?' isFree':'';
 const liveBadge=w.video?`<span class="fpLiveTag" aria-hidden="true">${icon('live',12)}${fpT('动态','LIVE')}</span>`:'';
 const visual=mode==='duo'?device(w,1,'plain',false,lazy,true)+device(w,0,'plain',false,lazy,true):
  `<img draggable="false" src="${thumbnail(w,0)}" style="object-position:${w.pos[0]}% center" alt="" loading="${lazy?'lazy':'eager'}" decoding="async">`;
 const dispTitle=fpWorkTitle(w),dispCat=caption||fpCatLabel(w.cat);
 return `<article class="card" style="--glow:${w.hue};--hue:${w.hue}">
  <a class="tile ${mode}" href="#wall-${w.id}" aria-label="${fpT('预览','Preview ')}${dispTitle}，${cost}${w.video?fpT('，含动态壁纸',', includes motion loop'):''}" draggable="false" data-tile="${w.id}"${mode==='duo'&&w.video?` data-movie="${w.video}"`:''}>${visual}${liveBadge}</a>
  ${mode!=='duo'||access(w)?'':`<button type="button" class="icon quickBag" data-cart="${w.id}" aria-label="${fpT('添加','Add ')}${dispTitle}${fpT('到购物袋',' to bag')}">${icon('plus',19)}</button>`}
  <div class="caption">
   <a class="cardTitle" href="#wall-${w.id}" data-tile="${w.id}" title="${dispTitle}">${w.video?icon('live',15):''}<span>${dispTitle}</span></a>
   <span class="galleryPrice${priceCls}">${cost}</span>
   <button class="galleryCategory" data-filter="${w.cat}" title="${fpT('浏览','Browse ')}${dispCat}">${dispCat}</button>
   ${favButton(w)}
  </div>
 </article>`
}
const FP_PRICE_LABELS={'全部价格':'All Prices','只看免费':'Free Only','只看付费':'Paid Only'};
const FP_ORDER_LABELS={'精选排序':'Featured','最新上架':'Newest','价格从低':'Price: Low','价格从高':'Price: High','免费优先':'Free First'};
const fpFilterText=(map,k)=>fpIsEn()?(map[k]||k):k;
function fpCloseAllDropdowns(except=null){
 $$('.fpDropdown.isOpen').forEach(dd=>{
  if(dd===except)return;
  dd.classList.remove('isOpen');
  const btn=$('.fpDropBtn',dd),menu=$('.fpDropMenu',dd);
  if(btn)btn.setAttribute('aria-expanded','false');
  if(menu)menu.hidden=true;
 });
}
function listOptions(){
 const priceItems=['全部价格','只看免费','只看付费'].map(v=>[v,fpFilterText(FP_PRICE_LABELS,v)]);
 const orderItems=['精选排序','最新上架','价格从低','价格从高','免费优先'].map(v=>[v,fpFilterText(FP_ORDER_LABELS,v)]);
 return `<div class="options">
  ${fpDropdownHTML({id:'prices',iconName:'tune',value:price,items:priceItems,label:fpT('价格筛选','Filter by price')})}
  ${fpDropdownHTML({id:'sort',iconName:'sort',value:order,items:orderItems,label:fpT('排序方式','Sort order')})}
  <div class="seg views" aria-label="${fpT('陈列方式','Display layout')}" role="group">${[['duo','stacked',fpT('双屏','Duo')],['poster','posters',fpT('海报','Poster')]].map(([k,ic,t])=>`<button data-view="${k}" title="${t}" aria-label="${t}" aria-pressed="${view===k}">${icon(ic,18)}<span>${t}</span></button>`).join('')}</div>
 </div>`
}
function gallery(){
 const home=page==='home',inset=page==='series',s=page==='search';
 const title=fpIsEn()
  ?{home:'Trio Wallpapers',favorites:'Saved Favorites',owned:'My Downloads',search:'Search Results',series:fpSeriesTitle(collection)}
  :{home:'iPhone Duo 壁纸',favorites:'我的收藏',owned:'我的下载',search:'搜索结果',series:series[collection]?.[0]};
 const sub=page==='owned'
  ?fpT('在此设备已解锁或下载过的作品（换设备可点击顶栏「兑换码」恢复）','Unlocked or downloaded on this device (click Redeem anytime to restore on another device)')
  :inset?fpSeriesDesc(collection):'';
 main.innerHTML=`<section id="library"><div class="toolbar"><div class="heading"><h1>${title[page]}</h1><span id="count" aria-live="polite"></span></div>${listOptions()}</div>
 ${home?fpPassBannerHTML():''}
 ${home||s?'<div class="rail"><div class="chips"></div><button class="icon railPrev" data-do="previousChips" aria-label="Previous" hidden>'+icon('left',16)+'</button><button class="icon railNext" data-do="moreChips" aria-label="Next" hidden>'+icon('right',16)+'</button></div>':`<div class="backline"><a class="return" href="${inset?'#sets':'#home'}">${inset?fpT('全部系列','All Collections'):fpT('全部壁纸','All Wallpapers')}</a>${sub?'<span>'+sub+'</span>':''}</div>`}
 <div class="grid" id="grid" data-layout="${view}"></div></section>`;
 if($('.chips'))$('.chips').onscroll=measureRail;
 paintGrid()
}
function measureRail(){
 const strip=$('.chips');if(!strip)return;
 $('.railPrev').hidden=strip.scrollLeft<2;
 $('.railNext').hidden=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2
}
window.addEventListener('resize',measureRail);
function paintGrid(){
 const el=$('#grid');if(!el)return;
 let list=works.slice();const q=query.value.trim().toLowerCase();
 if(page==='search')list=list.filter(w=>q.split(/\s+/).every(word=>[w.name,w.en,w.id,w.tags,w.cat,!w.cents?'免费':''].join(' ').toLowerCase().includes(word)));
 if(page==='favorites')list=favorites.slice().reverse().map(work).filter(Boolean);
 if(page==='series')list=series[collection].slice(2).map(work).filter(Boolean);
 if(page==='owned')list=[...new Set([...historyIds,...owned.slice().reverse()])].map(work).filter(Boolean);
 if(price==='只看免费')list=list.filter(w=>!w.cents);
 if(price==='只看付费')list=list.filter(w=>w.cents);
 if($('.chips')){
  const strip=$('.chips'),scroll=strip.scrollLeft;
  const stats=categories.filter(c=>c==='全部'||c===cat||list.some(w=>groupMatch(w,c)));

  strip.innerHTML=stats.map(c=>`<button class="chip" data-cat="${c}" aria-pressed="${cat===c}">${fpCatLabel(c)}</button>`).join('');
  strip.scrollLeft=scroll;measureRail();
  const selected=$('.chip[aria-pressed=true]'); if(selected&&(selected.offsetLeft+selected.offsetWidth>strip.clientWidth+scroll-35||selected.offsetLeft<scroll+30)){
    strip.scrollLeft=selected.offsetLeft-48;measureRail()
  }
  list=list.filter(w=>groupMatch(w,cat))
 }
 if(order==='最新上架'){const latest=['portal','obsidian','basalt','inkmist','celadon','moonlit','jazz','prism','coffee','orbit','sunset','ramen','cherry','drive','vinyl','satin','metal','dunes','train','cat'];list.sort((a,b)=>latest.indexOf(a.id)-latest.indexOf(b.id))}
 if(order==='价格从低')list.sort((a,b)=>a.cents-b.cents);
 if(order==='价格从高')list.sort((a,b)=>b.cents-a.cents);
 if(order==='免费优先')list.sort((a,b)=>!!a.cents-!!b.cents);
 $('#count').textContent=fpIsEn()?`${list.length} sets`:list.length+' 款';
 el.dataset.layout=view;
 el.innerHTML=list.map((w,i)=>card(w,i)).join('')||`<div class="empty">${icon(page==='favorites'?'heart':page==='owned'?'bag':'search',32)}
 <h3>${page==='favorites'&&!favorites.length?fpT('还没有收藏的壁纸','No saved wallpapers yet'):page==='owned'&&!owned.length&&!historyIds.length?fpT('还没有下载记录','No downloads yet'):fpT('没有符合条件的壁纸','No matching wallpapers')}</h3><button class="btn dark" data-do="reset">${fpT('浏览全部壁纸','Browse All Wallpapers')}</button></div>`;
 sync();fpEnhanceImageLoading(el);connectShowcase()
}
let fpTransitionTileId='';
function go(hash){if(location.hash==='#'+hash)render();else location.hash=hash}
function renderNow(search=false,keep=false){
 if(modal.open)modal.close();document.body.classList.remove('menuOpen');$('[data-do=menu]').setAttribute('aria-expanded','false');
 let route=location.hash.slice(1)||'start';
 const backFromProduct=page==='detail'&&returnState&&route===returnState.route&&!search;
 if(backFromProduct){search=returnState.search;query.value=returnState.q;cat=returnState.cat;price=returnState.price;keep=true}
 if(!search){$('.searchbar').hidden=true;query.value=''}else $('.searchbar').hidden=false;
 if(!keep){cat='全部';price='全部价格'}
 collection=null;
 if(route.startsWith('guide/'))route='guide';
 if(/^series-[0-4]$/.test(route)){collection=+route.slice(-1);route='series'}
 const selected=route.startsWith('wall-')&&work(route.slice(5).split('/')[0]);
 cancelAnimationFrame(turnId);turnId=0;fpCloseAllDropdowns();if(typeof fpDisposeStory==='function')fpDisposeStory();disposePreview();disposeShowcase();disposeScenes();
 page=search?'search':selected?'detail':(['start','home','sets','studio','guide','owned','favorites','series'].includes(route)?route:'home');
 const nav=page==='series'?'sets':['search','detail'].includes(page)?'home':page;
 $$('#nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+nav?'page':'false'));
 $('[data-do=favorites]').setAttribute('aria-pressed',page==='favorites');
 const title=page==='detail'?fpWorkTitle(selected):(fpIsEn()
  ?{guide:'Setup Guide',studio:'Trio Studio',sets:'Collections',series:fpSeriesTitle(collection),favorites:'Saved Favorites',owned:'My Downloads'}
  :{guide:'设置指南',studio:'三屏工坊',sets:'主题系列',series:series[collection]?.[0],favorites:'我的收藏',owned:'我的下载'})[page];
 document.title=(title?title+' · ':'')+(fpIsEn()?'FoldPop · iPhone Duo Trio Wallpapers':'FoldPop 折派 · iPhone Duo 壁纸');
 if(page==='start')showStart();else if(page==='detail')showProduct(selected);else if(page==='sets')showSets();else if(page==='studio')showStudio();else if(page==='guide')showGuide();else gallery();
 if(page==='detail'&&fpTransitionTileId){
  const stage=$('.productPanel');if(stage)stage.style.viewTransitionName='fp-stage';
 }else if(backFromProduct&&priorFocus){
  const targetTile=$(`.grid .tile[data-tile="${priorFocus}"]`);if(targetTile)targetTile.style.viewTransitionName='fp-stage';
 }
 sync();window.scrollTo(0,backFromProduct?scrollPos:0);
 if(backFromProduct){const el=$('.grid .tile[data-tile="'+priorFocus+'"]');if(el)el.focus({preventScroll:true})}
 else if(page==='detail'){$('#detailHeading')?.focus({preventScroll:true})}
 if(page!=='detail')returnState=null;
 document.body.dataset.route=page;
 fpEnhanceImageLoading(main);
 if(page==='detail'||page==='start')connectShowcase();
}
function render(search=false,keep=false){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(search||!document.startViewTransition||reduced){
  renderNow(search,keep);
  fpTransitionTileId='';
  $$('[style*="view-transition-name"]').forEach(el=>el.style.removeProperty('view-transition-name'));
  return;
 }
 if(fpTransitionTileId){
  const fromTile=$(`.tile[data-tile="${fpTransitionTileId}"]`);
  if(fromTile)fromTile.style.viewTransitionName='fp-stage';
 }else if(page==='detail'){
  const stage=$('.productPanel');if(stage)stage.style.viewTransitionName='fp-stage';
 }
 const vt=document.startViewTransition(()=>renderNow(search,keep));
 vt.finished.finally(()=>{
  fpTransitionTileId='';
  $$('[style*="view-transition-name"]').forEach(el=>el.style.removeProperty('view-transition-name'));
 });
}
function enterProduct(id,trio=false){
 if(modal.open)modal.close();
 fpTransitionTileId=id;
 if(page!=='detail'){returnState={route:location.hash.slice(1)||'start',cat,price,search:page==='search',q:query.value};scrollPos=window.scrollY;priorFocus=id}
 go('wall-'+id+(trio?'/compare':''))
}
window.onhashchange=()=>render();
function toggleSearch(force){
 const bar=$('.searchbar'),want=force??bar.hidden;
 document.body.classList.remove('menuOpen');bar.hidden=!want;
 if(want){query.focus();query.select()}else{query.value='';if(page==='search')render()}
}
query.oninput=()=>{if(!query.value.trim()){if(page==='search'){render();toggleSearch(true)}return}if(page!=='search')render(true);else paintGrid()};
document.addEventListener('keydown',e=>{
 if(modal.open)return;
 if(e.key==='Escape'){if($('.fpDropdown.isOpen')){fpCloseAllDropdowns();return}document.body.classList.remove('menuOpen');if(!$('.searchbar').hidden){toggleSearch(false);return}if(page==='detail'){go(returnState?.route||'home')}}
 if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();toggleSearch(true)}
 if(page==='detail'&&active&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   const delta=e.key==='ArrowRight'?1:-1;
   enterProduct(works[(works.indexOf(active)+works.length+delta)%works.length].id);
  }
 }
});
function popup(type,html){
 modal.className=type;modal.innerHTML=`<button class="icon modalClose" data-do="close" aria-label="${typeof fpT==='function'?fpT('关闭','Close'):'关闭'}">${icon('close')}</button>${html}<div role="status" class="notice"></div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}};
modal.onclose=()=>{if(modal.open)return;modal.innerHTML='';sync();if(page==='owned'||page==='favorites')paintGrid()};


function unlockOne(id){
 if(!owned.includes(id))owned.push(id);
 if(bag.includes(id))toggle(bag,id);persist();sync();modal.close();showMode();$('.priceLine strong').textContent='已解锁';toast('已模拟解锁，没有扣款')
}
function showBag(){
 const amount=bag.reduce((a,id)=>a+work(id).cents,0);
 const totalStr=fpIsEn()
  ?'$'+(bag.reduce((s,id)=>s+(work(id).cents>=900?SHOP_CONFIG.usd.single990:SHOP_CONFIG.usd.single690),0)/100).toFixed(2)
  :money(amount);
 popup('side',`<h2 id="modalTitle">${fpT('购物袋','Shopping Bag')}</h2>${bag.length?`<div class="items">${bag.map(id=>{const w=work(id);return `<div class="item"><button data-work="${id}"><img src="${thumbnail(w,1)}" alt=""><span><strong>${fpWorkTitle(w)}</strong><small>${fpT('三屏壁纸','Trio Set')} · ${fpPriceText(w.cents)}</small></span></button><button class="icon" data-remove="${id}" aria-label="${fpT('移除','Remove ')}${fpWorkTitle(w)}">${icon('trash')}</button></div>`}).join('')}</div>
 <div class="total">${fpT('合计','Total')}<strong>${totalStr}</strong></div>${fpCredits>0?`<button class="btn dark" data-do="useBagCredit">${fpT(`使用任选额度解锁（剩 ${fpCredits} 款）`,`Use Pick Credits (${fpCredits} left)`)}</button>`:''}<button class="btn ${fpCredits>0?'light':'dark'}" data-do="unlock">${icon('key',18)}${fpT('输入兑换码结算解锁','Redeem Code to Unlock')}</button>${!fpHasAllUnlocked()?`<button type="button" class="fpPassLink" data-do="openPass">${icon('spark',15)}${fpT(`全站 ${works.length} 款买断通票仅 ${fpPassPriceText()}（立省 ${fpSaveTotalText()}）`,`All-Access ${works.length} Sets · ${fpPassPriceText()} (Save ${fpSaveTotalText()})`)}</button>`:''}${fpTrustRowHTML()}`:`<div class="empty">${icon('bag',38)}<h3>${fpT('购物袋还是空的','Your bag is empty')}</h3><button class="btn light" data-do="reset">${fpT('去挑壁纸','Explore Wallpapers')}</button></div>`} <button class="textLink" data-do="owned">${fpT('我的下载','My Downloads')}</button>`)
}
function purchased(){
 const ids=bag.slice();owned.push(...ids);bag.length=0;persist();sync();paintGrid();if(page==="detail"){showMode();if(access(active))$(".priceLine strong").textContent="已解锁"}
 popup('side',`<h2 id="modalTitle">已模拟解锁</h2><p class="hint">未扣款。选择作品下载三屏壁纸。</p><div class="items">${ids.map(id=>`<div class="item"><button data-work="${id}"><img src="${work(id).src}" alt=""><span><strong>${work(id).name}</strong><small>查看并下载</small></span></button></div>`).join('')}</div><button class="btn dark" data-do="owned">我的下载</button>`)
}
function gotoFilter(c){
 if(page!=='home')history.pushState(null,'','#home');
 returnState=null;cat=c;price='全部价格';render(false,true)
}
document.addEventListener('click',e=>{
 const ddTrigger=e.target.closest('.fpDropBtn');
 if(ddTrigger){
  const dd=ddTrigger.closest('.fpDropdown'),menu=$('.fpDropMenu',dd),opening=!dd.classList.contains('isOpen');
  fpCloseAllDropdowns(dd);
  dd.classList.toggle('isOpen',opening);
  ddTrigger.setAttribute('aria-expanded',String(opening));
  if(menu)menu.hidden=!opening;
  return;
 }
 const ddOpt=e.target.closest('.fpDropOption');
 if(ddOpt){
  const dd=ddOpt.closest('.fpDropdown'),id=dd?.dataset.dd,val=ddOpt.dataset.ddVal;
  $$('.fpDropOption',dd).forEach(o=>o.setAttribute('aria-selected',String(o===ddOpt)));
  const lbl=$('.fpDropLabel',dd);if(lbl)lbl.textContent=$('span',ddOpt).textContent;
  fpCloseAllDropdowns();
  if(id==='prices'){price=val;if(cat==='免费'&&price==='只看付费')cat='全部';dd.classList.toggle('isFiltered',price!=='全部价格');paintGrid()}
  else if(id==='sort'){order=val;dd.classList.toggle('isFiltered',order!=='精选排序');paintGrid()}
  else if(id==='guideCrop'&&typeof window.fpOnGuideCropChange==='function'){window.fpOnGuideCropChange(val)}
  return;
 }
 if(!e.target.closest('.fpDropdown'))fpCloseAllDropdowns();
 const b=e.target.closest('button,a,[data-edit]');if(!b){if(!e.target.closest('header')){document.body.classList.remove('menuOpen');$('[data-do=menu]').setAttribute('aria-expanded','false')}return}
 const d=b.dataset;
 if('tile'in d){if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();enterProduct(d.tile,'openCompare'in d)}return}
 if('filter'in d){e.preventDefault();gotoFilter(d.filter);return}
 if('fav'in d){toggle(favorites,d.fav);persist();sync();if(page==='favorites')paintGrid();return}
 if('cart'in d){if(!bag.includes(d.cart)){bag.push(d.cart);persist();sync();const w=work(d.cart);toast(fpIsEn()?`${fpWorkTitle(w)} added to bag`:`${w.name} 已加入购物袋`)}else showBag();return}
 if('cat'in d){cat=d.cat;paintGrid();$('.chip[aria-pressed=true]')?.focus({preventScroll:true});return}
 if('view'in d){view=d.view;try{localStorage.setItem('fp:view',view)}catch{}$$('[data-view]').forEach(v=>v.setAttribute('aria-pressed',v.dataset.view===view));paintGrid();return}
 if('work'in d){enterProduct(d.work);return}
 if('collection'in d){go('series-'+d.collection);return}
 if('demo'in d){switchMode(+d.demo);$('.demoPanel').scrollIntoView({behavior:'smooth',block:'center'});return}
 if('mode'in d){switchMode(+d.mode);return}
 if('full'in d){fullUI=d.full==='1';if(turnId)angle=detailsMode?100:0;showMode();return}
 if('iconTheme'in d){iconTheme=d.iconTheme;if(turnId)angle=detailsMode?100:0;showMode();return}
 if('lockStyle'in d){lockStyle=d.lockStyle;if(turnId)angle=detailsMode?100:0;showMode();return}
 if('look'in d){if(turnId)angle=detailsMode===0?0:100;motion=d.look==='motion'&&!motion;if(motion){openedAs=1;detailsMode=1;overlay='plain';angle=100;compare=false}else{overlay=d.look==='motion'?'plain':d.look}
  showMode();
  if(overlay!=='plain'&&page==='detail'){
   const options=$('.faceOptions'),panel=$('.productPanel');
   const needed=options.getBoundingClientRect().bottom-window.innerHeight+12;
   const available=panel.getBoundingClientRect().top-6;
   if(needed>0&&available>0)window.scrollBy({top:Math.min(needed,available),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  return
 }
 if('sizePick'in d){large=d.sizePick==='big';refreshFormat();return}
 if('edit'in d){editing=+d.edit;refreshEditor();return}
 if('remove'in d){toggle(bag,d.remove);persist();sync();showBag();if(page==='detail')showMode();return}
 if('mp4'in d){recordDownload(d.mp4);return}
 if(b.hash&&b.hash===location.hash){e.preventDefault();render();return}
 switch(d.do){
  case 'moreChips':case 'previousChips':$('.chips').scrollBy({left:$('.chips').clientWidth*.74*(d.do==='moreChips'?1:-1),behavior:'smooth'});break;
  case 'theme':{
   const theme=document.documentElement.dataset.theme==='day'?'night':'day';
   document.documentElement.dataset.theme=theme;
   const metaTheme=$('meta[name="theme-color"]');
   if(metaTheme)metaTheme.setAttribute('content',theme==='day'?'#fbfbfd':'#0c0c0e');
   try{localStorage.setItem('fp:theme',theme)}catch{}
   sync();break
  }
  case 'prework':case 'nextwork':enterProduct(works[(works.indexOf(active)+works.length+(d.do==='nextwork'?1:-1))%works.length].id);break;
  case 'compare':compare=!compare;motion=false;angle=detailsMode===0?0:100;showMode();break;
  case 'zoom':zoomDetail();break;
  case 'collect':toggle(favorites,active.id);persist();sync();break;
  case 'pack':openPack();break;
  case 'addPack':addPack();break;
  case 'bubble':if(quote(active)){speechOn=!speechOn;updateSpeech()}break;
  case 'playFold':{
   if(compare||motion)break;
   if(!openedAs)openedAs=1;
   const target=angle<50?100:0;
   detailsMode=target===0?0:openedAs;
   $('.scene .hinged')?.remove();
   animateAngle(angle,target,780);
   break;
  }
  case 'back':go(returnState?.route||'home');break;
  case 'reset':returnState=null;go('home');break;
  case 'guide':{
   const path=page==='detail'&&active&&access(active)?'guide/'+active.id+'/'+modeKeys[outputMode()]:'guide';
   e.preventDefault();returnState=null;go(path);break
  }
  case 'owned':case 'favorites':e.preventDefault();returnState=null;go(d.do);break;
  case 'close':modal.close();break;
  case 'menu':$('.searchbar').hidden=true;b.setAttribute('aria-expanded',document.body.classList.toggle('menuOpen'));break;
  case 'search':toggleSearch();break;
  case 'bag':showBag();break;
  case 'lang':fpToggleLang();break;
  case 'sharePoster':fpOpenSharePosterModal(fitFrames(active,speechOn,overlay==='lock'),active);break;
  case 'redeem':fpOpenRedeemModal({mode:'general'});break;
  case 'openPass':fpOpenRedeemModal({mode:'pass'});break;
  case 'openSeriesRedeem':fpOpenRedeemModal({mode:'series',seriesIndex:+b.dataset.seriesIdx});break;
  case 'useCredit':fpUseCreditFor([active.id]);break;
  case 'useBagCredit':if(fpUseCreditFor(bag.slice()))modal.close();break;
  case 'buy':fpOpenRedeemModal({mode:'work',work:active});break;
  case 'confirmTrial':unlockOne(active.id);break;
  case 'add':if(!bag.includes(active.id))bag.push(active.id);persist();sync();showMode();showBag();break;
  case 'unlock':fpOpenRedeemModal({mode:'bag'});break;
  case 'adjust':{
    if(access(active)){
      if(!lastDraft)lastDraft=frames;
      frames=fitFrames(active);editing=outputMode();go('studio')
    }
    break
  }
  case 'restore':frames=lastDraft;lastDraft=null;showStudio();break;
  case 'single':case 'triple':download(b,fitFrames(active,speechOn,overlay==='lock'),d.do==='single'?outputMode():3,large,active);break;
  case 'terms':popup('terms',fpIsEn()
   ?'<h2 id="modalTitle">Terms &amp; FAQ</h2><p>FoldPop creates bespoke Trio wallpaper sets for foldable phones and iPhone + iPad desk setups. All downloads are licensed for personal device use.</p><p>Paid sets unlock immediately with a Single, Collection, or All-Access redemption code. Saved items and unlock status are stored locally in your browser; re-enter your original code anytime to restore access on a new phone or browser.</p><p>Photos imported into Trio Studio are processed strictly on your device and never uploaded. 5K Master files upscale output resolution; lock-screen clocks and app icons are preview overlays.</p>'
   :'<h2 id="modalTitle">使用说明</h2><p>FoldPop 折派专为折叠屏与多设备组合提供三屏独立构图壁纸，所有作品均供个人设备壁纸使用。</p><p>付费壁纸支持单款兑换码、系列兑换码及全站买断通票解锁。收藏、购物袋与已解锁状态保存在当前浏览器本地，更换设备或清除缓存后，重新输入原兑换码即可恢复下载。</p><p>三屏工坊中的本地照片仅在你的设备浏览器内处理，不会上传服务器。5K 尺寸为像素放大导出，屏幕叠层时钟与图标仅用于预览示意。</p>');break;
 }
});
if(typeof fpApplyExternalShopConfig==='function')fpApplyExternalShopConfig();
fpSyncStaticChrome();
render();
