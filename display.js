// Render preview-only iOS Lock & Home Screen overlays above the raw artwork, independent of export.
let fullUI=false, iconTheme='clear', lockStyle='serif';
const FP_ICON_THEMES=['light','dark','clear','tinted'];
const FP_LOCK_STYLES=['glass','serif','poster','minimal'];

function fpSyncBestIcon(w){
 iconTheme=FP_ICON_THEMES.includes(w?.bestIcon)?w.bestIcon:'clear';
 lockStyle=FP_LOCK_STYLES.includes(w?.bestLock)?w.bestLock:'glass';
}

const timeOfDay=(now=new Date())=>[now.getHours(),now.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':');
const glyphs={
  lock:'<rect x="5.4" y="10" width="13.2" height="11" rx="2.6" fill="currentColor"/><path d="M8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  flash:'<path d="M6.5 2h11v2.5h-11zm0 4h11l-3 5.5V20a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-8zm5.5 6a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1Z" fill-rule="evenodd" fill="currentColor"/>',
  camera:'<path d="M2 8a2 2 0 0 1 2-2h3l1.5-2h7L17 6h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm10 0a4.8 4.8 0 1 0 0 9.6A4.8 4.8 0 1 0 12 8Zm0 1.5a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 1 1 0-6.6Z" fill-rule="evenodd" fill="currentColor"/>'
};
const fpGlyph=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${glyphs[k]}</svg>`;

function topbarUI(locked){
 const carrier=(typeof fpIsEn==='function'&&fpIsEn())?'FoldPop':'中国移动';
 return `<div class="screenTop">${locked?`<strong>${carrier}</strong>`:'<strong class="miniTime">'+timeOfDay()+'</strong>'}
 <svg class="signals" viewBox="0 0 72 14" fill="currentColor" aria-hidden="true">
 <rect x="0" y="9" width="3.5" height="4" rx="1"/><rect x="5" y="6.5" width="3.5" height="6.5" rx="1"/><rect x="10" y="4" width="3.5" height="9" rx="1"/><rect x="15" y="1" width="3.5" height="12" rx="1"/>
 <path d="M24 4q9-8 18 0l-1.9 2q-7.1-6-14.2 0zm3 3q6-5 12 0l-2 2q-4-3-8 0zm3 3q3-2.5 6 0l-3 3.2z"/>
 <rect x="47.3" y="1.5" width="21.5" height="11" rx="3.1" stroke="currentColor" stroke-width="1.1" fill="none" opacity=".8"/><rect x="49" y="3.2" width="17" height="7.6" rx="1.55"/><path d="M70 5q3 2 0 4Z"/></svg>
 </div>`
}

// 1:1 Apple Home Screen geometry (Dock strictly holds max 4 core apps across all screen orientations):
// m=0 (Cover, 4 cols): 2x2 Calendar widget (4 cells) + 10 apps = 14 cells + 4-icon bottom Dock
// m=1 (Wide, 6 cols): 2x2 Weather widget (4 cells) + 16 apps = 20 cells + 4-icon right vertical Dock
// m=2 (Tall, 5 cols): top-right 2x2 Music widget (4 cells) + 13 apps = 17 cells + 4-icon bottom Dock
const FP_GRID_APPS=[
 [1,2,4,5,6,7,8,9,10,11],
 [0,1,2,3,5,6,7,8,9,10,11,12,13,14,15,17],
 [0,1,2,3,5,6,7,8,9,10,11,12,17]
];
const FP_WIDGET_KIND=['calendar','weather','music'];

function applicationUI(m,theme=iconTheme,hue=active?.hue||'#565dff'){
 const tile=(i,inDock=false)=>`<div class="phoneApp"><div class="appArt">${fpAppIcon(i,theme,hue)}</div>${inDock?'':'<em>'+(typeof fpAppName==='function'?fpAppName(i):fpAppNamesZh[i])+'</em>'}</div>`;
 const widget=typeof fpDesktopWidget==='function'?fpDesktopWidget(FP_WIDGET_KIND[m],theme,hue):'';
 const apps=FP_GRID_APPS[m].map(i=>tile(i,false)).join('');
 const dockItems=[20,21,22,23].map(i=>tile(i,true)).join('');
 return `${topbarUI(false)}<div class="iconGrid">${widget}${apps}</div>
 <div class="pageDots"><i></i><i></i><i></i></div><div class="dockBar">${dockItems}</div>`
}

function fpLockWidgetsHTML(){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 return `<div class="fpLockPills">
  <span class="fpLockRing"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="none" stroke="currentColor" stroke-opacity=".24" stroke-width="3"/><circle cx="18" cy="18" r="14.5" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="68 92" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg><b>23°</b></span>
  <span class="fpLockRing"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14.5" fill="none" stroke="currentColor" stroke-opacity=".24" stroke-width="3"/><circle cx="18" cy="18" r="14.5" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="84 92" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg><b>94%</b></span>
  <span class="fpLockInlineCard"><strong>${isEn?'Clear Sky':'晴朗微风'}</strong><small>${isEn?'AQI 18 · UV Low':'空气优 · 适宜出行'}</small></span>
 </div>`;
}

function faceUI(m,look,real=fullUI,w=active){
 if(look!=='lock'&&look!=='apps')return '';
 const hue=w?.hue||'#565dff';
 if(look==='lock'){
  const lStyle=FP_LOCK_STYLES.includes(lockStyle)?lockStyle:(w?.bestLock||'glass');
  const inkTone=w?.lockInk||'light';
  const keys=`<div class="lockKeys"><i>${fpGlyph('flash')}</i><i>${fpGlyph('camera')}</i></div>`;
  const widgets=lStyle==='minimal'?fpLockWidgetsHTML():'';
  const clock=`<div class="glassClock lockStyle-${lStyle}">${clockText(lStyle)}${widgets}</div>`;
  return `<div class="phoneUI realUI onLock lockStyle-${lStyle} lockInk-${inkTone}" style="--lockHue:${hue}" aria-hidden="true">${topbarUI(true)}<div class="padlock">${fpGlyph('lock')}</div>${clock}${keys}<i class="swipe"></i></div>`;
 }
 const theme=FP_ICON_THEMES.includes(iconTheme)?iconTheme:(w?.bestIcon||'clear');
 return `<div class="phoneUI realUI onHome theme-${theme}" style="--iconHue:${hue}" aria-hidden="true">${applicationUI(m,theme,hue)}<i class="swipe"></i></div>`;
}

function appearanceButtons(){
 const switcher=$('.faceOptions');if(!switcher)return;
 const visible=!motion&&overlay!=='plain';
 switcher.hidden=!visible;
 const tip=$('.productPanel .tip');if(tip)tip.hidden=visible;
 if(!visible)return;
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const isLock=overlay==='lock';
 switcher.classList.toggle('isClock',isLock);
 switcher.classList.toggle('isIconThemes',!isLock);
 const hue=active?.hue||'#565dff';
 if(isLock){
  const bestL=active?.bestLock||'glass';
  const lockItems=isEn
   ?[['glass','Glass'],['serif','Serif'],['poster','Poster'],['minimal','Minimal']]
   :[['glass','液态玻璃'],['serif','高定衬线'],['poster','海报粗黑'],['minimal','极简组件']];
  switcher.innerHTML=lockItems.map(([key,lbl])=>{
   const badge=key===bestL?`<small class="fpBestIconTag">${isEn?'Best':'推荐'}</small>`:'';
   return `<button type="button" data-lock-style="${key}" aria-pressed="${lockStyle===key}" style="--tintSwatch:${hue}"><i class="swatchLock swatchLock-${key}"></i><span>${lbl}</span>${badge}</button>`;
  }).join('');
  return;
 }
 const best=active?.bestIcon||'clear';
 const items=isEn
  ?[['light','Light'],['dark','Dark'],['clear','Clear'],['tinted','Tinted']]
  :[['light','浅色'],['dark','深色'],['clear','透明'],['tinted','色调']];
 switcher.innerHTML=items.map(([key,lbl])=>{
  const badge=key===best?`<small class="fpBestIconTag">${isEn?'Best':'推荐'}</small>`:'';
  const styleAttr=key==='tinted'?` style="--tintSwatch:${hue}"`:'';
  return `<button type="button" data-icon-theme="${key}" aria-pressed="${iconTheme===key}"${styleAttr}><i class="swatchIcon swatch-${key}"></i><span>${lbl}</span>${badge}</button>`;
 }).join('');
}
function housing(){return '<div class="chassis" aria-hidden="true"></div>'}
