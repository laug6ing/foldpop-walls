// Every composition uses the same normalized crop in the editor and export.
const frame=(src,x=50)=>({src,x,y:50,z:1});
function crop(img,box,frame){
 const [w,h]=box,k=Math.max(w/img.naturalWidth,h/img.naturalHeight)*frame.z;
 const width=w/k,height=h/k;
 return [(img.naturalWidth-width)*frame.x/100,(img.naturalHeight-height)*frame.y/100,width,height]
}
function fitFrames(w,talk=false,withClock=false){return w.pos.map((x,m)=>({...frame(imageFor(w,m),x),speech:talk?quote(w):'',withClock}))}
function openImg(src){return new Promise((ok,err)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>err(new Error(typeof fpT==='function'?fpT('图片无法读取，请改用 JPG、PNG 或 WebP。','Unable to read image. Please use JPG, PNG, or WebP.'):'图片无法读取，请改用 JPG、PNG 或 WebP。'));i.src=src})}
function plan(m,big){
 if(m<3){const [width,height]=(big?bigSizes:sizes)[m];return {width,height,tiles:[[m,0,width]]}}
 // Center the landscape, reflecting a short bleed at its left edge.
 const [outer,wide,tall,height]=big?[3519,7279,3601,5120]:[1398,2892,1431,2034];
 return {width:2*tall+wide,height,tiles:[[0,0,outer],[1,tall,wide],[2,tall+wide,tall]]}
}
function canvasPart(canvas,p,imgs,frames,top,rows){
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:top>0});
 if(!ctx)throw Error(typeof fpT==='function'?fpT('浏览器内存不足，请改用标准尺寸。','Browser memory full. Please try Standard size.'):'浏览器内存不足，请改用标准尺寸。');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 for(const [idx,x,w] of p.tiles){
  const img=imgs[idx],s=crop(img,[w,p.height],frames[idx]);
  ctx.drawImage(img,s[0],s[1]+s[3]*top/p.height,s[2],s[3]*rows/p.height,x,0,w,rows);
  if(idx===1&&x){const gap=x-p.tiles[0][2];ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(canvas,x,0,gap,rows,0,0,gap,rows);ctx.restore()}
  if(frames[idx].speech){ctx.save();ctx.beginPath();ctx.rect(x,0,w,rows);ctx.clip();ctx.translate(x,-top);drawSpeech(ctx,w,p.height,frames[idx].speech,idx,frames[idx].withClock);ctx.restore()}
 }
 return ctx
}
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n});
function u32(n){return new Uint8Array([n>>>24,n>>>16,n>>>8,n])}
function pngChunk(type,bytes){
 const key=new TextEncoder().encode(type);let crc=0xffffffff;
 for(const b of [key,bytes])for(let i=0;i<b.length;i++)crc=crcTable[(crc^b[i])&255]^(crc>>>8);
 return [u32(bytes.length),key,bytes,u32(crc^0xffffffff)]
}
// Encode large files a strip at a time so mobile browsers need no 74 MP canvas.
async function stripedPNG(p,imgs,frames,progress){
 if(!window.CompressionStream)throw Error(typeof fpT==='function'?fpT('浏览器不支持分块导出，请选择标准尺寸。','Chunked 5K export unsupported in this browser. Please select Standard.'):'浏览器不支持分块导出，请选择标准尺寸。');
 const {width,height}=p,parts=[new Uint8Array([137,80,78,71,13,10,26,10]),...pngChunk('IHDR',new Uint8Array([...u32(width),...u32(height),8,2,0,0,0]))];
 const stream=new CompressionStream('deflate'),writer=stream.writable.getWriter(),reader=stream.readable.getReader();
 const read=(async()=>{for(;;){const {done,value}=await reader.read();if(done)return;parts.push(...pngChunk('IDAT',value))}})();
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=64;
 for(let y=0;y<height;y+=64){
  const h=Math.min(64,height-y),ctx=canvasPart(canvas,p,imgs,frames,y,h);
  const rgba=ctx.getImageData(0,0,width,h).data,rgb=new Uint8Array((width*3+1)*h);
  let s=0,d=0;
  for(let row=0;row<h;row++){
   rgb[d++]=1;let r=0,g=0,b=0;
   for(let x=0;x<width;x++,s+=4){rgb[d++]=rgba[s]-r;rgb[d++]=rgba[s+1]-g;rgb[d++]=rgba[s+2]-b;r=rgba[s];g=rgba[s+1];b=rgba[s+2]}
  }
  await writer.write(rgb);progress(Math.round(100*(y+h)/height));
  if(y%256===0)await new Promise(r=>setTimeout(r,0));
 }
 canvas.width=0;await writer.close();await read;parts.push(...pngChunk('IEND',new Uint8Array()));
 return new Blob(parts,{type:'image/png'})
}
function fpProtectedSrc(src){
 if(!src||typeof SHOP_CONFIG!=='object'||!SHOP_CONFIG.protectedApiEnabled||!src.startsWith('assets/'))return src;
 const m=src.match(/^assets\/([a-z0-9]+)(-portrait)?\.webp$/);
 if(!m)return src;
 const wid=m[1],w=work(wid);
 if(!w||!w.cents)return src;
 let savedCode='';
 try{savedCode=localStorage.getItem('zy:v1:lastcode')||''}catch{}
 const dev=typeof fpDeviceId==='function'?fpDeviceId():'anon';
 return `/api/download?id=${encodeURIComponent(wid)}${m[2]?'&variant=portrait':''}&code=${encodeURIComponent(savedCode)}&dev=${encodeURIComponent(dev)}`;
}
async function picture(frames,m,big,progress){
 const p=plan(m,big),cache=new Map();
 const imgs=await Promise.all(frames.map((f,i)=>{if(i!==m&&m!==3)return null;const realSrc=fpProtectedSrc(f.src);if(!cache.has(realSrc))cache.set(realSrc,openImg(realSrc));return cache.get(realSrc)}));
 if(p.width*p.height>16000000)return stripedPNG(p,imgs,frames,progress);
 const canvas=document.createElement('canvas');canvas.width=p.width;canvas.height=p.height;
 canvasPart(canvas,p,imgs,frames,0,p.height);
 const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.965));canvas.width=0;
 if(!blob)throw Error(typeof fpT==='function'?fpT('浏览器内存不足，请尝试标准尺寸。','Browser memory full. Please try Standard size.'):'浏览器内存不足，请尝试标准尺寸。');return blob
}
let exporting=false;
function recordDownload(id){
 if(historyIds.includes(id))toggle(historyIds,id);
 historyIds.unshift(id);persist()
}
async function download(btn,frames,m,big,w){
 const isEn=typeof fpIsEn==='function'&&fpIsEn();
 if(exporting){toast(isEn?'Previous export still running':'上一张图片正在导出');return}
 exporting=true;const label=btn.innerHTML;btn.disabled=true;
 btn.textContent=isEn?'Exporting…':'正在导出…';
 try{
 const blob=await picture(frames.map(f=>({...f})),m,big,p=>btn.textContent=(isEn?'Exporting ':'正在导出 ')+p+'%');
 const file=`FoldPop_${w?.id||'studio'}_${w?.name||'Wallpaper'}_${modeKeys[m]||'trio'}${frames[0].speech?'_talk':''}${big?'_5K':''}.${blob.type==='image/png'?'png':'jpg'}`;
 if(w)recordDownload(w.id);
 if(typeof fpTrack==='function')fpTrack('export_wallpaper',{work:w?.id||'studio',mode:modeKeys[m]||'trio',hd:Boolean(big)});
 if(typeof fpDetectInAppWebView==='function'&&(fpDetectInAppWebView()||fpIsMobileTouch())){
  fpOpenMobileSaveSheet(blob,file,w,!w);
 }else{
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=file;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),120000);
  toast(isEn?'Wallpaper exported to your Downloads':'壁纸已生成，请在浏览器下载中查看');
  if(!w&&typeof fpShowStudioDesktopUpsell==='function')fpShowStudioDesktopUpsell();
 }
 }catch(e){toast(e.message||(isEn?'Export failed, please retry':'导出失败，请重试'))}finally{exporting=false;btn.disabled=false;btn.innerHTML=label}
}
let editing=0,frames=fitFrames(work('sunset')),lastDraft=null;
