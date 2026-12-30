// Shared by the front page, product view and renderer.
let openedAs=1,speechOn=false,disposePreview=()=>{};
const mood={coffee:'清晨小憩',vinyl:'沉醉',cherry:'心动',drive:'自由自在',nails:'悠闲自得',sundae:'满心欢喜',music:'沉浸',book:'专注',flowers:'晴朗',plant:'小小得意',pop:'俏皮',mint:'放松'};
const moodEn={coffee:'Morning Pause',vinyl:'Lost in Sound',cherry:'Butterflies',drive:'Open Road',nails:'Unbothered',sundae:'Pure Joy',music:'Immersed',book:'Page Turner',flowers:'Sunlit',plant:'Proud Leaf',pop:'Playful',mint:'Mellow'};
// Speech is opt-in for all 4 Pop & Bubble illustrations.
const phrases={coffee:'先喝咖啡，再聊。',cherry:'喂，是心动吗？',drive:'风正好，别减速。',vinyl:'先听完 A 面。',nails:'晚点回，指甲还没干。'};
const phrasesEn={coffee:'First sip,\nthen talk.',cherry:'Hello?\nIs this love?',drive:'Good wind,\ndon’t slow down.',vinyl:'Let Side A\nplay out.',nails:'Text you later,\nnails drying.'};
const quote=w=>((typeof fpIsEn==='function'&&fpIsEn())?phrasesEn:phrases)[w?.id]||'';
function drawSpeech(c,w,h,line,m,withClock=false){
 const wide=m===1,a=wide?.171*w:.339*w,b=wide?.127*h:.078*h;
 c.save();c.translate(w*(wide?.77:.513),h*(wide?.326:withClock?.824:.155));c.rotate(-.048);
 c.beginPath();
 if(wide){
   c.ellipse(0,0,a,b,0,Math.PI*.82,Math.PI*2.69);
   c.lineTo(-a*.95,b*1.43)
 }else{
   c.ellipse(0,0,a,b,0,Math.PI*.5,Math.PI*2.39);
   c.lineTo(a*.24,b*1.4)
 }
 c.closePath();c.fillStyle='#fffaf0';c.strokeStyle='#191516';c.lineWidth=a*.015;c.lineJoin='round';
 c.shadowOffsetX=a*.016;c.shadowOffsetY=a*.021;c.shadowColor='#161214';c.fill();c.shadowColor='transparent';c.stroke();
 c.fillStyle='#191419';c.textAlign='center';c.textBaseline='middle';
 if(line.includes('\n')){
  const [l1,l2]=line.split('\n');
  const sz=Math.min(b*.56,a*.28,2.2*a/Math.max(l1.length,l2.length));
  c.font='italic 900 '+sz+'px -apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue","Arial Black",sans-serif';
  c.fillText(l1,0,-b*.28,1.62*a);
  c.fillText(l2,0,b*.30,1.62*a);
 }else if(line===phrases.coffee){
  c.font='italic 950 '+Math.min(b*.66,a*.36)+'px "PingFang SC","Microsoft YaHei",sans-serif';
  c.fillText('先喝咖啡，',0,-b*.305,1.53*a);
  c.fillText('再聊。',0,b*.32,1.53*a);
 }else{
  c.font='900 '+Math.min(b*.89,1.64*a/line.length)+'px "PingFang SC","Microsoft YaHei",sans-serif';
  c.fillText(line,0,0,1.68*a);
 }
 c.restore()
}
function addSpeech(container,i){
 if(!quote(active))return;
 const c=document.createElement('canvas');c.className='comicText';c.width=i===1?1536:1000;c.height=Math.round(c.width*sizes[i][1]/sizes[i][0]);
 drawSpeech(c.getContext('2d'),c.width,c.height,quote(active),i,overlay==='lock');container.append(c)
}
function clockText(styleKey=lockStyle){
 const now=new Date(),num=n=>String(n).padStart(2,'0');
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 const baseDate=isEn
  ?`${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][now.getDay()]}, ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][now.getMonth()]} ${now.getDate()}`
  :`${now.getMonth()+1}月${now.getDate()}日 星期${'日一二三四五六'[now.getDay()]}`;
 const dateLine=styleKey==='minimal'?(baseDate+(isEn?' · 23° Clear':' · 晴 23°')):baseDate;
 return `<small>${dateLine}</small><b>${num(now.getHours())}:${num(now.getMinutes())}</b>`
}
setInterval(()=>{if(!document.hidden){
 const time=timeOfDay();
 $$('.glassClock b').forEach(el=>{if(el.textContent!==time)el.textContent=time});
 $$('.miniTime').forEach(el=>{if(el.textContent!==time)el.textContent=time})
}},10000)
const thumbnail=(w,m)=>imageFor(w,m).replace('assets/','thumbs/');
function device(w,m,look='plain',video=false,lazy=false,small=false,real=fullUI,priority=false){
 const face=faceUI(m,look,real,w);
 const guarded=!small&&!video&&page==='detail'&&!access(w);
 const imgSrc=guarded?thumbnail(w,m):(small?thumbnail(w,m):imageFor(w,m));
 const rawAttr=guarded?` data-raw-src="${imageFor(w,m)}"`:'';
 const prioAttr=priority&&!lazy?' fetchpriority="high"':'';
 return `<div class="device shell ${modeKeys[m]}" data-shape="${m}" style="--x:${w.pos[m]}%;--hue:${w.hue}" aria-hidden="true">${housing(m)}<div class="screen${guarded?' fpWmPending':''}">${video?`<video src="${w.video}" autoplay muted playsinline loop></video>`:`<img draggable="false" decoding="async" loading="${lazy?'lazy':'eager'}"${prioAttr} src="${imgSrc}"${rawAttr} alt="">`}${m===0?'<span class="lens"></span>':'<span class="crease"></span>'}${face}</div></div>`
}
function panel(w,intro=false){
 const shapeNames=fpIsEn()?(intro?['Folded','Wide','Tall']:['Cover','Wide','Tall']):(intro?['合起','横屏','竖屏']:['外屏','展开横屏','展开竖屏']);
 const forms=`<div class="choice shapes" role="group" aria-label="${fpT('屏幕形态','Screen form')}">${modes.map((n,i)=>`<button data-mode="${i}" aria-label="${fpModeLabel(i)}" title="${fpModeLabel(i)}">${shapeNames[i]}</button>`).join('')}</div>`;
 const looks=`<div class="choice looksGroup" role="group" aria-label="${fpT('屏幕内容','Screen overlay')}"><button data-look="plain">${fpT('壁纸','Art')}</button><button data-look="lock">${fpT('锁屏','Lock')}</button><button data-look="apps">${fpT('主屏幕','Home')}</button></div>`;
 const speech=quote(w)?`<button data-do="bubble" class="speech" role="switch" aria-label="${fpT('对白气泡','Speech bubble')}"><span>Aa</span>${fpT('对白气泡','Bubble')}<i></i></button>`:'';
 const fold=`<div class="sliderBar"><button type="button" class="fpFoldPlay" data-do="playFold" title="${fpT('点击演示 3D 折叠开合','Animate 3D fold')}">${icon('fold',15)}<span>${fpT('开合','Fold')}</span></button><input id="fold" type="range" value="100" min="0" max="100" aria-label="${fpT('开合角度','Fold angle')}"></div>`;
 const loupeCue=intro?'':`<div class="fpLoupeCue" aria-hidden="true">${icon('morezoom',14)}<span class="cueDesktop">${fpT('悬停画面看细节','Hover to inspect 5K detail')}</span><span class="cueTouch">${fpT('长按画面看细节','Hold to inspect detail')}</span></div>`;
 return `<div class="demoPanel ${intro?'spotlight':'productPanel'}" style="--glow:${w.hue};--art:url('${w.src}')">
 <div class="scene"></div>${loupeCue}
 ${intro?`<a class="featureName" href="#wall-${w.id}" data-tile="${w.id}"><strong>${fpWorkTitle(w)}</strong><span>${fpCatLabel(w.cat)}</span></a>
 <div class="controlRow primaryChoices introPrimary">${forms}${looks}</div>
 <div class="controlRow introSecondary">${speech}${fold}</div>
 <div class="faceOptions introFaceOptions" role="group" aria-label="${fpT('图标与锁屏外观','Icon & lock style')}" hidden></div>`:
 `<div class="controlRow primaryChoices">${forms}${looks}</div>
 <div class="controlRow adjustRow">${speech}${fold}<button data-do="zoom" class="closer">${icon('morezoom',18)}${fpT('放大','Zoom')}<span>${fpT('查看','')}</span></button></div>
 <div class="faceOptions" role="group" aria-label="${fpT('图标与锁屏外观','Icon & lock style')}" hidden></div>
 <small class="tip"><span>${fpT('悬停查看细节，滚动调节倍率，点击查看大图','Hover to inspect, scroll to zoom, click for lightbox')}</span><span>${fpT('长按查看细节，轻点查看大图','Hold to inspect detail, tap for full screen')}</span></small>`}</div>`
}
function section(title,items,url,label,sub=false){
 if(!items.length)return '';
 const moodMap=(typeof fpIsEn==='function'&&fpIsEn())?moodEn:mood;
 return `<section class="shelf"><h2>${title}</h2><div class="grid" data-layout="duo">${items.map((v,i)=>card(v,i+6,'duo',sub==='复古波普'&&page==='detail'?moodMap[v.id]:'')).join('')}</div>
 ${label?`<a class="seeMore" href="${url}" ${sub?'data-filter="'+sub+'"':''}><span>${label}</span>${icon('arrow',19)}</a>`:''}</section>`
}
function difference(){
 const w=work('cherry');
 return `<section class="difference"><div><h2>${fpT('展开后，人物还在画面里吗？','Still in frame when you unfold?')}</h2>
 <p>${fpT('拖动分隔线，比较竖图直接铺满横屏和单独设计的横屏构图。','Drag the divider to compare a stretched portrait crop against our bespoke wide composition.')}</p>
 <a href="#studio" class="seeMore"><span>${fpT('试试你自己的照片','Try with your own photo')}</span>${icon('arrow',19)}</a></div>
 <div class="splitStage"><div class="splitImage"><img src="${w.src}" alt="${fpT('按展开横屏单独绘制的画面','Bespoke unfolded landscape art')}" loading="lazy"><img class="source" src="${imageFor(w,0)}" alt="${fpT('竖屏图片铺满横屏的效果','Stretched portrait crop')}" loading="lazy"><span class="grip">${icon('left',16)}${icon('right',16)}</span>
 <input type="range" aria-label="${fpT('普通取景和横屏构图对比','Compare stretched portrait vs bespoke landscape')}" min="0" max="100" value="45"></div><div><span>${fpT('竖图铺满','Stretched Crop')}</span><span>${fpT('横屏构图','Bespoke Wide')}</span></div></div></section>`
}
function fpUnfoldStoryHTML(w){
 const isEn=fpIsEn();
 const steps=isEn?[
  ['01','FILE 01 · 1398 × 2034','Folded Cover, Framed Intimately.','A dedicated vertical composition drawn specifically for single-hand use when closed. Subjects sit naturally below the Lock Screen clock instead of feeling cropped from a wide image.',['Clock-Safe Headroom','Single-Hand Focal Balance']],
  ['02','FILE 02 · 2670 × 1878','Unfolded Wide, Horizon Unlocked.','As the hinge opens 180°, the hidden world beyond the arch expands across the full inner display. Architecture, faces, and horizon lines stay clear of the central crease.',['Crease-Free Subject Zone','Panoramic Dual-Leaf Continuity']],
  ['03','FILE 03 · 1878 × 2670','Turned 90° Upright, Exact Same Scale.','Rotate the exact same unfolded display 90° upright for reading or pair it with an iPad. A third tailored vertical canvas gives widgets and your 4-icon Dock effortless breathing room.',['1:1 Physical Open Scale','Widget & 4-Icon Dock Harmony']]
 ]:[
  ['01','FILE 01 · 外屏 · 1398 × 2034','合起外屏，独立成章。','专为折叠合起态单手握持单独绘制的竖幅框景，绝非从横图生硬裁切。视觉重心自然避让顶部原生锁屏时钟，点亮瞬间视线直达焦点。',['原生锁屏时钟留白','单手握持黄金视点']],
  ['02','FILE 02 · 展开横屏 · 2670 × 1878','翻开内屏，天地洞开。','随着铰链 180° 展平，原本藏在画框之外的海岸与叙事完整铺满双倍宽屏。人物、建筑与焦点均精准避开中央垂直折痕。',['中缝折痕零割裂','双叶全景光影连贯']],
  ['03','FILE 03 · 展开竖屏 · 1878 × 2670','同机旋转 90°，从容承托桌面。','将同一块展开大屏原地旋转 90° 竖置阅读，或同步设于 iPad 桌面时，等尺寸的第三幅竖向构图让小组件与四图标 Dock 井然有序。',['与展开横屏 1:1 等尺寸','桌面小组件呼吸留白']]
 ];
 const picks=['portal','inkmist','ramen','cat'].map(work).filter(Boolean);
 return `<section class="fpUnfoldStory" id="fpUnfoldStory" style="--storyHue:${w.hue}">
  <div class="fpStoryGrid">
   <div class="fpStoryScrollCol">
    <div class="fpStoryIntroHead">
     <span class="fpKicker">${fpT('TRIO ARCHITECTURE · 三屏同源构图系统','TRIO ARCHITECTURE · 3 BESPOKE FILES')}</span>
     <h2>${fpT('随手往下滑，看同一幅画如何经历三次蜕变。','Scroll down to watch one artwork transform three ways.')}</h2>
    </div>
    <div class="fpStoryCardList">
     ${steps.map(([num,spec,heading,body,tags],idx)=>`<article class="fpStoryStepCard${idx===0?' isCurrent':''}" data-story-idx="${idx}">
      <div class="fpStepTop">
       <span class="fpStepNum">${num}</span>
       <span class="fpStorySpecPill">${spec}</span>
      </div>
      <h3>${heading}</h3>
      <p>${body}</p>
      <div class="fpStepTags">${tags.map(t=>`<span>${icon('check',13)}${t}</span>`).join('')}</div>
     </article>`).join('')}
    </div>
   </div>
   <div class="fpStoryStickyCol">
    <div class="fpStoryStageBox">
     <div class="fpStoryStageHead">
      <div class="fpStoryWorkPills" role="group" aria-label="${fpT('切换演示壁纸','Switch demo artwork')}">
       ${picks.map(p=>`<button type="button" data-story-work="${p.id}" aria-pressed="${p.id===w.id}"><i style="background:${p.hue}"></i><span>${fpWorkTitle(p)}</span></button>`).join('')}
      </div>
     </div>
     <div class="fpStoryAura" aria-hidden="true"></div>
     <div class="fpStoryRig" id="fpStoryRig"></div>
     <div class="fpStoryStageFoot">
      <div class="fpStoryStepDots" role="group" aria-label="${fpT('切换三屏阶段','Jump to stage')}">
       ${[0,1,2].map(i=>`<button type="button" data-story-jump="${i}" aria-pressed="${i===0}"><span>0${i+1}</span><em>${(isEn?FP_MODES_EN:modes)[i]}</em></button>`).join('')}
      </div>
      <a class="fpStoryOpenLink" id="fpStoryOpenLink" href="#wall-${w.id}" data-tile="${w.id}"><span>${isEn?`Open "${fpWorkTitle(w)}"`:`查看《${w.name}》详情`}</span>${icon('arrow',15)}</a>
     </div>
    </div>
   </div>
  </div>
 </section>`;
}

let fpDisposeStory=()=>{};
function fpMountUnfoldStory(initialWork){
 fpDisposeStory();
 const sectionEl=$('#fpUnfoldStory'),rig=$('#fpStoryRig');
 if(!sectionEl||!rig)return;
 let curWork=initialWork,curStep=0,rafId=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');

 function buildRig(w){
  if(typeof fpSyncBestIcon==='function')fpSyncBestIcon(w);
  const band=Array.from({length:11},(_,i)=>`<i class="slab" style="--step:${(i+1)/12}"></i>`).join('');
  // Exact 1:1 physical equivalence:
  // Wide open device is (--openW x --openH). Tall open device is (--openH x --openW).
  // Pre-rotating Tall by +90deg inside the turntable makes its silhouette match Wide 100%,
  // so when the turntable rotates -90deg, the chassis physically turns upright at identical scale!
  rig.innerHTML=`
   <div class="fpStoryTurntable" id="fpStoryTurntable">
    <div class="hinged fpStoryHinge outside" id="fpStoryHinge">
     <div class="half rear">${device(w,1,'plain',false,false,false,true)}</div>
     <div class="half flap">${band}<i class="railEdge"></i><div class="front">${device(w,1,'plain',false,false,false,true)}</div><div class="back">${device(w,0,'lock',false,false,false,true)}</div></div>
    </div>
    <div class="fpStoryTallLayer" id="fpStoryTallLayer">${device(w,2,'apps',false,false,false,true)}</div>
   </div>`;
  fpEnhanceImageLoading(rig);
 }

 function applyProgress(rawP){
  const p=Math.max(0,Math.min(1,rawP));
  const stage=p<0.33?0:p<0.68?1:2;
  if(stage!==curStep){
   curStep=stage;
   $$('.fpStoryStepCard',sectionEl).forEach((el,i)=>el.classList.toggle('isCurrent',i===stage));
   $$('[data-story-jump]',sectionEl).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)));
  }
  const hinge=$('#fpStoryHinge',rig),table=$('#fpStoryTurntable',rig),tallLayer=$('#fpStoryTallLayer',rig);
  if(!hinge||!table||!tallLayer)return;

  if(reduced.matches){
   const clos=stage===0?1:0;
   hinge.style.setProperty('--theta',(clos*180)+'deg');
   hinge.style.setProperty('--p',String(clos));
   hinge.style.setProperty('--shift',(clos*25)+'%');
   hinge.style.setProperty('--shade','0');
   hinge.classList.toggle('outside',stage===0);
   hinge.style.opacity=stage===2?'0':'1';
   tallLayer.style.opacity=stage===2?'1':'0';
   tallLayer.style.transform='none';
   table.style.transform='none';
   return;
  }

  // Phase A (0.10 -> 0.46): Unfold 3D hinge from Cover (clos=1) to Open Wide (clos=0)
  const unfoldT=Math.max(0,Math.min(1,(p-0.10)/0.36));
  const unfoldEase=0.5-0.5*Math.cos(unfoldT*Math.PI);
  const clos=1-unfoldEase;
  const radians=Math.PI*clos;

  // Phase B (0.62 -> 0.88): Rotate the exact same unfolded chassis -90deg upright into Tall portrait
  const rotT=Math.max(0,Math.min(1,(p-0.62)/0.26));
  const rotEase=rotT*rotT*(3-2*rotT);

  hinge.style.setProperty('--theta',(clos*180).toFixed(2)+'deg');
  hinge.style.setProperty('--shift',((1-Math.max(0,Math.cos(radians)))*25).toFixed(2)+'%');
  hinge.style.setProperty('--shade',Math.sin(radians).toFixed(3));
  hinge.style.setProperty('--p',clos.toFixed(4));
  hinge.classList.toggle('outside',clos>0.5);

  const tiltDeg=(1-unfoldEase)*-5;
  const rotDeg=-90*rotEase;
  table.style.transform=`rotate(${rotDeg.toFixed(2)}deg) rotateY(${tiltDeg.toFixed(2)}deg)`;

  // Tall layer sits pre-rotated +90deg in turntable space so its outer frame matches Wide 1:1 throughout the turn!
  const tallAlpha=Math.max(0,Math.min(1,(rotEase-0.22)/0.58));
  tallLayer.style.opacity=tallAlpha.toFixed(3);
  tallLayer.style.transform='rotate(90deg)';
  hinge.style.opacity=(1-tallAlpha).toFixed(3);
 }

 function measureScroll(){
  rafId=0;
  const cards=$$('.fpStoryStepCard',sectionEl);
  if(cards.length===3){
   // Drive progress directly from the real scrolling positions of the 3 cards relative to viewport center!
   const mid=window.innerHeight*0.48;
   const c0=cards[0].getBoundingClientRect(),c1=cards[1].getBoundingClientRect(),c2=cards[2].getBoundingClientRect();
   const y0=c0.top+c0.height*0.5,y1=c1.top+c1.height*0.5,y2=c2.top+c2.height*0.5;
   let p=0;
   if(mid<=y0)p=0;
   else if(mid<=y1)p=0.5*(mid-y0)/Math.max(1,y1-y0);
   else if(mid<=y2)p=0.5+0.5*(mid-y1)/Math.max(1,y2-y1);
   else p=1;
   applyProgress(p);
   return;
  }
  const rect=sectionEl.getBoundingClientRect();
  const scrollable=Math.max(1,rect.height-window.innerHeight);
  applyProgress((-rect.top)/scrollable);
 }

 function onScroll(){
  if(!rafId)rafId=requestAnimationFrame(measureScroll);
 }

 $$('[data-story-work]',sectionEl).forEach(btn=>{
  btn.onclick=()=>{
   const next=work(btn.dataset.storyWork);
   if(!next||next===curWork)return;
   curWork=next;
   sectionEl.style.setProperty('--storyHue',curWork.hue);
   $$('[data-story-work]',sectionEl).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storyWork===curWork.id)));
   const link=$('#fpStoryOpenLink',sectionEl);
   if(link){
    link.href='#wall-'+curWork.id;
    link.dataset.tile=curWork.id;
    $('span',link).textContent=fpIsEn()?`Open "${fpWorkTitle(curWork)}"`:`查看《${curWork.name}》详情`;
   }
   buildRig(curWork);
   measureScroll();
  };
 });

 $$('[data-story-jump]',sectionEl).forEach(btn=>{
  btn.onclick=()=>{
   const idx=+btn.dataset.storyJump;
   const targetCard=$$('.fpStoryStepCard',sectionEl)[idx];
   if(targetCard){
    targetCard.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});
   }
  };
 });

 buildRig(curWork);
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',onScroll,{passive:true});
 measureScroll();
 fpDisposeStory=()=>{
  cancelAnimationFrame(rafId);
  window.removeEventListener('scroll',onScroll);
  window.removeEventListener('resize',onScroll);
  fpDisposeStory=()=>{};
 };
}

function showStart(){
 openedAs=1;
 const w=work('portal')||works[0];
 active=w;fpSyncBestIcon(w);detailsMode=0;motion=false;compare=false;overlay='plain';large=false;angle=0;speechOn=Boolean(quote(w));
 const heroBadge=`<div class="fpHeroAtelierBadge"><i></i><span>${fpT('TRIO WALLPAPER ATELIER · 独立三屏数字画廊','BESPOKE TRIO WALLPAPER ATELIER')}</span></div>`;
 const heroH1=fpIsEn()
  ?`<h1>Folded Art.<br><em>Unfolded World.</em></h1>`
  :`<h1>合起是框景，<br>展开<em>见天地</em>。</h1>`;
 const heroSub=fpIsEn()
  ?`<p>${works.length} original Trio editions, each hand-composed in 3 native ratios for iPhone Duo, mainstream foldables, and iPhone + iPad desks.</p>`
  :`<p>${works.length} 款原创三屏独立构图作品，拒绝单张竖图生硬裁切。<br>为 iPhone Duo、大折叠屏与 iPhone + iPad 双持桌面量身定制。</p>`;
 const ratioStrip=`<div class="fpHeroRatioBar" aria-label="${fpT('包含三种原生画幅','3 native aspect ratios included')}">
  <span>${icon('cover',15)}<b>1398×2034</b><em>${fpT('外屏','Cover')}</em></span>
  <span>${icon('wide',15)}<b>2670×1878</b><em>${fpT('横屏','Wide')}</em></span>
  <span>${icon('tall',15)}<b>1878×2670</b><em>${fpT('竖屏','Tall')}</em></span>
 </div>`;
 const factLabels=fpIsEn()
  ?[[works.length,'Original Triads'],[3,'Bespoke Files'],[series.length,'Curated Volumes'],['5K','Lossless Master']]
  :[[works.length,'款精选三屏作品'],[3,'套独立重绘母版'],[series.length,'卷策展主题系列'],['5K','超清无损导出']];
 main.innerHTML=`<section class="launch fpArchHero">
 <div class="manifest">${heroBadge}${heroH1}${heroSub}${ratioStrip}
 <div class="startButtons"><a href="#home" class="btn dark">${fpT('探索壁纸库','Explore Collection')} ${icon('arrow',18)}</a><a href="#studio" class="btn light">${fpT('三屏取景工坊','Trio Studio')}</a></div></div>
 ${panel(w,true)}</section>
 <div class="facts">${factLabels.map(([a,b])=>`<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
 ${fpUnfoldStoryHTML(w)}
 ${fpLifestyleSectionHTML()}
 ${fpDeviceCompatHTML()}
 ${difference()}
 ${section(fpT('光影材质与东方留白','OLED Form & Eastern Minimal'),['inkmist','prism','celadon','obsidian','orbit','basalt'].map(work).filter(Boolean),'#sets',fpT('进入主题策展馆','Enter Curated Monograph'))}
 ${section(fpT('插画叙事与波普对白','Editorial Art & Pop Bubbles'),['cat','ramen','jazz','coffee','cherry','drive'].map(work).filter(Boolean),'#home',fpT('浏览全部 20 款作品','Browse all 20 Trio editions'))}
 <section class="studioPlug"><div><h2>${fpT('用你的照片，做一套专属三屏。','Craft a Trio from your own photo.')}</h2><p>${fpT('分别精调外屏、横屏与竖屏取景并生成三屏机模海报，照片仅在你的设备本地处理。','Frame all three crops and export a showcase poster locally in your browser.')}</p></div><a href="#studio" class="btn dark">${fpT('打开三屏工坊','Open Trio Studio')} ${icon('arrow',18)}</a></section>`;
 const split=$('.splitImage input');
 split.oninput=()=>split.parentNode.style.setProperty('--reveal',split.value+'%');
 mountPreview(true);
 fpMountUnfoldStory(w);
 fpEnhanceImageLoading(main)
}
function relatedItems(w){
 const group=series.find(s=>s.slice(2).includes(w.id));
 const same=works.filter(v=>v.cat===w.cat),collection=same.length>=6?same:group.slice(2).map(work);
 return {name:same.length>=6?w.cat:group[0],collection,index:series.indexOf(group),style:same.length>=6}
}
function bundleButton(){
 const {name,collection,style,index}=relatedItems(active),ready=collection.filter(w=>!access(w));
 const dispName=style?fpCatLabel(active.cat):fpSeriesTitle(index);
 if(!ready.length)return `<button class="collectionOffer" ${style?'data-filter="'+active.cat+'"':'data-collection="'+index+'"'}>${fpIsEn()?`View all ${collection.length} in ${dispName}`:`查看「${name}」全部 ${collection.length} 款`} ${icon('arrow',18)}</button>`;
 const dueTxt=fpIsEn()
  ?'$'+(ready.reduce((s,x)=>s+(x.cents>=900?SHOP_CONFIG.usd.single990:SHOP_CONFIG.usd.single690),0)/100).toFixed(2)
  :money(ready.reduce((total,x)=>total+x.cents,0));
 return `<button class="collectionOffer" data-do="pack">${fpIsEn()?`${dispName} Collection · ${collection.length} sets　${dueTxt}`:`「${name}」全系列 · ${collection.length} 款　${dueTxt}`} ${icon('arrow',18)}</button>
 <button class="packLink" data-do="addPack">${ready.every(v=>bag.includes(v.id))?fpT('查看购物袋中的系列','View collection in bag'):fpT('把系列中未解锁的壁纸加入购物袋','Add locked sets in this collection to bag')}</button>`
}
function openPack(){
 const {name,collection,style,index}=relatedItems(active);
 const dispName=style?fpCatLabel(active.cat):fpSeriesTitle(index);
 const missing=collection.filter(w=>!access(w));
 const dueTxt=fpIsEn()
  ?'$'+(missing.reduce((s,x)=>s+(x.cents>=900?SHOP_CONFIG.usd.single990:SHOP_CONFIG.usd.single690),0)/100).toFixed(2)
  :money(missing.reduce((total,w)=>total+w.cents,0));
 popup('side',`<h2 id="modalTitle">${dispName}</h2><p class="packInfo">${fpIsEn()?`${collection.length} sets total. Free and already-unlocked sets are excluded from the total.`:`共 ${collection.length} 款，按待解锁单款合计，免费和已解锁作品不重复计费。`}</p>
 <div class="packThumbs">${collection.map(w=>`<button data-work="${w.id}"><img src="${thumbnail(w,0)}" style="object-position:${w.pos[0]}% center" alt="${fpWorkTitle(w)}"><span>${fpWorkTitle(w)}</span></button>`).join('')}</div>
 <div class="total">${fpIsEn()?`Locked (${missing.length})`:`待解锁 ${missing.length} 款`}<strong>${dueTxt}</strong></div><button class="btn dark" data-do="addPack">${icon('bag',18)}${fpT('加入购物袋','Add Collection to Bag')}</button>${index>=0?`<button class="btn light" data-do="openSeriesRedeem" data-series-idx="${index}">${icon('key',17)}${fpT('输入系列兑换码','Redeem Collection Code')}</button>`:''}<p class="hint">${fpIsEn()?`Or unlock all ${works.length} sets across the entire site with the All-Access Pass (${fpPassPriceText()}).`:`也可使用全站买断通票（${fpPassPriceText()}）一次解锁全部 ${works.length} 款。`}</p>`)
}
function addPack(){
 for(const w of relatedItems(active).collection)if(!access(w)&&!bag.includes(w.id))bag.push(w.id);
 persist();sync();showMode();showBag()
}
function detailTools(w){
 return `<div class="quickTools"><button data-do="compare" aria-pressed="false">${icon('compare',19)}<span>${fpT('三屏对比','Compare Trio')}</span></button>
 ${w.video?`<button data-look="motion">${icon('live',18)}${fpT('动态预览','Motion')}</button>`:''}
 <button type="button" data-do="sharePoster">${icon('posterShare',18)}<span>${fpT('晒图海报','Share Card')}</span></button>
 <button data-do="guide">${icon('file',18)}${fpT('设置指南','Setup Guide')}</button>
 <button data-fav="${w.id}" aria-pressed="${favorites.includes(w.id)}" aria-label="${fpT('收藏','Save ')}${fpWorkTitle(w)}">${icon('heart',18)}<span>${fpT('收藏','Save')}</span></button></div>`
}
function delivered(w){
 return `<section class="delivered"><h2>${fpT('下载内容','Included Crops')}</h2><div class="formatList">${modes.map((n,i)=>`<button data-demo="${i}"><img src="${thumbnail(w,i)}" alt="" style="object-position:${w.pos[i]}% 50%;aspect-ratio:${sizes[i][0]}/${sizes[i][1]}"><span><strong>${fpModeLabel(i)}</strong><small>${sizes[i].join(' × ')}</small></span>${icon('right',18)}</button>`).join('')}</div><p>${fpT('可分别保存三种独立构图，也可下载一张三屏合图。','Download each crop individually or as a combined Trio sheet.')}${quote(w)?fpT('开启对白后，文字随壁纸一同导出。',' Speech bubble exports cleanly when enabled.'):''}${fpT('时钟和图标仅用于预览，5K 为放大导出尺寸。',' Clock and app icons are preview-only; 5K upscales pixel resolution.')}</p></section>`
}
function showProduct(w){
 const [,orientation,screen,style]=location.hash.split('/');
 const idx=modeKeys.indexOf(orientation);
 fullUI=style==='color'||style==='solid';
 fpSyncBestIcon(w);
 if(FP_ICON_THEMES.includes(style))iconTheme=style;
 active=w;detailsMode=idx<0?1:idx;openedAs=detailsMode||1;
 motion=false;compare=orientation==='compare';overlay=['lock','apps'].includes(screen)?screen:'plain';
 large=false;angle=detailsMode?100:0;speechOn=false;
 const siblings=works.filter(v=>v.cat===w.cat&&v!==w),set=series.find(a=>a.slice(2).includes(w.id)),setIdx=series.indexOf(set),many=siblings.length>=6;
 const relatives=many?siblings.slice(0,6):[...new Set([...siblings,...(set?.slice(2).map(work).filter(Boolean)||[])])].filter(v=>v&&v!==w).slice(0,6);
 const others=[];
 for(const id of ['portal','inkmist','prism','cat','coffee','orbit','celadon','obsidian','ramen','jazz','cherry','sunset']){
  const v=work(id);if(others.length===6)break;if(v&&v!==w&&v.cat!==w.cat&&!relatives.includes(v))others.push(v);
 }
 const catTxt=fpCatLabel(w.cat),sTitle=fpSeriesTitle(setIdx);
 main.innerHTML=`<div class="fpMobileDetailNav">
  <button type="button" data-do="back" class="backHome">${icon('left',16)}<span>${fpT('返回','Back')}</span></button>
  <button type="button" class="fpMobileCat" data-filter="${w.cat}">${catTxt}</button>
  <div class="nextPair"><button class="icon" data-do="prework" aria-label="${fpT('上一款','Previous')}" title="${fpT('上一款 (←)','Previous (←)')}">${icon('left',17)}</button><button class="icon" data-do="nextwork" aria-label="${fpT('下一款','Next')}" title="${fpT('下一款 (→)','Next (→)')}">${icon('right',17)}</button></div>
 </div>
 <section class="detailBody product" style="--glow:${w.hue}">
 ${panel(w)}
 <div class="spec">
 <div class="crumb"><button data-do="back" class="backHome" title="${fpT('返回上一页','Back')}">${icon('left',16)}<span>${fpT('返回','Back')}</span></button><i>/</i><button data-filter="${w.cat}">${catTxt}</button>
 <div class="nextPair"><button class="icon" data-do="prework" aria-label="${fpT('上一款','Previous')}" title="${fpT('上一款 (←)','Previous (←)')}">${icon('left',17)}</button><button class="icon" data-do="nextwork" aria-label="${fpT('下一款','Next')}" title="${fpT('下一款 (→)','Next (→)')}">${icon('right',17)}</button></div></div>
 <div class="nameBlock"><p class="fpEnSub" lang="${fpIsEn()?'zh-CN':'en'}">${fpWorkSub(w)}</p><h1 id="detailHeading" tabindex="-1" class="fpUnifiedTitle">${fpWorkTitle(w)}</h1>
 <p class="edition">${catTxt} · ${fpT('三屏独立构图壁纸','Bespoke Trio Wallpaper')}</p></div>
 <p class="desc">${fpWorkDesc(w)}</p>
 ${quote(w)?`<blockquote>“${quote(w).replace(/\n/g,' ')}”</blockquote>`:''}
 <section class="purchase" aria-label="${fpT('壁纸选项','Download & purchase options')}">
 <div class="priceLine"><strong>${access(w)?(w.cents?fpT('已解锁','Unlocked'):fpT('免费','Free')):fpPriceText(w.cents)}</strong><span>${access(w)?fpT('单张壁纸与三屏合图','Single crops & Trio sheet'):fpT('解锁后即可下载三种构图','Unlock all 3 bespoke crops & 5K')}</span></div>
 <div class="get"></div>
 </section>
 ${fpDeviceCompatHTML(true)}
 ${detailTools(w)}<span class="formatReadout" id="specs" aria-live="polite"></span>
 </div></section>
 ${delivered(w)}
 ${section(many?(fpIsEn()?`More ${catTxt}`:'更多'+w.cat+'壁纸'):(fpIsEn()?`Collection · ${sTitle}`:'同系列 · '+set[0]),relatives,many?'#home':'#series-'+setIdx,many?(fpIsEn()?`View all ${siblings.length+1} ${catTxt} sets`:'查看全部 '+(siblings.length+1)+' 款'+w.cat+'壁纸'):(fpIsEn()?`View all in ${sTitle}`:'查看「'+set[0]+'」全部作品'),many?w.cat:false)}
 ${section(fpT('其他系列','More Collections'),others,'#sets',fpT('浏览全部系列','Browse all collections'))}`;
 mountPreview(false)
}

function mountPreview(intro){
 const slider=$('#fold'),scene=$('.scene');
 if(!intro){attachLens(scene);const img=new Image();img.src=imageFor(active,2)}
 slider.oninput=()=>{
  cancelAnimationFrame(turnId);turnId=0;if(compare||motion)return;
  angle=+slider.value;
  detailsMode=angle===0?0:openedAs;
  setAngle();refreshFormat()
 };
 showMode();
 if(intro&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const first=scene.firstElementChild,prepare=m=>openImg(imageFor(active,m)).then(img=>img.decode?.());
  Promise.all([prepare(0),prepare(1)]).then(()=>{
   setTimeout(()=>{
    if(first?.isConnected&&page==='start'&&angle===0){
     openedAs=1;detailsMode=1;
     animateAngle(2,100,1380);
    }
   },260);
  }).catch(()=>{})
 }
}
function updateSpeech(){
 const toggle=$('[data-do=bubble]');
 if(toggle){toggle.setAttribute('aria-checked',speechOn&&!motion);toggle.disabled=motion}else speechOn=false;
 $$('.scene .comicText').forEach(c=>c.remove());
 if(speechOn&&!motion)document.querySelectorAll('.scene .screen').forEach(el=>addSpeech(el,+el.parentNode.dataset.shape));
 const note=$('.get .hint');
 if(note&&!motion&&access(active))note.textContent=(speechOn?fpT('将含对白气泡。','Includes speech bubble. '):'')+fpT('时钟和图标只用于预览，5K 为放大尺寸。','Clock and icons are preview-only; 5K upscales output resolution.')
}
function setAngle(){
 const scene=$('.scene');if(!scene)return;
 $('#fold').value=angle;scene.classList.remove('inspecting');$('.loupe',scene)?.remove();
 if(compare){
   scene.innerHTML=`<div class="trio">${modes.map((n,i)=>`<button data-mode="${i}" title="${fpT('单独查看','Inspect ')}${fpModeLabel(i)}" aria-label="${fpT('单独查看','Inspect ')}${fpModeLabel(i)}">${device(active,i,overlay)}<span>${fpModeLabel(i)}</span></button>`).join('')}</div>`;
   updateSpeech();fpProtectImages(scene,active);fpEnhanceImageLoading(scene);return
 }
 if(angle===0||angle===100||motion){
  scene.innerHTML=device(active,detailsMode,overlay,motion,false,false,fullUI,page==='start');
  const shell=scene.firstElementChild;shell.removeAttribute('aria-hidden');
  shell.setAttribute('role','button');shell.tabIndex=0;shell.setAttribute('aria-label',page==='start'?fpT('查看'+active.name+'详情','Open '+fpWorkTitle(active)):fpT('查看'+modes[detailsMode]+'大图','Inspect '+fpModeLabel(detailsMode)));
  shell.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();shell.click()}};
  if(page==='start')shell.onclick=()=>enterProduct(active.id);
  updateSpeech();fpProtectImages(scene,active);fpEnhanceImageLoading(scene);return
 }
 const clos=1-angle/100,tall=openedAs===2;
 if(!$('.hinged',scene)){
  const band=Array.from({length:11},(_,i)=>`<i class="slab" style="--step:${(i+1)/12}"></i>`).join('');
  scene.innerHTML=`<div class="hinged ${tall?'uprightHinge':''}"><div class="half rear">${device(active,openedAs,overlay)}</div><div class="half flap">${band}<i class="railEdge"></i><div class="front">${device(active,openedAs,overlay)}</div><div class="back">${device(active,0,overlay)}</div></div></div>`;
  updateSpeech();fpProtectImages(scene,active);fpEnhanceImageLoading(scene)
 }
 const h=$('.hinged',scene);
 const radians=Math.PI*clos;
 const move=Math.min(1,Math.max(0,(clos-.49)/.51));
 const eased=move*move*(3-2*move);
 h.style.setProperty('--uprightTurn',(90*eased)+'deg');
 // Allow space for the long diagonal while turning the partially folded phone.
 h.style.setProperty('--uprightScale',1+.387*eased-.128*Math.sin(Math.PI*eased));
 h.style.setProperty('--theta',clos*180+'deg');
 h.style.setProperty('--shift',(1-Math.max(0,Math.cos(radians)))*25+'%');
 h.style.setProperty('--shade',Math.sin(radians).toFixed(3));
 h.style.setProperty('--p',clos);
 h.classList.toggle('outside',clos>.5)
}
function animateAngle(from,to,ms=580){
 cancelAnimationFrame(turnId);turnId=0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(from-to)<1){angle=to;setAngle();refreshFormat();return}
 let start=null;
 const step=now=>{
  start??=now;const t=Math.min(1,(now-start)/ms);
  angle=t===1?to:from+(to-from)*(.5-.5*Math.cos(t*Math.PI));
  if(t>0)setAngle();if(t<1)turnId=requestAnimationFrame(step);else {turnId=0;refreshFormat()}
 };
 turnId=requestAnimationFrame(step)
}
function switchMode(m){
 const from=angle,previous=detailsMode;
 cancelAnimationFrame(turnId);turnId=0;
 const wasStable=!compare&&!motion,old=wasStable?$('.scene>.device'):null;
 const rotating=old&&previous>0&&m>0&&previous!==m;
 const initial=rotating?{width:old.offsetWidth,height:old.offsetHeight}:null;
 if(m)openedAs=m;else if(previous)openedAs=previous;
 compare=false;motion=false;detailsMode=m;
 angle=m?100:0;
 if(wasStable&&!rotating&&from!==angle){
  $('.scene .hinged')?.remove();
  refreshFormat();animateAngle(from,angle,690)
 }else showMode();
 if(rotating&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const shell=$('.scene>.device'),direction=m===2?-90:90;
  if(!shell?.animate)return;
  const ratio=initial.width/shell.offsetHeight;
  shell.animate([{transform:`rotate(${-direction}deg) scale(${ratio})`},{transform:'rotate(0deg) scale(1)'}],{duration:510,easing:'cubic-bezier(.2,.84,.3,1)'});
  const frame=$('.screen',shell),frozen=old.querySelector('img');
  if(frozen){
   frozen.style.cssText=`position:absolute;width:${initial.width/initial.height*100}%;height:${initial.height/initial.width*100}%;top:50%;left:50%;z-index:8;object-position:${active.pos[previous]}% center;transform:translate(-50%,-50%) rotate(${direction}deg)`;
   frame.append(frozen);frozen.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>frozen.remove()
  }
 }
}
function outputMode(){return detailsMode}
function refreshFormat(){
 const m=outputMode(),single=$('[data-do="single"]');
 if(single&&!single.disabled)single.textContent=(fpIsEn()?'Download ':'下载')+fpModeLabel(m);
 $$('.shapes button').forEach(el=>el.setAttribute('aria-pressed',!compare&&+el.dataset.mode===m));
 $$('[data-look]').forEach(el=>el.setAttribute('aria-pressed',(motion?'motion':overlay)===el.dataset.look));
 $('#fold').disabled=compare||motion;
 const foldPlay=$('.fpFoldPlay');if(foldPlay)foldPlay.disabled=compare||motion;
 appearanceButtons();
 if(page==='start')return;
 const currentRes=(large?bigSizes:sizes)[m].join(' × ');
 $('#specs').textContent=motion?filmSpecs(active):compare?fpT('外屏、展开横屏、展开竖屏','Cover, Wide & Tall'):fpModeLabel(m)+' · '+currentRes;
 const resLabel=$('#fpResReadout');if(resLabel)resLabel.textContent=compare?(large?fpT('三屏 5K 14481 × 5120','Trio 5K 14481 × 5120'):fpT('三屏标准 5754 × 2034','Trio 5754 × 2034')):`${fpModeLabel(m)} · ${currentRes} px`;
 $$('[data-size-pick]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.sizePick==='big')===large));
 $('[data-do=compare]').setAttribute('aria-pressed',compare);
 $('[data-do=compare] span').textContent=compare?fpT('退出对比','Single View'):fpT('三屏对比','Compare Trio');
 $('.demoPanel').classList.toggle('isComparing',compare);
 if($('.quickTools [data-look]'))$('.quickTools [data-look]').lastChild.textContent=motion?fpT('停止播放','Stop Loop'):fpT('动态预览','Motion')
}
function showMode(){
 cancelAnimationFrame(turnId);turnId=0;
 const w=active,ok=access(w);
 $('.scene').innerHTML='';setAngle();
 if(page==='start'){refreshFormat();return}

 $('.get').innerHTML=ok?motion?`<div class="downloadRow"><a class="btn dark" href="assets/${w.id}-live-pack.zip" download="FoldPop_${w.id}_LivePhoto_Pack.zip" data-mp4="${w.id}">${fpT('下载 iOS 实况包 (ZIP)','iOS Live Pack (ZIP)')}</a><a class="btn light" href="${w.video}" download="FoldPop_${w.id}_${fpIsEn()?w.en.replace(/\s+/g,'_'):w.name}.mp4" data-mp4="${w.id}">${fpT('循环 MP4','Loop MP4')}</a></div><p class="hint">${fpT('实况包内含高清封面、循环视频母版与 30 秒转 iPhone 锁屏唤醒实况说明。','ZIP includes HD cover, loop master & 30-second iOS Live Photo setup guide.')}</p>`:`<div class="fpSizeBar"><div class="fpSizeSeg" role="group" aria-label="${fpT('选择导出分辨率','Export resolution')}"><button type="button" data-size-pick="native" aria-pressed="${!large}">${fpT('标准尺寸','Standard')}</button><button type="button" data-size-pick="big" aria-pressed="${large}">${fpT('5K 放大','5K Master')}<i>HD</i></button></div><span id="fpResReadout" class="fpResReadout"></span></div>
 <div class="downloadRow">${compare?'':`<button class="btn dark" data-do="single">${(fpIsEn()?'Download ':'下载')+fpModeLabel(detailsMode)}</button>`}<button class="btn ${compare?'dark':'light'}" data-do="triple">${fpT('下载三屏合图','Trio Sheet')}</button></div>
 <button data-do="adjust" class="studioLink">${icon('tune',17)}${fpT('在三屏工坊调整构图','Fine-tune crop in Trio Studio')}</button><p class="hint">${fpT('手机端点击下载可一键直接存入系统相册；5K 为高清放大尺寸。','Mobile saves directly to Photos; 5K upscales output resolution.')}</p>`:`<div class="downloadRow">${fpCredits>0?`<button data-do="useCredit" class="btn dark">${fpT(`使用额度解锁（剩 ${fpCredits}）`,`Use Credit (${fpCredits} left)`)}</button>`:`<button data-do="buy" class="btn dark">${icon('key',18)}${fpT('兑换码解锁','Unlock with Code')}</button>`}<button data-do="add" class="btn light">${icon('bag',18)}${bag.includes(w.id)?fpT('查看购物袋','View Bag'):fpT('加入购物袋','Add to Bag')}</button></div>
 <button data-do="collect" class="keepButton">${icon('heart',18)}<span>${favorites.includes(w.id)?fpT('已收藏','Saved'):fpT('收藏这款壁纸','Save to Favorites')}</span></button>
 <div class="seriesOffer">${bundleButton()}${!fpHasAllUnlocked()?`<button type="button" class="fpPassLink" data-do="openPass">${icon('spark',15)}${fpT(`全站 ${works.length} 款买断通票　${fpPassPriceText()}（立省 ${fpSaveTotalText()}）`,`All-Access ${works.length} Sets · ${fpPassPriceText()} (Save ${fpSaveTotalText()})`)}</button>`:''}</div>
 ${fpTrustRowHTML()}`;
 $('.priceLine span').textContent=ok?fpT('单张壁纸与三屏合图','Single crops & Trio sheet'):fpT('解锁后即可下载三种构图','Unlock all 3 bespoke crops & 5K');
 $('.purchase').classList.toggle('sample',!ok);
 refreshFormat();
 if(speechOn&&!motion&&ok)$('.get .hint').textContent=fpT('将含对白气泡。时钟和图标只用于预览，5K 为放大尺寸。','Includes speech bubble. Clock and icons are preview-only.')
}

function attachLens(scene){
 let power=2.4,glass=null,held=0,suppress=0,pressX=0,pressY=0;
 const screen=()=>$('.scene > .device .screen');
 function hide(){clearTimeout(held);held=0;glass?.remove();glass=null;scene.classList.remove('inspecting')}
 const inspect=(x,y,touch=false)=>{
  const el=screen();if(!el||motion||compare)return hide();
  const img=$('img',el),r=el.getBoundingClientRect(),b=scene.getBoundingClientRect();
  if(x<r.left||x>r.right||y<r.top||y>r.bottom)return hide();
  if(!glass?.isConnected){
    glass=document.createElement('canvas');glass.className='loupe';glass.setAttribute('aria-hidden','true');
    glass.width=glass.height=660;scene.append(glass);scene.classList.add('inspecting');
    scene.parentElement?.querySelector('.fpLoupeCue')?.classList.add('isDismissed')
  }
  const radius=glass.offsetWidth/2,g=glass.getContext('2d');
  const centerX=Math.min(b.width-radius+14,Math.max(radius-14,x-b.left));
  const centerY=y-b.top-(touch?radius*.95:0);
  glass.style.left=centerX+'px';glass.style.top=Math.max(0,Math.min(b.height-radius*.38,centerY))+'px';
  const a=660/(radius*2)*power;
  g.setTransform(a,0,0,a,330-(x-r.left)*a,330-(y-r.top)*a);
  g.clearRect(0,0,r.width,r.height);
  if(img.naturalWidth){
   const rect=crop(img,[r.width,r.height],{x:active.pos[detailsMode],y:50,z:1});
   g.drawImage(img,...rect,0,0,r.width,r.height);
   const quoteCanvas=$('.comicText',el);
   if(quoteCanvas)g.drawImage(quoteCanvas,0,0,r.width,r.height)
  }
 };
 scene.onpointermove=e=>{
  if(e.pointerType==='touch'){
   if(glass?.isConnected){inspect(e.clientX,e.clientY,true);suppress=Date.now()+600}
   else if(Math.hypot(e.clientX-pressX,e.clientY-pressY)>9)hide()
  }else inspect(e.clientX,e.clientY)
 };
 scene.onpointerdown=e=>{
  if(e.pointerType!=='touch'||!screen()?.contains(e.target))return;
  pressX=e.clientX;pressY=e.clientY;suppress=0;
  held=setTimeout(()=>{inspect(pressX,pressY,true);suppress=Date.now()+800},300)
 };
 scene.onpointerleave=scene.onpointercancel=hide;
 scene.onpointerup=e=>{if(e.pointerType==='touch'){if(glass)suppress=Date.now()+600;hide()}};
 scene.addEventListener('wheel',e=>{
  if(!glass?.isConnected||e.ctrlKey||Math.abs(e.deltaY)<.1)return;
  const next=Math.min(5.5,Math.max(1.4,power-Math.sign(e.deltaY)*.23));if(next===power)return;
  power=next;e.preventDefault();inspect(e.clientX,e.clientY)
 },{passive:false});
 scene.oncontextmenu=e=>{if(held||glass)e.preventDefault()};
 scene.onclick=e=>{if(!compare&&Date.now()>suppress&&e.target.closest('.device')){hide();zoomDetail()}};
 window.addEventListener('scroll',hide,{passive:true});
 disposePreview=()=>{hide();window.removeEventListener('scroll',hide);disposePreview=()=>{}}
}
function zoomDetail(){
 const w=active,locked=!access(w);
 const art=i=>{
  const raw=imageFor(w,i),initSrc=locked?thumbnail(w,i):raw,rawAttr=locked?` data-raw-src="${raw}"`:'';
  return `<div class="zoomCanvas ${modeKeys[i]}${locked?' fpWmPending':''}" style="--hue:${w.hue}"><img draggable="false" src="${initSrc}"${rawAttr} style="object-position:${w.pos[i]}% 50%" alt="${fpWorkTitle(w)} · ${fpModeLabel(i)}">${faceUI(i,overlay,fullUI,w)}</div>`;
 };
 const body=compare?`<div class="zoomAll">${modes.map((n,i)=>`<div class="zoomImage" style="aspect-ratio:${sizes[i][0]}/${sizes[i][1]}">${art(i)}</div>`).join('')}</div>`:motion?`<video src="${w.video}" autoplay loop muted controls playsinline></video>`:`<button class="zoomImage" aria-label="${fpT('点击放大或还原','Click to zoom or reset')}" style="--ratio:${sizes[detailsMode][0]/sizes[detailsMode][1]}">${art(detailsMode)}</button>`;
 popup('zoomBox',`<h2 id="modalTitle">${fpWorkTitle(w)} · ${compare?fpT('三屏对比','Compare Trio'):fpModeLabel(detailsMode)}${locked?fpT(' · 预览样图',' · Preview'):''}</h2><div class="zoomStage">${body}</div>`);
 if(locked)fpProtectImages(modal,w);
 fpEnhanceImageLoading(modal);
 if(speechOn&&!motion)$$('.zoomCanvas').forEach((box,i)=>addSpeech(box,compare?i:detailsMode));
 const z=$('button.zoomImage');
 if(!z)return;
 const tray=document.createElement('div');tray.className='magnifyTools';
 tray.innerHTML=`<button aria-label="${fpT('缩小','Zoom out')}">−</button><button aria-label="${fpT('还原大小','Reset zoom')}">100%</button><button aria-label="${fpT('放大一级','Zoom in')}">+</button>`;
 $('.zoomStage').after(tray);
 const [less,reset,more]=tray.children,points=new Map();
 if(overlay!=='plain'){
  const hideUI=document.createElement('button');hideUI.className='showOverlay';
  hideUI.textContent=fpT('隐藏界面','Hide UI');hideUI.setAttribute('aria-pressed','true');
  hideUI.onclick=()=>{const hidden=z.classList.toggle('artOnly');hideUI.textContent=hidden?fpT('显示界面','Show UI'):fpT('隐藏界面','Hide UI');hideUI.setAttribute('aria-pressed',!hidden)};
  tray.append(hideUI)
 }
 let scale=1,x=0,y=0,drag=false,origin=null,previous=null;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function repaint(){
  const limitX=z.clientWidth*(scale-1)/2,limitY=z.clientHeight*(scale-1)/2;
  x=clamp(x,-limitX,limitX);y=clamp(y,-limitY,limitY);
  z.style.setProperty('--zoomMove',`translate3d(${x}px,${y}px,0) scale(${scale})`);
  z.classList.toggle('zoomed',scale>1.001);
  reset.textContent=Math.round(100*scale)+'%';less.disabled=scale<=1;more.disabled=scale>=6
 }
 const focus=(value,point={x:0,y:0})=>{
  value=clamp(value,1,6);x=point.x-(point.x-x)*value/scale;y=point.y-(point.y-y)*value/scale;scale=value;repaint()
 };
 const track=e=>{
   const r=z.getBoundingClientRect();return{x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}
 };
 const centroid=()=>{
  const [a,b]=points.values();return !b?a:{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
 };
 z.onpointerdown=e=>{
  if(e.button!==0)return;
  points.set(e.pointerId,track(e));z.setPointerCapture(e.pointerId);
  z.classList.add('moving');if(points.size===1){drag=false;origin=centroid()}else drag=true;
  previous=centroid()
 };
 z.onpointermove=e=>{
  if(!points.has(e.pointerId))return;
  points.set(e.pointerId,track(e));const now=centroid();
  if(Math.hypot(now.x-origin.x,now.y-origin.y)>4)drag=true;
  x+=now.x-previous.x;y+=now.y-previous.y;
  if(previous.d&&now.d)focus(scale*now.d/previous.d,now);else repaint();previous=now
 };
 z.onpointerup=z.onpointercancel=e=>{
  points.delete(e.pointerId);previous=centroid();
  if(!points.size)z.classList.remove('moving')
 };
 z.onclick=e=>{if(!drag||!e.detail)focus(scale>1?1:2.5,e.detail?track(e):undefined)};
 z.addEventListener('wheel',e=>{e.preventDefault();focus(scale*Math.exp(-e.deltaY*.0026),track(e))},{passive:false});
 more.onclick=()=>focus(scale+0.5);less.onclick=()=>focus(scale-.5);reset.onclick=()=>focus(1);
 z.onkeydown=e=>{if(['+','=','-','0'].includes(e.key)){e.preventDefault();focus(e.key==='0'?1:scale+(e.key==='-'?-.5:.5))}};
 repaint()
}
