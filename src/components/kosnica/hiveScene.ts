// @ts-nocheck
import { shared, beeKit } from "./bee";
/**
 * 3D košnica koja se otvara dok se skrola (Three.js r159).
 * secs: poglavlja s tekstom, redom. Napredak p ide 0..6, cijeli broj znači
 * da je to poglavlje na sredini ekrana. Sve pokrete mijenjaš u tabeli T.
 */
export function createHive(THREE,{story,stage,view,tags,secs,onProgress=(p)=>{}}){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
const off=[],on=(t,k,f)=>{t.addEventListener(k,f);off.push(()=>t.removeEventListener(k,f))};
const centre=s=>{const r=s.getBoundingClientRect();return r.top+r.height/2};
const middle=()=>(parseFloat(getComputedStyle(stage).top)||0)+stage.clientHeight/2;
function progress(){
  const m=middle()+.5, c=secs.map(centre);
  if(c[0]>=m)return 0;
  for(let i=1;i<c.length;i++)if(c[i]>=m)return i-1+(m-c[i-1])/(c[i]-c[i-1]);
  return c.length-1;
}

/* ---------- scenarij: [napredak, vrijednost] ---------- */
const T={
  roof: [[.1,0],[.95,3.7],[1.25,3.7],[1.8,12],[5.35,12],[5.95,0]],
  cover:[[.1,0],[.95,2.65],[1.3,2.65],[1.85,11.5],[5.3,11.5],[5.85,0]],
  supr: [[.15,0],[.95,1.5],[1.4,1.5],[1.95,0],[4.42,0],[4.78,11],[5.2,11],[5.75,0]],
  grid: [[.15,0],[.95,.75],[1.4,.75],[1.95,0],[4.46,0],[4.82,10],[5.16,10],[5.7,0]],
  hf:   [[2.15,0],[2.9,1],[4.12,1],[4.5,0]],
  bf:   [[4.6,0],[4.96,1],[5.08,1],[5.34,0]],
  az:   [[0,.62],[1,.5],[2,.75],[3,.42],[4,.2],[4.5,.5],[5,.3],[6,-.5]],
  el:   [[0,.2],[1,.16],[2,.72],[3,.2],[3.9,.06],[4.5,.3],[5,.16],[6,.17]],
  dist: [[0,25.5],[1,31],[2,17.5],[3,14],[3.15,14],[3.95,3.2],[4.1,3.2],[4.55,16],[5,12],[6,26]],
  ty:   [[0,2.75],[1,4.8],[2,5.9],[3,7.35],[3.95,8.12],[4.1,8.12],[4.55,6],[5,4.75],[6,2.75]],
  tags: [[.7,0],[.92,1],[1.14,1],[1.32,0]]
};
const at=(k,p)=>{const a=T[k];if(p<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(p<=a[i][0])return mix(a[i-1][1],a[i][1],ease((p-a[i-1][0])/(a[i][0]-a[i-1][0])));return a[a.length-1][1]};

const R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
view.insertBefore(R.domElement,tags);
const S=new THREE.Scene(), cam=new THREE.PerspectiveCamera(30,1,.1,120);
const V=(x,y,z)=>new THREE.Vector3(x,y,z), M4=THREE.Matrix4, C=c=>new THREE.Color(c);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, rr=(a,b)=>mix(a,b,rnd());

/* svjetlo + mala okolina da med i lim imaju šta odbijati */
{const e=new THREE.Scene();e.background=C('#f3d48a');
 const q=(c,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(3),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 q('#ffffff',7,5,-5,7,6);q('#cfe4ff',9,3,8,4,-2);q('#fff1c9',3,8,-8,1,-3);
 const g=new THREE.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture}
S.add(new THREE.HemisphereLight('#fff4d8','#8a6a2a',.9));
const sun=new THREE.DirectionalLight('#fff0cf',3.1);sun.position.set(-7,17,13);sun.target.position.set(0,4,0);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-9,right:9,top:10,bottom:-9,near:2,far:45});S.add(sun,sun.target);

/* teksture iz canvasa */
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep)}return t};
const grain=(base,dark,n,a,chip)=>tex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){g.globalAlpha=rr(.2,1)*a;g.strokeStyle=rnd()<.5?dark:'#fff';g.lineWidth=rr(.6,2.6);const y=rr(0,h),d=rr(-5,5);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+d,w*.7,y-d,w,y);g.stroke()}
  if(chip)for(let i=0;i<chip;i++){g.globalAlpha=rr(.35,.8);g.fillStyle='#c79a5c';g.beginPath();g.ellipse(rr(0,w),rr(0,h),rr(2,11),rr(.8,2.4),0,0,7);g.fill()}},.2);
const std=(o)=>new THREE.MeshStandardMaterial(Object.assign({roughness:.75,envMapIntensity:.5},o));
const mBlue=std({map:grain('#2a6bb8','#153f78',90,.16,26),roughness:.55}), mWhite=std({map:grain('#f7f1e2','#b9a988',90,.2,22),roughness:.6}),
      mWood=std({map:grain('#dcae6c','#9a6428',150,.3)}), mWood2=std({map:grain('#c99551','#7d4c1a',150,.34)}), mTin=std({color:'#aab6bc',metalness:.6,roughness:.42,envMapIntensity:.8}),
      mDark=std({color:'#1c0f04',roughness:1});
/* greda sa zaobljenim rubom, UV u stvarnim mjerama */
const rbox=(w,h,d,r=.04)=>{const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:d-2*r,bevelThickness:r,bevelSize:r,bevelSegments:2});g.center();return g};
const add=(p,g,m,x=0,y=0,z=0,o)=>{const k=new THREE.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;if(o)Object.assign(k,o);p.add(k);return k};

const W=4.1,L=5.1,H=2.45,t=.22, Y={floor:1.02,brood:1.24,grid:3.69,supr:3.77,cover:6.22,roof:6.02};
const hive=new THREE.Group();S.add(hive);const part=y=>{const g=new THREE.Group();g.position.y=y;g.userData.y=y;hive.add(g);return g};

/* stalak i podnjača */
for(const x of[-1.5,1.5])add(hive,rbox(.32,.3,5),mWood2,x,.82,0);
for(const x of[-1.5,1.5])for(const z of[-1.9,1.9])add(hive,rbox(.3,.9,.3),mWood2,x,.34,z);
const floor=part(Y.floor);add(floor,rbox(W,.12,L+.75),mWood,0,0,.375);
add(floor,rbox(.2,.12,L),mWhite,-W/2+.1,.12,0);add(floor,rbox(.2,.12,L),mWhite,W/2-.1,.12,0);add(floor,rbox(W-.4,.12,.2),mWhite,0,.12,-L/2+.1);
add(floor,new THREE.PlaneGeometry(W-.4,.12),mDark,0,.13,L/2-.25,{castShadow:false});

/* nastavak: četiri stranice, rukohvati, broj */
const num=tex(256,256,(g)=>{g.fillStyle='#fffaf0';g.font='700 165px "Playfair Display",Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('27',128,136)});
function box(y,m){const g=part(y);
  for(const s of[-1,1]){add(g,rbox(W,H,t),m,0,H/2,s*(L-t)/2);add(g,rbox(t,H,L-2*t+.05),m,s*(W-t)/2,H/2,0);
    add(g,rbox(1.3,.2,.06,.028),mDark,0,H*.7,s*(L/2-.02),{castShadow:false});add(g,rbox(.06,.2,1.3,.028),mDark,s*(W/2-.02),H*.7,0,{castShadow:false})}
  return g}
const brood=box(Y.brood,mBlue), supr=box(Y.supr,mWhite);
add(brood,new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshStandardMaterial({map:num,transparent:true,roughness:.6}),0,H*.31,L/2+.006,{castShadow:false});

/* matična rešetka */
const grid=part(Y.grid);for(const s of[-1,1]){add(grid,rbox(W,.07,.16,.02),mWood,0,.035,s*(L/2-.08));add(grid,rbox(.16,.07,L,.02),mWood,s*(W/2-.08),.035,0)}
{const n=34,w=new THREE.InstancedMesh(new THREE.CylinderGeometry(.018,.018,L-.2,5).rotateX(Math.PI/2),mTin,n);for(let i=0;i<n;i++)w.setMatrixAt(i,new M4().makeTranslation(-W/2+.2+i*(W-.4)/(n-1),.04,0));grid.add(w)}

/* poklopna daska i krov */
const cover=part(Y.cover);add(cover,rbox(W,.1,L),mWood,0,.05,0);for(const s of[-1,1]){add(cover,rbox(W,.07,.2,.02),mWood2,0,.13,s*(L/2-.1));add(cover,rbox(.2,.07,L,.02),mWood2,s*(W/2-.1),.13,0)}
add(cover,new THREE.CylinderGeometry(.34,.34,.02,28).scale(1.7,1,1),mDark,0,.103,0,{castShadow:false});
const roof=part(Y.roof);{const w=W+.34,l=L+.34;for(const s of[-1,1]){add(roof,rbox(w,.72,.12),mBlue,0,.36,s*(l/2-.06));add(roof,rbox(.12,.72,l),mBlue,s*(w/2-.06),.36,0)}
 add(roof,rbox(w+.1,.12,l+.1,.05),mTin,0,.76,0);for(const s of[-1,1]){add(roof,rbox(w+.12,.24,.04,.015),mTin,0,.66,s*(l/2+.04));add(roof,rbox(.04,.24,l+.12,.015),mTin,s*(w/2+.04),.66,0)}}

const{merge,TR,ball,wing,beeGeo,wingGeo}=beeKit(THREE);
const mBee=std({vertexColors:true,roughness:.6}), mWing=new THREE.MeshStandardMaterial({color:'#f4f8ff',transparent:true,opacity:.5,side:2,depthWrite:false,roughness:.2});
const gBee=beeGeo(), gQueen=beeGeo({queen:true});

/* ram: drvo + saće. detail = prave ćelije, pčele i med */
const r=.052,cw=Math.sqrt(3)*r,ch=1.5*r;
const hexTex=tex(1024,512,(g,w,h)=>{g.fillStyle='#b8700f';g.fillRect(0,0,w,h);const q=11,a=Math.sqrt(3)*q;for(let j=0,y=0;y<h+q;j++,y+=1.5*q)for(let x=(j%2)*a/2;x<w+a;x+=a){g.fillStyle=y<h*.6+30*Math.sin(x/90)?['#efd08c','#e8c47a','#f3d99d'][Math.floor(rnd()*3)]:'#d98a12';g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+q*.86*Math.sin(k*Math.PI/3),y+q*.86*Math.cos(k*Math.PI/3));g.fill()}});
const mSlab=std({map:hexTex,roughness:.5}), gSlab=new THREE.BoxGeometry(4.3,2.1,.2), gTop=rbox(4.82,.2,.27,.03),gBot=rbox(4.5,.14,.2,.02),gSide=rbox(.1,2.2,.3,.02);
function frame(detail){const g=new THREE.Group();add(g,gTop,mWood,0,1.1,0);add(g,gBot,mWood,0,-1.1,0);for(const s of[-1,1])add(g,gSide,mWood,s*2.2,0,0);
  if(!detail){add(g,gSlab,mSlab);return g}
  add(g,new THREE.BoxGeometry(4.3,2.1,.1),mSlab,0,0,-.04);comb(g,detail);return g}

const hexS=new THREE.Shape(),hexH=new THREE.Path();for(let k=0;k<6;k++){const a=Math.PI/2+k*Math.PI/3,f=k?'lineTo':'moveTo';hexS[f](r*1.01*Math.cos(a),r*1.01*Math.sin(a));hexH[f](r*.87*Math.cos(a),r*.87*Math.sin(a))}hexS.closePath();hexH.closePath();hexS.holes.push(hexH);
const gRing=new THREE.ExtrudeGeometry(hexS,{depth:.1,bevelEnabled:false});
const disc=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,6).rotateX(Math.PI/2);
const G={ring:gRing,honey:disc(r*.9,r*.9,.01),cap:disc(r*.74,r*.99,.02),lid:new THREE.SphereGeometry(r*.93,10,6).scale(1,1,.5),pol:disc(r*.86,r*.86,.02),lar:new THREE.TorusGeometry(r*.42,r*.2,7,12,5)};
const MT={ring:std({roughness:.5}),honey:new THREE.MeshStandardMaterial({roughness:.1,metalness:0,envMapIntensity:.75,emissive:'#6b2a00',emissiveIntensity:.4}),cap:std({roughness:.45,flatShading:true}),lid:std({roughness:.8}),pol:std({roughness:.95}),lar:std({roughness:.3})};
const PAL={ring:['#e9bb5f','#dfab4a','#f0c878'],honey:['#d97b04','#e48d0c','#c96a02'],cap:['#f3d69a','#eecb85','#f7e0ae','#e6bd70'],lid:['#c99a55','#bd8a45','#d4a866'],pol:['#f0a012','#e8c43a','#d9641c','#b98a2a'],lar:['#fffdf2']};

const movers=[];
function comb(f,kind){
  const g=new THREE.Group();f.add(g);
  const put={ring:[],honey:[],cap:[],lid:[],pol:[],lar:[]}, nx=Math.floor(4.24/cw), ny=Math.floor(2.0/ch);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i-(nx-1)/2+(j%2?.25:-.25))*cw,y=(j-(ny-1)/2)*ch,n=Math.sin(x*2.1+1)*.16+Math.sin(x*5.3)*.07+rr(-.06,.06);
    put.ring.push([x,y,.01]);
    if(kind=='honey'){if(y>-.02+n)put.cap.push([x,y,.112]);else if(y>-.86+n*.8||rnd()<.3)put.honey.push([x,y,rr(.055,.092)])}
    else{const d=Math.hypot(x/2.1,(y+.12)/1.02)+n*.25;
      if(d<.62)rnd()<.9?put.lid.push([x,y,.1]):rnd()<.6&&put.lar.push([x,y,.04]);
      else if(d<.74)rnd()<.8&&put.lar.push([x,y,.04]);
      else if(d<.9)rnd()<.85&&put.pol.push([x,y,rr(.03,.075)]);
      else if(y>0)put.cap.push([x,y,.112]);else rnd()<.6&&put.honey.push([x,y,rr(.04,.08)])}}
  for(const k in put){if(!put[k].length)continue;const m=new THREE.InstancedMesh(G[k],MT[k],put[k].length);put[k].forEach((a,i)=>{const o=new M4().makeTranslation(...a);if(k=='lar')o.multiply(new M4().makeRotationZ(rr(0,6.28)));m.setMatrixAt(i,o);m.setColorAt(i,C(PAL[k][Math.floor(rnd()*PAL[k].length)]))});m.receiveShadow=true;g.add(m)}
  const n=kind=='honey'?17:34,b=new THREE.InstancedMesh(gBee,mBee,n),w=new THREE.InstancedMesh(wingGeo,mWing,n);b.castShadow=true;b.frustumCulled=w.frustumCulled=false;g.add(b,w);
  const A=[];for(let i=0;i<n;i++)A.push({x:rr(-1.9,1.9),y:rr(-.85,.85),a:rr(0,6.28),v:rr(.03,.1),f:rr(0,9),s:rr(.165,.195)});
  if(kind=='honey')[[-.62,.16,1.9],[.36,-.2,-.5],[.85,.3,2.6],[-.1,.5,-1.9]].forEach(([x,y,a],i)=>Object.assign(A[i],{x,y,a}));
  let Q;if(kind=='brood'){Q=new THREE.Mesh(gQueen,mBee);Q.castShadow=true;const qw=new THREE.Mesh(wingGeo,mWing);qw.scale.set(.85,.85,1);Q.add(qw);Q.scale.setScalar(.3);Q.position.set(.45,.1,.2);g.add(Q);
    A.slice(0,9).forEach((o,i)=>{const k=i/9*6.28;Object.assign(o,{court:k})})}
  const o=new THREE.Object3D();
  movers.push({f,g,up(T,dt){
    if(Q){Q.position.x=.45+.3*Math.sin(T*.11);Q.position.y=.08+.16*Math.sin(T*.17);Q.rotation.z=.9+.5*Math.sin(T*.13)}
    A.forEach((e,i)=>{
      if(e.court!==undefined){const k=e.court+T*.05;e.x=Q.position.x+Math.cos(k)*.31;e.y=Q.position.y+Math.sin(k)*.31;e.a=k+Math.PI/2+.15*Math.sin(T*2+i)}
      else{const go=Math.sin(T*.5+e.f)>-.2?1:0;e.a+=Math.sin(T*.7+e.f*3)*dt*.8;e.x-=Math.sin(e.a)*e.v*dt*go;e.y+=Math.cos(e.a)*e.v*dt*go;if(Math.abs(e.x)>1.95||Math.abs(e.y)>.88){e.x=clamp(e.x,-1.95,1.95);e.y=clamp(e.y,-.88,.88);e.a+=2.2}}
      o.position.set(e.x,e.y,.17);o.rotation.set(0,0,e.a);o.scale.setScalar(e.s);o.updateMatrix();b.setMatrixAt(i,o.matrix);w.setMatrixAt(i,o.matrix)});
    b.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=true}})}

/* deset ramova po nastavku, jedan od njih je pravi */
const fx=i=>(i-4.5)*.366, PICK=5;
const fill=(b,kind)=>{let f;for(let i=0;i<10;i++){const g=frame(i==PICK?kind:0);g.position.set(fx(i),H/2+.02,0);g.rotation.y=Math.PI/2;b.add(g);if(i==PICK)f=g}return f};
const hf=fill(supr,'honey'), bf=fill(brood,'brood');
function pose(f,k,up,yaw){const a=ease(clamp(k/.55)),b=ease(clamp((k-.4)/.6));f.position.set(mix(fx(PICK),0,b),H/2+.02+up*a+.25*b,0);f.rotation.y=mix(Math.PI/2,yaw,b)}

/* komad livade */
{const top=std({color:'#7fa833',roughness:1}),soil=std({color:'#8d5626',roughness:1});const d=new THREE.Mesh(new THREE.CylinderGeometry(6.6,6.5,.3,64),top);d.position.y=-.25;d.receiveShadow=true;S.add(d);
 const e=new THREE.Mesh(new THREE.CylinderGeometry(6.5,5.1,1.1,40,3),soil);{const p=e.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=1+.035*Math.sin(Math.atan2(p.getZ(i),p.getX(i))*9+p.getY(i)*5);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}e.geometry.computeVertexNormals()}e.position.y=-.93;S.add(e);
 const spot=()=>{for(;;){const a=rr(0,6.28),q=6.45*Math.sqrt(rnd()),x=Math.cos(a)*q,z=Math.sin(a)*q;if(!(Math.abs(x)<2.1&&z>-2.5&&z<3.6))return[x,z]}};
 const n=3400,gr=new THREE.InstancedMesh(new THREE.ConeGeometry(.045,1,3).translate(0,.5,0),std({roughness:.9,flatShading:true}),n),o=new THREE.Object3D(),cs=['#86b33a','#6f9c2b','#9cc24a','#5d8a26'];
 for(let i=0;i<n;i++){const[x,z]=spot();o.position.set(x,-.12,z);o.rotation.set(rr(-.3,.3),rr(0,6),rr(-.3,.3));o.scale.set(1,rr(.25,.75),1);o.updateMatrix();gr.setMatrixAt(i,o.matrix);gr.setColorAt(i,C(cs[i%4]))}gr.receiveShadow=true;S.add(gr);
 const pet=[];for(let k=0;k<7;k++){const a=k/7*6.28;pet.push([wing,'#fff',new M4().makeRotationY(a).multiply(new M4().makeRotationX(-1.25)).multiply(TR(0,.13,0,.06,.12,1))])}
 const eye=merge([[ball,'#ffc21a',TR(0,.03,0,.06,.04,.06)]]),stem=new THREE.CylinderGeometry(.013,.016,1,4).translate(0,-.5,0),nf=150;
 const hd=new THREE.InstancedMesh(merge(pet),std({vertexColors:true,side:2,roughness:.8}),nf),ey=new THREE.InstancedMesh(eye,std({vertexColors:true}),nf),st=new THREE.InstancedMesh(stem,std({color:'#5d8a26'}),nf),fc=['#ffffff','#ffffff','#8f6fd6','#f4604a','#fff3c4'];
 for(let i=0;i<nf;i++){const[x,z]=spot(),h=rr(.55,1.05);o.position.set(x,h-.1,z);o.rotation.set(rr(-.1,.5),rr(0,6),rr(-.3,.3));o.scale.setScalar(rr(.9,1.5));o.updateMatrix();hd.setMatrixAt(i,o.matrix);ey.setMatrixAt(i,o.matrix);hd.setColorAt(i,C(fc[i%5]));o.rotation.set(0,0,0);o.scale.set(1,h,1);o.updateMatrix();st.setMatrixAt(i,o.matrix)}
 hd.castShadow=true;S.add(hd,ey,st)}

/* pčele u letu */
const NF=calm?10:26, fb=new THREE.InstancedMesh(gBee,mBee,NF), fw=new THREE.InstancedMesh(wingGeo,mWing,NF);fb.castShadow=true;fb.frustumCulled=fw.frustumCulled=false;S.add(fb,fw);
const F=[...Array(NF)].map((_,i)=>({a:rr(0,6.28),r:rr(2.9,5.4),h:rr(1.4,8.6),v:rr(.25,.6)*(i%2?1:-1),w:rr(.5,1.4),s:rr(.24,.34)}));
const path=(e,T)=>{const a=e.a+T*e.v,q=e.r+.9*Math.sin(T*e.w+e.a);return V(Math.cos(a)*q,e.h+.8*Math.sin(T*e.w*1.3+e.a*3),Math.sin(a)*q+.6)};
function fly(T){const m=new M4(),X=V(0,0,0),Z=V(0,0,0);F.forEach((e,i)=>{const p=path(e,T),f=path(e,T+.05).sub(p).normalize();X.crossVectors(f,V(0,1,0)).normalize();Z.crossVectors(X,f);m.makeBasis(X,f,Z).scale(V(e.s,e.s,e.s)).setPosition(p);fb.setMatrixAt(i,m);const k=calm?1:.55+.45*Math.sin(T*70+i);m.scale(V(1.25,k,1));fw.setMatrixAt(i,m)});fb.instanceMatrix.needsUpdate=fw.instanceMatrix.needsUpdate=true}

/* oznake dijelova */
const TG=[['krov',roof,.5],['poklopna daska',cover,.1],['medište',supr,1.2],['matična rešetka',grid,.04],['plodište',brood,1.2],['podnjača',floor,0]].map(([n,g,y])=>{const d=document.createElement('div');d.className='tag';const q=document.createElement('span');q.textContent=n;d.append(q);tags.append(d);return{d,g,y}});

/* ---------- crtanje ---------- */
let w=1,h=1,wide=true,yaw=0,held=false;
function size(){w=view.clientWidth||1;h=view.clientHeight||1;wide=w/h>1.1;R.setPixelRatio(Math.min(devicePixelRatio,w>900?1.75:2));R.setSize(w,h,false);cam.aspect=w/h;wide?cam.setViewOffset(w,h,-.18*w,0,w,h):cam.setViewOffset(w,h,0,.15*h,w,h);cam.updateProjectionMatrix()}
const ro=new ResizeObserver(()=>{size();draw(0)});
let p=progress(),clock=0;
function draw(dt){
  clock+=dt;
  const v={};for(const k in T)v[k]=at(k,p);
  for(const[g,k]of[[roof,'roof'],[cover,'cover'],[supr,'supr'],[grid,'grid']]){g.position.y=g.userData.y+v[k];g.visible=v[k]<9.5}
  roof.rotation.z=-.1*clamp(v.roof/3.7)*(1-clamp(p-.6));roof.position.x=-.25*clamp(v.roof/3.7);
  pose(hf,v.hf,2.75,.36);pose(bf,v.bf,2.5,.3);
  for(const m of movers){const k=m.f===hf?v.hf:v.bf;m.g.visible=k>.01;if(k>.01)m.up(clock,dt)}
  fly(clock);
  const az=v.az+yaw+(calm?0:.03*Math.sin(clock*.35)), fit=wide?clamp(1.5/(w/h),1,1.3):clamp(.98/(w/h),1.12,1.75);
  const near=v.dist<9?clamp((v.dist-3.3)/5.7):1, D=v.dist*mix(1,fit,near);
  const q=1-near, tx=q*.1, e=v.el;
  cam.position.set(tx+D*Math.sin(az)*Math.cos(e),v.ty+D*Math.sin(e),D*Math.cos(az)*Math.cos(e));cam.lookAt(tx,v.ty,0);cam.updateMatrixWorld();
  for(const{d,g,y}of TG){const s=V(W/2+.1,g.position.y+y,-L/2*.2);s.project(cam);d.style.opacity=v.tags;d.style.transform=`translate(${(s.x*.5+.5)*w}px,${(.5-s.y*.5)*h}px) translateY(-50%)`}
  shared.p=p;onProgress(p);
  R.render(S,cam)}

let seen=true,last=0;
let raf=0;
function loop(now){raf=requestAnimationFrame(loop);if(!seen||document.hidden){last=now;return}
  const dt=Math.min(.05,(now-last)/1000);last=now;const g=progress();
  if(calm&&Math.abs(g-p)<1e-4&&Math.abs(yaw)<1e-3)return;
  p=calm?g:p+(g-p)*(1-Math.exp(-dt*7));if(!held)yaw*=Math.exp(-dt*1.6);draw(calm?0:dt)}
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(stage);

/* okretanje: vodoravni potez vrti, okomiti i dalje skrola */
let x0=0,y0=0;
on(story,'pointerdown',e=>{if(e.button||e.target.closest('.txt,a,button'))return;held=true;x0=e.clientX;y0=yaw;story.classList.add('drag')});
on(window,'pointermove',e=>{if(held)yaw=y0-(e.clientX-x0)*.007});
for(const k of['pointerup','pointercancel'])on(window,k,()=>{held=false;story.classList.remove('drag')});

size();for(const m of movers)m.up(0,0);R.compile(S,cam);draw(0);ro.observe(view);stage.classList.add('ready');raf=requestAnimationFrame(loop);
return{
  /* skrolaj do poglavlja i */
  go(i){scrollTo({top:scrollY+centre(secs[i])-middle(),behavior:calm?'auto':'smooth'})},
  destroy(){cancelAnimationFrame(raf);ro.disconnect();io.disconnect();off.forEach(f=>f());tags.replaceChildren();stage.classList.remove('ready');
    S.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[])){m.map?.dispose();m.dispose()}});S.environment?.dispose();R.dispose();R.domElement.remove()}
};
}
