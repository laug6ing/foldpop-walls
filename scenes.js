// Editorial Lookbook Collections (#sets) and Setup Guide (#guide) with custom popover dropdowns.
let disposeScenes=()=>{};

function fpDropdownHTML({id,iconName='',value,items,label}){
 const found=items.find(([v])=>String(v)===String(value))||items[0];
 return `<div class="fpDropdown" data-dd="${id}">
  <button type="button" class="fpDropBtn" aria-haspopup="listbox" aria-expanded="false" aria-label="${label}">
   ${iconName?icon(iconName,16):''}<span class="fpDropLabel">${found[1]}</span>${icon('down',13)}
  </button>
  <div class="fpDropMenu" role="listbox" aria-label="${label}" hidden>
   ${items.map(([val,txt])=>`<button type="button" class="fpDropOption" role="option" data-dd-val="${val}" aria-selected="${String(val)===String(value)}"><span>${txt}</span>${icon('check',15)}</button>`).join('')}
  </div>
 </div>`;
}

const fpCuratorNotesZh=[
 '当屏幕从掌心翻开，建筑门廊与天地海平线在同一道光轴上延展。',
 '取宋画的留白与青瓷的温润，让密集的桌面图标与时间重新获得呼吸。',
 '以精密光学折射与哑光暗钛曲面，释放高对比度屏幕的深邃景深。',
 '木刻刀痕、黄昏海岸灯火与黑胶酒馆，把有温度的故事装进折叠日常。',
 '致敬黄金年代印刷网点，翻开内屏即可唤醒藏在留白里的俏皮对白。'
];
const fpCuratorNotesEn=[
 'Architectural thresholds and orbital horizons that expand seamlessly along a single axis of light.',
 'Song-inspired negative space and celadon glaze crafted to give dense home screens room to breathe.',
 'Optical glass caustics and matte titanium sculpture calibrated for deep display contrast.',
 'Tactile woodblock grain, twilight coastal diners, and warm midnight vinyl narratives.',
 'Crisp vintage halftone dots that reveal playful comic speech bubbles the moment you unfold.'
];

function fpRenderMonographStage(w,withLock=false){
 if(typeof fpSyncBestIcon==='function')fpSyncBestIcon(w);
 const look=withLock?'lock':'plain';
 return `<div class="fpMonoStageDevices">
  <div class="fpMonoWide">${device(w,1,look,false,false,false,true)}</div>
  <div class="fpMonoCover">${device(w,0,look,false,false,false,true)}</div>
 </div>`;
}

function showSets(){
 const isEn=fpIsEn();
 const navStrip=series.map((s,i)=>{
  const lead=work(s[2]);
  const num=String(i+1).padStart(2,'0');
  return `<button type="button" class="fpIndexTile" data-jump-vol="${i}" style="--volHue:${lead?.hue||'#2447f5'}">
   <span class="fpIndexNum">VOL.${num}</span>
   <strong>${fpSeriesTitle(i)}</strong>
   <i class="fpIndexBar"></i>
  </button>`;
 }).join('');

 const volumes=series.map(([zhTitle,zhDesc,...ids],i)=>{
  const items=ids.map(work).filter(Boolean);
  const lead=items[0];
  const num=String(i+1).padStart(2,'0');
  const note=isEn?fpCuratorNotesEn[i]:fpCuratorNotesZh[i];
  const paletteBar=items.map(w=>`<span style="background:${w.hue}" title="${fpWorkTitle(w)}"></span>`).join('');

  return `<article class="fpMonoVolume${i%2===1?' isReversed':''}" id="fp-vol-${i}" data-vol="${i}" style="--volHue:${lead.hue}">
   <div class="fpMonoEditorial">
    <div class="fpMonoTopMeta">
     <span class="fpMonoVolTag">VOLUME ${num}</span>
     <div class="fpMonoSpectrum" aria-hidden="true">${paletteBar}</div>
    </div>
    <span class="fpMonoWatermark" aria-hidden="true">${num}</span>
    <h2>${fpSeriesTitle(i)}</h2>
    <p class="fpMonoNote">${note}</p>
    <div class="fpMonoFilmstrip" role="group" aria-label="${fpSeriesTitle(i)}">
     ${items.map((w,k)=>`<a class="fpFilmItem${k===0?' isActive':''}" href="#wall-${w.id}" data-tile="${w.id}" data-preview-work="${w.id}" style="--chipHue:${w.hue}">
      <div class="fpFilmThumb"><img src="${thumbnail(w,1)}" alt="${fpWorkTitle(w)}" loading="${i>1?'lazy':'eager'}" decoding="async"></div>
      <div class="fpFilmMeta">
       <strong>${fpWorkTitle(w)}</strong>
       <small>${!w.cents?fpT('免费','Free'):fpPriceText(w.cents)}</small>
      </div>
     </a>`).join('')}
    </div>
    <div class="fpMonoFoot">
     <a class="fpMonoExploreBtn" href="#series-${i}">
      <span>${isEn?`Enter Volume ${num} (${items.length} Triads)`:`进入第 ${num} 卷专场（全部 ${items.length} 款）`}</span>
      ${icon('arrow',17)}
     </a>
    </div>
   </div>
   <div class="fpMonoShowcase">
    <div class="fpMonoStageTop">
     <span class="fpMonoNowLabel">${isEn?'Interactive Stage · Hover artworks to preview':'交互展台 · 悬停左侧画作实时换装'}</span>
     <button type="button" class="fpMonoLockToggle" data-mono-lock="${i}" aria-pressed="false">${icon('lock',13)}<span>${fpT('叠加锁屏','Lock Clock')}</span></button>
    </div>
    <a class="fpMonoStageLink" href="#wall-${lead.id}" data-tile="${lead.id}">
     ${fpRenderMonographStage(lead,false)}
    </a>
    <div class="fpMonoStageCaption">
     <div>
      <strong class="fpMonoActiveTitle">${fpWorkTitle(lead)}</strong>
      <span class="fpMonoActiveSub">${isEn?'1398×2034 Cover  +  2670×1878 Inner Wide':`${lead.en} · 外屏 + 展开横屏双构图`}</span>
     </div>
     <span class="fpMonoOpenCue">${fpT('点击查看三屏详情','Inspect Trio')} ${icon('arrow',14)}</span>
    </div>
   </div>
  </article>`;
 }).join('');

 main.innerHTML=`<section class="fpScene fpMonographPage">
  <header class="fpMonoMasthead">
   <div class="fpMonoMastLeft">
    <span class="fpKicker">${fpT('CURATED MONOGRAPH · 折派数字壁纸画刊','CURATED MONOGRAPH · 5 VOLUMES')}</span>
    <h1>${fpT('主题策展集','Curated Volumes')}</h1>
    <p>${fpT('五卷围绕「折叠与展开」创作的视觉母题。移动光标掠过每卷画作，即可在右侧双屏展台上实时预览真机成色。','Five thematic volumes composed for foldable space. Glide across any edition to preview its dual-screen presence live on stage.')}</p>
   </div>
   <div class="fpMonoMastRight">
    <div class="fpMonoSpecBox">
     <div><strong>05</strong><span>${fpT('策展分卷','Volumes')}</span></div>
     <div><strong>20</strong><span>${fpT('原创三屏套装','Trio Editions')}</span></div>
     <div><strong>5K</strong><span>${fpT('无损母版','Master Files')}</span></div>
    </div>
   </div>
  </header>
  <nav class="fpMonoIndexBar" aria-label="${fpT('五卷索引','Volume index')}">${navStrip}</nav>
  <div class="fpMonoVolumes">${volumes}</div>
 </section>`;

 $$('[data-jump-vol]',main).forEach(btn=>{
  btn.onclick=()=>{
   const target=$('#fp-vol-'+btn.dataset.jumpVol);
   if(target)target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  };
 });

 $$('.fpMonoVolume',main).forEach(volEl=>{
  let currentWork=work(series[+volEl.dataset.vol][2]);
  let showLock=false;
  const stageLink=$('.fpMonoStageLink',volEl);
  const titleEl=$('.fpMonoActiveTitle',volEl);
  const subEl=$('.fpMonoActiveSub',volEl);
  const lockBtn=$('.fpMonoLockToggle',volEl);

  function updateStage(w){
   if(!w)return;
   currentWork=w;
   volEl.style.setProperty('--volHue',w.hue);
   stageLink.href='#wall-'+w.id;
   stageLink.dataset.tile=w.id;
   stageLink.innerHTML=fpRenderMonographStage(w,showLock);
   titleEl.textContent=fpWorkTitle(w);
   subEl.textContent=isEn?'1398×2034 Cover  +  2670×1878 Inner Wide':`${w.en} · 外屏 + 展开横屏双构图`;
   $$('.fpFilmItem',volEl).forEach(a=>a.classList.toggle('isActive',a.dataset.previewWork===w.id));
   fpEnhanceImageLoading(stageLink);
  }

  $$('.fpFilmItem',volEl).forEach(chip=>{
   chip.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='touch')updateStage(work(chip.dataset.previewWork));
   });
   chip.addEventListener('focus',()=>updateStage(work(chip.dataset.previewWork)));
  });

  if(lockBtn){
   lockBtn.onclick=()=>{
    showLock=!showLock;
    lockBtn.setAttribute('aria-pressed',String(showLock));
    updateStage(currentWork);
   };
  }
 });

 fpEnhanceImageLoading(main);
 sync();
}

function filmSpecs(){return ''}
function showMotion(){go('home')}

Object.assign(symbols,{
 saveFile:'<path d="M12 2v13m-5-5 5 5 5-5M3 14v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4"/>'
});

const guideSamples=['orbit','train','sunset','cherry'];
const guideProcess=[
 ['把壁纸保存到「照片」','手机端点击下载后，可直接点「一键存入手机相册 -> 存储图像」或长按预览图直存系统相册；桌面端下载后可通过隔空投送发至手机。'],
 ['添加新墙纸','打开「设置」，轻点「墙纸」，再点「添加新墙纸」。选择「照片」，找到刚才保存的那张图。'],
 ['搭配原生锁屏字体','双指微调取景，点击顶部时间即可切换苹果原生的衬线体、粗黑海报体或液态玻璃字，颜色与壁纸主色呼应更出彩。'],
 ['自定义主屏幕图标','轻点「设为墙纸组合」后，长按桌面空白处点击左上角「编辑 -> 自定义」，即可按页面推荐切换浅色、深色、透明或色调图标。']
];
const guideAnswers=[
 ['外屏、横屏和竖屏能自动换三张图吗？','三种构图对应三个独立取景画幅。iOS 可以为锁屏和主屏幕分别选图，也可在 iPhone 与 iPad 上搭配同款竖屏与宽屏构图。日常使用建议下载单屏图，合图用于对照或手动裁切。','https://support.apple.com/zh-cn/guide/iphone/iph3d267104/ios','查阅《iPhone 使用手册》'],
 ['怎样把桌面图标调成推荐的透明或色调模式？','长按 iPhone 主屏幕空白处进入编辑模式，轻点左上角「编辑 -> 自定义」，即可在底部面板选择「浅色」「深色」「透明」或吸取壁纸主色的「色调」外观。','#home','去壁纸库预览四态图标'],
 ['选标准尺寸，还是 5K 放大？','日常直接设墙纸，标准尺寸已精准对齐原生像素；需要在平板大屏二次放大局部裁切时，可选择 5K 放大导出。','#studio','在三屏工坊微调构图'],
 ['怎样快速切换几套壁纸组合？','可在系统设置中添加多组墙纸。点亮锁定屏幕后长按空白处打开墙纸图库，左右轻扫即可一键切换不同心情主题。','https://support.apple.com/zh-cn/102440','查看 Apple 支持说明']
];
const guideProcessEn=[
 ['Save wallpaper to Photos','On mobile, tap Download and choose "Save Directly to Photos -> Save Image" or press and hold the preview image. On desktop, AirDrop the downloaded file to your phone.'],
 ['Add a new wallpaper','Open Settings, tap Wallpaper, then tap Add New Wallpaper. Choose Photos and pick the image you just saved.'],
 ['Style the native Lock clock','Tap the clock frame in iOS Wallpaper setup to switch among Apple’s Serif, Heavy Poster, Thin, or Liquid Glass typefaces matching our Best preset.'],
 ['Match your Home icon mode','Tap Set as Wallpaper Pair, then long-press your Home Screen -> Edit -> Customize to pick Light, Dark, Clear, or Tinted icons.']
];
const guideAnswersEn=[
 ['Can outer, wide, and tall crops switch automatically?','Each crop is composed for a specific aspect ratio. iOS lets you assign separate images to Lock Screen and Home Screen, or pair coordinated crops across iPhone and iPad.','https://support.apple.com/guide/iphone/iph3d267104/ios','Read iPhone User Guide'],
 ['How do I apply the recommended Clear or Tinted icon mode?','Press and hold an empty area on your Home Screen, tap Edit in the top-left corner, then choose Customize to switch among Light, Dark, Clear (Liquid Glass), and Tinted modes.','#home','Preview 4 Icon Modes'],
 ['Should I choose Standard or 5K Master?','Standard matches native display pixels cleanly. Pick 5K Master when you want extra resolution headroom for tighter cropping or large tablets.','#studio','Open Trio Studio'],
 ['How do I switch between multiple wallpaper sets quickly?','Add several wallpaper pairs in Settings. Wake your iPhone, press and hold on the Lock Screen to open the gallery, and swipe left or right to switch themes in one tap.','https://support.apple.com/102440','Apple Support']
];
function examplePhone(w,n,m){
 if(!n)return device(w,m,'plain',false,false,false,true);
 const miniature=(look)=>`<div class="howMini"><img src="${thumbnail(w,0)}" style="object-position:${w.pos[0]}% center" alt="">${faceUI(0,look,true,w)}</div>`;
 const inside=n===1?`<div class="howPaper">${topbarUI(false)}<div class="howNav"><i>${icon('left')}</i>${fpT('墙纸','Wallpaper')}</div>
 <div class="howItem">${fpT('当前墙纸','CURRENT')}</div><div class="howPair">${miniature('lock')}${miniature('apps')}</div><div class="howBtns"><span>${fpT('自定义','Customize')}</span><span>${fpT('自定义','Customize')}</span></div>
 <div class="howAdd">${icon('plus',16)} ${fpT('添加新墙纸','Add New Wallpaper')}</div></div>`:
 n===2?`<img src="${imageFor(w,0)}" style="object-position:${w.pos[0]}% center" alt="">${faceUI(0,'lock',true,w)}<div class="howTop"><span>${fpT('取消','Cancel')}</span><span>${fpT('添加','Add')}</span></div><div class="howCrop">${fpT('轻点时间切换字体','Tap Clock to Style')}</div>`:
 `<div class="howEnd" style="--preview:url(${thumbnail(w,0)})"><div class="howPair">${miniature('lock')}${miniature('apps')}</div><div class="howChoices"><b>${fpT('设为墙纸组合','Set as Wallpaper Pair')}</b><span>${fpT('自定义主屏幕','Customize Home Screen')}</span></div></div>`;
 return `<div class="device shell cover howDevice howDevice${n}" data-shape="0" aria-hidden="true">${housing(0)}<div class="screen">${inside}<i class="lens"></i></div></div>`
}
function showGuide(){
 const [,from,form]=location.hash.split('/'),art=work(from);
 const custom=art&&access(art);
 const choices=custom?[from,...guideSamples.filter(id=>id!==from)].slice(0,4):guideSamples;
 let w=work(choices[0]),pick=custom?Math.max(0,modeKeys.indexOf(form)):0,step=0;
 const stepsData=fpIsEn()?guideProcessEn:guideProcess;
 const faqData=fpIsEn()?guideAnswersEn:guideAnswers;
 const modeList=fpIsEn()?FP_MODES_EN:modes;
 const pickDropdown=fpDropdownHTML({
  id:'guideCrop',
  value:String(pick),
  items:modeList.map((m,idx)=>[String(idx),m]),
  label:fpT('选择样图构图','Choose sample crop')
 });
 main.innerHTML=`<article class="manual fpScene">
 <section class="manualHero">
   <div class="howIntro"><p>${fpT('iPhone Duo 设置指南','iPhone Duo Setup Guide')}</p><h1>${fpT('一张壁纸，三种视野。','One wallpaper, three views.')}</h1></div>
   <div class="howLineup"></div>
   <div class="howChooser" role="group" aria-label="${fpT('更换示例壁纸','Switch sample wallpaper')}">${choices.map(work).map(s=>`<button data-sample="${s.id}" aria-label="${fpT('预览','Preview ')}${fpWorkTitle(s)}" title="${fpWorkTitle(s)}"><img src="${thumbnail(s,1)}" alt=""></button>`).join('')}</div>
   <button type="button" class="howStart">${fpT('查看设置步骤','See setup steps')} ${icon('down',16)}</button>
 </section>
 <section class="howWalk" id="howWalk" aria-labelledby="howTitle">
   <div class="howWords"><h2 id="howTitle" tabindex="-1">${fpT('在 iPhone 上设置墙纸','Set wallpaper on iPhone')}</h2>
    <div class="howList">${stepsData.map(([title,body],i)=>`<div class="howStep">
     <h3><button aria-expanded="false" aria-controls="howBody${i}" data-step="${i}"><span>${i+1}</span>${title}${icon('down',18)}</button></h3>
     <div class="howCopy" id="howBody${i}" hidden><p>${body}</p>
      ${!i?`<div class="howTry">${pickDropdown}<button id="howSave" class="btn">${icon('saveFile',17)}${fpT('下载样图','Get Sample')}</button></div>`:''}
     </div></div>`).join('')}</div>
   </div>
   <figure class="howDemo"><div id="howDevice"></div><figcaption><button aria-label="${fpT('上一步','Previous step')}" data-walk="-1">${icon('left',18)}</button><span aria-live="polite"></span><button aria-label="${fpT('下一步','Next step')}" data-walk="1">${icon('right',18)}</button></figcaption></figure>
 </section>
 <section class="howFAQ"><h2>${fpT('常见问题','FAQ')}</h2>${faqData.map(([q,a,url,link])=>`<details><summary>${q}${icon('down',21)}</summary><p>${a}</p><a href="${url}" ${url.startsWith('https:')?'target="_blank" rel="noopener"':''}>${link}</a></details>`).join('')}</section>
 </article>`;
 function illustrate(){
  $('#howDevice').innerHTML=examplePhone(w,step,pick);
  const stepCaptions=fpIsEn()?[null,'Settings · Wallpaper','Lock Screen Font & Color','Wallpaper Pair']:[null,'设置 · 墙纸','锁屏字体与色彩','墙纸组合'];
  $('.howDemo figcaption span').textContent=step?stepCaptions[step]+(fpIsEn()?'':'示意'):fpWorkTitle(w)+' · '+modeList[pick];
  $$('[data-walk]').forEach(b=>b.disabled=step+Number(b.dataset.walk)<0||step+Number(b.dataset.walk)>=stepsData.length);
 }
 function showStep(i){
  step=i;
  $$('[data-step]').forEach((b,k)=>{
   b.setAttribute('aria-expanded',i===k);
   $('#howBody'+k).hidden=i!==k
  });illustrate()
 }
 function sample(wall){
  w=wall;
  if(typeof fpSyncBestIcon==='function')fpSyncBestIcon(w);
  $('.manual').style.setProperty('--sample',w.hue);
  const lineup=$('.howLineup');
  lineup.innerHTML=['lock','plain','apps'].map((look,i)=>`<figure>${device(w,i,look,false,false,false,true)}<figcaption>${modeList[i]}</figcaption></figure>`).join('');
  fpSetupMobileTrio(lineup,modeList,1);
  fpEnhanceImageLoading(lineup);
  $$('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sample===w.id));
  illustrate()
 }
 $('.howStart').onclick=()=>{
  const into=$('#howWalk');
  $('#howTitle').focus({preventScroll:true});
  into.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
 };
 main.dataset.onGuideCrop='';
 window.fpOnGuideCropChange=val=>{pick=+val;illustrate()};
 $('#howSave').onclick=e=>download(e.currentTarget,fitFrames(w),pick,false,w);
 $$('[data-step]').forEach((b,i)=>b.onclick=()=>showStep(i));
 $$('[data-walk]').forEach(b=>b.onclick=()=>showStep(step+Number(b.dataset.walk)));
 $$('[data-sample]').forEach(b=>b.onclick=()=>sample(work(b.dataset.sample)));
 sample(w);showStep(0);
}
