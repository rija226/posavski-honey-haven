// @ts-nocheck
import { shared, beeKit } from "./bee";
/**
 * Pčela vodič. Tri načina kretanja, po redu:
 *  1. čeka kod dugmeta `start`
 *  2. dok je košnica na ekranu hoda po traci s koracima
 *  3. ispod košnice leti niz stranicu, od ruba do ruba, usput zastane kod svakog
 *     elementa iz `stops`, a na kraju slijeće na `end`
 * Putanja se računa iz stvarnog rasporeda, pa radi i kad dodaš ili makneš sekciju.
 */
export function createGuide(THREE,{story,steps,start,sections,stops,end,form,layer=40,nav=64}){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return{destroy(){},fly(){}};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const off=[],on=(t,k,f)=>{t.addEventListener(k,f);off.push(()=>t.removeEventListener(k,f))};
const PX=190; /* platno je malo i pomjera se preko stranice, pa je jeftino */

/* ---------- sloj: trag, sjena, pčela ---------- */
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),line=document.createElementNS(NS,'path');
svg.setAttribute('aria-hidden','true');svg.style.cssText=`position:absolute;left:0;top:0;width:100%;overflow:visible;pointer-events:none;z-index:${layer-1}`;
for(const[k,v]of Object.entries({fill:'none',stroke:'#b87d1c','stroke-width':4,'stroke-linecap':'round','stroke-dasharray':'0 99999'}))line.setAttribute(k,v);svg.append(line);
const box=document.createElement('div');box.setAttribute('aria-hidden','true');
box.style.cssText=`position:fixed;left:0;top:0;width:${PX}px;height:${PX}px;margin:${-PX/2}px 0 0 ${-PX/2}px;pointer-events:none;z-index:${layer};will-change:transform`;
const shade=document.createElement('div');shade.style.cssText='position:absolute;inset:28%;border-radius:50%;background:radial-gradient(closest-side,#2c262170,#2c262100)';
box.append(shade);document.body.append(svg,box);

const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(PX,PX);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
R.domElement.style.cssText='position:absolute;inset:0';box.append(R.domElement);
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(22,1,.1,20);cam.position.z=5.2;
S.add(new THREE.HemisphereLight('#fff6e0','#9a7434',2.1));const sun=new THREE.DirectionalLight('#fff3d8',3);sun.position.set(-2,3,4);S.add(sun);
const{beeGeo}=beeKit(THREE),tilt=new THREE.Group(),head=new THREE.Group(),roll=new THREE.Group();tilt.rotation.x=-.42;S.add(tilt);tilt.add(head);head.add(roll);
roll.add(new THREE.Mesh(beeGeo({fur:true}),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62})));
/* krilo sa žilicama */
const vein=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');g.fillStyle='#f3f7ff9c';g.fillRect(0,0,128,256);g.strokeStyle='#6d4d1fb0';g.lineWidth=3;
  for(const[x,y,X,Y]of[[64,250,20,20],[64,250,64,6],[64,250,108,40],[40,130,100,90],[30,70,96,150],[64,180,116,120]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+8,(y+Y)/2,X,Y);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const mW=new THREE.MeshStandardMaterial({map:vein,transparent:true,side:2,depthWrite:false,roughness:.25});
const blade=(w,l,a)=>{const g=new THREE.CircleGeometry(1,24);g.rotateZ(Math.PI);g.scale(w,l,1);g.translate(0,-l*.96,0);g.rotateZ(a);return g};
const wings=[-1,1].map(s=>{const flap=new THREE.Group(),sweep=new THREE.Group();flap.position.set(s*.09,.15,.15);flap.add(sweep);sweep.add(new THREE.Mesh(blade(.115,.34,0),mW));const b=new THREE.Mesh(blade(.085,.23,-s*.42),mW);b.position.z=-.012;sweep.add(b);roll.add(flap);return{s,flap,sweep}});

/* ---------- putanja u koordinatama dokumenta ---------- */
let path=[],len=0,yMax=[],w=1,h=1,y0=0,endY=0,size=1,gut=40,wide=true;
const page=r=>({l:r.left+scrollX,t:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,w:r.width,h:r.height});
const R4=e=>page(e.getBoundingClientRect());
function build(){
  w=document.documentElement.clientWidth;h=innerHeight;
  wide=w>=820;const list=sections.filter(s=>s.offsetHeight>0);
  let edge=w;for(const s of list)for(const e of s.querySelectorAll('h2,p,img,form,article')){const r=e.getBoundingClientRect();if(r.width>40)edge=Math.min(edge,r.left)}
  gut=clamp(edge,12,260);size=wide?clamp(gut/92,.62,1):.42;
  const M=wide?Math.min(gut*.52,120):30,X=side=>side>0?w-M:M;
  const st=R4(story),bar=steps?R4(steps):null,pts=[];
  y0=st.b-24;const barR=steps?w-parseFloat(getComputedStyle(steps).paddingRight):w-40;pts.push([barR,y0]);
  /* E = mjesto uz desni rub elementa gdje pčela zastane */
  const spot=q=>[wide?q.r+30*size:Math.min(q.r+30*size,w-30),q.t+q.h/2-3];
  let side=1,prev=null; /* prev: sekcija u kojoj je pčela stala kod elementa, ne uz rub */
  list.forEach((s,i)=>{
    const q=R4(s),own=stops.filter(e=>s.contains(e)),last=i==list.length-1,nx=list[i+1];
    if(own.length){
      const e=own[0],r=R4(e),E=spot(r),blok=e.closest('[data-pcela-blok]');
      if(prev&&wide){const c=R4(e.parentElement),x=c.r+26*size;pts.push([prev.x+46,prev.y+70],[mix(prev.x,x,.5),q.t+10],[x,c.t+30],[x-8,E[1]-70],[mix(x,E[0],.5),E[1]+8],E)}
      else if(!wide)pts.push([X(1),Math.max(q.t+60,pts[pts.length-1][1]+60)],[X(1),E[1]-70],E,[X(1),E[1]+64]);
      else{side=E[0]>w*.5?1:-1;if(E[1]-q.t>420)pts.push([X(side),q.t+110],[X(side)-side*8,(q.t+E[1])/2]);pts.push([X(side),E[1]-150],[X(side)-side*14,E[1]-36]);if(side>0)pts.push([mix(X(side),r.r,.55),E[1]+10]);pts.push(E)}
      prev={x:E[0],y:E[1]};
      if(last&&end&&end!==e){const f=R4(end),F=spot(f),b=blok?R4(blok).b:E[1]+90;
        if(wide)pts.push([E[0]+70,Math.min(b-16,E[1]+64)],[w*.5,b+24],[X(1)-60,b+52],[X(1),b+130]);
        pts.push([X(1),F[1]-70],[Math.min(F[0],w-(wide?16:30)),F[1]])}
      return}
    if(i&&wide&&!prev)side=-side;prev=null;
    if(q.h<360)pts.push([X(side),q.t+q.h/2]);else pts.push([X(side),q.t+90],[X(side)+(wide?side*-10:0),q.t+q.h*.36],[X(side)+(wide?side*8:3),q.t+q.h*.64],[X(side),q.b-120]);
    const ne=nx&&stops.find(e=>nx.contains(e)),ns=ne?(spot(R4(ne))[0]>w*.5?1:-1):-side;
    if(wide&&nx&&ns!=side&&q.h>=360){const d=-side,r=30,cx=w/2,cy=q.b-4;pts.push([cx-d*w*.2,cy+20]);for(let k=0;k<=8;k++){const a=k/8*6.283;pts.push([cx+d*r*Math.sin(a)+d*k*2,cy+r*Math.cos(a)])}pts.push([cx+d*w*.2,cy+12])}
  });
  /* Catmull-Rom, uzorak svakih ~5 px */
  path=[];len=0;yMax=[];let m=-1;
  for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],d=pts[i+2]||c,n=Math.max(4,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/5));
    for(let k=i?1:0;k<=n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t),x=f(0),y=f(1),q=path[path.length-1];
      if(q)len+=Math.hypot(x-q.x,y-q.y);m=Math.max(m,y);path.push({x,y,s:len});yMax.push(m)}}
  endY=path[path.length-1].y;
  svg.style.height=document.documentElement.scrollHeight+'px';
  line.setAttribute('d','M'+path.map(q=>q.x.toFixed(1)+' '+q.y.toFixed(1)).join('L'));dots=-1}
const find=(arr,get,v)=>{let a=0,b=arr.length-1;while(a<b){const c=(a+b)>>1;get(arr[c])<v?a=c+1:b=c}return a};
const at=s=>{const i=Math.max(1,find(path,q=>q.s,s)),a=path[i-1],b=path[i],t=b.s>a.s?clamp((s-a.s)/(b.s-a.s)):0;return{x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),dx:b.x-a.x,dy:b.y-a.y}};
/* visina na ekranu na kojoj želimo pčelu */
function goalS(){const sy=scrollY,max=document.documentElement.scrollHeight-h,s0=y0+24-h;
  let f=mix(.95,.5,ease(clamp((sy-s0)/(h*.8))));const fe=clamp((endY-max)/h+.03,.35,1.1);f=mix(f,fe,ease(clamp(1-(max-sy)/(h*.8))));
  const i=find(yMax,v=>v,sy+f*h);return path[i].s}

/* ---------- kretanje ---------- */
let mode='',s=0,dots=-1,ox=0,oy=0,px=-200,py=200,ang=0,bank=0,fly=1,T=0,last=0,raf=0,field=null,away=0,first=true;
const spacing=14;
function base(){
  if(away>0){const t=(1.9-away)/1.9;return{x:mix(away0.x,w*.35,t)+Math.sin(t*9)*70,y:mix(away0.y,-120,t*t),air:1,k:'away'}}
  if(field){const r=field.getBoundingClientRect();return{x:r.right-6,y:r.top+4,air:0,k:'field',look:-1.2}}
  const st=story.getBoundingClientRect();
  if(st.bottom>h+2){
    const b=start?.getBoundingClientRect(),on=st.top<h*.6&&(!story.contains(start)||shared.p>.14);
    if(!on&&b&&(b.bottom>nav+10||st.top>0))return{x:Math.min(w-24,b.right+48*size),y:b.top+b.height/2,air:1,k:'start'};
    const r=steps.getBoundingClientRect(),c=getComputedStyle(steps),l=r.left+parseFloat(c.paddingLeft),R=r.right-parseFloat(c.paddingRight);
    return{x:mix(l,R,clamp(shared.p/6)),y:r.top+r.height*.62,air:0,k:'bar',look:-Math.PI/2}}
  return null}
let away0={x:0,y:0};
function frame(now){
  raf=requestAnimationFrame(frame);if(document.hidden||!path.length){last=now;return}
  const dt=Math.min(.05,(now-last)/1000||.016);last=now;T+=dt;if(away>0)away-=dt;
  const b=base();let x,y,air,k,dir=null,land=0;
  if(b){x=b.x;y=b.y;air=b.air;k=b.k;if(k=='start'||k=='bar')s=0}
  else{const g=goalS(),prev=s;s+=(g-s)*(1-Math.exp(-dt*4.2));const q=at(s);x=q.x-scrollX;y=q.y-scrollY;k='path';land=ease(clamp(1-(len-s)/60));air=1-land;
    const v=(s-prev)/dt;if(Math.abs(v)>18){const g=Math.sign(v);dir=Math.atan2(-q.dx*g,-q.dy*g)}else if(land>.9)dir=1.25}
  if(first){px=x;py=y;first=false}
  if(k!=mode){ox=px-x;oy=py-y;mode=k}
  const d=Math.exp(-dt*(k=='bar'?3.4:3));ox*=d;oy*=d;
  const far=Math.hypot(ox,oy),X=x+ox,Y=y+oy,vx=(X-px)/dt,vy=(Y-py)/dt;px=X;py=Y;
  if(far>26){air=1;dir=Math.atan2(-vx,-vy)}
  else if(k=='bar'){if(Math.abs(vx)>6)dir=vx>0?-Math.PI/2:Math.PI/2}
  else if(k=='away')dir=Math.atan2(-vx,-vy);else if(b?.look!==undefined)dir=b.look;
  if(dir===null&&k=='start')dir=1.1+.25*Math.sin(T*.9);
  if(!wide&&k=='path')dir=1.25;
  let turn=0;if(dir!==null){turn=((dir-ang+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;ang+=turn*(1-Math.exp(-dt*8))}
  bank+=(clamp(turn,-1,1)*.7-bank)*(1-Math.exp(-dt*6));fly+=(air-fly)*(1-Math.exp(-dt*7));
  const hx=fly*(5*Math.sin(T*2.1)+3*Math.sin(T*3.7)),hy=fly*(6*Math.sin(T*2.7+1)),Z=size*mix(.62,1,k=='bar'?fly:Math.max(fly,.55));
  box.style.transform=`translate3d(${X+hx}px,${Y+hy}px,0) scale(${Z})`;
  shade.style.transform=`translate(${mix(3,20,fly)}px,${mix(5,34,fly)}px) scale(${mix(.95,.8,fly)})`;shade.style.opacity=mix(1,.6,fly);
  head.rotation.z=ang+(1-fly)*.06*Math.sin(T*14)*(Math.abs(vx)>6?1:0);roll.rotation.y=-bank;roll.rotation.x=fly*.12*Math.sin(T*2.3);
  for(const{s:q,flap,sweep}of wings){sweep.rotation.z=q*mix(.24,1.3,fly);flap.rotation.y=-q*(fly*(.35+.75*Math.sin(T*88))+(1-fly)*.1)}
  mW.opacity=mix(.95,.6,fly);R.render(S,cam);
  const n=k=='path'||k=='field'||k=='away'?Math.floor(Math.max(0,s-34*size)/spacing):0;
  if(n!=dots){dots=n;line.setAttribute('stroke-dasharray',('0.1 '+(spacing-.1)+' ').repeat(n)+'0 99999')}
}
const ro=new ResizeObserver(()=>build());ro.observe(document.body);on(window,'resize',build);on(window,'load',build);
if(form){on(form,'focusin',e=>{field=e.target.matches('input,textarea')?e.target:null});on(form,'focusout',()=>{field=null})}
build();raf=requestAnimationFrame(frame);
return{
  /* pozovi kad je poruka poslana: pčela odleti s njom, pa se vrati na dugme */
  fly(){field=null;away0={x:px,y:py};away=1.9},
  destroy(){cancelAnimationFrame(raf);ro.disconnect();off.forEach(f=>f());S.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});vein.dispose();R.dispose();svg.remove();box.remove()}
}}
