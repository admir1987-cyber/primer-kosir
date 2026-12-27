// 3D streha: tramovi, deske, letve, strešniki, žlebovi
import * as T from './three.module.min.js';
const BARVE={rdeca:'#a24a36',rjava:'#664234',siva:'#7f8a8f',crna:'#2f3336'};
export function streha(cv,{korak,mir=false}={}){
  const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=.98;
  const S=new T.Scene(),C=new T.PerspectiveCamera(24,1,1,90);
  S.add(new T.HemisphereLight('#e6f0f7','#b3aea4',2.25));
  const sun=new T.DirectionalLight('#fff5e6',2.35);sun.position.set(9,13,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:2,far:36});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(sun);
  const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
  const box=(w,h,d,m,x,y,z,p=S)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
  // ---- hiša
  const H=2.9,A=4,TH=38*Math.PI/180,cs=Math.cos(TH),sn=Math.sin(TH),EX=A+.55,EY=H-.55*Math.tan(TH),L=EX/cs,RY=EY+L*sn,Z=5,LX=11;
  const zid=M('#f4f2ee'),les=M('#d3ab7b'),les2=M('#c1976a'),temno=M('#6b5444'),steklo=M('#2c3b45',{roughness:.15}),okvir=M('#ffffff'),beton=M('#b9bdbd');
  box(8.15,.32,10.15,beton,0,.16,0);
  box(.3,H,10,zid,A-.15,H/2,0);box(.3,H,10,zid,-A+.15,H/2,0);box(7.4,H,.3,zid,0,H/2,Z-.15);box(7.4,H,.3,zid,0,H/2,-Z+.15);
  box(7.5,.12,9.5,les2,0,H-.12,0);
  {const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');for(let i=0;i<32;i++){g.fillStyle=`hsl(${29+i%3*2} ${30+i%4*2}% ${52+(i*7)%9}%)`;g.fillRect(i*16,0,16,64);g.fillStyle='rgba(50,28,10,.55)';g.fillRect(i*16,0,1.5,64)}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.16,.16);
   const s=new T.Shape([new T.Vector2(-A,0),new T.Vector2(A,0),new T.Vector2(0,A*Math.tan(TH))]),w=new T.Shape([new T.Vector2(-.45,.75),new T.Vector2(.45,.75),new T.Vector2(.45,1.75),new T.Vector2(-.45,1.75)]);s.holes.push(w);
   for(const z of[Z-.25,-Z+.05]){const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),M('#fff',{map:t}));m.position.set(0,H,z);m.castShadow=m.receiveShadow=true;S.add(m);box(.9,1,.06,steklo,0,H+1.25,z+.1);box(.05,1,.08,okvir,0,H+1.25,z+.12)}}
  const okno=(x,y,z,ry)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);box(1.12,1.32,.08,okvir,0,0,0,g);box(.96,1.16,.1,steklo,0,0,.01,g);box(.05,1.16,.12,okvir,0,0,.015,g);box(1.3,.07,.22,beton,0,-.7,.06,g);for(const k of[-1,1])box(.52,1.3,.06,temno,k*.86,0,.03,g)};
  okno(-1.9,1.65,Z,0);okno(1.9,1.65,Z,0);okno(A,1.65,-3.1,Math.PI/2);okno(A,1.65,2.9,Math.PI/2);okno(-A,1.65,-2.6,-Math.PI/2);okno(-A,1.65,2.6,-Math.PI/2);
  box(.12,2.15,1.05,temno,A,1.4,0);box(.5,.16,1.5,beton,A+.2,.4,0);box(.05,1.5,.3,steklo,A+.06,1.55,.18);
  const tla=new T.Mesh(new T.CircleGeometry(30,40),new T.ShadowMaterial({color:'#2a4254',opacity:.2}));tla.rotation.x=-Math.PI/2;tla.receiveShadow=true;S.add(tla);
  {const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.filter='blur(16px)';g.fillStyle='rgba(28,48,64,.62)';g.fillRect(56,50,144,156);const m=new T.Mesh(new T.PlaneGeometry(15,17),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.01;S.add(m)}
  // dimnik
  const DX=1.25,DZ=-2.3;box(.72,2.3,.72,M('#c9c4ba'),DX,H+2.55,DZ);box(.92,.12,.92,beton,DX,H+3.75,DZ);
  // ---- plasti: vsak kos ima svoj začetek; f(e) postavi kos
  const kosi=[[],[],[],[],[]],tmp=new T.Object3D(),mx=new T.Matrix4();
  const ploskev=s=>{const g=new T.Group();g.matrixAutoUpdate=false;g.matrix.makeBasis(new T.Vector3(0,0,s),new T.Vector3(s*sn,cs,0),new T.Vector3(-s*cs,sn,0)).setPosition(s*EX,EY,0);S.add(g);return g};
  const P={1:ploskev(1),[-1]:ploskev(-1)};
  const niz=(geo,mat,arr,plast,par,pad=1.1)=>{ // arr: {x,y,z,d,rx,sx}
    const m=new T.InstancedMesh(geo,mat,arr.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;par.add(m);kosi[plast].push({m,arr,pad});return m};
  const RN=(LX-.3)/.86|0;
  for(const s of[1,-1]){
    const a=[];for(let i=0;i<=RN;i++)a.push({x:s*(-LX/2+.12+i*(LX-.24)/RN),y:.09,z:L/2,d:i/RN*.7});
    niz(new T.BoxGeometry(.11,.19,L),les,a,0,P[s],2.2);
  }
  {const a=[];for(let i=0;i<=RN;i++)a.push({x:0,y:H+1.75,z:-LX/2+.12+i*(LX-.24)/RN,d:.12+i/RN*.7});niz(new T.BoxGeometry(3.5,.16,.09),les2,a.filter(o=>Math.abs(o.z)<Z-.3),0,S,2.2);
   niz(new T.BoxGeometry(.16,.24,LX),les2,[{x:0,y:RY-.18,z:0,d:0}],0,S,2.4);
   const st=[];for(const z of[-3.3,0,3.3])for(const x of[-1.75,1.75])st.push({x,y:H+.85,z,d:0});niz(new T.BoxGeometry(.15,1.75,.15),les2,st,0,S,1.6)}
  const VR=15,vis=(L+.13)/VR;
  for(const s of[1,-1]){
    const a=[];for(let i=0;i<VR;i++)a.push({x:0,y:.2,z:vis*(i+.5),d:i/VR*.72,c:(i*37%11)/11});
    const m=niz(new T.BoxGeometry(LX,.024,vis-.018),M('#fff'),a,1,P[s],.9),c=new T.Color();a.forEach((o,i)=>m.setColorAt(i,c.set('#dcb27a').offsetHSL(0,0,o.c*.07-.035)));
    niz(new T.BoxGeometry(LX,.01,L+.14),M('#8fa3ae',{roughness:.6}),[{x:0,y:.222,z:(L+.14)/2,d:.76,rast:1}],1,P[s],0);
    const k=[];for(let i=0;i<=RN;i++)k.push({x:-LX/2+.12+i*(LX-.24)/RN,y:.247,z:L/2+.05,d:i/RN*.35});niz(new T.BoxGeometry(.05,.04,L+.1),les,k,2,P[s],.8);
    const l=[],n=17;for(let i=0;i<n;i++)l.push({x:0,y:.285,z:.12+i*(L-.08)/(n-1),d:.3+i/n*.45});niz(new T.BoxGeometry(LX,.036,.05),les,l,2,P[s],.8);
  }
  // strešnik z valom
  const KOL=37,VRST=17,cw=LX/KOL,rh=(L+.16)/VRST,tl=rh*1.2;
  const G=(()=>{const n=12,v=[],ix=[],pr=x=>.046*Math.pow(.5+.5*Math.cos(2*Math.PI*x),1.4)+.012*Math.pow(.5-.5*Math.cos(2*Math.PI*x),3);
    for(const[lz,up,dn]of[[0,.052,0],[0,.052,0],[tl,.012,0]])for(let i=0;i<=n;i++){const x=i/n;v.push((x-.5)*cw*1.015,up+pr(x),lz)}
    for(let i=0;i<=n;i++)v.push((i/n-.5)*cw*1.015,.012+pr(i/n)*.9,0);
    const w=n+1;for(let i=0;i<n;i++){ix.push(w+i,2*w+i,w+i+1,w+i+1,2*w+i,2*w+i+1);ix.push(i,i+1,3*w+i,i+1,3*w+i+1,3*w+i)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g})();
  const OK={x:-1.3,z:2.9,w:1.5,h:1.75},strMat=M('#fff',{roughness:.62,side:T.DoubleSide}),stres=[];
  for(const s of[1,-1]){
    const a=[];for(let v=0;v<VRST;v++)for(let k=0;k<KOL;k++){const x=-LX/2+cw*(k+.5),z=-.1+v*rh,mz=z+rh/2;
      if(s==1&&Math.abs(x+OK.x)<OK.w/2-.02&&Math.abs(mz-OK.z)<OK.h/2-.04)continue;
      const wx=EX-mz*cs;if(s==1&&Math.abs(x-DZ)<.42&&Math.abs(wx-DX)<.4)continue;
      a.push({x,y:.29,z,d:(v/VRST)*.62+(k/KOL)*.14,v,k,h:((k*73+v*131)%17)/17})}
    const m=niz(G,strMat,a,3,P[s],1.3);stres.push({m,a});
  }
  {const n=26,a=[];for(let i=0;i<n;i++)a.push({x:0,y:RY+.3,z:-LX/2+LX/n*(i+.5),d:.66+i/n*.16,v:VRST+1,h:(i*7%5)/5});const g=new T.CylinderGeometry(.15,.17,LX/n*1.12,14,1,true,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);
   const m=niz(g,strMat,a,3,S,1.2);stres.push({m,a})}
  for(const s of[1,-1])niz(new T.BoxGeometry(.035,.3,L+.2),temno,[{x:-LX/2-.02,y:.18,z:L/2,d:.5},{x:LX/2+.02,y:.18,z:L/2,d:.5}],3,P[s],.6);
  const okS=M('#4a5257',{roughness:.45});
  niz(new T.BoxGeometry(1,1,1),okS,[{x:-OK.x,y:.375,z:OK.z,d:.62,sx:OK.w+.1,sy:.05,sz:OK.h+.12},{x:-OK.x,y:.43,z:OK.z,d:.66,sx:1.12,sy:.12,sz:1.42}],3,P[1],1);
  niz(new T.BoxGeometry(.92,.13,1.2),steklo,[{x:-OK.x,y:.445,z:OK.z,d:.7}],3,P[1],1);
  // žlebovi, odtoki, obroba dimnika
  const med=M('#b98058',{metalness:.1,roughness:.4,side:T.DoubleSide});
  {const g=new T.CylinderGeometry(.1,.1,LX+.12,18,1,true,Math.PI/2,Math.PI);g.rotateX(Math.PI/2);niz(g,med,[{x:EX+.1,y:EY+.13,z:0,d:0,rast:2},{x:-EX-.1,y:EY+.13,z:0,d:.12,rast:2}],4,S,0);
   const c=[];for(const s of[1,-1])for(const z of[4.75,-4.75]){const k=new T.CurvePath(),p=[[EX+.1,EY+.05],[EX+.1,EY-.12],[A+.1,EY-.62],[A+.1,.12]].map(q=>new T.Vector3(q[0]*s,q[1],z));for(let i=0;i<3;i++)k.add(new T.LineCurve3(p[i],p[i+1]));const m=new T.InstancedMesh(new T.TubeGeometry(k,30,.055,10),med,1);m.castShadow=true;m.frustumCulled=false;S.add(m);kosi[4].push({m,arr:[{x:0,y:0,z:0,d:.35+(z<0?.1:0)}],pad:.7})}
   niz(new T.BoxGeometry(1,1,1),med,[{x:DX,y:0,z:DZ,d:.5,sx:1.02,sy:.5,sz:.84,ab:RY-DX*Math.tan(TH)+.3}].map(o=>({...o,y:o.ab})),4,S,.5)}
  // ---- čas in risanje
  const oute=x=>1-Math.pow(1-x,3),ura=()=>window.__t??performance.now(),DOL=[1500,1500,1400,2300,1500];
  let p=0,cilj=0,zad=0,az=.72,azc=.72,barva='rdeca',bz=-1e9,stara='rdeca',umazano=true,tece=false,cb=korak||(()=>{});
  const Wd=.24;
  const postavi=()=>{kosi.forEach((pl,i)=>{const q=Math.max(0,Math.min(1,p-i));for(const{m,arr,pad}of pl){if(m.__q===q)continue;m.__q=q;m.visible=q>0;if(!q)continue;
      arr.forEach((o,j)=>{const t=Math.max(0,Math.min(1,(q-o.d*(1-Wd))/Wd)),e=oute(t);tmp.position.set(o.x,o.y+pad*(1-e),o.z);const k=t>0?1:0;tmp.scale.set((o.sx||1)*k,(o.sy||1)*k,(o.sz||1)*k);
        if(o.rast==1){tmp.scale.set(1,1,Math.max(.001,e));tmp.position.z=(L+.14)/2*e}if(o.rast==2)tmp.scale.set(1,1,Math.max(.001,e));tmp.updateMatrix();m.setMatrixAt(j,tmp.matrix)});m.instanceMatrix.needsUpdate=true}})};
  const c1=new T.Color(),c2=new T.Color();
  const pobarvaj=t=>{let konec=true;for(const{m,a}of stres){a.forEach((o,j)=>{const k=Math.max(0,Math.min(1,(t-o.v*38)/260));if(k<1)konec=false;c1.set(BARVE[stara]).lerp(c2.set(BARVE[barva]),k).offsetHSL(0,0,(o.h-.5)*.055);m.setColorAt(j,c1)});m.instanceColor.needsUpdate=true}return konec};
  let barvam=true;
  const vel=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio);if(!w)return;r.setPixelRatio(d);r.setSize(w,h,false);C.aspect=w/h;umazano=true;zagon()};
  const kam=()=>{const f=Math.tan(C.fov*Math.PI/360),D=Math.max(8/(f*C.aspect),5.75/f),el=.36;C.position.set(Math.sin(az)*Math.cos(el)*D,3+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);sun.position.set(Math.sin(az+.12)*12,13,Math.cos(az+.12)*12);C.lookAt(0,2.75,0);C.updateProjectionMatrix()};
  const kader=()=>{const t=ura(),dt=Math.min(60,Math.max(0,t-zad));zad=t;let gibam=false;
    if(p!==cilj){const i=cilj>p?Math.min(4,Math.floor(p+1e-6)):Math.max(0,Math.ceil(p-1e-6)-1),v=dt/(cilj>p?DOL[i]:520);p=cilj>p?Math.min(cilj,p+v):Math.max(cilj,p-v);if(Math.abs(p-cilj)<1e-5)p=cilj;gibam=true;cb(Math.max(1,Math.min(5,Math.ceil(p-1e-6))),p)}
    if(Math.abs(azc-az)>.0005){az+=(azc-az)*(1-Math.exp(-dt/110));gibam=true}
    if(barvam){barvam=!pobarvaj(t-bz);gibam=true}
    postavi();kam();r.render(S,C);umazano=false;return gibam};
  const zanka=()=>{if(kader()||umazano)requestAnimationFrame(zanka);else tece=false};
  const zagon=()=>{if(tece||window.__rocno)return;tece=true;zad=ura();requestAnimationFrame(zanka)};
  new ResizeObserver(vel).observe(cv);
  let x0=null,a0=0;cv.addEventListener('pointerdown',e=>{x0=e.clientX;a0=azc;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(x0===null)return;azc=a0-(e.clientX-x0)*.0085;zagon()});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>x0=null);
  if(mir)p=cilj=5;vel();
  return{do(k,takoj){cilj=k;if(takoj||mir){p=k;cb(k,k)}zagon()},barva(b){if(b===barva)return;stara=barva;barva=b;bz=mir?-1e9:ura();barvam=true;zagon()},kot(a,takoj){azc=a;if(takoj)az=a;zagon()},kader,get p(){return p},get barvaZdaj(){return barva}};
}
