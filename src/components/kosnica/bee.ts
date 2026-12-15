// @ts-nocheck
/** Model pčele i zajedničko stanje (napredak kroz košnicu, 0..6). */
export const shared={p:0};

export function beeKit(THREE){
const V=(x,y,z)=>new THREE.Vector3(x,y,z), M4=THREE.Matrix4;
/* spaja dijelove u jednu geometriju, s bojom po plohi */
function merge(list){const P=[],N=[],K=[];for(const[g0,col,m]of list){const g=g0.index?g0.toNonIndexed():g0.clone();if(m)g.applyMatrix4(m);const p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i+=3){const a=p.getY(i),b=p.getY(i+1),d=p.getY(i+2),c=new THREE.Color(typeof col=='function'?col((Math.min(a,b,d)+Math.max(a,b,d))/2):col);for(let j=i;j<i+3;j++){P.push(p.getX(j),p.getY(j),p.getZ(j));N.push(n.getX(j),n.getY(j),n.getZ(j));K.push(c.r,c.g,c.b)}}}
  const o=new THREE.BufferGeometry();const f=(k,a)=>o.setAttribute(k,new THREE.Float32BufferAttribute(a,3));f('position',P);f('normal',N);f('color',K);return o}
const TR=(x,y,z,sx=1,sy=sx,sz=sx,rz=0,rx=0)=>new M4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz)),V(sx,sy,sz));
const ball=new THREE.SphereGeometry(1,16,22), wing=new THREE.CircleGeometry(1,20);

/* naprijed je +y, leđa su +z, dužina oko 1. queen = matica, fur = dlačice za krupni plan */
function beeGeo({queen=false,fur=false}={}){const l=queen?.5:.31,ab=-.06-l*.86,parts=[
  [ball,y=>{const k=(y-ab)/l;return queen?(k>.35?'#7a3b10':'#a65a1a'):(Math.floor((k+1.05)*3.6)%2?'#2a1707':'#e9a020')},TR(0,ab,0,queen?.16:.17,l,.155)],
  [ball,queen?'#5a300f':'#a8702a',TR(0,.11,.02,.165,.17,.165)],[ball,'#2a1707',TR(0,.33,0,.125,.1,.1)],
  [ball,'#0e0702',TR(-.09,.35,.03,.045,.07,.06)],[ball,'#0e0702',TR(.09,.35,.03,.045,.07,.06)]];
  if(queen)parts.push([ball,'#ffffff',TR(0,.11,.17,.085,.085,.035)]);
  const leg=new THREE.BoxGeometry(.022,.3,.022);
  for(const s of[-1,1]){[[.2,-.9],[.08,-1.5],[-.05,-2.1]].forEach(([y,a])=>parts.push([leg,'#2a1707',TR(s*.24,y-.02+(a+1.5)*.14,-.08,1,1,1,s*a)]));parts.push([leg,'#2a1707',TR(s*.07,.47,.03,.7,.6,.7,-s*.5)])}
  if(fur){const hair=new THREE.ConeGeometry(.0075,.1,3).translate(0,.05,0),up=V(0,1,0),cs=['#d79a3c','#c3832a','#efc06a'];let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    const tuft=(n,c,e,min)=>{for(let i=0;i<n;i++){const a=r()*6.283,z=r()*2-1,q=Math.sqrt(1-z*z),d=V(q*Math.cos(a),q*Math.sin(a),z);if(d.y<min||d.z<-.5)continue;
      const nr=V(d.x/e.x,d.y/e.y,d.z/e.z).normalize();parts.push([hair,cs[i%3],new M4().compose(V(c.x+d.x*e.x,c.y+d.y*e.y,c.z+d.z*e.z),new THREE.Quaternion().setFromUnitVectors(up,nr),V(1,.6+r()*.6,1))])}};
    tuft(900,V(0,.11,.02),V(.16,.165,.16),-2);tuft(500,V(0,ab,0),V(.165,l*.98,.15),.45);tuft(160,V(0,.33,0),V(.12,.09,.095),-.2)}
  return merge(parts)}
const wingGeo=merge([-1,1].flatMap(s=>[[wing,'#fff',TR(s*.2,-.16,.17,.1,.31,1,s*.5)],[wing,'#fff',TR(s*.15,-.2,.16,.07,.2,1,s*.22)]]));
return{merge,TR,ball,wing,beeGeo,wingGeo}}
