'use strict';
{
const $=i=>document.getElementById(i),TRONG_CLAUDE=!!window.claude,NHO_GON=matchMedia('(max-width:819px)');
const LOAI=[['Khảo sát','#c4106f'],['Rạn san hô','#e8590c'],['Neo đậu','#1769b0'],['Nguy hiểm','#c92a2a'],['Khác','#5f3dc4']];
const mau=l=>(LOAI.find(x=>x[0]===l)||LOAI[4])[1];
const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const so=(x,n)=>x.toLocaleString('vi-VN',{minimumFractionDigits:n,maximumFractionDigits:n});
const url=p=>new URL(p,document.baseURI).href;

/* Kho dữ liệu: mỗi file .bin gồm mục lục JSON và nhiều mảnh nén gzip */
const kho=new Map();
async function goi(ten){
  if(kho.has(ten)){const v=kho.get(ten);kho.delete(ten);kho.set(ten,v);return v}
  const p=(async()=>{const r=await fetch(url(''+ten));if(!r.ok)throw Error(r.status);const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true);return{b,o:4+n,m:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))}})();
  kho.set(ten,p);p.catch(()=>kho.delete(ten));
  if(kho.size>22)for(const k of kho.keys())if(k!=='t0.bin'&&k!=='n0.bin'){kho.delete(k);break}
  return p}
async function manh(ten,khoa){const g=await goi(ten),e=g.m[khoa];if(!e)return new ArrayBuffer(0);
  return new Response(new Blob([new Uint8Array(g.b,g.o+e[0],e[1])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const CO=new Set(["t0","t100_55","t100_56","t100_57","t100_58","t100_59","t100_60","t100_61","t100_62","t101_55","t101_56","t101_57","t101_58","t101_59","t101_60","t101_61","t101_62","t102_55","t102_56","t102_57","t102_58","t102_59","t102_60","t102_61","t102_62","t103_55","t103_56","t103_57","t103_58","t103_59","t103_60","t103_61","t103_62","t104_55","t104_56","t104_57","t104_58","t104_59","t104_60","t104_61","t104_62","t105_55","t105_56","t105_57","t105_58","t105_59","t105_60","t105_61","t105_62","n0","n100_55","n100_56","n100_57","n100_60","n101_55","n101_56","n101_57","n101_58","n101_59","n101_60","n101_61","n102_55","n102_56","n102_57","n102_58","n102_59","n102_60","n103_60","n104_59","n104_60","n104_61"]);
maplibregl.addProtocol('kho',async q=>{
  const a=q.url.slice(6).split('/');
  if(a[0]==='chu')return{data:await manh('t0.bin',a[1]+'-'+a[2].split('-')[0])};
  const [z,x,y]=a.slice(1).map(Number),t=a[0]+(z<7?0:`${x>>(z-7)}_${y>>(z-7)}`);
  return{data:CO.has(t)?await manh(t+'.bin',`${z}/${x}/${y}`):new ArrayBuffer(0)}});

/* Độ sâu và độ cao: ô 1/240 độ, R*256+G = (cao+6000)*7, B: 80 đo thật, 160 suy ra */
const luoi=new Map();
function o2(i,j){const k=i+'_'+j;if(!luoi.has(k)){
  const p=(async()=>{const h=await goi(`s${i>>1}_${j>>1}.bin`),e=h.m[k],m=await createImageBitmap(new Blob([new Uint8Array(h.b,h.o+e[0],e[1])],{type:'image/png'}),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=document.createElement('canvas');c.width=c.height=480;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0);return g.getImageData(0,0,480,480).data})();
  luoi.set(k,p);p.catch(()=>luoi.delete(k));if(luoi.size>9)luoi.delete(luoi.keys().next().value)}return luoi.get(k)}
async function doSau(lo,la){
  if(lo<102||lo>=118||la<=4||la>24)return null;
  const i=Math.min(9,Math.floor((24-la)/2)),j=Math.floor((lo-102)/2),d=await o2(i,j),fy=((24-la)-i*2)*240-.5,fx=((lo-102)-j*2)*240-.5;
  const at=(y,x)=>{y=Math.max(0,Math.min(479,y));x=Math.max(0,Math.min(479,x));const k=(y*480+x)*4;return[(d[k]*256+d[k+1])/7-6000,d[k+2]]};
  const g=at(Math.round(fy),Math.round(fx)),y0=Math.floor(fy),x0=Math.floor(fx);let s=0,w=0;
  for(const[a,b]of[[0,0],[0,1],[1,0],[1,1]]){const v=at(y0+a,x0+b);if((v[1]>0)!==(g[1]>0))continue;const t=(1-Math.abs(fy-y0-a))*(1-Math.abs(fx-x0-b));s+=v[0]*t;w+=t}
  return{z:w>0?s/w:g[0],n:g[1]>120?2:g[1]>40?1:0}}
const chuSau=r=>!r?'Ngoài bản đồ':r.n?`${so(Math.max(0,-r.z),r.z>-100?1:0)} m`:`Cao ${so(Math.max(0,r.z),0)} m`;

/* Tọa độ */
let kieu=doc('kieu',0);
const dms=(v,c)=>{let t=Math.round(Math.abs(v)*36000),d=Math.floor(t/36000),m=Math.floor(t%36000/600);return`${d}°${String(m).padStart(2,'0')}′${so(t%600/10,1).padStart(4,'0')}″${c}`};
const dmm=(v,c)=>{const t=Math.round(Math.abs(v)*60000);return`${Math.floor(t/60000)}°${so(t%60000/1000,3).padStart(6,'0')}′${c}`};
const chuTD=(lo,la,k=kieu)=>k===1?dms(la,'B')+'  '+dms(lo,'Đ'):k===2?dmm(la,'B')+'  '+dmm(lo,'Đ'):`${la.toFixed(5)}, ${lo.toFixed(5)}`;
function docTD(s){
  if(!/\d/.test(s))return null;s=s.trim();
  if(/^\d+,\d+\s*[;\s]\s*\d+,\d+$/.test(s)||/\d+,\d+\s*[′'″"°]/.test(s))s=s.replace(/(\d),(\d)/g,'$1.$2');
  if(/[a-zà-ỹđ]{3,}/i.test(s))return null;
  const n=(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number);if(![2,4,6].includes(n.length))return null;
  const h=n.length/2,f=a=>a.reduce((t,v,i)=>t+v/60**i,0);if(h>1&&n.some((v,i)=>i%h&&v>=60))return null;
  let a=f(n.slice(0,h)),b=f(n.slice(h));if(a>60&&b<60)[a,b]=[b,a];
  return a<=30&&b>=95&&b<=125?{la:a,lo:b}:null}
const R=6371000,rad=Math.PI/180;
function cach(a,b){const p=(b.la-a.la)*rad,l=(b.lo-a.lo)*rad,h=Math.sin(p/2)**2+Math.cos(a.la*rad)*Math.cos(b.la*rad)*Math.sin(l/2)**2;
  const g=Math.atan2(Math.sin(l)*Math.cos(b.la*rad),Math.cos(a.la*rad)*Math.sin(b.la*rad)-Math.sin(a.la*rad)*Math.cos(b.la*rad)*Math.cos(l))/rad;return{m:2*R*Math.asin(Math.sqrt(h)),g:(g+360)%360}}
const chuCach=m=>m<1000?`${so(m,0)} m`:`${so(m/1000,m<1e5?1:0)} km (${so(m/1852,m<1e5?1:0)} hải lý)`;

/* Bản đồ */
const PAL=["#fdf3c8", "#dbe9f6", "#f6d9e4", "#e9dff2", "#dff0d8", "#fbe3d6", "#d6efec"],nhin=doc('nhin',{c:[109.4,14.2],z:NHO_GON.matches?4.35:5});
const L=(id,l,type,paint,layout={},x={})=>({id,type,source:'b','source-layer':l,paint,layout,...x});
const chu=(f,s,e={})=>({'text-field':['get',f],'text-font':['r'],'text-size':s,'text-padding':3,...e}),vien={'text-halo-color':'#ffffffe6','text-halo-width':1.5};
const N=(id,l,type,paint,layout={},x={})=>({...L(id,l,type,paint,layout,x),source:'g'}),rong=(...a)=>['interpolate',['exponential',1.5],['zoom'],...a],lop5=(...a)=>['match',['get','c'],6,a[0],5,a[1],4,a[2],3,a[3],2,a[4],a[5]];
/* Biểu tượng vẽ thẳng bằng canvas */
const HINH={sb:['#5f3dc4','M12 2.500c.9 0 1.500 1 1.500 2.300V9.500l7.500 4.500v2l-7.500-2.300v4.300l2.200 1.600v1.400L12 20l-3.700 1v-1.400l2.200-1.600v-4.300L3 16v-2l7.500-4.500V4.800c0-1.300.6-2.300 1.500-2.300z'],cg:['#1769b0','M11 9.400a3 3 0 1 1 2 0V11h3v2h-3v5.900c2.600-.4 4.300-1.800 5-3.900l-1.700.6 2.200-4.100 2.500 3.900-1.500-.3C18.800 18.900 16 21 12 21s-6.800-2.100-7.500-5.900l-1.500.3 2.500-3.900 2.200 4.100-1.700-.6c.7 2.100 2.400 3.500 5 3.900V13H8v-2h3z'],ga:['#495057','M7 3h10a2 2 0 0 1 2 2v10a3 3 0 0 1-2.500 3l2 3h-2.300l-1.400-2H9.200l-1.400 2H5.500l2-3A3 3 0 0 1 5 15V5a2 2 0 0 1 2-2zm0 3v5h10V6z'],hd:['#c4106f','M10 7V4l2-2 2 2v3h1v2h-1l1.500 11H18v2H6v-2h2.500L10 9H9V7zM3 5l4 1.500v1L3 9zm18 0v4l-4-1.500v-1z']};
HINH.pha=[HINH.cg[0],'M11 3h2v3h4v5l3 1-2 6c-1.500 0-2-1-3-1s-1.500 1-3 1-2-1-3-1-1.500 1-3 1l-2-6 3-1V6h4zM9 8v2.300l3-1 3 1V8zM4 20c1.500 0 2-1 4-1s2.500 1 4 1 2-1 4-1 2.500 1 4 1v2c-2 0-2.500-1-4-1s-2 1-4 1-2.500-1-4-1-2 1-4 1z'];
function veHinh(k){const h=HINH[k];if(!h)return;const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.scale(1.6,1.6);g.translate(3,3);const p=new Path2D(h[1]);g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.stroke(p);g.fillStyle=h[0];g.fill(p,'evenodd');return g.getImageData(0,0,48,48)}
const nhomTinh=['match',['get','c'],...PAL.flatMap((c,i)=>[i,c]),'#f3ecc0'];
const map=new maplibregl.Map({container:'map',attributionControl:false,center:nhin.c,zoom:nhin.z,minZoom:3.6,maxZoom:16,maxBounds:[[94,0],[126,28]],dragRotate:false,pitchWithRotate:false,touchPitch:false,fadeDuration:100,maxTileCacheSize:60,
 style:{version:8,glyphs:'kho://chu/{fontstack}/{range}',sources:{
  nen:{type:'image',url:url('nen.webp'),coordinates:[[102,24],[118,24],[118,4],[102,4]]},
  b:{type:'vector',tiles:['kho://t/{z}/{x}/{y}'],minzoom:3,maxzoom:11,bounds:[102,4,118,24]},
  g:{type:'vector',tiles:['kho://n/{z}/{x}/{y}'],minzoom:5,maxzoom:11,bounds:[102,7,118,24]},
  p:{type:'geojson',data:{type:'FeatureCollection',features:[]}},toi:{type:'geojson',data:{type:'FeatureCollection',features:[]}}},
 layers:[{id:'bg',type:'background',paint:{'background-color':'#c3e3ec'}},{id:'nen',type:'raster',source:'nen',paint:{'raster-fade-duration':0,'raster-opacity':['interpolate',['linear'],['zoom'],10,1,13,.45]}},
  L('ran','ran','fill',{'fill-color':'#f2a65a','fill-opacity':.38}),
  L('ds','ds','line',{'line-color':['case',['>',['get','d'],200],'#dcefff',['==',['get','m'],1],'#1c5f8c','#3f86ad'],'line-width':['interpolate',['linear'],['zoom'],5,['case',['==',['get','m'],1],.8,.4],11,['case',['==',['get','m'],1],1.5,.6]],'line-opacity':['case',['==',['get','m'],1],.85,.55]}),
  L('nn','nn','fill',{'fill-color':'#e6e6e2'}),L('vn','vn','fill',{'fill-color':'#f3ecc0'}),L('ti','ti','fill',{'fill-color':nhomTinh}),L('xa','xa','fill',{'fill-color':nhomTinh},{},{minzoom:8}),
  L('bd','bd','line',{'line-color':'#a8713a','line-width':['case',['==',['get','m'],1],1.1,.5],'line-opacity':.75},{visibility:'none'}),
  N('nuoc','nuoc','fill',{'fill-color':'#9fd0ea','fill-outline-color':'#5f9cc4'}),
  N('sl','sl','line',{'line-color':'#5aa0d8','line-width':rong(8,.6,11,['case',['has','k'],.8,1.3],15,['case',['has','k'],2,4])},{'line-cap':'round','line-join':'round'}),
  L('rx','rx','line',{'line-color':'#8d8d8d','line-width':.7,'line-dasharray':[3,2]}),
  L('rt','rt','line',{'line-color':'#a6394a','line-width':['interpolate',['linear'],['zoom'],4,.6,10,1.8]}),L('qg','qg','line',{'line-color':'#444','line-width':['interpolate',['linear'],['zoom'],4,1.1,10,2.4]}),
  L('bo','vn','line',{'line-color':'#5e5540','line-width':.8}),L('bo2','nn','line',{'line-color':'#8a8a8a','line-width':.6}),
  L('dao','dao','fill',{'fill-color':'#f7e3a1','fill-outline-color':'#6b5210'}),
  N('dv','du','line',{'line-color':'#8c6a4a','line-width':rong(8,0,9,lop5(2.6,2.2,0,0,0,0),12,lop5(7,6,5,4,3,0),16,lop5(20,18,15,12,10,8))},{'line-cap':'round','line-join':'round'},{minzoom:8,filter:['>=',['get','c'],2]}),
  N('du','du','line',{'line-color':lop5('#e0452b','#f0803c','#f7b955','#fde3a0','#ffffff','#a59c90'),'line-width':rong(5,lop5(.9,.7,.5,.4,.3,.3),9,lop5(1.7,1.4,1,.8,.6,.4),12,lop5(5,4.4,3.6,2.8,2,1),16,lop5(17,15,12,10,8,5))},{'line-cap':'round','line-join':'round','line-sort-key':['get','c']}),
  N('ray','ray','line',{'line-color':'#4a4a4a','line-width':rong(7,.7,12,1.8,16,4)}),N('ray2','ray','line',{'line-color':'#fff','line-width':rong(10,.6,12,1,16,2.5),'line-dasharray':[5,5]},{},{minzoom:10}),
  N('bang','bang','line',{'line-color':'#8d87a8','line-width':rong(10,1.5,16,16)}),
  L('dn','dn','circle',{'circle-radius':3,'circle-color':['case',['==',['get','n'],'Do that'],'#7a2e0e','#ffffff00'],'circle-stroke-color':'#7a2e0e','circle-stroke-width':1.3},{},{minzoom:7.5}),
  L('ldn','dn','symbol',{'text-color':'#7a2e0e',...vien},chu('t',11,{'text-offset':[0,.9],'text-anchor':'top'}),{minzoom:8.5}),
  L('lds','ds','symbol',{'text-color':['case',['>',['get','d'],200],'#fff','#134a70'],'text-halo-color':['case',['>',['get','d'],200],'#1f4f85','#d9eef6'],'text-halo-width':1.4},{...chu('d',11),'text-field':['to-string',['get','d']],'symbol-placement':'line','symbol-spacing':220},{minzoom:6.5,filter:['==',['get','m'],1]}),
  L('lbd','bd','symbol',{'text-color':'#7a4a18',...vien},{...chu('d',10),'text-field':['to-string',['get','d']],'symbol-placement':'line',visibility:'none'},{minzoom:9.5,filter:['==',['%',['get','d'],100],0]}),
  N('lsl','sl','symbol',{'text-color':'#22648f','text-halo-color':'#e6f4fb','text-halo-width':1.3},chu('n',11.5,{'text-font':['i'],'symbol-placement':'line','symbol-spacing':300}),{minzoom:9}),
  N('lho','ho','symbol',{'text-color':'#22648f','text-halo-color':'#e6f4fb','text-halo-width':1.3},chu('n',11.5,{'text-font':['i'],'text-max-width':8}),{minzoom:9}),
  N('ldn2','du','symbol',{'text-color':'#5b4636',...vien},chu('n',11,{'symbol-placement':'line','symbol-spacing':320}),{minzoom:12.5,filter:['has','n']}),
  L('ltx','tx','symbol',{'text-color':'#4b4b4b',...vien},chu('t',11.5),{minzoom:9.6}),
  N('ldr','du','symbol',{'text-color':'#fff','text-halo-color':['match',['get','c'],6,'#1b7a3d',5,'#b3321d','#8a5a00'],'text-halo-width':2.5},chu('r',10,{'text-font':['b'],'symbol-placement':'line','symbol-spacing':260,'text-rotation-alignment':'viewport','text-padding':8,'symbol-sort-key':['-',0,['get','c']]}),{minzoom:7.5,filter:['all',['has','r'],['any',['>=',['get','c'],5],['>=',['zoom'],10]]]}),
  N('ct','ct','symbol',{'text-color':'#33415a',...vien},{...chu('n',11.5,{'text-offset':[0,.9],'text-anchor':'top','text-optional':true,'text-max-width':9}),'icon-image':['get','k'],'icon-size':.5},{filter:['!=',['get','k'],'tn']}),
  N('ctn','ct','symbol',{'text-color':'#2b4a63',...vien},chu('n',11.5,{'text-font':['i'],'text-max-width':8}),{filter:['==',['get','k'],'tn']}),
  L('ltt','tt','symbol',{'text-color':'#7d2331',...vien},chu('t',['interpolate',['linear'],['zoom'],4,10,9,15],{'text-font':['b']}),{maxzoom:11}),
  L('ldd','dd','symbol',{'text-color':'#111',...vien},chu('t',12.5,{'text-font':['b']}),{minzoom:6.5}),
  N('ldi','di','symbol',{'text-color':'#3a2a00',...vien},chu('n',['interpolate',['linear'],['zoom'],8,11,13,13.5],{'text-variable-anchor':['top','bottom','left','right'],'text-radial-offset':.6,'text-justify':'auto','symbol-sort-key':['-',0,['get','a']]}),{minzoom:7}),
  L('ldb','db','symbol',{'text-color':'#3a2a00',...vien},chu('t',12,{'text-offset':[0,.8],'text-anchor':'top'}),{minzoom:6}),
  L('ltb','tb','symbol',{'text-color':'#eaf5ff','text-halo-color':'#1f4f85','text-halo-width':1.2},chu('t',['interpolate',['linear'],['zoom'],4,12,8,18],{'text-font':['i'],'text-letter-spacing':.12,'text-max-width':9}),{maxzoom:8.5}),
  {id:'sx',type:'fill',source:'toi',paint:{'fill-color':'#1769ff','fill-opacity':.14}},
  {id:'p',type:'circle',source:'p',paint:{'circle-radius':['interpolate',['linear'],['zoom'],4,5,11,8],'circle-color':['get','c'],'circle-stroke-color':'#fff','circle-stroke-width':2}},
  {id:'lp',type:'symbol',source:'p',minzoom:6,layout:{'text-field':['get','t'],'text-font':['b'],'text-size':13,'text-offset':[0,.9],'text-anchor':'top','text-optional':true},paint:{'text-color':'#10263f','text-halo-color':'#fff','text-halo-width':2}}]}});
map.on('styleimagemissing',e=>{const h=veHinh(e.id);if(h&&!map.hasImage(e.id))map.addImage(e.id,h)});
map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();
const dem=()=>{const h=$('bang').offsetHeight,hep=NHO_GON.matches;map.setPadding({top:0,left:0,right:0,bottom:hep?h:0});const c=map.project(map.getCenter());$('tam').style.left=c.x+'px';$('tam').style.top=c.y+'px';$('bao').style.bottom=(hep?h+16:32)+'px'};
new ResizeObserver(dem).observe($('bang'));map.on('resize',dem);
map.once('load',()=>{$('cho').remove();dem();veDiem();bangSo()});
map.on('error',e=>{if(e?.error&&!map.loaded()&&$('cho'))$('chopt').textContent='mạng chậm hoặc mất sóng'});

/* Bảng số ở tâm ngắm */
let toi=null,luot=0,bien=false;
function tenNoi(){const c=map.getCenter(),f=map.queryRenderedFeatures(map.project(c),{layers:['xa','ti','nn'].filter(i=>map.getLayer(i))})[0];
  if(!f)return'';const q=f.properties;if(f.layer.id==='xa')return({Xa:'Xã ',Phuong:'Phường ','Dac khu':'Đặc khu '}[q.l]||'')+q.t+', '+q.p;if(f.layer.id==='ti')return q.t;return'Ngoài Việt Nam'}
async function bangSo(){const c=map.getCenter(),l=++luot;$('td').textContent=chuTD(c.lng,c.lat);
  if(toi){const k=cach(toi,{la:c.lat,lo:c.lng});$('cach').hidden=false;$('cach').textContent=k.m<15?'Ngay chỗ bạn đứng':`Cách bạn ${chuCach(k.m)}, hướng ${so(k.g,0)}°`}
  let r;try{r=await doSau(c.lng,c.lat)}catch{if(l===luot){$('sau').textContent='Chưa có số';$('nguon').textContent='mất sóng, chưa tải được'}return}
  if(l!==luot)return;$('sau').textContent=chuSau(r);$('nguon').textContent=!r?'':r.n===1?'độ sâu, có số đo thật':r.n===2?'độ sâu, suy từ vệ tinh':'độ cao mặt đất';
  bien=!!r?.n;hienNoi()}
const hienNoi=()=>{$('noi').textContent=(map.getLayer('ti')&&tenNoi())||(bien?'Trên biển':'')};
let hen=0;map.on('move',()=>{if(!hen)hen=requestAnimationFrame(()=>{hen=0;const c=map.getCenter();$('td').textContent=chuTD(c.lng,c.lat)})});
map.on('moveend',()=>{const c=map.getCenter();ghi('nhin',{c:[c.lng,c.lat],z:map.getZoom()});bangSo()});map.on('idle',()=>hienNoi());
map.on('click',e=>{$('kq').hidden=true;$('q').blur();const f=map.queryRenderedFeatures([[e.point.x-12,e.point.y-12],[e.point.x+12,e.point.y+12]],{layers:['p']})[0];if(f&&L_.pts[f.properties.id]){const p=L_.pts[f.properties.id];map.easeTo({center:[p.lo,p.la]});moLuu(p)}else map.easeTo({center:e.lngLat,duration:300})});
$('td').onclick=()=>{kieu=(kieu+1)%3;ghi('kieu',kieu);bangSo()};
$('bto').onclick=()=>map.zoomIn();$('bnho').onclick=()=>map.zoomOut();
const den=(lo,la,z=11)=>map.flyTo({center:[lo,la],zoom:Math.max(map.getZoom(),z),duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:900});

/* Thông báo */
let hb;function bao(t,f){const b=$('bao');b.firstElementChild.textContent=t;const u=b.lastElementChild;u.hidden=!f;u.onclick=()=>{b.hidden=true;f()};b.hidden=false;clearTimeout(hb);hb=setTimeout(()=>b.hidden=true,f?7000:3200)}
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d&&d.id!=='dluu')d.close()});d.querySelector('.dong').onclick=()=>d.close()});

/* Điểm khảo sát: luôn ghi vào máy trước, rồi đồng bộ nếu có tài khoản */
const L_=doc('diem',{pts:{},dirty:{},gone:{}});let cot=null,dangDB=false,ttDB=TRONG_CLAUDE?'cho':'may';
const danhSach=()=>Object.values(L_.pts).sort((a,b)=>b.t-a.t);
function luuMay(){if(!ghi('diem',L_)&&ttDB!=='xong')bao('Máy không cho lưu. Hãy xuất CSV để giữ điểm.')}
function veDiem(){const a=danhSach();$('dem').textContent=a.length;map.getSource('p')?.setData({type:'FeatureCollection',features:a.map(p=>({type:'Feature',geometry:{type:'Point',coordinates:[p.lo,p.la]},properties:{id:p.id,t:p.ten,c:mau(p.loai)}}))});if($('dds').open)veDS()}
async function dongBo(){if(!cot||dangDB)return;dangDB=true;
  try{for(const id of Object.keys(L_.gone)){await cot.doc(id).delete();delete L_.gone[id]}
    for(const id of Object.keys(L_.dirty)){const p=L_.pts[id];if(p)await cot.doc(id).set({...p});if(L_.pts[id]?.u===p?.u)delete L_.dirty[id]}ttDB='xong'}catch(e){ttDB='loi'}
  dangDB=false;luuMay();if($('dds').open)veDS();if(ttDB==='xong'&&(Object.keys(L_.dirty).length||Object.keys(L_.gone).length))dongBo()}
function doi(id){L_.dirty[id]=1;delete L_.gone[id];luuMay();veDiem();dongBo()}
function xoa(id){const p=L_.pts[id];delete L_.pts[id];delete L_.dirty[id];L_.gone[id]=1;luuMay();veDiem();dongBo();bao(`Đã xóa ${p.ten}`,()=>{p.u=Date.now();L_.pts[id]=p;doi(id)})}
if(TRONG_CLAUDE)(async()=>{try{
  const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]),id=us&&await us.id();if(!db||!id){ttDB='may';return}
  const c=db.collection('data/users/'+id);
  c.onSnapshot(s=>{if(s.metadata.fromCache)return;const co=new Set;for(const d of s.docs){co.add(d.id);const x=d.data();if(!L_.gone[d.id]&&!L_.dirty[d.id]&&isFinite(x.la)&&isFinite(x.lo))L_.pts[d.id]={...x,id:d.id,ten:String(x.ten??''),loai:String(x.loai??''),ghi:String(x.ghi??'')}}
    for(const k of Object.keys(L_.pts))if(!co.has(k)&&!L_.dirty[k])delete L_.pts[k];ttDB='xong';if(!cot){cot=c;dongBo()}luuMay();veDiem()},()=>{ttDB='loi';cot=null});
}catch{ttDB='may'}})();
addEventListener('online',()=>{dongBo();bangSo()});

$('floai').innerHTML=LOAI.map(([t,c],i)=>`<label><input type="radio" name="loai" id="loai${i}" value="${t}"><span><i style="background:${c}"></i>${t}</span></label>`).join('');
let sua=null,sauBD=null;const F=['ften','fvi','fkinh','fdo','fghi'];
const nhap=s=>{s=String(s).trim().replace(',','.');return s===''?null:Number(s)};
function hienBD(){$('fbd').textContent=sauBD?.n?`Trên bản đồ: ${chuSau(sauBD)}, ${sauBD.n===1?'có số đo thật':'suy từ vệ tinh'}.`:sauBD?`Trên bản đồ: ${chuSau(sauBD).toLowerCase()} (đất liền).`:''}
async function moLuu(p,nhapDo){sua=p?.id||null;const c=map.getCenter();$('tluu').textContent=sua?'Sửa điểm':'Lưu điểm';$('bxoa').hidden=!sua;$('floi').textContent='';
  $('ften').value=p?.ten??'Điểm '+(1+Math.max(0,...danhSach().map(x=>+(/^Điểm (\d+)$/.exec(x.ten)?.[1]??0))));$('fvi').value=(p?.la??c.lat).toFixed(6);$('fkinh').value=(p?.lo??c.lng).toFixed(6);$('fdo').value=p?.dodo??'';$('fghi').value=p?.ghi??'';
  const l=p?.loai??doc('loai',LOAI[0][0]);document.querySelectorAll('[name=loai]').forEach(r=>r.checked=r.value===l);if(nhapDo)F.forEach((f,i)=>$(f).value=nhapDo.v[i]);
  sauBD=null;hienBD();if(!$('dluu').open)$('dluu').showModal();capBD()}
async function capBD(){const la=nhap($('fvi').value),lo=nhap($('fkinh').value);try{sauBD=la&&lo?await doSau(lo,la):null}catch{sauBD=null}hienBD()}
$('fvi').onchange=$('fkinh').onchange=capBD;
$('fluu').addEventListener('input',()=>ghi('nhap',{id:sua,v:F.map(f=>$(f).value)}));$('dluu').addEventListener('close',()=>{try{localStorage.removeItem('nhap')}catch{}});
$('fluu').onsubmit=e=>{e.preventDefault();const la=nhap($('fvi').value),lo=nhap($('fkinh').value),dd=nhap($('fdo').value),ten=$('ften').value.trim();
  const l=!ten?'Hãy đặt tên cho điểm.':!(la>=-90&&la<=90&&lo>=-180&&lo<=180)||la===null||lo===null?'Tọa độ chưa đúng. Ví dụ vĩ độ 12.23880, kinh độ 109.19670.':dd!==null&&!(dd>=0&&dd<12000)?'Độ sâu phải là số mét, ví dụ 24,5.':'';
  $('floi').textContent=l;if(l)return;const loai=document.querySelector('[name=loai]:checked')?.value??LOAI[4][0],t=Date.now(),id=sua||'d'+t.toString(36)+Math.random().toString(36).slice(2,6);ghi('loai',loai);
  L_.pts[id]={id,ten,loai,la,lo,dodo:dd,bd:sauBD?Math.round(-sauBD.z*10)/10:null,ng:sauBD?.n??null,ghi:$('fghi').value.trim(),t:L_.pts[id]?.t??t,u:t};doi(id);$('dluu').close();bao(sua?'Đã sửa điểm':`Đã lưu ${ten}`)};
$('bxoa').onclick=()=>{const i=sua;$('dluu').close();xoa(i)};$('bluu').onclick=()=>moLuu();

const chuTT=()=>{const n=Object.keys(L_.dirty).length+Object.keys(L_.gone).length;return ttDB==='xong'&&!n?'Đã lưu vào tài khoản Claude của bạn. Mở bằng máy khác vẫn thấy, người khác không xem được.':ttDB==='may'?'Điểm chỉ nằm trên máy này. Hãy xuất CSV thường xuyên để giữ bản sao.':n?`Đã lưu trên máy. ${n} thay đổi đang chờ đồng bộ.`:'Đang kết nối nơi lưu…'};
function veDS(){const a=danhSach(),u=$('ds');$('tt').textContent=chuTT();u.replaceChildren();['xcsv','xmi','xgj'].forEach(i=>$(i).disabled=!a.length);
  if(!a.length){const li=document.createElement('li');li.className='trong';li.textContent='Chưa có điểm nào. Kéo bản đồ cho dấu ngắm vào vị trí cần lưu rồi bấm Lưu điểm này.';u.append(li);return}
  for(const p of a){const li=document.createElement('li'),b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span'),h=document.createElement('b'),m=document.createElement('small'),e=document.createElement('button');
    b.className='di';i.style.background=mau(p.loai);h.textContent=p.ten;const d=p.dodo!=null?`đo ${so(+p.dodo,1)} m`:p.bd!=null&&p.ng?`bản đồ ${so(+p.bd,1)} m`:'';m.textContent=[p.loai,d,toi?'cách '+chuCach(cach(toi,p).m):new Date(p.t).toLocaleString('vi-VN',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})].filter(Boolean).join(' · ');
    s.append(h,m);b.append(i,s);b.onclick=()=>{$('dds').close();den(p.lo,p.la)};e.className='sua';e.textContent='Sửa';e.setAttribute('aria-label','Sửa '+p.ten);e.onclick=()=>{$('dds').close();moLuu(p)};li.append(b,e);u.append(li)}}
$('bds').onclick=()=>{veDS();$('dds').showModal()};

/* Xuất, nhập */
const ngay=()=>{const d=new Date,z=x=>String(x).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`},gio=t=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,16).replace('T',' ')};
async function tep(ten,data){try{
  if(TRONG_CLAUDE){const d=await claude.use('downloads');if(!d)throw{code:'unavailable'};await d.save({filename:ten,data});bao('Đã xuất '+ten);return}
  const f=new File([data],ten);if(navigator.canShare?.({files:[f]})&&/iP|Android/.test(navigator.userAgent)){await navigator.share({files:[f]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ten;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)
 }catch(e){if(e.code==='declined'||e.name==='AbortError')return;$('dds').close();bao('Ở đây chưa xuất được file. Hãy mở trang trên máy tính.')}}
const COT=['ten','loai','vi_do','kinh_do','do_sau_do_m','do_sau_ban_do_m','nguon_ban_do','ghi_chu','thoi_gian'],hang=p=>[p.ten,p.loai,p.la.toFixed(6),p.lo.toFixed(6),p.dodo??'',p.ng?p.bd:'',p.ng===1?'đo thật':p.ng===2?'suy từ vệ tinh':'',p.ghi,gio(p.t)];
$('xcsv').onclick=()=>tep(`diem-khao-sat-${ngay()}.csv`,'\ufeff'+[COT,...danhSach().map(hang)].map(r=>r.map(v=>/[",\n\r]/.test(v=String(v))?`"${v.replace(/"/g,'""')}"`:v).join(',')).join('\r\n'));
$('xgj').onclick=()=>tep(`diem-khao-sat-${ngay()}.json`,JSON.stringify({type:'FeatureCollection',features:danhSach().map(p=>({type:'Feature',geometry:{type:'Point',coordinates:[p.lo,p.la]},properties:Object.fromEntries(COT.map((c,i)=>[c,hang(p)[i]]))}))},null,1));
const THANH={'\u0300':0xCC,'\u0309':0xD2,'\u0303':0xDE,'\u0301':0xEC,'\u0323':0xF2},CHU={'ă':0xE3,'Ă':0xC3,'đ':0xF0,'Đ':0xD0,'ơ':0xF5,'Ơ':0xD5,'ư':0xFD,'Ư':0xDD,'â':0xE2,'Â':0xC2,'ê':0xEA,'Ê':0xCA,'ô':0xF4,'Ô':0xD4};
function cp1258(s){const o=[];for(const c of s.normalize('NFC')){let b=c.normalize('NFD'),t=0;for(const k in THANH)if(b.includes(k)){t=THANH[k];b=b.replace(k,'')}b=b.normalize('NFC');o.push(b.charCodeAt(0)<128?b.charCodeAt(0):CHU[b]??63);if(t)o.push(t)}return new Uint8Array(o)}
const CRC=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n});
function zip(fs){const p=[],tt=[];let o=0;const w=(...a)=>{const b=new DataView(new ArrayBuffer(a.reduce((s,x)=>s+x[1],0)));let i=0;for(const[v,n]of a){n===2?b.setUint16(i,v,true):b.setUint32(i,v,true);i+=n}return new Uint8Array(b.buffer)};
  for(const[n,d]of fs){let c=-1;for(const x of d)c=CRC[(c^x)&255]^c>>>8;c=~c>>>0;const t=new TextEncoder().encode(n),h=[[20,2],[0,2],[0,2],[0,2],[0x5921,2],[c,4],[d.length,4],[d.length,4],[t.length,2],[0,2]];p.push(w([0x04034b50,4],...h),t,d);tt.push(w([0x02014b50,4],[20,2],...h,[0,2],[0,2],[0,2],[0,4],[o,4]),t);o+=30+t.length+d.length}
  const l=tt.reduce((s,x)=>s+x.length,0);return new Blob([...p,...tt,w([0x06054b50,4],[0,2],[0,2],[fs.length,2],[fs.length,2],[l,4],[o,4],[0,2])])}
$('xmi').onclick=()=>{const a=danhSach(),q=s=>'"'+String(s??'').replace(/"/g,"'").replace(/\s+/g,' ').slice(0,120)+'"';
  const mif='Version 300\r\nCharset "WindowsVietnamese"\r\nDelimiter ","\r\nCoordSys Earth Projection 1, 104\r\nColumns 7\r\n  TEN Char(160)\r\n  LOAI Char(40)\r\n  SAU_DO_M Char(12)\r\n  SAU_BANDO_M Char(12)\r\n  NGUON Char(40)\r\n  GHI_CHU Char(250)\r\n  THOI_GIAN Char(20)\r\nData\r\n\r\n'+a.map(p=>`Point ${p.lo.toFixed(6)} ${p.la.toFixed(6)}\r\n    Symbol (34,${parseInt(mau(p.loai).slice(1),16)},12)\r\n`).join('');
  const mid=a.map(p=>[q(p.ten),q(p.loai),q(p.dodo??""),q(p.ng?p.bd:""),q(p.ng===1?'đo thật':p.ng===2?'suy từ vệ tinh':''),q(p.ghi),q(gio(p.t))].join(',')).join('\r\n')+'\r\n';tep(`diem-khao-sat-mapinfo-${ngay()}.zip`,zip([['Diem_khao_sat.mif',cp1258(mif)],['Diem_khao_sat.mid',cp1258(mid)]]))};
function docCSV(s){const r=[[]];let c='',q=false;s=s.replace(/^\ufeff/,'');const ph=(s.split('\n')[0].match(/;/g)||[]).length>3?';':',';for(let i=0;i<s.length;i++){const x=s[i];if(q){if(x==='"')s[i+1]==='"'?(c+='"',i++):q=false;else c+=x}else if(x==='"')q=true;else if(x===ph){r.at(-1).push(c);c=''}else if(x==='\n'){r.at(-1).push(c);c='';r.push([])}else if(x!=='\r')c+=x}r.at(-1).push(c);return r.filter(a=>a.length>1)}
$('nhap').onclick=()=>$('ftep').click();
$('ftep').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=docCSV(await f.text()),h=r.shift()?.map(x=>x.trim().toLowerCase())??[],k=n=>h.indexOf(n);if(k('vi_do')<0||k('kinh_do')<0){$('dds').close();bao('File cần có cột vi_do và kinh_do.');return}
  let n=0,b=0;const co=new Set(danhSach().map(p=>p.ten+p.la.toFixed(5)+p.lo.toFixed(5)));for(const a of r){const g=c=>k(c)<0?'':a[k(c)]??'',la=nhap(g('vi_do')),lo=nhap(g('kinh_do')),ten=(g('ten')||'Điểm nhập').slice(0,80);if(!(Math.abs(la)<=90&&Math.abs(lo)<=180)||la===null||lo===null||co.has(ten+la.toFixed(5)+lo.toFixed(5))){b++;continue}
    const t=Date.parse(g('thoi_gian').replace(' ','T'))||Date.now(),id='d'+Date.now().toString(36)+(n++).toString(36)+Math.random().toString(36).slice(2,6),ng=g('nguon_ban_do'),dd=nhap(g('do_sau_do_m')),bd=nhap(g('do_sau_ban_do_m'));L_.pts[id]={id,ten,loai:g('loai')||'Khác',la,lo,dodo:isFinite(dd)?dd:null,bd:isFinite(bd)?bd:null,ng:ng==='đo thật'?1:ng?2:null,ghi:g('ghi_chu').slice(0,2000),t,u:Date.now()};L_.dirty[id]=1}
  luuMay();veDiem();dongBo();$('dds').close();bao(`Đã nhập ${n} điểm`+(b?`, bỏ qua ${b} dòng trùng hoặc sai`:''))};

/* Tìm */
const khongDau=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();let dd=null;const TL_={}, TL={sb:'Sân bay',cg:'Cảng',pha:'Bến tàu, phà',ga:'Ga tàu',hd:'Hải đăng',tn:'Vịnh, mũi, bãi',tinh:'Tỉnh, thành phố',dao:'Đảo, bãi',dd:'Địa danh',bien:'Vùng biển'},TX={Xa:'Xã',Phuong:'Phường','Dac khu':'Đặc khu'};
async function tim(){const s=$('q').value.trim(),u=$('kq');if(!s){u.hidden=true;return[]}const t=docTD(s);let a=[];
  if(t)a=[[chuTD(t.lo,t.la,0),'Tọa độ',t.lo,t.la]];else{if(!dd)try{dd=fetch(url('places2.json')).then(r=>r.json()).then(x=>x.map(p=>[...p,khongDau(p[0])]));dd=await dd}catch{dd=null;return[]}dd=await dd;
    const k=khongDau(s).replace(/^(xa|phuong|dac khu|tinh|dao)\s+/,''),kq=[];for(const p of dd){const i=p[4].indexOf(k);if(i>=0)kq.push([(p[4]===k?0:i===0?1:p[4][i-1]===' '?2:3)+({tinh:0,dao:.1,dd:.2,bien:.1}[p[1]]??.5),p])}a=kq.sort((x,y)=>x[0]-y[0]).slice(0,12).map(x=>x[1]);
    a=[...danhSach().filter(p=>khongDau(p.ten).includes(k)).slice(0,4).map(p=>[p.ten,'Điểm đã lưu',p.lo,p.la]),...a]}
  if(s!==$('q').value.trim())return a;u.replaceChildren();for(const p of a){const li=document.createElement('li'),b=document.createElement('button'),m=document.createElement('small'),x=p[1].split('|');b.type='button';b.textContent=p[0];m.textContent=x[1]?`${TX[x[0]]||''}, ${x[1]}`:TL[x[0]]||x[0];b.append(m);b.onclick=()=>chon(p);li.append(b);u.append(li)}
  if(!a.length){const li=document.createElement('li'),b=document.createElement('p');b.textContent='Không thấy. Thử tên ngắn hơn, hoặc tọa độ như 12.2388, 109.1967.';li.append(b);u.append(li)}u.hidden=false;return a}
function chon(p){$('kq').hidden=true;$('q').blur();den(p[2],p[3],{tinh:8,bien:6,dd:10}[p[1]]??11)}
$('q').oninput=tim;$('q').onfocus=()=>$('q').value&&tim();$('tim').onsubmit=async e=>{e.preventDefault();const a=await tim();if(a[0])chon(a[0])};addEventListener('keydown',e=>{if(e.key==='Escape')$('kq').hidden=true});

/* Lớp */
const LOP=[['Màu và bóng đáy biển',['nen'],1],['Đường đẳng sâu',['ds','lds'],1],['Bãi cạn, đồi ngầm, núi ngầm',['dn','ldn'],1],['Rạn san hô',['ran'],1],['Đường giao thông',['dv','du','ldr','ldn2'],1],['Sông, hồ, kênh',['nuoc','sl','lsl','lho'],1],['Đường sắt, sân bay, cảng, hải đăng',['ray','ray2','bang','ct'],1],['Đường bình độ đất liền',['bd','lbd'],0],['Ranh giới tỉnh',['rt','ltt'],1],['Ranh giới xã, phường',['rx','ltx'],1],['Tên đảo, địa danh',['ldb','ldi','ctn','ldd','ltb'],1],['Điểm của tôi',['p','lp'],1]],bl=doc('lop2',LOP.map(x=>x[2]));
$('lop').innerHTML=LOP.map((x,i)=>`<label for="l${i}">${x[0]}<input type="checkbox" id="l${i}" ${bl[i]?'checked':''}></label>`).join('');
const ap=i=>LOP[i][1].forEach(l=>map.setLayoutProperty(l,'visibility',bl[i]?'visible':'none'));map.once('load',()=>LOP.forEach((_,i)=>ap(i)));$('lop').onchange=e=>{const i=+e.target.id.slice(1);bl[i]=+e.target.checked;ghi('lop2',bl);ap(i)};$('blop').onclick=()=>$('dlop').showModal();

/* GPS */
let canh=null,ghimToi=null;
function moDan(t){$('ogps').textContent=t;$('lgps').textContent='';$('dgps').showModal()}
function tatGPS(){navigator.geolocation.clearWatch(canh);canh=null;toi=null;ghimToi?.remove();ghimToi=null;map.getSource('toi').setData({type:'FeatureCollection',features:[]});$('bgps').classList.remove('bat');$('cach').hidden=true}
$('bgps').onclick=()=>{
  if(TRONG_CLAUDE){moDan('Bản mở trong Claude không được dùng GPS. Trên iPhone, mở ứng dụng La bàn, chạm giữ dòng tọa độ để sao chép, rồi dán vào đây. Bản đặt trên trang web riêng thì định vị tự động.');return}
  if(!navigator.geolocation||!isSecureContext){moDan('Máy này không cho định vị. Hãy mở trang bằng địa chỉ https, hoặc dán tọa độ vào đây.');return}
  if(canh!==null){if(toi&&cach(toi,{la:map.getCenter().lat,lo:map.getCenter().lng}).m>30){den(toi.lo,toi.la,13);return}tatGPS();return}
  let dau=true;$('bgps').classList.add('bat');bao('Đang tìm vị trí…');
  canh=navigator.geolocation.watchPosition(v=>{const c=v.coords;toi={la:c.latitude,lo:c.longitude,s:c.accuracy};if(!ghimToi){const e=document.createElement('div');e.className='toi';ghimToi=new maplibregl.Marker({element:e}).setLngLat([toi.lo,toi.la]).addTo(map)}ghimToi.setLngLat([toi.lo,toi.la]);
    const k=c.accuracy/111320,g=Array.from({length:41},(_,i)=>[toi.lo+k*Math.cos(i*Math.PI/20)/Math.cos(toi.la*rad),toi.la+k*Math.sin(i*Math.PI/20)]);map.getSource('toi').setData({type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[g]}});
    if(dau){dau=false;den(toi.lo,toi.la,13);bao(`Sai số khoảng ${so(c.accuracy,0)} m`)}else bangSo()},e=>{if(e.code===1){tatGPS();moDan('Bạn chưa cho trang dùng vị trí. Vào Cài đặt, Quyền riêng tư, Dịch vụ định vị, Trang web Safari để bật, hoặc dán tọa độ vào đây.')}else if(dau)bao('Chưa bắt được GPS, đang thử tiếp')},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})};
$('fgps').onsubmit=e=>{e.preventDefault();const t=docTD($('ptd').value);if(!t){$('lgps').textContent='Chưa đọc được tọa độ này. Ví dụ: 12.2388, 109.1967.';return}$('dgps').close();$('ptd').value='';den(t.lo,t.la,13)};

/* Bản đặt ngoài Claude: dùng khi mất sóng */
if(!TRONG_CLAUDE&&'serviceWorker'in navigator&&isSecureContext&&document.querySelector('link[rel=manifest]')){navigator.serviceWorker.register('sw.js').catch(()=>{});$('ngoai').hidden=false;if(doc('datai2',0))$('otai').textContent='Bản đồ đã có trên máy này.';
  $('btai').onclick=async()=>{const b=$('btai'),g=$('ptai');b.disabled=true;g.hidden=false;try{await navigator.storage?.persist?.();const l=await(await fetch('list.json')).json(),c=await caches.open('bien-dl'),tong=l.reduce((s,x)=>s+x[1],0);let d=0;const h=[...l];
    await Promise.all([1,2,3,4].map(async()=>{for(let x;x=h.shift();){const u=url(''+x[0]);if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error(r.status);await c.put(u,r)}d+=x[1];g.value=d/tong;$('otai').textContent=`${so(d/1e6,0)} / ${so(tong/1e6,0)} MB`}}));ghi('datai2',1);$('otai').textContent='Xong. Từ giờ mở được khi mất sóng.'}catch{$('otai').textContent='Tải dở vì mạng. Bấm lại để tải tiếp phần còn thiếu.'}b.disabled=false;g.hidden=true}}
{const n=doc('nhap',null);if(n)map.once('load',()=>moLuu(n.id?L_.pts[n.id]:null,n))}
if(location.hash==='#thu')window.thu={map,doSau,docTD,cp1258,L_}
}
