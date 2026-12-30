// The stage uses the production shell and normalized image coordinates.
// Clock, app icons and guides live outside the exported frame data.
const studio6={look:'plain',guides:false,all:true,solo:null,scope:'all',big:false,urls:new Set()};
function showStudio(){
 const state=studio6;
 const samples=['sunset','cherry','train','orbit','ramen','dunes','metal'].map(work).filter(w=>w&&!w.cents);
 const shortShapes=fpIsEn()?['Cover','Wide','Tall']:['外屏','横屏','竖屏'];
 const shapes=modes.map((name,i)=>`<button type="button" data-edit="${i}" aria-label="${fpT('选择','Select ')}${fpModeLabel(i)}">${icon(modeKeys[i],17)}${shortShapes[i]}</button>`).join('');
 const glyph=path=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="${path}"/></svg>`;
 const guide=glyph('M8 3v18M16 3v18M3 8h18M3 16h18');
 const undo=glyph('M9 5 4 10l5 5M4 10h9c4.7 0 7 2.7 7 7v2');
 const btn=(id,title,svg)=>`<button id="${id}" aria-label="${title}" title="${title}" class="s6Tool">${svg}</button>`;
 const stage=modes.map((name,i)=>`<div class="s6Cell" data-index="${i}">
   <div class="device shell ${modeKeys[i]}" data-shape="${i}" tabindex="0" aria-label="${fpT('拖动调整'+name+'，方向键移动，加减键缩放','Drag to frame '+fpModeLabel(i)+', arrow keys to nudge, +/- to zoom')}" role="button">
    ${housing(i)}<div class="screen"><img alt="" draggable="false">${i===0?'<span class="lens"></span>':'<span class="crease"></span>'}
    ${faceUI(i,'lock',true)}${faceUI(i,'apps',true)}<i class="s6Lines"></i></div>
   </div><button data-edit="${i}">${fpModeLabel(i)}</button></div>`).join('');
 const segment=(key,options)=>options.map(([id,name])=>`<button data-s6-${key}="${id}">${name}</button>`).join('');
 main.innerHTML=`<section class="s6Root">
  <div class="s6Head"><h1>${fpT('三屏工坊','Trio Studio')}</h1><div class="s6Actions">
   ${lastDraft?`<button class="s6Back" data-do="restore">${icon('reset',16)}${fpT('恢复上次构图','Restore Draft')}</button>`:''}
   <label class="s6Sync"><input id="apply" type="checkbox"${state.all?' checked':''}><i></i>${fpT('换图同步三屏','Sync all 3 screens')}</label>
   <input type="file" id="upload" hidden accept="image/jpeg,image/png,image/webp,image/avif">
   <button id="uploadBtn">${icon('upload',18)}${fpT('导入照片','Import Photo')}</button>
  </div></div>
  <div class="s6Station">
   <section class="s6Stage" aria-label="${fpT('壁纸构图预览','Wallpaper framing stage')}">
    <div class="s6Tools">
     <div class="s6History">${btn('s6Undo',fpT('撤销','Undo'),undo)}${btn('s6Redo',fpT('重做','Redo'),undo)}</div>
     <div class="s6Seg s6Views" role="group" aria-label="${fpT('预览内容','Preview overlay')}">${segment('view',[['plain',fpT('壁纸','Art')],['lock',fpT('锁屏','Lock')],['apps',fpT('主屏幕','Home')]])}</div>
     <div class="s6Assist">${btn('s6Grid',fpT('取景线与折痕','Grid & crease'),guide)}${btn('s6Focus',fpT('单屏精调','Solo focus'),icon('zoom',18))}</div>
    </div>
    <div class="s6Mat">${stage}</div>
    <div class="s6Note"><span id="s6Help">${fpT('拖动画面调整取景','Drag image to frame')}</span></div>
    <div class="s6Film">
     <div class="s6FilmLabel">${fpT('试用样图','Samples')}</div>
     <div class="s6Samples">${samples.map(w=>`<button data-s6-art="${w.id}" title="${fpWorkTitle(w)}" aria-label="${fpT('换用','Try ')}${fpWorkTitle(w)}"><img src="${thumbnail(w,1)}" alt="" draggable="false"></button>`).join('')}</div>
    </div>
   </section>
   <aside class="s6Inspector" aria-label="${fpT('调整并导出','Adjust & export')}">
    <div class="s6Line"><h2>${fpT('调整构图','Adjust Crop')}</h2><button id="resetCrop" aria-label="${fpT('重置当前取景','Reset current crop')}">${icon('reset',15)}${fpT('重置','Reset')}</button></div>
    <div class="s6Seg s6Modes" role="group" aria-label="${fpT('编辑屏幕','Target screen')}">${shapes}</div>
    <div class="s6Magnify"><label for="zoom">${fpT('缩放','Zoom')}</label><output id="val" for="zoom"></output></div>
    <div class="s6Slider">
     ${btn('s6Minus',fpT('缩小','Zoom out'),glyph('M4 12h16'))}<input type="range" id="zoom" min="100" max="300" step="1" aria-label="${fpT('调整缩放比例','Zoom scale')}">${btn('s6Plus',fpT('放大','Zoom in'),icon('plus',18))}
    </div>
    <div class="s6Rule"></div>
    <div class="s6Line"><h2>${fpT('导出设置','Export')}</h2><a href="#guide">${icon('file',15)}${fpT('设置指南','Setup Guide')}</a></div>
    <div class="s6Setting"><span>${fpT('范围','Scope')}</span><div class="s6Seg" role="group" aria-label="${fpT('导出范围','Export scope')}">${segment('scope',[['one',fpT('当前单屏','Current')],['all',fpT('三屏合图','Trio Sheet')]])}</div></div>
    <div class="s6Setting"><span>${fpT('尺寸','Quality')}</span><div class="s6Seg" role="group" aria-label="${fpT('导出尺寸','Export size')}">${segment('size',[['standard',fpT('标准','Standard')],['big',fpT('5K 放大','5K Master')]])}</div></div>
    <div id="pixel" aria-live="polite"></div>
    <button id="saveStudio" class="btn dark">${icon('saveFile',18)}${fpT('导出壁纸','Export Wallpaper')}</button>
    <button type="button" id="shareStudioPoster" class="fpStudioPosterBtn">${icon('posterShare',17)}${fpT('生成三屏晒图海报','Create Trio Share Poster')}</button>
   </aside>
  </div>
  <p class="s6Foot">${icon('lock',15)}<span>${fpT('照片仅在本机处理。5K 导出的清晰度取决于原图。','Photos stay local on your device. 5K clarity depends on your source photo.')}</span></p>
 </section>`;
 const root=$('.s6Root'),stageBox=$('.s6Stage'),input=$('#upload'),zoom=$('#zoom');
 const past=[],future=[],copy=()=>({frames:frames.map(f=>({...f})),editing});
 const collect=()=>{
  const keep=new Set([frames,lastDraft,...past.map(s=>s.frames),...future.map(s=>s.frames)].flat().filter(Boolean).map(f=>f.src));
  for(const u of state.urls)if(!keep.has(u)){URL.revokeObjectURL(u);state.urls.delete(u)}
  $('#s6Undo').disabled=!past.length;$('#s6Redo').disabled=!future.length
 };
 const checkpoint=()=>{past.push(copy());if(past.length>12)past.shift();future.length=0;collect()};
 const travel=(from,to)=>{
  if(!from.length)return;
  to.push(copy());const previous=from.pop();frames=previous.frames;editing=previous.editing;refreshEditor();collect()
 };
 $('#s6Undo').onclick=()=>travel(past,future);$('#s6Redo').onclick=()=>travel(future,past);
 $('#apply').onchange=e=>{state.all=e.target.checked;refreshEditor()};
 let request=0;
 const replace=(factory,i,all)=>{
  request++;
  checkpoint();frames=frames.map((f,j)=>all||j===i?factory(j):f);refreshEditor();collect()
 };
 for(const b of $$('[data-s6-art]',root))b.onclick=()=>{
  const w=work(b.dataset.s6Art);if(!w)return;
  if(typeof fpSyncBestIcon==='function')fpSyncBestIcon(w);
  $$('.s6Cell',root).forEach((cell,idx)=>{
   const oldHome=$('.phoneUI.onHome',cell);
   if(oldHome)oldHome.outerHTML=faceUI(idx,'apps',true,w);
  });
  const preset=fitFrames(w);replace(i=>preset[i],editing,state.all)
 };
 $('#uploadBtn').onclick=()=>input.click();
 async function loadFile(file){
  if(!file)return;
  if(!['image/png','image/jpeg','image/webp','image/avif'].includes(file.type)){toast(fpT('请选择 JPG、PNG、WebP 或 AVIF 图片','Please choose a JPG, PNG, WebP, or AVIF image'));return}
  const url=URL.createObjectURL(file),i=editing,all=state.all,ticket=++request;
  try{await openImg(url)}catch(e){URL.revokeObjectURL(url);if(root.isConnected)toast(e.message);return}
  if(!root.isConnected||ticket!==request){URL.revokeObjectURL(url);return}
  replace(()=>frame(url),i,all);state.urls.add(url)
 }
 input.onchange=()=>{loadFile(input.files[0]);input.value=''};
 stageBox.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();stageBox.classList.add('s6Drop')}};
 stageBox.ondragleave=e=>{if(!stageBox.contains(e.relatedTarget))stageBox.classList.remove('s6Drop')};
 stageBox.ondrop=e=>{e.preventDefault();stageBox.classList.remove('s6Drop');loadFile(e.dataTransfer.files[0])};
 for(const b of $$('[data-s6-view]',root))b.onclick=()=>{state.look=b.dataset.s6View;refreshEditor()};
 for(const b of $$('[data-s6-scope]',root))b.onclick=()=>{state.scope=b.dataset.s6Scope;refreshEditor()};
 for(const b of $$('[data-s6-size]',root))b.onclick=()=>{state.big=b.dataset.s6Size==='big';refreshEditor()};
 $('#s6Grid').onclick=()=>{state.guides=!state.guides;refreshEditor()};
 $('#s6Focus').onclick=()=>{state.solo=!stageBox.classList.contains('s6Solo');refreshEditor()};
 const clamp=(v,a=0,b=100)=>Math.min(b,Math.max(a,v));
 const setZ=z=>{frames[editing].z=clamp(Math.round(z*100),100,300)/100;refreshEditor()};
 $('#s6Minus').onclick=()=>{checkpoint();setZ(frames[editing].z-.1)};
 $('#s6Plus').onclick=()=>{checkpoint();setZ(frames[editing].z+.1)};
 $('#resetCrop').onclick=()=>{checkpoint();frames[editing]=frame(frames[editing].src);refreshEditor()};
 let sliding=false;
 zoom.oninput=()=>{if(!sliding)checkpoint();sliding=true;setZ(+zoom.value/100)};
 zoom.onchange=()=>{sliding=false};
 $$('.s6Mat .device').forEach((shell,i)=>{
  const box=$('.screen',shell),img=$('img',box),fingers=new Map();
  let ref,changed=false;
  function begin(){
   const [a,b]=[...fingers.values()];
   ref={frame:{...frames[i]},x:a.x,y:a.y,d:b?Math.hypot(b.x-a.x,b.y-a.y):0}
  }
  shell.onpointerdown=e=>{
   if(e.button!==0||fingers.size>=2)return;
   editing=i;refreshEditor();shell.setPointerCapture(e.pointerId);
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});begin()
  };
  shell.onpointermove=e=>{
   if(!fingers.has(e.pointerId)||editing!==i)return;
   const [px,py]=[e.clientX-ref.x,e.clientY-ref.y];
   if(!changed&&Math.hypot(px,py)<2)return;
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const [a,b]=[...fingers.values()];
   const rw=img.getBoundingClientRect().width-box.getBoundingClientRect().width,rh=img.getBoundingClientRect().height-box.getBoundingClientRect().height;
   if(b&&ref.d>0){
    if(!changed){changed=true;checkpoint()}
    setZ(ref.frame.z*Math.hypot(b.x-a.x,b.y-a.y)/ref.d);return
   }
   const x=rw>1?clamp(ref.frame.x-100*px/rw):frames[i].x,y=rh>1?clamp(ref.frame.y-100*py/rh):frames[i].y;
   if(x===frames[i].x&&y===frames[i].y)return;
   if(!changed){changed=true;checkpoint()}
   Object.assign(frames[i],{x,y});updateCrop(box,i)
  };
  shell.onlostpointercapture=shell.onpointercancel=shell.onpointerup=e=>{
   if(!fingers.delete(e.pointerId))return;
   if(fingers.size)begin();else changed=false
  };
  shell.onkeydown=e=>{
   if(![' ','Enter','+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();editing=i;
   if(['Enter',' '].includes(e.key)){refreshEditor();return}
   if(!e.repeat)checkpoint();
   if(['+','=','-'].includes(e.key)){setZ(frames[i].z+(e.key==='-'?-.05:.05));return}
   const key=/Left|Right/.test(e.key)?'x':'y',delta=(/Left|Up/.test(e.key)?1:-1)*(e.shiftKey?10:2);
   frames[i][key]=clamp(frames[i][key]+delta);refreshEditor()
  }
 });
 $('#saveStudio').onclick=e=>download(e.currentTarget,frames,state.scope==='all'?3:editing,state.big);
 $('#shareStudioPoster').onclick=()=>fpOpenSharePosterModal(frames,null);
 collect();refreshEditor()
}
function updateCrop(box,i){
 const img=$('img',box),f=frames[i];if(!img.naturalWidth)return;
 const [w,h]=sizes[i],r=Math.max(w/img.naturalWidth,h/img.naturalHeight)*f.z;
 const width=100*img.naturalWidth*r/w,height=100*img.naturalHeight*r/h;
 Object.assign(img.style,{width:width+'%',height:height+'%',left:(100-width)*f.x/100+'%',top:(100-height)*f.y/100+'%'})
}
function refreshEditor(){
 const stage=$('.s6Stage');if(!stage)return;
 const state=studio6,solo=state.solo??matchMedia('(max-width:600px)').matches;
 stage.classList.toggle('s6Solo',solo);stage.classList.toggle('s6Guided',state.guides);stage.dataset.preview=state.look;
 $('#s6Grid').setAttribute('aria-pressed',state.guides);
 const focus=$('#s6Focus'),command=solo?fpT('三屏对照','Trio view'):fpT('单屏精调','Solo focus');
 focus.setAttribute('aria-label',command);focus.title=command;focus.innerHTML=icon(solo?'compare':'zoom',19);
 $$('.s6Cell',stage).forEach((cell,i)=>{
  const shell=$('.device',cell),box=$('.screen',cell),img=$('img',box),src=frames[i].src;
  cell.classList.toggle('s6Current',editing===i);shell.setAttribute('aria-pressed',editing===i);
  if(img.getAttribute('src')!==src){img.onload=()=>{if(cell.isConnected)updateCrop(box,i)};img.src=src}
  updateCrop(box,i)
 });
 const root=$('.s6Root'),press=(sel,fn)=>$$(sel,root).forEach(b=>b.setAttribute('aria-pressed',fn(b)));
 press('[data-edit]',b=>+b.dataset.edit===editing);
 press('[data-s6-view]',b=>b.dataset.s6View===state.look);
 press('[data-s6-art]',b=>imageFor(work(b.dataset.s6Art),editing)===frames[editing].src);
 press('[data-s6-size]',b=>(b.dataset.s6Size==='big')===state.big);
 press('[data-s6-scope]',b=>b.dataset.s6Scope===state.scope);
 const pct=Math.round(frames[editing].z*100);
 $('#zoom').value=pct;$('#zoom').style.setProperty('--s6fill',(pct-100)/2+'%');$('#val').textContent=pct+'%';
 $('#s6Minus').disabled=pct<=100;$('#s6Plus').disabled=pct>=300;
 $('#s6Help').textContent=state.guides||state.look!=='plain'
  ?fpT('时钟、图标和辅助线仅供预览','Clock, icons, and grid lines are preview-only')
  :(matchMedia('(pointer:coarse)').matches?fpT('拖动画面调整取景，双指缩放','Drag to frame, pinch to zoom'):fpT('拖动画面调整取景，使用滑杆缩放','Drag to frame, use slider to zoom'));
 const p=plan(state.scope==='all'?3:editing,state.big);
 $('#pixel').textContent=p.width+' × '+p.height+' px  ·  '+(p.width*p.height>16000000?'PNG':'JPG')
}
