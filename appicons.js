/* Self-contained vector artwork for 24 iOS apps + 3 native 2x2 widgets across 4 official icon appearances:
   'light' (classic multicolor), 'dark' (iOS 18 dark graphite), 'clear' (Liquid Glass translucent), 'tinted' (wallpaper hue monochrome). */
const fpAppNamesZh=['日历','照片','相机','时钟','天气','地图','邮件','备忘录','提醒事项','钱包','设置','健康','文件','FaceTime','计算器','播客','语音备忘录','图书','股市','家庭','电话','浏览器','信息','音乐'];
const fpAppNamesEn=['Calendar','Photos','Camera','Clock','Weather','Maps','Mail','Notes','Reminders','Wallet','Settings','Health','Files','FaceTime','Calculator','Podcasts','Voice Memos','Books','Stocks','Home','Phone','Safari','Messages','Music'];
const fpAppName=i=>(typeof fpIsEn==='function'&&fpIsEn()?fpAppNamesEn:fpAppNamesZh)[i];

function fpTintPalette(hex='#565dff'){
  const clean=String(hex||'#565dff').replace('#','');
  const num=parseInt(clean.length===3?clean.split('').map(c=>c+c).join(''):clean,16)||0x565dff;
  let r=(num>>16)&255,g=(num>>8)&255,b=num&255;
  // Ensure luminous legibility against dark charcoal tinted icon bases
  const lum=0.2126*r+0.7152*g+0.0722*b;
  if(lum<135){
    const lift=Math.min(0.62,(155-lum)/220);
    r=Math.round(r+(255-r)*lift);
    g=Math.round(g+(255-g)*lift);
    b=Math.round(b+(255-b)*lift);
  }
  const toHex=(x,y,z)=>'#'+[x,y,z].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  const mid=toHex(r,g,b);
  const hi=toHex(r+(255-r)*0.38,g+(255-g)*0.38,b+(255-b)*0.38);
  const deep=toHex(r*0.72,g*0.72,b*0.72);
  return {hi,mid,deep,rgba:a=>`rgba(${r},${g},${b},${a})`};
}

let fpIconCount=0;
function fpAppIcon(index,theme='light',hue='#565dff'){
  const id='fpGlyph'+(++fpIconCount)+'_', white='#fff', ink='#111114', now=new Date();
  let defs='',drawing='',base=white,rim='';
  const paint=(a,b,x2='0%',y2='100%')=>{
    const key=id+defs.length;
    defs+='<linearGradient id="'+key+'" x1="0%" y1="0%" x2="'+x2+'" y2="'+y2+'"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
    return 'url(#'+key+')';
  };
  const rect=(x,y,w,h,r=0,f=white,op=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'+(op<1?' opacity="'+op+'"':'')+'/>';
  const dot=(x,y,r,f=white,op=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(op<1?' opacity="'+op+'"':'')+'/>';
  const path=(d,f=white,s='none',w=0,op=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"'+(op<1?' opacity="'+op+'"':'')+'/>';
  const line=(d,w=2,c=white,op=1)=>path(d,'none',c,w,op);
  const turn=(n,g)=>'<g transform="rotate('+n+' 30 30)">'+g+'</g>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const txt=(x,y,s,f,v,weight=500)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="middle" font-weight="'+weight+'" fill="'+f+'" font-family="-apple-system,Helvetica Neue,Arial,PingFang SC,sans-serif">'+v+'</text>';

  const isEn=typeof fpIsEn==='function'&&fpIsEn();
  const wk=isEn?['SUN','MON','TUE','WED','THU','FRI','SAT'][now.getDay()]:'星期'+'日一二三四五六'[now.getDay()];

  if(theme==='clear'||theme==='tinted'){
    const isClear=theme==='clear';
    const pal=fpTintPalette(hue);
    base=isClear?paint('rgba(255,255,255,0.24)','rgba(255,255,255,0.08)','100%','100%'):paint('#23252d','#111217');
    const fg=isClear?'rgba(255,255,255,0.95)':paint(pal.hi,pal.mid);
    const fgSolid=isClear?'#ffffff':pal.hi;
    const sub=isClear?'rgba(255,255,255,0.52)':pal.rgba(0.46);
    const faint=isClear?'rgba(255,255,255,0.22)':pal.rgba(0.2);
    const cutout=isClear?'rgba(24,28,38,0.42)':'#15161c';
    rim=isClear
      ?'<rect x=".6" y=".6" width="58.8" height="58.8" rx="13.5" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>'
      :'<rect x=".6" y=".6" width="58.8" height="58.8" rx="13.5" fill="none" stroke="'+pal.rgba(0.24)+'" stroke-width="1.1"/>';

    switch(index){
      case 0:
        drawing=txt(30,16.5,isEn?10.5:11,sub,wk,700)+txt(30,49.5,35,fgSolid,now.getDate(),350);break;
      case 1:
        drawing='<g>'+Array.from({length:8},(_,i)=>turn(i*45,rect(24.2,5.5,11.6,22,5.8,i%2?fg:sub,isClear?0.72:0.82))).join('')+dot(30,30,4.5,fgSolid)+'</g>';break;
      case 2:
        drawing=rect(8,17.5,44,29.5,6,sub)+path('M17 18l3.5-5.5q1.2-1.2 3.8-1.2h11.4q2.6 0 3.8 1.2L43 18Z',sub)+dot(30,32.2,11,fg)+dot(30,32.2,6.2,cutout)+dot(44.5,22.5,2,fgSolid);break;
      case 3:
        drawing=dot(30,30,23.5,faint)+line('M30 6.5A23.5 23.5 0 1 0 30 53.5A23.5 23.5 0 1 0 30 6.5',1.8,sub)+turn(now.getHours()*30+now.getMinutes()*.5,line('M30 30V18',2.6,fgSolid))+turn(now.getMinutes()*6,line('M30 30V11.5',1.9,fgSolid))+dot(30,30,2.4,fgSolid);break;
      case 4:
        drawing=dot(21.5,22,9.5,sub)+path('M19 45a9 9 0 1 1 2-18A11.5 11.5 0 0 1 44 29.5a7.8 7.8 0 1 1 0 15.5Z',fg);break;
      case 5:
        drawing=dot(30,30,22,faint)+line('M12 38L48 20 M21 11L38 49',2.4,sub)+dot(30,30,13.5,sub)+turn(35,path('M30 18L36 40L30 35.5L24 40Z',fg));break;
      case 6:
        drawing=rect(8.5,15,43,30,5.5,fg)+line('M10 17.5L27.5 32Q30 34 32.5 32L50 17.5',2.2,cutout);break;
      case 7:
        drawing=rect(9,10,42,40,6,faint)+rect(9,10,42,11,5,fg)+repeat(3,i=>rect(14,27+i*7,32,1.8,.9,sub));break;
      case 8:
        drawing=[0,1,2].map(i=>dot(15,16+i*14,4.2,i===0?fgSolid:sub)+rect(24,14.8+i*14,24,2.4,1.2,i===0?fgSolid:sub)).join('');break;
      case 9:
        drawing=rect(9,13,42,34,6,faint)+rect(12,15,36,10,3.5,sub)+path('M9 28H21Q23 28 24.5 31.5C27 37 33 37 35.5 31.5Q37 28 39 28H51V42Q51 47 46 47H14Q9 47 9 42Z',fg);break;
      case 10:
        drawing=dot(30,30,21,faint)+repeat(12,i=>turn(i*30,rect(27.8,7,4.4,7,2,fgSolid)))+dot(30,30,15.5,fg)+dot(30,30,8,cutout);break;
      case 11:
        drawing=path('M30 46C18 37 11 30 11 21.5a10.2 10.2 0 0 1 19-5.2a10.2 10.2 0 0 1 19 5.2C49 30 42 37 30 46Z',fg);break;
      case 12:
        drawing=path('M8 18Q8 13 13 13H24L28.5 17.5H47Q52 17.5 52 22.5V43Q52 47 48 47H12Q8 47 8 43Z',sub)+rect(8,22.5,44,24.5,5,fg);break;
      case 13:
        drawing=rect(8,17,29,26,6,fg)+path('M40 24.5L50 18Q53 16 53 20V40Q53 44 50 42L40 35.5Z',sub);break;
      case 14:
        drawing=rect(12,10,36,40,6,faint)+rect(16,14,28,8,2.8,fg)+repeat(9,i=>dot(19.5+i%3*10.5,28+Math.floor(i/3)*7.8,2.8,i%3===2?fgSolid:sub));break;
      case 15:
        drawing=line('M18 46A18.5 18.5 0 1 1 42 46 M22.5 39A11 11 0 1 1 37.5 39',2.8,sub)+dot(30,26,5,fgSolid)+path('M24.5 37.5C24 31 36 31 35.5 37.5L33.8 49C33 52.5 27 52.5 26.2 49Z',fg);break;
      case 16:
        drawing=[7,13,22,14,29,40,26,16,33,19,11].map((h,i)=>rect(9+i*4,30-h/2,2.4,h,1.2,i===5||i===8?fgSolid:sub)).join('');break;
      case 17:
        drawing=path('M9 15Q20 11 29 18V47Q20 40 9 44Z M51 15Q40 11 31 18V47Q40 40 51 44Z',fg);break;
      case 18:
        drawing=path('M8 43L18 32L26 37L37 21L44 27L52 17V47H8Z',faint)+line('M8 43L18 32L26 37L37 21L44 27L52 17',3,fgSolid)+dot(37,21,3.5,fgSolid);break;
      case 19:
        drawing=path('M8 29L30 10L52 29V48Q52 50 50 50H10Q8 50 8 48Z',sub)+path('M19 33L30 23.5L41 33V50H19Z',fg);break;
      case 20:
        drawing=path('M13 11Q16 9 20 12L25 21Q26 23 23 26L21 28Q24 35 32 39L35 35Q37 33 40 35L49 40Q51 42 49 46Q46 52 38 50C24 47 11 34 9 20Q8 14 13 11Z',fg);break;
      case 21:
        drawing=dot(30,30,23,faint)+line('M30 7A23 23 0 1 0 30 53A23 23 0 1 0 30 7',2,sub)+turn(45,path('M30 9L34.6 30H25.4Z',fgSolid)+path('M30 51L34.6 30H25.4Z',sub));break;
      case 22:
        drawing=path('M15 43C10 40 7 35 7 29A23 19 0 1 1 30 48Q25 48 23 47Q18 51 11 51Q15 47 15 43Z',fg);break;
      case 23:
        drawing=path('M22 17Q22 14 25 14L45 10Q48 9 48 12V39C48 49 31 49 33 41Q34 37 40 36L44 35V21L26 25V44C26 54 9 54 11 46Q12 42 18 41L22 40Z',fg);break;
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" aria-hidden="true" stroke="none" stroke-linejoin="round" stroke-linecap="round" style="display:block;width:100%;height:100%"><defs>'+defs+'</defs>'+rect(0,0,60,60,0,base)+drawing+rim+'</svg>';
  }

  // 'light' and 'dark' iOS 18 authentic vector icons
  const isDark=theme==='dark';
  const darkPlate=()=>paint('#272931','#131419');
  const green=()=>paint('#65f682','#00bd31');
  if(isDark)rim='<rect x=".6" y=".6" width="58.8" height="58.8" rx="13.5" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>';

  switch(index){
    case 0:
      base=isDark?darkPlate():white;
      drawing=txt(30,16,isEn?10.5:11,'#ff453a',wk,700)+txt(30,50,37,isDark?'#f5f6fa':ink,now.getDate(),300);break;
    case 1:
      base=isDark?darkPlate():white;
      drawing='<g opacity="'+(isDark?'.96':'.9')+'">'+['#ff9e13','#ffd415','#9cce28','#27c594','#4b9df9','#8263cc','#f74889','#ff4c3a'].map((f,i)=>turn(i*45,'<g opacity=".84">'+rect(23.4,4.1,13.2,25,7,f)+'</g>')).join('')+'</g>';break;
    case 2:
      base=isDark?darkPlate():paint('#e5e6e8','#a3a5a9');
      drawing=rect(7,16.5,46,31.5,5,isDark?'#aeb2bc':ink)+path('M16 18l4-6q1-1 4-1h12q3 0 4 1l4 6Z',isDark?'#aeb2bc':ink)+dot(30,32,12,isDark?'#252730':'#acadb1')+dot(30,32,9.8,isDark?'#0f1014':ink)+dot(28,29,4,'#384158')+dot(45,21,1.9,'#ffb923');break;
    case 3:
      base='#090a0e';
      drawing=dot(30,30,26,isDark?'#1c1e26':white)+repeat(60,i=>turn(i*6,rect(29.65,5,.7,i%5===0?2:1,.3,'#858589')))+repeat(12,i=>txt(30+18.8*Math.sin(i*Math.PI/6),32.7-18.8*Math.cos(i*Math.PI/6),7.5,isDark?'#f2f3f7':ink,i||12,650))+turn(now.getHours()*30+now.getMinutes()*.5,line('M30 31V18',2.3,isDark?'#fff':ink))+turn(now.getMinutes()*6,line('M30 31V11',1.6,isDark?'#fff':ink))+dot(30,30,2,isDark?'#fff':ink)+turn(now.getSeconds()*6,line('M30 35V6',.9,'#ff8329'))+dot(30,30,1,'#ff8329');break;
    case 4:
      base=isDark?paint('#0f2342','#173c6e'):paint('#0567dc','#5ec8fd');
      drawing=dot(21,22,11,paint('#ffd55b','#ffad10'))+path('M20 46a9.5 9.5 0 1 1 2-19A12 12 0 0 1 45 30a8 8 0 1 1 0 16Z',paint('#ffffff','#cde7ff'));break;
    case 5:
      base=isDark?'#1a222b':'#e8eee9';
      drawing=path('M0 0H26L18 23H0Z',isDark?'#256c42':'#89db6e')+path('M48 0H60V60H40L31 37Z',isDark?'#1b5c8e':'#5ac6fa')+line('M34 -3L13 63 M-2 27L62 18',6,isDark?'#363c48':white)+line('M-5 0L61 55',11,isDark?'#363c48':white)+line('M-5 0L61 55',6,'#ffb848')+dot(27,35,16,isDark?'#222630':white)+dot(27,35,14,paint('#0c9ffc','#145cff'))+turn(35,path('M26 25L34 46L26 41L18 46Z'));break;
    case 6:
      base=isDark?darkPlate():paint('#0a78f9','#60c8fe');
      drawing=rect(7.5,14,45,32,5,isDark?paint('#40a9ff','#0a66e8'):white)+line('M8 44L24 30 M52 44L36 30 M7 16L27 32Q30 34 33 32L53 16',1.6,isDark?'#172336':'#41aafa');break;
    case 7:
      base=isDark?darkPlate():white;
      drawing=rect(0,0,60,16,0,paint('#ffdb56','#f5aa12'))+repeat(4,i=>rect(0,20+i*10,60,.9,0,isDark?'#383b44':'#cbced0'))+repeat(16,i=>rect(i*4,15,2,1,0,'#d79722'));break;
    case 8:
      base=isDark?darkPlate():white;
      drawing=['#0a84ff','#ff453a','#ff9f0a'].map((f,i)=>dot(12.5,13+i*17,6.4,f)+dot(12.5,13+i*17,5,isDark?'#1e2028':white)+dot(12.5,13+i*17,3.65,f)+rect(24,12+i*17,30,1.6,.8,isDark?'#454854':'#d4d4d7')).join('');break;
    case 9:
      base=paint('#36373a','#101014');
      drawing=['#ffad2a','#fa4951','#50b8ff','#4bd8b8'].map((f,i)=>rect(7,10+i*5,46,20,4,f)).join('')+path('M6 31H20 Q22 31 23 34 C26 42 34 42 37 34 Q38 31 40 31 H54 V46Q54 51 49 51H11Q6 51 6 46Z',paint('#74767a','#46464a'));break;
    case 10:
      base=isDark?darkPlate():paint('#d8dde0','#9a9b9e');
      drawing=dot(30,30,25,paint(isDark?'#9da2ad':'#f7f7f7',isDark?'#4b4e57':'#656669'))+dot(30,30,23,'#23252b')+repeat(32,i=>turn(i*11.25,rect(29,7,2,6,1,'#adb2b6')))+dot(30,30,18,'#c3c7cc')+dot(30,30,16.5,'#2e3038')+repeat(24,i=>turn(i*15,rect(29,14,2,5,.6,'#96999f')))+dot(30,30,12,'#d4d6d9')+dot(30,30,10,'#25272d')+repeat(3,i=>turn(i*120,line('M30 30V19',3,'#adadb3')))+dot(30,30,6,'#babcc2')+dot(30,30,4,'#2d2f36');break;
    case 11:
      base=isDark?darkPlate():white;
      drawing=path('M38 35C28 28 23 23 23 16a8 8 0 0 1 15-4a8 8 0 0 1 15 4C53 23 48 28 38 35Z',paint('#ff5060','#ed0043'));break;
    case 12:
      base=isDark?darkPlate():white;
      drawing=path('M7 17Q7 12 12 12H24L29 17H49Q53 17 53 22V43H7Z','#1168ce')+rect(10,20,40,21,2,isDark?'#8fc9ff':'#d6f1ff')+rect(7,22,46,25,4,paint('#60dcff','#0070ff'));break;
    case 13:
      base=isDark?darkPlate():green();
      drawing=rect(7,16,31,28,6,isDark?green():white)+path('M41 24L51 17Q54 15 54 19V41Q54 45 51 43L41 36Z',isDark?green():white);break;
    case 14:
      base=paint('#46464c','#151518');
      drawing=rect(12,7,36,9,3,'#eee')+repeat(12,i=>dot(16+i%3*14,23+Math.floor(i/3)*9.4,3.95,i%3===2?'#ffa11d':'#9f9fa5'));break;
    case 15:
      base=isDark?darkPlate():paint('#f052ff','#8b1bcc');
      const podFg=isDark?paint('#f266ff','#a738ee'):white;
      drawing=line('M20 49A21 21 0 1 1 40 49 M22 40A13 13 0 1 1 38 40',3.2,isDark?'#d958ff':white)+dot(30,25,5.5,podFg)+path('M24 38C23 30 37 30 36 38L34 51C33 55 27 55 26 51Z',podFg);break;
    case 16:
      base='#101012';
      drawing=rect(0,29.6,60,.8,0,'#65666b')+[6,11,18,12,7,22,27,14,20,38,48,33,20,29,14,8,14,6,4].map((h,i)=>rect(2+i*3.05,30-h/2,1.85,h,.94,i>8?'#fb3d42':white)).join('');break;
    case 17:
      base=isDark?darkPlate():paint('#ffbb16','#fe6804');
      drawing=path('M8 14Q20 10 29 17V48Q20 41 8 45Z M52 14Q40 10 31 17V48Q40 41 52 45Z',isDark?paint('#ffc234','#ff7315'):white);break;
    case 18:
      base='#111215';
      drawing=repeat(5,i=>rect(9+10*i,0,.6,60,0,'#46474a'))+path('M0 47L10 32L19 39L32 20L39 28L52 16L60 19V60H0Z',paint('#397bc8','#0e172a'))+line('M0 47L10 32L19 39L32 20L39 28L52 16L60 19',2.7,'#58aaff')+line('M32 0V60',1)+dot(32,20,4)+dot(32,20,2,'#396adf');break;
    case 19:
      base=isDark?darkPlate():white;
      drawing=path('M4 29L30 7L56 29V34L51 30V51H9V30L4 34Z',paint('#ffb906','#ff7d0b'))+path('M15 30L30 17L45 30V46H15Z','#ffcf2d')+path('M20 32L30 24L40 32V45H20Z','#ffe15f')+rect(25,33,10,10,2,isDark?'#1c1e24':white);break;
    case 20:
      base=isDark?darkPlate():green();
      drawing=path('M13 11Q16 9 20 12L25 21Q26 23 23 26L21 28Q24 35 32 39L35 35Q37 33 40 35L49 40Q51 42 49 46Q46 52 38 50C24 47 11 34 9 20Q8 14 13 11Z',isDark?green():white);break;
    case 21:
      base=isDark?darkPlate():white;
      drawing=dot(30,30,26,paint(isDark?'#25b8ff':'#32d8ff',isDark?'#0047cc':'#005bff'))+repeat(48,i=>turn(i*7.5,rect(29.6,5,.8,i%2?2:4,.4)))+turn(45,path('M30 5L35 30H25Z','#ff3b30')+path('M30 55L35 30H25Z')+path('M30 5V55L25 30Z','#23283330'));break;
    case 22:
      base=isDark?darkPlate():green();
      drawing=path('M15 43C10 40 7 35 7 29A23 19 0 1 1 30 48Q25 48 23 47Q18 51 11 51Q15 47 15 43Z',isDark?green():white);break;
    case 23:
      base=isDark?darkPlate():paint('#ff6577','#fb0034');
      drawing=path('M22 17Q22 14 25 14L45 10Q48 9 48 12V39C48 49 31 49 33 41Q34 37 40 36L44 35V21L26 25V44C26 54 9 54 11 46Q12 42 18 41L22 40Z',isDark?paint('#ff6579','#ff1f4b'):white);break;
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" aria-hidden="true" stroke="none" stroke-linejoin="round" stroke-linecap="round" style="display:block;width:100%;height:100%"><defs>'+defs+'</defs>'+rect(0,0,60,60,0,base)+drawing+rim+'</svg>';
}

// Native 2x2 iOS desktop widgets to break monotonous icon grids on Cover, Wide, and Tall home screens
function fpDesktopWidget(kind='weather',theme='light',hue='#565dff'){
  const id='fpWdg'+(++fpIconCount)+'_',now=new Date();
  const isEn=typeof fpIsEn==='function'&&fpIsEn();
  const pal=fpTintPalette(hue);
  const isClear=theme==='clear',isTinted=theme==='tinted',isDark=theme==='dark';
  let defs='',body='',label='';
  const grad=(a,b,x2='0%',y2='100%')=>{
    const k=id+defs.length;
    defs+='<linearGradient id="'+k+'" x1="0%" y1="0%" x2="'+x2+'" y2="'+y2+'"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
    return 'url(#'+k+')';
  };

  if(kind==='weather'){
    label=isEn?'Weather':'天气';
    const bg=isClear?grad('rgba(255,255,255,0.22)','rgba(255,255,255,0.08)','100%','100%')
      :isTinted?grad('#21232b','#111217')
      :isDark?grad('#102341','#0b1528')
      :grad('#1e78e8','#54b6fb');
    const ink=isTinted?pal.hi:'#ffffff';
    const sub=isTinted?pal.rgba(0.68):'rgba(255,255,255,0.82)';
    const sun=isClear?'rgba(255,255,255,0.78)':isTinted?pal.mid:'#ffd34e';
    const cloud=isTinted?pal.hi:'#ffffff';
    body=`<rect width="120" height="120" fill="${bg}"/>
      <text x="15" y="25" font-size="11.5" font-weight="650" fill="${ink}" font-family="-apple-system,PingFang SC,sans-serif">${isEn?'Cupertino':'上海'}</text>
      <text x="14" y="62" font-size="35" font-weight="300" fill="${ink}" font-family="-apple-system,Helvetica Neue,sans-serif">23°</text>
      <circle cx="91" cy="26" r="9.5" fill="${sun}"/>
      <path d="M82 39a6.5 6.5 0 1 1 1.5-12.8A8.2 8.2 0 0 1 101 28a5.6 5.6 0 1 1 0 11Z" fill="${cloud}" opacity=".95"/>
      <text x="15" y="90" font-size="10.5" font-weight="600" fill="${ink}" font-family="-apple-system,PingFang SC,sans-serif">${isEn?'Mostly Clear':'晴间多云'}</text>
      <text x="15" y="105" font-size="9.8" font-weight="500" fill="${sub}" font-family="-apple-system,Helvetica Neue,sans-serif">${isEn?'H:26°  L:17°':'最高 26°  最低 17°'}</text>`;
  }else if(kind==='calendar'){
    label=isEn?'Calendar':'日历';
    const bg=isClear?grad('rgba(255,255,255,0.22)','rgba(255,255,255,0.08)','100%','100%')
      :isTinted?grad('#21232b','#111217')
      :isDark?grad('#24262e','#14151a')
      :'#ffffff';
    const dayInk=(isClear||isDark)?'#ffffff':isTinted?pal.hi:'#121318';
    const wkInk=isClear?'rgba(255,255,255,0.85)':isTinted?pal.mid:'#ff453a';
    const pillBg=isClear?'rgba(255,255,255,0.16)':isTinted?pal.rgba(0.16):isDark?'rgba(255,80,70,0.2)':'#fff0ef';
    const pillBar=isClear?'#ffffff':isTinted?pal.hi:'#ff453a';
    const pillTxt=(isClear||isDark)?'rgba(255,255,255,0.92)':isTinted?pal.hi:'#2b1919';
    const wk=isEn?['SUN','MON','TUE','WED','THU','FRI','SAT'][now.getDay()]:'星期'+'日一二三四五六'[now.getDay()];
    body=`<rect width="120" height="120" fill="${bg}"/>
      <text x="15" y="24" font-size="10.5" font-weight="700" fill="${wkInk}" font-family="-apple-system,PingFang SC,sans-serif">${wk}</text>
      <text x="14" y="61" font-size="35" font-weight="320" fill="${dayInk}" font-family="-apple-system,Helvetica Neue,sans-serif">${now.getDate()}</text>
      <rect x="13" y="75" width="94" height="30" rx="8" fill="${pillBg}"/>
      <rect x="16.5" y="79.5" width="2.6" height="21" rx="1.3" fill="${pillBar}"/>
      <text x="24" y="89" font-size="10" font-weight="650" fill="${pillTxt}" font-family="-apple-system,PingFang SC,sans-serif">${isEn?'Studio Review':'桌面构图灵感'}</text>
      <text x="24" y="100.5" font-size="9" font-weight="500" fill="${pillTxt}" opacity=".72" font-family="-apple-system,Helvetica Neue,sans-serif">15:00 - 16:00</text>`;
  }else{
    label=isEn?'Music':'音乐';
    const bg=isClear?grad('rgba(255,255,255,0.22)','rgba(255,255,255,0.08)','100%','100%')
      :isTinted?grad('#21232b','#111217')
      :isDark?grad('#261822','#141118')
      :grad('#ff586f','#e11d48');
    const ink=isTinted?pal.hi:'#ffffff';
    const disc=isClear?'rgba(255,255,255,0.26)':isTinted?pal.rgba(0.24):'rgba(15,15,20,0.45)';
    body=`<rect width="120" height="120" fill="${bg}"/>
      <circle cx="38" cy="40" r="21" fill="${disc}"/>
      <circle cx="38" cy="40" r="14" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width="1"/>
      <circle cx="38" cy="40" r="6.2" fill="${ink}"/>
      <circle cx="38" cy="40" r="2" fill="#141418"/>
      <g fill="${ink}" opacity=".9"><rect x="82" y="33" width="3" height="14" rx="1.5"/><rect x="88" y="27" width="3" height="20" rx="1.5"/><rect x="94" y="36" width="3" height="11" rx="1.5"/><rect x="100" y="30" width="3" height="17" rx="1.5"/></g>
      <text x="15" y="88" font-size="11.5" font-weight="700" fill="${ink}" font-family="-apple-system,PingFang SC,sans-serif">${isEn?'Midnight Vinyl':'黑胶时分 · Side A'}</text>
      <text x="15" y="103" font-size="9.8" font-weight="500" fill="${ink}" opacity=".78" font-family="-apple-system,PingFang SC,sans-serif">${isEn?'FoldPop Radio':'无损空间音频'}</text>`;
  }

  return `<div class="phoneWidget widget-${kind}"><div class="widgetArt"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" aria-hidden="true" style="display:block;width:100%;height:100%"><defs>${defs}</defs>${body}</svg></div><em>${label}</em></div>`;
}
