// Pointer tilt, keyboard reveal and one brief entrance per visible touch card.
let disposeShowcase=()=>{};
function connectShowcase(){
 disposeShowcase();
 const tiles=$$('a.tile.duo[data-tile]');
 if(!tiles.length)return;
 const motionOK=matchMedia('(prefers-reduced-motion: no-preference)');
 const touch=matchMedia('(hover:none), (pointer:coarse)');
 const events=new AbortController(),signal=events.signal;
 const timers=new Map();
 let movie=null,activeTile=null,held=null,blockTap=null,observer,raf=0;
 function stopMovie(){
  if(!movie)return;
  movie.pause();movie.removeAttribute('src');movie.load();movie.remove();movie=null
 }
 function play(tile){
  if(!tile.dataset.movie||!motionOK.matches||navigator.connection?.saveData)return;
  stopMovie();const video=document.createElement('video');
  video.loop=true;video.muted=true;video.playsInline=true;video.className='moviePeek';
  video.setAttribute('aria-hidden','true');video.src=tile.dataset.movie;
  $('.wide .screen',tile).append(video);movie=video;
  video.play().then(()=>video.classList.add('ready')).catch(()=>video.remove())
 }
 function leave(tile){
  if(!tile)return;
  clearTimeout(timers.get(tile));timers.delete(tile);
  tile.classList.remove('glide','present');
  tile.style.removeProperty('--dx');tile.style.removeProperty('--dy');
  if(activeTile===tile){activeTile=null;stopMovie()}
 }
 function activate(t){
  if(activeTile===t)return;
  leave(activeTile);leave(t);activeTile=t;t.classList.add('glide');play(t)
 }
 function angle(t,e){
  if(!motionOK.matches)return;
  const r=t.getBoundingClientRect(),px=e.clientX,py=e.clientY;
  cancelAnimationFrame(raf);
  raf=requestAnimationFrame(()=>{
   if(activeTile!==t)return;
   t.style.setProperty('--dx',Math.min(.5,Math.max(-.5,(px-r.left)/r.width-.5)).toFixed(3));
   t.style.setProperty('--dy',Math.min(.5,Math.max(-.5,(py-r.top)/r.height-.5)).toFixed(3))
  })
 }
 function soon(t,ms){
  clearTimeout(timers.get(t));timers.set(t,setTimeout(()=>leave(t),ms))
 }
 if(touch.matches&&motionOK.matches&&'IntersectionObserver'in window){
  observer=new IntersectionObserver(entries=>{
   let i=0;
   for(const event of entries){
    const target=event.target;
    if(event.intersectionRatio<.66)continue;
    observer.unobserve(target);
    if(target===activeTile)continue;
    timers.set(target,setTimeout(()=>{
     if(target===activeTile)return;
     target.classList.add('present');soon(target,1050)
    },95+(i++%4)*120))
   }
  },{threshold:[.66]})
 }
 for(const t of tiles){
  observer?.observe(t);
  t.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){activate(t);angle(t,e)}},{signal});
  t.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&t!==activeTile)activate(t);angle(t,e)},{signal});
  t.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&!t.matches(':focus-visible'))leave(t)},{signal});
  t.addEventListener('focus',()=>{if(t.matches(':focus-visible'))activate(t)},{signal});
  t.addEventListener('blur',()=>leave(t),{signal});
  t.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='touch')return;
   blockTap=null;held={t,when:performance.now()};activate(t)
  },{signal,passive:true});
  t.addEventListener('pointerup',e=>{
   if(e.pointerType!=='touch'||held?.t!==t)return;
   if(performance.now()-held.when>330)blockTap=t;
   held=null;soon(t,750)
  },{signal});
  t.addEventListener('pointercancel',()=>{held=null;soon(t,430)},{signal});
  t.addEventListener('contextmenu',e=>{if(held?.t===t)e.preventDefault()},{signal});
  t.addEventListener('click',e=>{
   if(blockTap===t&&e.detail){e.preventDefault();e.stopPropagation();blockTap=null}
  },{signal})
 }
 disposeShowcase=()=>{
  events.abort();observer?.disconnect();cancelAnimationFrame(raf);stopMovie();
  for(const id of timers.values())clearTimeout(id);
  disposeShowcase=()=>{}
 }
}
