'use strict';
{
const $=i=>document.getElementById(i),TRONG_CLAUDE=!!window.claude,NHO_GON=matchMedia('(max-width:819px)');
const LOAI=[['Khảo sát','#c4106f'],['Rạn san hô','#e8590c'],['Neo đậu','#1769b0'],['Nguy hiểm','#c92a2a'],['Khác','#5f3dc4']];
/* Ký hiệu điểm: hình 32x32, biểu tượng nét 24x24 */
const DANG={tron:['Tròn','M16 4a12 12 0 1 0 0 24a12 12 0 1 0 0-24z',16,.7],vuong:['Vuông','M7 4.500h18a2.500 2.500 0 0 1 2.500 2.500v18a2.500 2.500 0 0 1-2.500 2.500H7A2.500 2.500 0 0 1 4.500 25V7A2.500 2.500 0 0 1 7 4.500z',16,.74],thoi:['Thoi','M16 1.500 30.500 16 16 30.500 1.500 16z',16,.6],tam:['Tam giác','M16 2.500 30.500 28h-29z',19.7,.5],nguoc:['Tam giác ngược','M16 29.500 1.500 4h29z',12.3,.5],luc:['Lục giác','M16 2 28.500 9v14L16 30 3.500 23V9z',16,.7],sao:['Ngôi sao','M16 1.500 20.400 10.900 30.700 12.200 23.100 19.300 25.100 29.500 16 24.500 6.900 29.500 8.900 19.300 1.300 12.200 11.600 10.900z',17,.46],ghim:['Ghim','M16 31C9 22.500 5 18 5 12.500a11 11 0 0 1 22 0C27 18 23 22.500 16 31z',12.5,.62],tran:['Chỉ biểu tượng','',16,1.05]};
const ICON={khong:['Không có',''],sanho:['San hô','M12 21V4M12 17l-6-3.500V8M6 11.500 3 9M12 13.500l6-3.500V5M18 8.500 21 6'],rong:['Rong biển','M7 21c-3.500-3 3-5.500 0-9s2.500-5.500 0-9M16 21c3.500-3-3-5 0-8.500s-2-4.500 0-7.500'],ca:['Cá','M2.500 12C6 6 13 6 17 12c-4 6-11 6-14.500 0zM17 12l4.500-4.500v9zM7.500 11.300v.01'],day:['Động vật đáy','M12 2.800l2.700 6.100 6.600.700-4.900 4.500 1.400 6.500L12 17.300l-5.800 3.300 1.400-6.500L2.700 9.600l6.600-.700z'],lan:['Lặn','M3 7h13v5a3 3 0 0 1-3 3h-1.200L9.500 13l-2.300 2H6a3 3 0 0 1-3-3zM20.500 3v12a4 4 0 0 1-4 4H12'],mau:['Mẫu nước','M8.500 3h7M10 3v6l-5.300 9a2 2 0 0 0 1.800 3h11a2 2 0 0 0 1.800-3L14 9V3M7.500 15h9'],nhiet:['Nhiệt độ','M9.500 13.500V5a2.500 2.500 0 0 1 5 0v8.500a4.500 4.500 0 1 1-5 0zM12 9v8'],anh:['Chụp ảnh','M4 7h3.500l1.700-3h5.600l1.700 3H20a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 10a3.300 3.300 0 1 0 0 6.600 3.300 3.300 0 0 0 0-6.600z'],neo:['Neo','M12 7.500V21M12 2.800a2.300 2.300 0 1 0 0 4.700 2.300 2.300 0 0 0 0-4.700zM8 11h8M3.500 13.500c.5 4.500 4 7.500 8.500 7.500s8-3 8.500-7.500'],phao:['Phao','M7.500 16.500l3-9h3l3 9zM12 7.500V3M3 20.500c2 0 2.500-1.500 4.500-1.500s2.500 1.500 4.500 1.500 2.500-1.500 4.500-1.500 2.500 1.500 4.500 1.500'],thuyen:['Thuyền','M3 15.500h18L18 20.500H6zM11 15.500V3l7 9h-7'],co:['Cờ','M6 21V3.500M6 4.500h13l-3.500 4.300L19 13H6'],nha:['Nhà, cảng','M3.500 11.500 12 4l8.500 7.500M6 10v10h12V10M10 20v-5h4v5'],canh:['Cảnh báo','M12 3.500v11M12 20v.01'],cong:['Dấu cộng','M12 4v16M4 12h16']};
const MAU=['#c4106f','#c92a2a','#d9480f','#a66a00','#2b8a3e','#0b7285','#1769b0','#5f3dc4','#343a40'],CO3={1:'Nhỏ',2:'Vừa',3:'Lớn'};
const MACDINH={'Khảo sát':['tron','khong'],'Rạn san hô':['tron','sanho'],'Neo đậu':['vuong','neo'],'Nguy hiểm':['tam','canh'],'Khác':['ghim','khong']};
const mauLoai=l=>(LOAI.find(x=>x[0]===l)||LOAI[4])[1];
function kieuCua(p){const d=MACDINH[p?.loai]||MACDINH['Khác'];return{h:Object.hasOwn(DANG,p?.hinh)?p.hinh:d[0],i:Object.hasOwn(ICON,p?.icon)?p.icon:d[1],m:/^#[0-9a-f]{6}$/i.test(p?.mau)?p.mau:mauLoai(p?.loai),c:[1,2,3].includes(+p?.co)?+p.co:2}}
const mau=p=>kieuCua(p).m,maKH=k=>`kh|${k.h}|${k.i}|${k.m}`;
function phanKH(k){let h=k.h,i=k.i;if(h==='tran'&&i==='khong')h='tron';const d=DANG[h];return{d,p:ICON[i][1],nen:d[1],w:h==='tran'?2.2:i==='canh'?3.6:2.4}}
function svgKH(k){const{d,p,nen,w}=phanKH(k),t=`transform="translate(16 ${d[2]}) scale(${d[3]}) translate(-12 -12)" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return`<svg viewBox="-1 -1 34 34" aria-hidden="true">${nen?`<path d="${nen}" fill="${k.m}" stroke="#fff" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/>`:`<path d="${p}" ${t} stroke="#fff" stroke-width="5.5"/>`}${p?`<path d="${p}" ${t} stroke="${nen?'#fff':k.m}" stroke-width="${w}"/>`:''}</svg>`}
function anhKH(ma){const[,h,i,m]=ma.split('|');if(!DANG[h]||!ICON[i])return;const{d,p,nen,w}=phanKH({h,i}),c=document.createElement('canvas');c.width=c.height=108;const g=c.getContext('2d');g.scale(3,3);g.translate(2,2);g.lineJoin=g.lineCap='round';
  if(nen){const q=new Path2D(nen);g.lineWidth=3;g.strokeStyle='#fff';g.stroke(q);g.fillStyle=m;g.fill(q)}
  if(p){const q=new Path2D(p);g.translate(16,d[2]);g.scale(d[3],d[3]);g.translate(-12,-12);if(!nen){g.lineWidth=5.5;g.strokeStyle='#fff';g.stroke(q)}g.lineWidth=w;g.strokeStyle=nen?'#fff':m;g.stroke(q)}return g.getImageData(0,0,108,108)}
const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const so=(x,n)=>x.toLocaleString('vi-VN',{minimumFractionDigits:n,maximumFractionDigits:n});
const url=p=>new URL(p,document.baseURI).href;
/* Số phiên bản nằm trong tên file dữ liệu: đổi dữ liệu là đổi tên, không lẫn bản cũ */
const BAN='b6-',tepDL=t=>/^(n\d|places)/.test(t)?t:BAN+t;

/* Kho dữ liệu: mỗi file .bin gồm mục lục JSON và nhiều mảnh nén gzip */
const kho=new Map();
let daBao=0;const thieu=t=>{if(!daBao++)setTimeout(()=>bao(`Thiếu file ${t}. Hãy tải đủ bộ file lên.`,null,15000),1500)};
async function goi(ten){
  if(kho.has(ten)){const v=kho.get(ten);kho.delete(ten);kho.set(ten,v);return v}
  const p=(async()=>{const r=await fetch(url(tepDL(ten)));if(!r.ok){if(r.status===404)thieu(tepDL(ten));throw Error(r.status)}const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true);return{b,o:4+n,m:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))}})();
  kho.set(ten,p);p.catch(()=>kho.delete(ten));
  if(kho.size>24)for(const k of kho.keys())if(k!=='t0.bin'&&k!=='n0.bin'){kho.delete(k);break}
  return p}
async function manh(ten,khoa){const g=await goi(ten),e=g.m[khoa];if(!e)return new ArrayBuffer(0);
  return new Response(new Blob([new Uint8Array(g.b,g.o+e[0],e[1])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const CO=new Set(["t0","t100_55","t100_56","t100_57","t100_58","t100_59","t100_60","t100_61","t100_62","t101_55","t101_56","t101_57","t101_58","t101_59","t101_60","t101_61","t101_62","t102_55","t102_56","t102_57","t102_58","t102_59","t102_60","t102_61","t102_62","t103_55","t103_56","t103_57","t103_58","t103_59","t103_60","t103_61","t103_62","t104_55","t104_56","t104_57","t104_58","t104_59","t104_60","t104_61","t104_62","t105_55","t105_56","t105_57","t105_58","t105_59","t105_60","t105_61","t105_62","n0","n100_55","n100_56","n100_57","n100_60","n101_55","n101_56","n101_57","n101_58","n101_59","n101_60","n101_61","n102_55","n102_56","n102_57","n102_58","n102_59","n102_60","n103_60","n104_59","n104_60","n104_61"]);
maplibregl.addProtocol('kho',async q=>{
  const a=q.url.slice(6).split('/');
  if(a[0]==='chu')return{data:await manh('t0.bin',a[1]+'-'+a[2].split('-')[0])};
  const [z,x,y]=a.slice(1).map(Number),t=a[0]+(z<7?0:`${x>>(z-7)}_${y>>(z-7)}`);
  return{data:CO.has(t)?await manh(t+'.bin',`${z}/${x}/${y}`):new ArrayBuffer(0)}});

/* Một mặt đáy biển duy nhất: đường đẳng sâu được vẽ từ chính lưới này.
   m: toàn vùng, bước 1/480 độ. v: ven bờ Việt Nam, bước 1/2400 độ. Mỗi mảnh nén sai phân, giá trị dương là sâu, âm là đất. */
const VEN=new Set(["v1_5","v1_7","v2_0","v2_1","v2_2","v2_3","v2_4","v2_5","v2_6","v2_7","v3_0","v3_1","v3_2","v3_3","v3_5","v3_6","v4_3","v5_3","v5_4","v6_2","v6_3","v6_4","v6_5","v7_1","v7_2","v8_2","v8_3"]),luoi=new Map(),B0=1/480,GX=[-400,0,4000,5600,8100],GY=[-20,0,200,1000,6000],GIAI=new Float32Array(8501);
for(let q=-400;q<=8100;q++){let k=0;while(k<3&&q>GX[k+1])k++;GIAI[q+400]=GY[k]+(q-GX[k])*(GY[k+1]-GY[k])/(GX[k+1]-GX[k])}
function boMa(u,o,n){const r=new Int32Array(n*n),k=n*n;for(let y=0,p=0;y<n;y++)for(let x=0;x<n;x++,p++){const z=u[o+p]|u[o+k+p]<<8;r[p]=(z>>>1^-(z&1))+(x?r[p-1]:0)+(y?r[p-n]:0)-(x&&y?r[p-n-1]:0)}return r}
function layLuoi(ten,khoa,n,them){const k=ten+khoa;if(!luoi.has(k)){const p=manh(ten,khoa).then(b=>{if(!b.byteLength)return null;const u=new Uint8Array(b),h=Float32Array.from(boMa(u,0,n),q=>GIAI[Math.max(0,Math.min(8500,q+400))]);return them?{h,cao:boMa(u,2*n*n,481),co:u.subarray(2*n*n+2*481*481)}:{h}});
  luoi.set(k,p);p.catch(()=>luoi.delete(k));if(luoi.size>14)luoi.delete(luoi.keys().next().value)}return luoi.get(k)}
const noi=(a,n,y,x)=>{y=Math.max(0,Math.min(n-1,y));x=Math.max(0,Math.min(n-1,x));const j=Math.min(n-2,Math.floor(y)),i=Math.min(n-2,Math.floor(x)),v=y-j,u=x-i,p=j*n+i;return(a[p]*(1-u)+a[p+1]*u)*(1-v)+(a[p+n]*(1-u)+a[p+n+1]*u)*v};
async function doSau(lo,la){
  if(lo<102||lo>=118||la<=4||la>=24)return null;
  const x=Math.max(0,Math.min(7679,(lo-102)/B0-.5)),y=Math.max(0,Math.min(9599,(la-4)/B0-.5)),I=Math.floor(x/960),K=Math.floor(y/960),m=await layLuoi(`m${K>>1}_${I>>1}.bin`,K+'_'+I,961,true);
  const i=Math.floor(x/48),j=Math.floor(y/48),g=`v${Math.floor(j/20)}_${Math.floor(i/20)}`,v=VEN.has(g)?await layLuoi(g+'.bin',j+'_'+i,241):null;
  const h=v?noi(v.h,241,(y-j*48)*5,(x-i*48)*5):noi(m.h,961,y-K*960,x-I*960),p=(y+.5)/2-.5-K*480,q=(x+.5)/2-.5-I*480;
  return h>0?{z:-h,n:m.co[Math.max(0,Math.round(p))*481+Math.max(0,Math.round(q))]}:{z:noi(m.cao,481,p,q),n:0,h}}
const NG={1:'có số đo thật',2:'suy từ vệ tinh',3:'ước tính sát bờ'};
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
/* Trắc địa WGS84: Vincenty cho khoảng cách, chiếu đồng diện tích cho diện tích */
const rad=Math.PI/180,EA=6378137,EF=1/298.257223563,EB=EA*(1-EF),EE=Math.sqrt(EF*(2-EF));
function cach(a,b){const U=x=>Math.atan((1-EF)*Math.tan(x*rad)),u=U(a.la),v=U(b.la),su=Math.sin(u),cu=Math.cos(u),sv=Math.sin(v),cv=Math.cos(v),L=(b.lo-a.lo)*rad;let l=L,ss,cs,s,c2,cm,sl,cl;if(a.la===b.la&&a.lo===b.lo)return{m:0,g:0};
  for(let n=0;n<60;n++){sl=Math.sin(l);cl=Math.cos(l);ss=Math.hypot(cv*sl,cu*sv-su*cv*cl);cs=su*sv+cu*cv*cl;s=Math.atan2(ss,cs);const sa=ss?cu*cv*sl/ss:0;c2=1-sa*sa;cm=c2?cs-2*su*sv/c2:0;const C=EF/16*c2*(4+EF*(4-3*c2)),t=l;l=L+(1-C)*EF*sa*(s+C*ss*(cm+C*cs*(2*cm*cm-1)));if(Math.abs(l-t)<1e-12)break}
  const q=c2*(EA*EA-EB*EB)/(EB*EB),A=1+q/16384*(4096+q*(-768+q*(320-175*q))),B=q/1024*(256+q*(-128+q*(74-47*q))),ds=B*ss*(cm+B/4*(cs*(2*cm*cm-1)-B/6*cm*(4*ss*ss-3)*(4*cm*cm-3)));
  return{m:EB*A*(s-ds),g:(Math.atan2(cv*sl,cu*sv-su*cv*cl)/rad+360)%360}}
const mY=la=>Math.asinh(Math.tan(la*rad)),mN=y=>Math.atan(Math.sinh(y))/rad,QQ=la=>{const s=Math.sin(la*rad);return(1-EE*EE)*(s/(1-EE*EE*s*s)+Math.atanh(EE*s)/EE)};
function dienTich(P){let t=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],y=mY(a[1]),z=mY(b[1]),n=16;for(let k=0;k<n;k++)t+=(b[0]-a[0])/n*rad*(QQ(mN(y+(z-y)*k/n))+QQ(mN(y+(z-y)*(k+1)/n)))/2}return Math.abs(t)*EA*EA/2}
const doan=(a,b)=>cach({lo:a[0],la:a[1]},{lo:b[0],la:b[1]}),dai=(P,kin)=>{let s=0;for(let i=1;i<P.length;i++)s+=doan(P[i-1],P[i]).m;return kin&&P.length>2?s+doan(P.at(-1),P[0]).m:s};
function tuCat(P){const n=P.length,o=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(!i&&j===n-1)continue;const a=P[i],b=P[i+1],c=P[j],d=P[(j+1)%n];if(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)return true}return false}
const nM=m=>m<100?`${so(m,1)} m`:m<1000?`${so(m,0)} m`:`${so(m/1000,m<1e4?2:m<1e5?1:0)} km`,nHL=m=>`${so(m/1852,m<18520?2:1)} hải lý`;
const nS=s=>s<1e4?`${so(s,0)} m²`:s<1e6?`${so(s/1e4,2)} ha`:`${so(s/1e6,s<1e8?2:s<1e9?1:0)} km²`;
const DOCHINH=p=>{if(p.kieu!=='vung'&&p.kieu!=='duong')return null;const P=String(p.toado||'').split(' ').map(x=>x.split(',').map(Number)).filter(x=>x.length===2&&Math.abs(x[0])<=180&&Math.abs(x[1])<=90);return P.length>=(p.kieu==='vung'?3:2)?P:null},GHIHINH=P=>P.map(x=>x[0].toFixed(6)+','+x[1].toFixed(6)).join(' ');
const chuCach=m=>m<1000?`${so(m,0)} m`:`${so(m/1000,m<1e5?1:0)} km (${so(m/1852,m<1e5?1:0)} hải lý)`;

/* Bản đồ */
const PAL=["#fdf3c8", "#dbe9f6", "#f6d9e4", "#e9dff2", "#dff0d8", "#fbe3d6", "#d6efec"],nhin=doc('nhin2',{c:[109.4,NHO_GON.matches?11.2:14.2],z:NHO_GON.matches?4.35:5});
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
  nen:{type:'image',url:url(BAN+'nen.webp'),coordinates:[[102,24],[118,24],[118,4],[102,4]]},
  b:{type:'vector',tiles:['kho://t/{z}/{x}/{y}'],minzoom:3,maxzoom:11,bounds:[102,4,118,24]},
  g:{type:'vector',tiles:['kho://n/{z}/{x}/{y}'],minzoom:5,maxzoom:11,bounds:[102,7,118,24]},
  p:{type:'geojson',data:{type:'FeatureCollection',features:[]}},toi:{type:'geojson',data:{type:'FeatureCollection',features:[]}},v:{type:'geojson',data:{type:'FeatureCollection',features:[]}},do:{type:'geojson',data:{type:'FeatureCollection',features:[]}}},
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
  L('lds2','ds','symbol',{'text-color':['case',['>',['get','d'],200],'#e6f1ff','#2d6a8f'],'text-halo-color':['case',['>',['get','d'],200],'#1f4f85','#d9eef6'],'text-halo-width':1.4},{...chu('d',10),'text-field':['to-string',['get','d']],'symbol-placement':'line','symbol-spacing':260,'text-padding':1,'symbol-sort-key':['case',['==',['%',['get','d'],5],0],0,1]},{minzoom:11.5,filter:['all',['!=',['get','m'],1],['any',['>=',['zoom'],13],['==',['%',['get','d'],5],0]]]}),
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
  {id:'vf',type:'fill',source:'v',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':['get','c'],'fill-opacity':.2}},
  {id:'vl',type:'line',source:'v',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':['get','c'],'line-width':['case',['get','s'],5,3]}},
  {id:'lv',type:'symbol',source:'v',minzoom:6,layout:{'text-field':['get','t'],'text-font':['b'],'text-size':13,'symbol-placement':'point'},paint:{'text-color':'#10263f','text-halo-color':'#fff','text-halo-width':2}},
  {id:'pc',type:'circle',source:'p',filter:['==',['get','s'],true],paint:{'circle-radius':26,'circle-color':'#fff','circle-opacity':.55,'circle-stroke-color':['get','c'],'circle-stroke-width':2}},
  {id:'p',type:'symbol',source:'p',layout:{'icon-image':['get','i'],'icon-anchor':['get','a'],'icon-size':['interpolate',['linear'],['zoom'],4,['*',.62,['get','k']],11,['get','k']],'icon-allow-overlap':true,'icon-ignore-placement':true}},
  {id:'lp',type:'symbol',source:'p',minzoom:6,layout:{'text-field':['get','t'],'text-font':['b'],'text-size':13,'text-offset':['case',['==',['get','a'],'bottom'],['literal',[0,.3]],['literal',[0,1.4]]],'text-anchor':'top','text-optional':true},paint:{'text-color':'#10263f','text-halo-color':'#fff','text-halo-width':2}},
  {id:'dof',type:'fill',source:'do',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':'#c4106f','fill-opacity':.16}},
  {id:'dol0',type:'line',source:'do',filter:['==',['get','k'],'l'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#fff','line-width':6}},
  {id:'dol',type:'line',source:'do',filter:['==',['get','k'],'l'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#c4106f','line-width':3}},
  {id:'don',type:'line',source:'do',filter:['==',['get','k'],'n'],paint:{'line-color':'#c4106f','line-width':2,'line-dasharray':[2,2]}},
  {id:'dod',type:'circle',source:'do',filter:['==',['get','k'],'d'],paint:{'circle-radius':7,'circle-color':'#fff','circle-stroke-color':'#c4106f','circle-stroke-width':3}},
  {id:'dot',type:'symbol',source:'do',filter:['==',['get','k'],'t'],layout:{'text-field':['get','t'],'text-font':['b'],'text-size':12.5,'text-padding':4},paint:{'text-color':'#8a0a4d','text-halo-color':'#fff','text-halo-width':2}}]}});
map.on('styleimagemissing',e=>{if(e.id.startsWith('kh|')){const a=anhKH(e.id);if(a&&!map.hasImage(e.id))map.addImage(e.id,a,{pixelRatio:3});return}const h=veHinh(e.id);if(h&&!map.hasImage(e.id))map.addImage(e.id,h)});
map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();
const cao=()=>NHO_GON.matches?$('bang').offsetHeight:0,giua=()=>map.unproject([map.getContainer().clientWidth/2,(map.getContainer().clientHeight-cao())/2]);
const dem=()=>{const h=cao();$('thuoc').style.bottom=h?h+10+'px':'';$('bao').style.bottom=(h?h+70:32)+'px';veThuoc();if(h&&chon&&!dang){const y=map.project([chon.lo,chon.la]).y,d=map.getContainer().clientHeight;if(y<=d&&y>d-h-16)map.panBy([0,y-(d-h-60)])}};
/* Thước tỉ lệ: đo ở giữa phần bản đồ đang thấy */
function veThuoc(){const mp=78271.517*Math.cos(giua().lat*rad)/2**map.getZoom(),f=(id,dv,ten)=>{const x=mp*120/dv,q=10**Math.floor(Math.log10(x)),n=[5,2,1].find(k=>k*q<=x)*q;$(id).style.width=n*dv/mp+'px';$(id).textContent=ten(n)};f('tkm',1,n=>n<1000?`${so(n,0)} m`:`${so(n/1000,0)} km`);f('thl',1852,n=>`${n<1?so(n,-Math.floor(Math.log10(n)+1e-9)):so(n,0)} hải lý`)}
map.on('move',veThuoc);
new ResizeObserver(dem).observe($('bang'));map.on('resize',dem);
map.once('load',()=>{$('cho').remove();dem();veDiem();bangSo();const d=doc('dove',null);if(d?.mo)moDo(d.k,d.P,d.id)});
map.on('error',e=>{if(e?.error&&!map.loaded()&&$('cho'))$('chopt').textContent='mạng chậm hoặc mất sóng'});

/* Chỗ đang chọn: {lo,la} khi chạm lên bản đồ, thêm id khi là thứ đã lưu */
let toi=null,luot=0,bien=false,ghimC=null;
let chon=null,dang=false;
function tenNoi(){const q0=map.project([chon.lo,chon.la]),k=map.getContainer();if(q0.x<0||q0.y<0||q0.x>k.clientWidth||q0.y>k.clientHeight)return null;const f=map.queryRenderedFeatures(q0,{layers:['xa','ti','nn'].filter(i=>map.getLayer(i))})[0];
  if(!f)return'';const q=f.properties;if(f.layer.id==='xa')return({Xa:'Xã ',Phuong:'Phường ','Dac khu':'Đặc khu '}[q.l]||'')+q.t+', '+q.p;if(f.layer.id==='ti')return q.t;return'Ngoài Việt Nam'}
/* Lưới 46 m không theo hết đường bờ: nếu bản đồ vẽ là biển thì không báo độ cao đất */
function theoBo(r){if(!r||r.n||map.getZoom()<9||!map.areTilesLoaded())return r;const q=map.project([chon.lo,chon.la]),k=map.getContainer();if(q.x<0||q.y<0||q.x>k.clientWidth||q.y>k.clientHeight)return r;return map.queryRenderedFeatures(q,{layers:['vn','nn','dao','nuoc']}).length?r:{z:-.1,n:3}}
function chonCho(lo,la){chon={lo,la};if(!ghimC){const e=document.createElement('div');e.className='ghim';e.innerHTML='<svg viewBox="0 0 34 42"><path d="M17 40.500C9 29 3 24 3 16.500a14 14 0 0 1 28 0C31 24 25 29 17 40.500z" fill="#c4106f" stroke="#fff" stroke-width="2.500"/><circle cx="17" cy="16.500" r="5" fill="#fff"/></svg>';
    ghimC=new maplibregl.Marker({element:e,anchor:'bottom',offset:[0,1.5],draggable:true});ghimC.on('drag',()=>{const c=ghimC.getLngLat();$('td').textContent=chuTD(c.lng,c.lat)});ghimC.on('dragend',()=>{const c=ghimC.getLngLat();chonCho(c.lng,c.lat)})}
  ghimC.setLngLat([lo,la]).addTo(map);veDiem();$('noi').textContent='';bangSo()}
function chonLuu(id){const p=L_.pts[id];if(!p)return boChon();ghimC?.remove();chon={lo:p.lo,la:p.la,id};veDiem();bangSo()}
function boChon(){chon=null;ghimC?.remove();veDiem();bangSo()}
async function bangSo(){const l=++luot,p=chon?.id&&L_.pts[chon.id],P=p&&DOCHINH(p);$('td').hidden=!chon;$('bluu').disabled=!chon;$('bluu').textContent=!p?'Lưu điểm này':P?(p.kieu==='vung'?'Sửa vùng này':'Sửa đường này'):'Sửa điểm này';
  if(!chon){$('sau').textContent='Chọn vị trí';$('nguon').textContent='';$('noi').textContent=matchMedia('(hover:hover)').matches?'Bấm vào bản đồ để xem độ sâu và lưu điểm.':'Chạm vào bản đồ để xem độ sâu và lưu điểm.';$('cach').hidden=true;return}
  $('td').textContent=chuTD(chon.lo,chon.la);
  if(P){$('sau').textContent=p.kieu==='vung'?nS(dienTich(P)):nM(dai(P));$('nguon').textContent=p.kieu==='vung'?`chu vi ${nM(dai(P,true))}`:nHL(dai(P));$('noi').textContent=p.ten;$('td').hidden=true;$('cach').hidden=true;return}
  $('cach').hidden=!toi;if(toi){const k=cach(toi,chon);$('cach').textContent=k.m<15?'Ngay chỗ bạn đứng':`Cách bạn ${chuCach(k.m)}, hướng ${so(k.g,0)}°`}
  let r;try{r=await doSau(chon.lo,chon.la)}catch{if(l===luot){$('sau').textContent='Chưa có số';$('nguon').textContent='mất sóng, chưa tải được'}return}
  if(l!==luot)return;r=theoBo(r);$('sau').textContent=chuSau(r);$('nguon').textContent=!r?'':r.n?'độ sâu, '+NG[r.n]:'độ cao mặt đất';
  bien=!!r?.n;hienNoi()}
const hienNoi=()=>{if(!chon)return;const p=chon.id&&L_.pts[chon.id];if(p&&DOCHINH(p))return;const t=map.getLayer('ti')?tenNoi():'';if(t===null&&$('noi').textContent)return;const n=t||(bien?'Trên biển':'');$('noi').textContent=p?[p.ten,n].filter(Boolean).join(' · '):n};
map.on('moveend',()=>{const c=map.getCenter();ghi('nhin2',{c:[c.lng,c.lat],z:map.getZoom()})});map.on('idle',()=>hienNoi());
/* Số ngay dưới con trỏ, chỉ khi có chuột */
let luotC=0,henC=0;map.on('mousemove',e=>{if(!matchMedia('(hover:hover)').matches)return;const c=e.lngLat;reDo(c);if(henC)return;henC=setTimeout(async()=>{henC=0;const l=++luotC;let r=null;try{r=await doSau(c.lng,c.lat)}catch{}if(l!==luotC)return;$('contro').hidden=false;$('contro').textContent=`${r?(r.n?'Sâu '+chuSau(r):chuSau(r))+' · ':''}${chuTD(c.lng,c.lat)}`},60)});
map.on('mouseout',()=>{luotC++;clearTimeout(henC);henC=0;$('contro').hidden=true;reDo(null)});
map.on('click',e=>{$('kq').hidden=true;$('q').blur();if(dang){themDo(e);return}const o=n=>[[e.point.x-n,e.point.y-n],[e.point.x+n,e.point.y+n]],f=map.queryRenderedFeatures(o(12),{layers:['p']})[0]||map.queryRenderedFeatures(o(6),{layers:['vl','lv']})[0];if(f&&L_.pts[f.properties.id])chonLuu(f.properties.id);else chonCho(e.lngLat.lng,e.lngLat.lat)});
$('td').onclick=()=>{kieu=(kieu+1)%3;ghi('kieu',kieu);bangSo()};
$('bto').onclick=()=>map.zoomIn();$('bnho').onclick=()=>map.zoomOut();
const den=(lo,la,z=11)=>map.flyTo({center:[lo,la],zoom:Math.max(map.getZoom(),z),offset:[0,-cao()/2],duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:900});
function denLuu(p){const P=DOCHINH(p);chonLuu(p.id);if(!P){den(p.lo,p.la);return}const b=P.reduce((b,x)=>b.extend(x),new maplibregl.LngLatBounds(P[0],P[0]));map.fitBounds(b,{padding:{top:80,left:50,right:70,bottom:cao()+50},maxZoom:15,duration:600})}

/* Thông báo */
let hb;function bao(t,f,lau){const b=$('bao');b.firstElementChild.textContent=t;const u=b.lastElementChild;u.hidden=!f;u.onclick=()=>{b.hidden=true;f()};b.hidden=false;clearTimeout(hb);hb=setTimeout(()=>b.hidden=true,lau||(f?7000:3200))}
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d&&d.id!=='dluu')d.close()});d.querySelector('.dong').onclick=()=>d.close()});

/* Điểm khảo sát: luôn ghi vào máy trước, rồi đồng bộ nếu có tài khoản */
let sua2=null;const L_=doc('diem',{pts:{},dirty:{},gone:{}});let cot=null,dangDB=false,ttDB=TRONG_CLAUDE?'cho':'may';
const danhSach=()=>Object.values(L_.pts).sort((a,b)=>b.t-a.t);
function luuMay(){if(!ghi('diem',L_)&&ttDB!=='xong')bao('Máy không cho lưu. Hãy xuất CSV để giữ điểm.')}
function veDiem(){const a=danhSach(),f=[],v=[];$('dem').textContent=a.length;
  for(const p of a){if(sua2===p.id)continue;const k=kieuCua(p),P=DOCHINH(p),s=chon?.id===p.id;if(P)v.push({type:'Feature',geometry:p.kieu==='vung'?{type:'Polygon',coordinates:[[...P,P[0]]]}:{type:'LineString',coordinates:P},properties:{id:p.id,c:k.m,s,t:`${p.ten}\n${p.kieu==='vung'?nS(dienTich(P)):nM(dai(P))}`}});
    else f.push({type:'Feature',geometry:{type:'Point',coordinates:[p.lo,p.la]},properties:{id:p.id,t:p.ten,c:k.m,i:maKH(k),a:k.h==='ghim'?'bottom':'center',k:[0,.65,.85,1.15][k.c],s}})}
  map.getSource('p')?.setData({type:'FeatureCollection',features:f});map.getSource('v')?.setData({type:'FeatureCollection',features:v});if($('dds').open)veDS()}
async function dongBo(){if(!cot||dangDB)return;dangDB=true;
  try{for(const id of Object.keys(L_.gone)){await cot.doc(id).delete();delete L_.gone[id]}
    for(const id of Object.keys(L_.dirty)){const p=L_.pts[id];if(p)await cot.doc(id).set({...p});if(L_.pts[id]?.u===p?.u)delete L_.dirty[id]}ttDB='xong'}catch(e){ttDB='loi'}
  dangDB=false;luuMay();if($('dds').open)veDS();if(ttDB==='xong'&&(Object.keys(L_.dirty).length||Object.keys(L_.gone).length))dongBo()}
function doi(id){L_.dirty[id]=1;delete L_.gone[id];luuMay();veDiem();dongBo()}
function xoa(id){const p=L_.pts[id];delete L_.pts[id];delete L_.dirty[id];L_.gone[id]=1;if(chon?.id===id)boChon();luuMay();veDiem();dongBo();bao(`Đã xóa ${p.ten}`,()=>{p.u=Date.now();L_.pts[id]=p;doi(id)})}
if(TRONG_CLAUDE)(async()=>{try{
  const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]),id=us&&await us.id();if(!db||!id){ttDB='may';return}
  const c=db.collection('data/users/'+id);
  c.onSnapshot(s=>{if(s.metadata.fromCache)return;const co=new Set;for(const d of s.docs){co.add(d.id);const x=d.data();if(!L_.gone[d.id]&&!L_.dirty[d.id]&&isFinite(x.la)&&isFinite(x.lo))L_.pts[d.id]={...x,id:d.id,ten:String(x.ten??''),loai:String(x.loai??''),ghi:String(x.ghi??'')}}
    for(const k of Object.keys(L_.pts))if(!co.has(k)&&!L_.dirty[k])delete L_.pts[k];ttDB='xong';if(!cot){cot=c;dongBo()}luuMay();if(chon?.id&&!L_.pts[chon.id])boChon();veDiem()},()=>{ttDB='loi';cot=null});
}catch{ttDB='may'}})();
addEventListener('online',()=>{dongBo();bangSo()});

const kieuLoai=l=>{const n=doc('kieuloai',{})[l]||{};return kieuCua({loai:l,...n})};let kh=kieuLoai(LOAI[0][0]),hinhS=null;
const o3=(ten,id,ds,ve,cu)=>{$(id).innerHTML=ds.map(([v,t],n)=>`<label title="${t}"><input type="radio" name="${ten}" value="${v}" aria-label="${t}" ${String(v)===String(cu)?'checked':''}><span>${ve(v,t)}</span></label>`).join('')};
function veKieu(){$('fxem').innerHTML=hinhS?`<svg viewBox="0 0 32 32"><path d="${hinhS.k==='vung'?'M5 9 20 4l8 11-9 13L6 22z':'M4 25 12 9l9 10 7-14'}" fill="${hinhS.k==='vung'?kh.m+'33':'none'}" stroke="${kh.m}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`:svgKH(kh);
  o3('khh','fhinh',Object.entries(DANG).map(([k,x])=>[k,x[0]]),v=>svgKH({...kh,h:v,i:v==='tran'&&kh.i==='khong'?'cong':kh.i}),kh.h);o3('khi','ficon',Object.entries(ICON).map(([k,x])=>[k,x[0]]),v=>v==='khong'?'–':svgKH({...kh,h:'tran',i:v}),kh.i);o3('khm','fmau',[...new Set([...MAU,kh.m])].map((m,i)=>[m,'Màu '+(i+1)]),v=>`<b style="background:${v}"></b>`,kh.m);o3('khc','fco',Object.entries(CO3),(v,t)=>t,kh.c)}
$('fkieu').addEventListener('change',e=>{const r=e.target,k={khh:'h',khi:'i',khm:'m',khc:'c'}[r.name];if(!k)return;kh[k]=k==='c'?+r.value:r.value;if(kh.h==='tran'&&kh.i==='khong'){if(k==='h')kh.i='cong';else kh.h='tron'}veKieu();$('fkieu').querySelector(`[name=${r.name}]:checked`)?.focus({preventScroll:true})});
$('floai').addEventListener('change',e=>{kh=kieuLoai(e.target.value);veKieu()});
$('floai').innerHTML=LOAI.map(([t,c],i)=>`<label><input type="radio" name="loai" id="loai${i}" value="${t}"><span><i>${svgKH(kieuLoai(t))}</i>${t}</span></label>`).join('');
let sua=null,sauBD=null;const F=['ften','fvi','fkinh','fdo','fghi'];
const nhap=s=>{s=String(s).trim().replace(',','.');return s===''?null:Number(s)};
function hienBD(){$('fbd').textContent=sauBD?.n?`Trên bản đồ: ${chuSau(sauBD)}, ${NG[sauBD.n]}.`:sauBD?`Trên bản đồ: ${chuSau(sauBD).toLowerCase()} (đất liền).`:''}
const demTen=(t)=>t+' '+(1+Math.max(0,...danhSach().map(x=>+(new RegExp('^'+t+' (\\d+)$').exec(x.ten)?.[1]??0))));
async function moLuu(p,nhapDo,hinh){const P=p&&DOCHINH(p);hinhS=hinh||nhapDo?.hinh||(P?{k:p.kieu,P}:null);if(!p&&!hinhS&&!chon&&!nhapDo)return;sua=p?.id||null;const ten=hinhS?(hinhS.k==='vung'?'vùng':'đường'):'điểm';$('tluu').textContent=(sua?'Sửa ':'Lưu ')+ten;$('bxoa').hidden=!sua;$('bxoa').textContent='Xóa '+ten;$('floi').textContent='';
  $('fdiem').hidden=$('fsh').hidden=$('fsi').hidden=$('fsc').hidden=!!hinhS;$('fvi').required=$('fkinh').required=!hinhS;$('bsh').hidden=!(sua&&hinhS&&!hinh);$('ftk').textContent=hinhS?'Màu':'Hình, biểu tượng, màu';$('fdl').textContent=!hinhS?'':hinhS.k==='vung'?`Diện tích ${nS(dienTich(hinhS.P))}, chu vi ${nM(dai(hinhS.P,true))}`:`Dài ${nM(dai(hinhS.P))} (${nHL(dai(hinhS.P))})`;
  $('ften').value=p?.ten??demTen(hinhS?(hinhS.k==='vung'?'Vùng':'Đường'):'Điểm');$('fvi').value=(p?.la??chon?.la)?.toFixed(6)??'';$('fkinh').value=(p?.lo??chon?.lo)?.toFixed(6)??'';$('fdo').value=p?.dodo??'';$('fghi').value=p?.ghi??'';
  const l=p?.loai??nhapDo?.l??doc('loai',LOAI[0][0]);document.querySelectorAll('[name=loai]').forEach(r=>{r.checked=r.value===l;r.nextElementSibling.firstElementChild.innerHTML=svgKH(kieuLoai(r.value))});kh=nhapDo?.kh?kieuCua({loai:l,hinh:nhapDo.kh.h,icon:nhapDo.kh.i,mau:nhapDo.kh.m,co:nhapDo.kh.c}):p?kieuCua(p):kieuLoai(l);if(nhapDo)F.forEach((f,i)=>$(f).value=nhapDo.v[i]);$('fkieu').open=false;veKieu();
  sauBD=null;hienBD();if(!$('dluu').open)$('dluu').showModal();$('dluu').scrollTop=0;if(!hinhS)capBD()}
async function capBD(){const la=nhap($('fvi').value),lo=nhap($('fkinh').value);try{sauBD=la&&lo?await doSau(lo,la):null}catch{sauBD=null}hienBD()}
$('fvi').onchange=$('fkinh').onchange=capBD;
$('fluu').addEventListener('input',()=>setTimeout(()=>$('dluu').open&&ghi('nhap',{id:sua,v:F.map(f=>$(f).value),kh,l:document.querySelector('[name=loai]:checked')?.value,hinh:hinhS})));$('dluu').addEventListener('close',()=>{try{localStorage.removeItem('nhap')}catch{}});
$('fluu').onsubmit=e=>{e.preventDefault();const la=hinhS?hinhS.P[0][1]:nhap($('fvi').value),lo=hinhS?hinhS.P[0][0]:nhap($('fkinh').value),dd=hinhS?null:nhap($('fdo').value),ten=$('ften').value.trim();
  const l=!ten?'Hãy đặt tên cho điểm.':!(la>=-90&&la<=90&&lo>=-180&&lo<=180)||la===null||lo===null?'Tọa độ chưa đúng. Ví dụ vĩ độ 12.23880, kinh độ 109.19670.':dd!==null&&!(dd>=0&&dd<12000)?'Độ sâu phải là số mét, ví dụ 24,5.':'';
  $('floi').textContent=l;if(l)return;const loai=document.querySelector('[name=loai]:checked')?.value??LOAI[4][0],t=Date.now(),id=sua||'d'+t.toString(36)+Math.random().toString(36).slice(2,6);ghi('loai',loai);if(!hinhS)ghi('kieuloai',{...doc('kieuloai',{}),[loai]:{hinh:kh.h,icon:kh.i,mau:kh.m,co:kh.c}});const S=hinhS;
  L_.pts[id]={id,ten,loai,la,lo,hinh:kh.h,icon:kh.i,mau:kh.m,co:kh.c,...(S?{kieu:S.k,toado:GHIHINH(S.P)}:{}),dodo:dd,bd:sauBD?Math.round(-sauBD.z*10)/10:null,ng:sauBD?.n??null,ghi:$('fghi').value.trim(),t:L_.pts[id]?.t??t,u:t};if(S&&dang)dongDo(true);doi(id);$('dluu').close();chonLuu(id);bao(sua?`Đã sửa ${ten}`:`Đã lưu ${ten}`)};
$('bsh').onclick=()=>{const p=L_.pts[sua];$('dluu').close();denLuu(p);moDo(p.kieu,DOCHINH(p),p.id)};
$('bxoa').onclick=()=>{const i=sua;$('dluu').close();xoa(i)};$('bluu').onclick=()=>moLuu(chon?.id?L_.pts[chon.id]:null);

const chuTT=()=>{const n=Object.keys(L_.dirty).length+Object.keys(L_.gone).length;return ttDB==='xong'&&!n?'Đã lưu vào tài khoản Claude của bạn. Mở bằng máy khác vẫn thấy, người khác không xem được.':ttDB==='may'?'Điểm chỉ nằm trên máy này. Hãy xuất CSV thường xuyên để giữ bản sao.':n?`Đã lưu trên máy. ${n} thay đổi đang chờ đồng bộ.`:'Đang kết nối nơi lưu…'};
function veDS(){const a=danhSach(),u=$('ds');$('tt').textContent=chuTT();u.replaceChildren();['xcsv','xmi','xgj'].forEach(i=>$(i).disabled=!a.length);
  if(!a.length){const li=document.createElement('li');li.className='trong';li.textContent='Chưa có điểm nào. Chạm vào bản đồ ở vị trí cần lưu rồi bấm Lưu điểm này.';u.append(li);return}
  for(const p of a){const li=document.createElement('li'),b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span'),h=document.createElement('b'),m=document.createElement('small'),e=document.createElement('button');
    b.className='di';const P=DOCHINH(p);i.innerHTML=P?`<svg viewBox="0 0 32 32"><path d="${p.kieu==='vung'?'M5 9 20 4l8 11-9 13L6 22z':'M4 25 12 9l9 10 7-14'}" fill="${p.kieu==='vung'?mau(p)+'33':'none'}" stroke="${mau(p)}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`:svgKH(kieuCua(p));h.textContent=p.ten;const d=P?(p.kieu==='vung'?nS(dienTich(P)):nM(dai(P))):p.dodo!=null?`đo ${so(+p.dodo,1)} m`:p.bd!=null&&p.ng?`bản đồ ${so(+p.bd,1)} m`:'';m.textContent=[p.loai,d,toi?'cách '+chuCach(cach(toi,p).m):new Date(p.t).toLocaleString('vi-VN',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})].filter(Boolean).join(' · ');
    s.append(h,m);b.append(i,s);b.onclick=()=>{$('dds').close();if(dang)dongDo();denLuu(p)};e.className='sua';e.textContent='Sửa';e.setAttribute('aria-label','Sửa '+p.ten);e.onclick=()=>{$('dds').close();moLuu(p)};li.append(b,e);u.append(li)}}
$('bds').onclick=()=>{veDS();$('dds').showModal()};

/* Xuất, nhập */
const ngay=()=>{const d=new Date,z=x=>String(x).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`},gio=t=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,16).replace('T',' ')};
async function tep(ten,data){try{
  if(TRONG_CLAUDE){const d=await claude.use('downloads');if(!d)throw{code:'unavailable'};await d.save({filename:ten,data});bao('Đã xuất '+ten);return}
  const f=new File([data],ten);if(navigator.canShare?.({files:[f]})&&/iP|Android/.test(navigator.userAgent)){await navigator.share({files:[f]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ten;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)
 }catch(e){if(e.code==='declined'||e.name==='AbortError')return;$('dds').close();bao('Ở đây chưa xuất được file. Hãy mở trang trên máy tính.')}}
const COT=['ten','loai','vi_do','kinh_do','do_sau_do_m','do_sau_ban_do_m','nguon_ban_do','ghi_chu','thoi_gian','kieu','hinh_dang','bieu_tuong','mau','co','dai_m','dien_tich_m2','toa_do'],doSo=p=>{const P=DOCHINH(p);return P?[dai(P,p.kieu==='vung').toFixed(1),p.kieu==='vung'?dienTich(P).toFixed(1):'']:['','']},hang=p=>[p.ten,p.loai,p.la.toFixed(6),p.lo.toFixed(6),p.dodo??'',p.ng?p.bd:'',p.ng===1?'đo thật':NG[p.ng]||'',p.ghi,gio(p.t),DOCHINH(p)?p.kieu:'diem',...(k=>[k.h,k.i,k.m,k.c])(kieuCua(p)),...doSo(p),DOCHINH(p)?p.toado:''];
$('xcsv').onclick=()=>tep(`diem-khao-sat-${ngay()}.csv`,'\ufeff'+[COT,...danhSach().map(hang)].map(r=>r.map(v=>/[",\n\r]/.test(v=String(v))?`"${v.replace(/"/g,'""')}"`:v).join(',')).join('\r\n'));
$('xgj').onclick=()=>tep(`diem-khao-sat-${ngay()}.json`,JSON.stringify({type:'FeatureCollection',features:danhSach().map(p=>({type:'Feature',geometry:(P=>!P?{type:'Point',coordinates:[p.lo,p.la]}:p.kieu==='vung'?{type:'Polygon',coordinates:[[...P,P[0]]]}:{type:'LineString',coordinates:P})(DOCHINH(p)),properties:Object.fromEntries(COT.map((c,i)=>[c,hang(p)[i]]))}))},null,1));
const THANH={'\u0300':0xCC,'\u0309':0xD2,'\u0303':0xDE,'\u0301':0xEC,'\u0323':0xF2},CHU={'ă':0xE3,'Ă':0xC3,'đ':0xF0,'Đ':0xD0,'ơ':0xF5,'Ơ':0xD5,'ư':0xFD,'Ư':0xDD,'â':0xE2,'Â':0xC2,'ê':0xEA,'Ê':0xCA,'ô':0xF4,'Ô':0xD4};
function cp1258(s){const o=[];for(const c of s.normalize('NFC')){let b=c.normalize('NFD'),t=0;for(const k in THANH)if(b.includes(k)){t=THANH[k];b=b.replace(k,'')}b=b.normalize('NFC');o.push(b.charCodeAt(0)<128?b.charCodeAt(0):CHU[b]??63);if(t)o.push(t)}return new Uint8Array(o)}
const CRC=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n});
function zip(fs){const p=[],tt=[];let o=0;const w=(...a)=>{const b=new DataView(new ArrayBuffer(a.reduce((s,x)=>s+x[1],0)));let i=0;for(const[v,n]of a){n===2?b.setUint16(i,v,true):b.setUint32(i,v,true);i+=n}return new Uint8Array(b.buffer)};
  for(const[n,d]of fs){let c=-1;for(const x of d)c=CRC[(c^x)&255]^c>>>8;c=~c>>>0;const t=new TextEncoder().encode(n),h=[[20,2],[0,2],[0,2],[0,2],[0x5921,2],[c,4],[d.length,4],[d.length,4],[t.length,2],[0,2]];p.push(w([0x04034b50,4],...h),t,d);tt.push(w([0x02014b50,4],[20,2],...h,[0,2],[0,2],[0,2],[0,4],[o,4]),t);o+=30+t.length+d.length}
  const l=tt.reduce((s,x)=>s+x.length,0);return new Blob([...p,...tt,w([0x06054b50,4],[0,2],[0,2],[fs.length,2],[fs.length,2],[l,4],[o,4],[0,2])])}
$('xmi').onclick=()=>{const a=danhSach(),q=s=>'"'+String(s??'').replace(/"/g,"'").replace(/\s+/g,' ').slice(0,120)+'"';
  const mif='Version 300\r\nCharset "WindowsVietnamese"\r\nDelimiter ","\r\nCoordSys Earth Projection 1, 104\r\nColumns 9\r\n  TEN Char(160)\r\n  LOAI Char(40)\r\n  SAU_DO_M Char(12)\r\n  SAU_BANDO_M Char(12)\r\n  NGUON Char(40)\r\n  GHI_CHU Char(250)\r\n  THOI_GIAN Char(20)\r\n  DAI_M Decimal(14,1)\r\n  DIEN_TICH_M2 Decimal(18,1)\r\nData\r\n\r\n'+a.map(p=>{const P=DOCHINH(p),k=kieuCua(p),m=parseInt(k.m.slice(1),16),t=P?.map(x=>x[0].toFixed(6)+' '+x[1].toFixed(6));return!P?`Point ${p.lo.toFixed(6)} ${p.la.toFixed(6)}\r\n    Symbol (${{vuong:32,thoi:33,sao:35,tam:36,nguoc:37}[k.h]||34},${m},${[0,10,14,20][k.c]})\r\n`:p.kieu==='vung'?`Region 1\r\n  ${t.length+1}\r\n${[...t,t[0]].join('\r\n')}\r\n    Pen (2,2,${m})\r\n    Brush (1,0,16777215)\r\n`:`Pline ${t.length}\r\n${t.join('\r\n')}\r\n    Pen (2,2,${m})\r\n`}).join('');
  const mid=a.map(p=>[q(p.ten),q(p.loai),q(p.dodo??""),q(p.ng?p.bd:""),q(p.ng===1?'đo thật':NG[p.ng]||''),q(p.ghi),q(gio(p.t)),...doSo(p).map(x=>x||0)].join(',')).join('\r\n')+'\r\n';tep(`diem-khao-sat-mapinfo-${ngay()}.zip`,zip([['Diem_khao_sat.mif',cp1258(mif)],['Diem_khao_sat.mid',cp1258(mid)]]))};
function docCSV(s){const r=[[]];let c='',q=false;s=s.replace(/^\ufeff/,'');const ph=(s.split('\n')[0].match(/;/g)||[]).length>3?';':',';for(let i=0;i<s.length;i++){const x=s[i];if(q){if(x==='"')s[i+1]==='"'?(c+='"',i++):q=false;else c+=x}else if(x==='"')q=true;else if(x===ph){r.at(-1).push(c);c=''}else if(x==='\n'){r.at(-1).push(c);c='';r.push([])}else if(x!=='\r')c+=x}r.at(-1).push(c);return r.filter(a=>a.length>1)}
$('nhap').onclick=()=>$('ftep').click();
$('ftep').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=docCSV(await f.text()),h=r.shift()?.map(x=>x.trim().toLowerCase())??[],k=n=>h.indexOf(n);if(k('vi_do')<0||k('kinh_do')<0){$('dds').close();bao('File cần có cột vi_do và kinh_do.');return}
  let n=0,b=0;const co=new Set(danhSach().map(p=>p.ten+p.la.toFixed(5)+p.lo.toFixed(5)));for(const a of r){const g=c=>k(c)<0?'':a[k(c)]??'',la=nhap(g('vi_do')),lo=nhap(g('kinh_do')),ten=(g('ten')||'Điểm nhập').slice(0,80);if(!(Math.abs(la)<=90&&Math.abs(lo)<=180)||la===null||lo===null||co.has(ten+la.toFixed(5)+lo.toFixed(5))){b++;continue}
    const t=Date.parse(g('thoi_gian').replace(' ','T'))||Date.now(),id='d'+Date.now().toString(36)+(n++).toString(36)+Math.random().toString(36).slice(2,6),ng=g('nguon_ban_do'),dd=nhap(g('do_sau_do_m')),bd=nhap(g('do_sau_ban_do_m'));const kk=g('kieu'),ps=kk==='vung'||kk==='duong'?DOCHINH({kieu:kk,toado:g('toa_do')}):null;L_.pts[id]={id,ten,loai:g('loai')||'Khác',la,lo,hinh:g('hinh_dang'),icon:g('bieu_tuong'),mau:g('mau'),co:+g('co')||2,...(ps?{kieu:kk,toado:GHIHINH(ps)}:{}),dodo:isFinite(dd)?dd:null,bd:isFinite(bd)?bd:null,ng:ng==='đo thật'?1:ng===NG[3]?3:ng?2:null,ghi:g('ghi_chu').slice(0,2000),t,u:Date.now()};L_.dirty[id]=1}
  luuMay();veDiem();dongBo();$('dds').close();bao(`Đã nhập ${n} mục`+(b?`, bỏ qua ${b} dòng trùng hoặc sai`:''))};

/* Đo khoảng cách, vẽ vùng: chạm thêm đỉnh, kéo đỉnh để chỉnh */
let gDo={k:'duong',P:[],id:null},keo=-1,chanBam=0,reC=null;
const nhoDo=()=>ghi('dove',{...gDo,mo:dang});
function veDo(){const{k,P}=gDo,n=P.length,v=k==='vung',f=[],F=(k,g,x={})=>f.push({type:'Feature',properties:{k,...x},geometry:g});
  if(dang){if(v&&n>2)F('f',{type:'Polygon',coordinates:[[...P,P[0]]]});if(n>1)F('l',{type:'LineString',coordinates:v&&n>2?[...P,P[0]]:P});
    if(reC&&n&&keo<0)F('n',{type:'LineString',coordinates:v&&n>1?[P[n-1],reC,P[0]]:[P[n-1],reC]});
    const T=v&&n>2?[...P,P[0]]:P;for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];F('t',{type:'Point',coordinates:[(a[0]+b[0])/2,mN((mY(a[1])+mY(b[1]))/2)]},{t:nM(doan(a,b).m)})}P.forEach(p=>F('d',{type:'Point',coordinates:p}))}
  map.getSource('do')?.setData({type:'FeatureCollection',features:f});$('kd').checked=!v;$('kv').checked=v;$('dbo').disabled=$('dxoa').disabled=!n;$('dluu2').disabled=n<(v?3:2);
  const L=dai(P,v);if(v){$('dso').textContent=n>2?nS(dienTich(P)):'0 m²';$('dphu').textContent=n>2?`chu vi ${nM(L)}`:''}else{$('dso').textContent=nM(L);$('dphu').textContent=L?nHL(L):''}
  const c=n>1&&doan(P[n-2],P[n-1]);$('dgoi').textContent=v&&n>3&&tuCat(P)?'Đường biên đang cắt nhau, diện tích chưa đúng. Kéo đỉnh ra cho khỏi cắt.':!n?'Chạm vào bản đồ để đặt điểm đầu.':n<(v?3:2)?'Chạm tiếp để thêm điểm.':v?`${n} đỉnh. Chạm để thêm, kéo đỉnh để chỉnh.`:`Đoạn cuối ${nM(c.m)}, hướng ${so(c.g,0)}°. Kéo đỉnh để chỉnh.`}
function moDo(k,P,id){dang=true;sua2=id||null;gDo={k:k==='vung'?'vung':'duong',P:P||[],id:id||null};ghimC?.remove();if(chon)chon=null;$('b1').hidden=true;$('b2').hidden=false;$('bdo').classList.add('bat');$('map').classList.add('do');map.doubleClickZoom.disable();nhoDo();veDiem();veDo()}
function dongDo(xong){dang=false;sua2=null;reC=null;if(xong||gDo.id)gDo={k:gDo.k,P:[],id:null};$('b1').hidden=false;$('b2').hidden=true;$('bdo').classList.remove('bat');$('map').classList.remove('do');map.doubleClickZoom.enable();nhoDo();veDo();veDiem();bangSo()}
const dinhGan=(q,r)=>{let b=-1,m=r;gDo.P.forEach((p,i)=>{const a=map.project(p),d=Math.hypot(a.x-q.x,a.y-q.y);if(d<m){m=d;b=i}});return b};
function themDo(e){if(Date.now()<chanBam||dinhGan(e.point,12)>=0)return;gDo.P.push([e.lngLat.lng,e.lngLat.lat]);reC=null;nhoDo();veDo()}
function reDo(c){if(!dang||keo>=0)return;reC=c?[c.lng,c.lat]:null;veDo()}
const batKeo=r=>e=>{if(!dang||e.points&&e.points.length>1){keo=-1;return}const i=dinhGan(e.point,r);if(i<0)return;e.preventDefault();keo=i;reC=null},dangKeo=e=>{if(keo<0)return;e.preventDefault?.();gDo.P[keo]=[e.lngLat.lng,e.lngLat.lat];veDo()},thoiKeo=()=>{if(keo<0)return;keo=-1;chanBam=Date.now()+350;nhoDo();veDo()};
map.on('mousedown',batKeo(12));map.on('touchstart',batKeo(22));map.on('mousemove',dangKeo);map.on('touchmove',dangKeo);map.on('touchend',thoiKeo);map.on('touchcancel',thoiKeo);addEventListener('mouseup',thoiKeo);
$('bdo').onclick=()=>{if(dang)dongDo();else{const d=doc('dove',null);moDo(d?.k,d?.P||[],null)}};$('dxong').onclick=()=>dongDo();
$('dbo').onclick=()=>{gDo.P.pop();nhoDo();veDo()};$('dxoa').onclick=()=>{const c=gDo.P;gDo.P=[];nhoDo();veDo();bao('Đã xóa hình đang vẽ',()=>{if(!dang)return;gDo.P=c;nhoDo();veDo()})};
document.querySelectorAll('[name=kdo]').forEach(r=>r.onchange=()=>{gDo.k=r.value;nhoDo();veDo()});
$('dluu2').onclick=()=>moLuu(gDo.id?L_.pts[gDo.id]:null,null,{k:gDo.k,P:[...gDo.P]});
addEventListener('keydown',e=>{if(!dang||document.querySelector('dialog[open]')||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&document.activeElement.type!=='radio')return;if(e.key==='Escape')dongDo();if(e.key==='Backspace'&&gDo.P.length){e.preventDefault();$('dbo').click()}});

/* Tìm */
const khongDau=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();let dd=null;const TL_={}, TL={sb:'Sân bay',cg:'Cảng',pha:'Bến tàu, phà',ga:'Ga tàu',hd:'Hải đăng',tn:'Vịnh, mũi, bãi',tinh:'Tỉnh, thành phố',dao:'Đảo, bãi',dd:'Địa danh',bien:'Vùng biển'},TX={Xa:'Xã',Phuong:'Phường','Dac khu':'Đặc khu'};
async function tim(){const s=$('q').value.trim(),u=$('kq');if(!s){u.hidden=true;return[]}const t=docTD(s);let a=[];
  if(t)a=[[chuTD(t.lo,t.la,0),'Tọa độ',t.lo,t.la]];else{if(!dd)try{dd=fetch(url('places2.json')).then(r=>r.json()).then(x=>x.map(p=>[...p,khongDau(p[0])]));dd=await dd}catch{dd=null;return[]}dd=await dd;
    const k=khongDau(s).replace(/^(xa|phuong|dac khu|tinh|dao)\s+/,''),kq=[];for(const p of dd){const i=p[4].indexOf(k);if(i>=0)kq.push([(p[4]===k?0:i===0?1:p[4][i-1]===' '?2:3)+({tinh:0,dao:.1,dd:.2,bien:.1}[p[1]]??.5),p])}a=kq.sort((x,y)=>x[0]-y[0]).slice(0,12).map(x=>x[1]);
    a=[...danhSach().filter(p=>khongDau(p.ten).includes(k)).slice(0,4).map(p=>[p.ten,'Đã lưu',p.lo,p.la,p.id]),...a]}
  if(s!==$('q').value.trim())return a;u.replaceChildren();for(const p of a){const li=document.createElement('li'),b=document.createElement('button'),m=document.createElement('small'),x=p[1].split('|');b.type='button';b.textContent=p[0];m.textContent=x[1]?`${TX[x[0]]||''}, ${x[1]}`:TL[x[0]]||x[0];b.append(m);b.onclick=()=>chonKQ(p);li.append(b);u.append(li)}
  if(!a.length){const li=document.createElement('li'),b=document.createElement('p');b.textContent='Không thấy. Thử tên ngắn hơn, hoặc tọa độ như 12.2388, 109.1967.';li.append(b);u.append(li)}u.hidden=false;return a}
function chonKQ(p){$('kq').hidden=true;$('q').blur();if(p[1]==='Đã lưu'&&L_.pts[p[4]]){denLuu(L_.pts[p[4]]);return}if(p[1]==='Tọa độ'&&!dang)chonCho(p[2],p[3]);den(p[2],p[3],{tinh:8,bien:6,dd:10}[p[1]]??11)}
$('q').oninput=tim;$('q').onfocus=()=>$('q').value&&tim();$('tim').onsubmit=async e=>{e.preventDefault();const a=await tim();if(a[0])chonKQ(a[0])};addEventListener('keydown',e=>{if(e.key==='Escape')$('kq').hidden=true});

/* Lớp */
const LOP=[['Màu và bóng đáy biển',['nen'],1],['Đường đẳng sâu',['ds','lds','lds2'],1],['Bãi cạn, đồi ngầm, núi ngầm',['dn','ldn'],1],['Rạn san hô',['ran'],1],['Đường giao thông',['dv','du','ldr','ldn2'],1],['Sông, hồ, kênh',['nuoc','sl','lsl','lho'],1],['Đường sắt, sân bay, cảng, hải đăng',['ray','ray2','bang','ct'],1],['Đường bình độ đất liền',['bd','lbd'],0],['Ranh giới tỉnh',['rt','ltt'],1],['Ranh giới xã, phường',['rx','ltx'],1],['Tên đảo, địa danh',['ldb','ldi','ctn','ldd','ltb'],1],['Điểm, đường, vùng của tôi',['vf','vl','lv','pc','p','lp'],1]],bl=doc('lop2',LOP.map(x=>x[2]));
$('lop').innerHTML=LOP.map((x,i)=>`<label for="l${i}">${x[0]}<input type="checkbox" id="l${i}" ${bl[i]?'checked':''}></label>`).join('');
const ap=i=>LOP[i][1].forEach(l=>map.setLayoutProperty(l,'visibility',bl[i]?'visible':'none'));map.once('load',()=>LOP.forEach((_,i)=>ap(i)));$('lop').onchange=e=>{const i=+e.target.id.slice(1);bl[i]=+e.target.checked;ghi('lop2',bl);ap(i)};$('blop').onclick=()=>$('dlop').showModal();

/* GPS */
let canh=null,ghimToi=null;
function moDan(t){$('ogps').textContent=t;$('lgps').textContent='';$('dgps').showModal()}
function tatGPS(){navigator.geolocation.clearWatch(canh);canh=null;toi=null;ghimToi?.remove();ghimToi=null;map.getSource('toi').setData({type:'FeatureCollection',features:[]});$('bgps').classList.remove('bat');bangSo()}
$('bgps').onclick=()=>{
  if(TRONG_CLAUDE){moDan('Bản mở trong Claude không được dùng GPS. Trên iPhone, mở ứng dụng La bàn, chạm giữ dòng tọa độ để sao chép, rồi dán vào đây. Bản đặt trên trang web riêng thì định vị tự động.');return}
  if(!navigator.geolocation||!isSecureContext){moDan('Máy này không cho định vị. Hãy mở trang bằng địa chỉ https, hoặc dán tọa độ vào đây.');return}
  if(canh!==null){const g=giua();if(toi&&cach(toi,{la:g.lat,lo:g.lng}).m>30){den(toi.lo,toi.la,13);return}tatGPS();return}
  let dau=true;$('bgps').classList.add('bat');bao('Đang tìm vị trí…');
  canh=navigator.geolocation.watchPosition(v=>{const c=v.coords;toi={la:c.latitude,lo:c.longitude,s:c.accuracy};if(!ghimToi){const e=document.createElement('div');e.className='toi';ghimToi=new maplibregl.Marker({element:e}).setLngLat([toi.lo,toi.la]).addTo(map)}ghimToi.setLngLat([toi.lo,toi.la]);
    const k=c.accuracy/111320,g=Array.from({length:41},(_,i)=>[toi.lo+k*Math.cos(i*Math.PI/20)/Math.cos(toi.la*rad),toi.la+k*Math.sin(i*Math.PI/20)]);map.getSource('toi').setData({type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[g]}});
    if(dau){dau=false;if(!dang)chonCho(toi.lo,toi.la);den(toi.lo,toi.la,13);bao(`Sai số khoảng ${so(c.accuracy,0)} m`)}else bangSo()},e=>{if(e.code===1){tatGPS();moDan('Bạn chưa cho trang dùng vị trí. Vào Cài đặt, Quyền riêng tư, Dịch vụ định vị, Trang web Safari để bật, hoặc dán tọa độ vào đây.')}else if(dau)bao('Chưa bắt được GPS, đang thử tiếp')},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})};
$('fgps').onsubmit=e=>{e.preventDefault();const t=docTD($('ptd').value);if(!t){$('lgps').textContent='Chưa đọc được tọa độ này. Ví dụ: 12.2388, 109.1967.';return}$('dgps').close();$('ptd').value='';if(!dang)chonCho(t.lo,t.la);den(t.lo,t.la,13)};

/* Bản đặt ngoài Claude: dùng khi mất sóng */
if(!TRONG_CLAUDE&&'serviceWorker'in navigator&&isSecureContext&&document.querySelector('link[rel=manifest]')){navigator.serviceWorker.register('sw.js').catch(()=>{});$('ngoai').hidden=false;if(doc('datai6',0))$('otai').textContent='Bản đồ đã có trên máy này.';
  $('btai').onclick=async()=>{const b=$('btai'),g=$('ptai');b.disabled=true;g.hidden=false;try{await navigator.storage?.persist?.();const l=await(await fetch('list.json')).json(),c=await caches.open('bien-dl-6'),tong=l.reduce((s,x)=>s+x[1],0);let d=0;const h=[...l];
    await Promise.all([1,2,3,4].map(async()=>{for(let x;x=h.shift();){const u=url(x[0]);if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error(r.status);await c.put(u,r)}d+=x[1];g.value=d/tong;$('otai').textContent=`${so(d/1e6,0)} / ${so(tong/1e6,0)} MB`}}));ghi('datai6',1);$('otai').textContent='Xong. Từ giờ mở được khi mất sóng.'}catch{$('otai').textContent='Tải dở vì mạng. Bấm lại để tải tiếp phần còn thiếu.'}b.disabled=false;g.hidden=true}}
{const n=doc('nhap',null);if(n?.v)map.once('load',()=>moLuu(n.id?L_.pts[n.id]:null,n))}
if(location.hash==='#thu')window.thu={map,doSau,docTD,cp1258,L_,cach,dienTich,tuCat,kieuCua,anhKH,gDo:()=>gDo,chon:()=>chon}
}
