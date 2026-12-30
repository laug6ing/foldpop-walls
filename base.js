const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const symbols={
 morezoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5.5 5.5M7 10.5h7m-3.5-3.5v7"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.6 1.6M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6M18.2 18.2l1.6 1.6"/>',
 moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
 stacked:'<path d="M10 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1"/><rect x="13" y="9.5" width="9" height="11.5" rx="1.8"/>',
 posters:'<rect x="2" y="4" width="8" height="16" rx="1.8"/><rect x="14" y="4" width="8" height="16" rx="1.8"/>',
 zoom:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
 compare:'<rect x="1" y="6" width="5" height="12" rx="1"/><rect x="8" y="7" width="8" height="10" rx="1"/><rect x="18" y="6" width="5" height="12" rx="1"/>',
 tune:'<path d="M3 7h4M11 7h10M3 17h10M17 17h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
 cart:'<path d="M1.7 4h3l2.8 11.8H19L21.5 7H5.6"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.1 16.1 5.2 5.2"/>',
 heart:'<path d="M20 4.9c-2.34-2.32-5.97-1.84-8 1.05C10 3.06 6.32 2.6 4 4.9 1.4 7.5 1.8 11.35 4.15 14L12 21l7.85-7C22.2 11.35 22.6 7.5 20 4.9Z"/>',
 bag:'<path d="M4.15 7.5h15.7l1.1 12a1.7 1.7 0 0 1-1.7 1.85H4.75a1.7 1.7 0 0 1-1.7-1.85zM8 8V6a4 4 0 0 1 8 0v2"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>', down:'<path d="m5.5 9 6.5 6.5L18.5 9"/>',
 left:'<path d="m14.5 5-7 7 7 7"/>',right:'<path d="m9.5 5 7 7-7 7"/>',
 cover:'<rect x="5.5" y="2" width="13" height="20" rx="3"/><path d="M10 19.2h4"/>',
 wide:'<rect x="1.6" y="4.6" width="20.8" height="14.8" rx="3"/><path d="M12 5v14"/>',
 tall:'<rect x="4.6" y="1.6" width="14.8" height="20.8" rx="3"/><path d="M5 12h14"/>',
 fold:'<path d="M2 4.8v13.4l10 3 10-3V4.8L12 7.6zM12 7.6v13.6M5.5 2 12 4l6.5-2"/>',
 eye:'<path d="M1.5 12S5.1 4.8 12 4.8 22.5 12 22.5 12 18.9 19.2 12 19.2 1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3"/>',
 sort:'<path d="M3 6h18M3 12h12M3 18h7"/>',
 check:'<path d="M4 12.3 9.1 17 20 6"/>', plus:'<path d="M4 12h16M12 4v16"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
 upload:'<path d="M4 15v5h16v-5M12 3v12M7 8l5-5 5 5"/>',
 photo:'<rect x="2.3" y="3.7" width="19.4" height="16.6" rx="3"/><circle cx="8.2" cy="9.1" r="2"/><path d="m3 18 5-4 3.8 3 5.3-6 4.2 4"/>',
 spark:'<path d="M10 3C9 10 8 11 2 12c6 1 7 2 8 9 1-7 2-8 8-9-6-1-7-2-8-9ZM19 1v6m-3-3h6"/>',
 live:'<circle cx="12" cy="12" r="9.8" stroke-dasharray="1 3.4"/><circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
 home:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"/>',
 reset:'<path d="M3.3 11a8.8 8.8 0 1 1 2 7M3 4v7h7"/>',
 file:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h5"/>'
};
function icon(key,size=20){return '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+symbols[key]+'</svg>'}
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon,i.classList.contains('icon')?23:18));
const modes=['外屏','展开横屏','展开竖屏'],modeKeys=['cover','wide','tall'],sizes=[[1398,2034],[2670,1878],[1878,2670]],bigSizes=[[3519,5120],[5120,3601],[3601,5120]];

// V2 museum-grade fine-art masters (original v1 files preserved untouched on disk).
const fpV2Masters=new Set(['portal','inkmist','celadon','obsidian','basalt','moonlit','jazz']);
const fpAssetStem=id=>fpV2Masters.has(id)?id+'-v2':id;

// Each curated Trio set carries its tailored Home icon mode (bestIcon) and native iOS Lock Screen clock style (bestLock + lockInk).
const mapWork=([id,name,en,cat,cents,tags,a,b,c,hue,bestIcon,bestLock,lockInk,description])=>({
 id,name,en,cat,cents,tags,
 src:'assets/'+fpAssetStem(id)+'.webp',
 pos:[a,b,c],
 hue,
 bestIcon,
 bestLock,
 lockInk,
 description,
 video:''
});

// 20 curated Trio works across 5 balanced collections (4 works per collection).
const works=[
 // 01 旷野视界 · Aerial & Horizon (Lead flagship: portal)
 ['portal','云门见海','Beyond the Arch','旷野视界',990,'建筑 拱门 大海 落日 微水泥 洞石 暖色 赤陶 蔚蓝 主打',50,50,50,'#c97b5a','clear','serif','cream','合起手机，赤陶微水泥与洞石圆拱门框住一轮海平线落日；展开屏幕，悬崖无边水镜露台豁然洞开，整片暮蓝海岸与碎金波光铺满视野。'],
 ['orbit','地球晨线','Blue Hour','旷野视界',0,'星球 星空 宇宙 日出 蓝色 地球 太空 黑色 摄影',50,50,50,'#237ce7','clear','glass','light','第一缕晨光越过地球弧线，深邃夜空与亮蓝大气层之间翻涌着细腻云海。'],
 ['basalt','黑滩银浪','Basalt Tide','旷野视界',990,'冰岛 黑沙滩 海浪 航拍 自然 极简 冷调',50,50,50,'#5fa4c7','dark','minimal','light','俯瞰北大西洋银白浪花轻抚玄武岩黑沙滩，冷冽海面与深黑海岸形成天然留白。'],
 ['dunes','日落软糖','Apricot Sun','旷野视界',0,'橙色 沙漠 日出 太阳 极简 暖色 几何',16,50,7,'#ffa044','tinted','poster','cream','一轮杏橘落日悬在柔和起伏的沙丘上方，干净的明暗层次为锁屏时间与桌面图标留出充足呼吸感。'],

 // 02 流光材质 · Liquid & Form
 ['prism','蓝调棱镜','Prism Drift','流光材质',990,'蓝色 紫色 玻璃 3D 极简 流体 折射',56,50,29,'#565dff','clear','glass','light','钴蓝色光学玻璃在暗处弯折，边缘透出一层淡紫折射光，曲线从外屏自然延伸至整块展开内屏。'],
 ['obsidian','暗钛流光','Obsidian Fold','流光材质',990,'暗黑 钛金 金属 雕塑 黑色 极简 3D 质感',50,50,50,'#8a99ad','dark','minimal','light','哑光暗钛曲面在微光中层层折叠，拉丝银边勾勒出冷静的建筑轮廓。'],
 ['metal','无界','Infinity','流光材质',0,'丝线 银色 金属 黑白 极简 黑色 线条',43,50,58,'#939ba6','tinted','minimal','light','无数根纤细银丝在纯黑背景中交叠回旋，绕出一个没有起点的莫比乌斯光环。'],
 ['satin','浮光','Lustre','流光材质',690,'丝绸 绯红 玫瑰 极简 线条 流动 珠光',35,50,70,'#fd4784','clear','glass','cream','层叠的绯红丝缎向画面外舒展流动，转折高光处透出细腻的温润珠光。'],

 // 03 东方留白 · Eastern Minimal
 ['inkmist','云岭留白','Misty Peaks','东方留白',990,'水墨 宋式 山水 云雾 留白 宣纸 极简 国风',50,50,50,'#6d8294','light','serif','ink','淡墨远山隐入层层晨雾，温润宣纸肌理之上留出开阔天际，一抹朱砂微印平衡整幅宋式意境。'],
 ['sunset','山河入暮','River at Dusk','东方留白',0,'山水 落日 桂林 红帆 黄昏 国风 日落 晚霞',70,60,60,'#ff813a','tinted','serif','cream','暮色把江面染成碎金，一叶红帆穿行于青黛山影之间，层层远峰向内屏舒展。'],
 ['celadon','天青汝釉','Ru Celadon','东方留白',690,'汝窑 天青 青瓷 玉石 宋代 极简 雅致 青绿',50,50,50,'#7fb5b0','clear','serif','ink','取意宋代天青汝窑釉色，温润如玉的丝滑波纹间隐现细微金丝光影，清雅耐看。'],
 ['moonlit','平湖月影','Moonlit Reed','东方留白',690,'月夜 湖面 倒影 蓝色 极简 静谧 夜景 东方',50,50,50,'#7aa2d4','dark','minimal','light','静夜清辉洒向平湖，远山如黛，碎银般的月影顺着微澜在水面轻轻铺开。'],

 // 04 插画叙事 · Editorial Art
 ['cat','猫有余','Fish Wish','插画叙事',690,'朱红 猫咪 金鱼 版画 插画 东方 灵动 现代',54,50,48,'#ff462d','light','poster','cream','一只黑猫仰头凝望，一尾游鱼轻盈掠过。朱红底色配温润宣纸版画肌理，灵动而克制。'],
 ['ramen','海边食堂','Afterglow Diner','插画叙事',0,'樱花 动画 日式 夏日 粉色 黄昏 日落 大海 暖光',4,44,13,'#fd9279','clear','serif','cream','樱花初绽的黄昏，海边木屋小店亮起暖橘灯火。合起看门前暖光，展开便能望见整片暮色海岸。'],
 ['jazz','午夜蓝调','Midnight Vinyl','插画叙事',990,'爵士 黑胶 酒吧 夜晚 琥珀 音乐 复古 插画 城市',50,50,50,'#e89b3c','tinted','serif','cream','琥珀色吊灯照亮转动中的黑胶唱盘，落地窗外是静谧深蓝夜色，为桌面注入一曲慵懒爵士。'],
 ['train','夏日来信','Summer Local','插画叙事',0,'蓝天 白云 绿野 火车 动漫 电车 田园 夏天 清新',39,50,51,'#6baffc','light','poster','light','奶油色列车缓缓驶过翠绿稻田。外屏聚焦车头特写，展开后整片湛蓝夏空与云朵豁然开朗。'],

 // 05 复古波普 · Pop & Bubble
 ['coffee','先喝咖啡','First Sip','复古波普',690,'复古 明黄 咖啡 红色 早晨 女生 波普 对白 漫画',50,50,50,'#ffd51c','dark','poster','ink','暖黄半调网点衬着蓝黑卷发，第一口咖啡刚好入口。合起是紧凑人像，展开后右侧留给清晨的第一句对白。'],
 ['cherry','樱桃来电','Cherry Calling','复古波普',0,'波点 粉色 红发 电话 复古 女生 波普 对白 漫画',50,50,50,'#ff79aa','light','poster','ink','樱桃红听筒配柠檬黄翻领，目光轻瞥向右侧。展开内屏，延展出的粉色印刷网点刚好容纳一句俏皮对白。'],
 ['drive','兜风去','Sunday Drive','复古波普',690,'金发 敞篷车 落日橙 女生 夏天 丝巾 墨镜 波普 对白',50,50,50,'#ff8a0e','dark','poster','light','海风越过敞篷挡风玻璃，把蔚蓝丝巾吹成一道利落弧线。开启对白气泡，让自由心情跃然屏上。'],
 ['vinyl','黑胶时分','Side A','复古波普',690,'音乐 女生 复古 橘红 唱片 黑胶 波普 对白',50,50,50,'#ff3b24','dark','poster','cream','把心爱的那张黑胶唱片拥在怀里，暖黄针织与橘红底色之间，黑胶纹路折射出半圈复古弧光。']
].map(mapWork);

// Archived catalog metadata (files remain untouched on disk for zero-loss reversibility & legacy code restore).
const archivedWorks=[
 ['surf','追浪','Break Point','旷野视界',690,'大海 海浪 冲浪',43,50,53,'#13bea9','light','glass','light','从碧色海面上方俯拍，冲浪者刚好切过白浪。'],
 ['sundae','双球冰淇淋','Double Scoop','复古波普',690,'粉色 冰淇淋 薄荷',50,50,50,'#6deba7','light','poster','ink','草莓味叠上香草味。'],
 ['music','单曲循环','On Repeat','复古波普',690,'听歌 蓝色 耳机',50,50,50,'#09cbe5','dark','poster','ink','按住耳机闭上眼睛。'],
 ['nails','等指甲干','Nails Drying','复古波普',690,'粉色 美甲 复古',50,50,50,'#f787b2','light','poster','ink','对着刚涂好的红指甲轻轻吹气。'],
 ['plant','绿意正好','Plant Talk','复古波普',690,'绿植 龟背竹 漫画',50,50,50,'#7bdb9a','dark','poster','ink','牛仔衬衣与龟背竹。'],
 ['flowers','顺路买束花','Flowers for Me','复古波普',0,'花束 雏菊 法棍',50,50,50,'#ffaf8a','light','poster','ink','白色雏菊与午后。'],
 ['book','再读一页','One More Page','复古波普',690,'阅读 书本 眼镜',50,50,50,'#c3a3f9','dark','poster','ink','故事翻到最有趣的一页。'],
 ['rabbit','风里的耳朵','Red Scarf','插画叙事',0,'白兔 红丝巾 蓝色',50,50,50,'#1672df','light','poster','light','白兔竖起长耳朵。'],
 ['fortune','五福相连','Five Blessings','东方留白',0,'红绳 古钱 宣纸',50,50,50,'#daa253','light','serif','ink','朱红绳结穿过五枚花钱。'],
 ['pop','泡泡假日','Bubble Pop','复古波普',690,'墨镜 吹泡泡 黄色',9,50,4,'#ffbc21','dark','poster','ink','柠檬黄底色与红框墨镜。'],
 ['mint','听见薄荷','Mint Stereo','复古波普',690,'薄荷绿 耳机 复古',6,50,1,'#45f8bb','dark','poster','ink','象牙白耳机与薄荷绿。'],
 ['koi','锦鲤成双','Twin Koi','东方留白',990,'锦鲤 金线 水纹',46,50,57,'#ec9749','light','serif','ink','两尾锦鲤在宣纸上游动。'],
 ['snow','雪场显眼包','Snow Club','插画叙事',690,'雪镜 小狗 滑雪',43,50,53,'#f4b638','dark','poster','light','雪山和阳光藏在镜片里。'],
 ['fuji','春山有信','Still Water','旷野视界',690,'樱花 湖水 雪峰',56,50,64,'#dc93c6','clear','serif','light','湖畔樱花与雪峰倒影。'],
 ['neon','雨夜霓虹','Neon Rain','插画叙事',690,'雨夜 街头 霓虹',55,50,49,'#f34989','clear','glass','light','雨夜街面映出流动霓虹。'],
 ['field','青禾入画','Terrace Lines','东方留白',990,'青绿 梯田 白鹤',37,50,60,'#93cf5f','light','serif','light','梯田沿着坡地层层舒展。'],
 ['leaf','一叶清晨','Morning Dew','旷野视界',0,'露珠 蕨叶 森系',70,50,69,'#abd543','clear','glass','light','蕨叶尖悬着露水。']
].map(mapWork);

const curatedOrder=[
 'portal','inkmist','prism','cat','coffee',
 'basalt','celadon','obsidian','jazz','cherry',
 'orbit','sunset','satin','ramen','drive',
 'dunes','moonlit','metal','train','vinyl'
];
works.sort((a,b)=>curatedOrder.indexOf(a.id)-curatedOrder.indexOf(b.id));

const portraitArt=new Set([
 'portal','coffee','cherry','drive','vinyl','obsidian','basalt','inkmist','celadon','moonlit','jazz',
 'fortune','plant','flowers','book','nails','rabbit','sundae','music'
]);
function imageFor(w,m){return m!==1&&portraitArt.has(w.id)?'assets/'+fpAssetStem(w.id)+'-portrait.webp':w.src}
const work=id=>works.find(a=>a.id===id);
const anyWork=id=>work(id)||archivedWorks.find(a=>a.id===id);

const series=[
 ['旷野视界','从悬崖拱门外的落日金海，到近地轨道的第一缕晨光。','portal','orbit','basalt','dunes'],
 ['东方留白','宋式云岭水墨、天青汝窑釉色与平湖清辉，把呼吸感还给屏幕。','inkmist','celadon','sunset','moonlit'],
 ['流光材质','钴蓝光学折射、哑光暗钛雕塑与绯红丝缎的精密明暗。','prism','obsidian','satin','metal'],
 ['插画叙事','朱红木刻版画、海边黄昏灯火与午夜爵士黑胶的叙事温度。','cat','ramen','jazz','train'],
 ['复古波普','经典半调印刷网点与明快撞色，展开内屏即可开启漫画对白。','coffee','cherry','drive','vinyl']
];

const money=n=>n?'¥'+(n/100).toFixed(2).replace(/0$/,''):'免费';
const read=k=>{try{return [...new Set(JSON.parse(localStorage.getItem('zy:v1:'+k)||'[]').filter(work))]}catch{return []}};
const favorites=read('favs'),owned=read('owned'),bag=read('bag').filter(id=>!owned.includes(id)),historyIds=read('saved');
function persist(){try{for(const [key,val] of Object.entries({favs:favorites,owned,bag,saved:historyIds}))localStorage.setItem('zy:v1:'+key,JSON.stringify(val))}catch{}}
function toggle(arr,id){const i=arr.indexOf(id);if(i<0)arr.push(id);else arr.splice(i,1)}
function access(w){return !w.cents||owned.includes(w.id)}
let timeout;
function toast(t){const el=$('#modal[open] .notice')||$('#toast'); el.textContent=t;el.classList.add('vis');clearTimeout(timeout);timeout=setTimeout(()=>el.classList.remove('vis'),2600)}
