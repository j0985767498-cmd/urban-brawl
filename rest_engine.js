/* 都市亂鬥：寫實餐廳引擎（整合版，由 /home/claude/rest/build 測試版轉出；命名空間 RSTG / RSTL）
 * Amazon Lumberyard Bistro, Amazon Lumberyard (2017), via NVIDIA ORCA, CC BY 4.0 (modified: extracted, decimated, converted). Poly Haven assets CC0. */
/* 都市亂鬥 寫實餐廳破壞測試：共用載入與材質 */
'use strict';
window.RSTL=(function(){
const T=THREE;
const b64=s=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
const loader=new T.GLTFLoader();
const gcache={};
function glb(name,noclone){if(!gcache[name])gcache[name]=new Promise((res,rej)=>{const s=window.REST_BIN[name];if(!s)return rej(new Error('missing '+name));loader.parse(b64(s),'./',res,rej)});
 return gcache[name].then(g=>noclone?g:{scene:g.scene.clone(true),animations:g.animations})}
const texCache={},tl=new T.TextureLoader();let maxAniso=4,pending=0,doneCb=null;
function tex(file,o={}){const k=file+'|'+(o.srgb?1:0)+'|'+(o.flip===false?0:1)+'|'+(o.rep||'');if(texCache[k])return texCache[k];
 pending++;const src=(window.REST_BIN&&window.REST_BIN['t/'+file])?'data:image/'+(file.endsWith('.webp')?'webp':'jpeg')+';base64,'+window.REST_BIN['t/'+file]:'tex/'+file;const t=tl.load(src,()=>{pending--;if(!pending&&doneCb)doneCb()},undefined,()=>{pending--;console.warn('tex fail',file)});
 if(o.srgb)t.encoding=T.sRGBEncoding;if(o.flip===false)t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=maxAniso;if(o.rep)t.repeat.set(o.rep[0],o.rep[1]);texCache[k]=t;return t}
// Bistro 材質：BaseColor(sRGB, A=不透明度)、Specular=R 遮蔽/G 粗糙/B 金屬（不把 Specular 當 Metallic）、Normal=DirectX
const glassLike={'TransparentGlass.DoubleSided':[0xdfe8ea,.16],'Paris_Cashregister_Glass':[0xdfe8ea,.25],'Paris_LiquorBottle_01_Glass':[0x3a5a2a,.6],'Paris_LiquorBottle_02_Glass':[0x6a4010,.62],
 'Paris_LiquorBottle_03_Glass':[0x9ab0a8,.45],'Paris_LiquorBottle_01_Glass_Wine':[0x2a1010,.7],'Paris_Paintings_Glass':[0xffffff,.12],'MASTER_Interior_01_Frozen_Glass':[0xcfd6d8,.55]};
const bmCache={};
function bistroMat(name,interior=true){if(bmCache[name])return bmCache[name];const e=(window.BISTRO_MATS||{})[name]||{};let m;
 if(glassLike[name]){const g=glassLike[name];m=new T.MeshStandardMaterial({color:g[0],roughness:.06,metalness:.1,transparent:true,opacity:g[1],depthWrite:false,envMapIntensity:1.6});m.side=T.DoubleSide;if(e.c&&name!=='TransparentGlass.DoubleSided'){m.map=tex(e.c,{srgb:1,flip:false})}bmCache[name]=m;m.name=name;return m}
 m=new T.MeshStandardMaterial({color:0xffffff});
 if(e.c)m.map=tex(e.c,{srgb:1,flip:false});else if(e.cf)m.color.setRGB(e.cf[0],e.cf[1],e.cf[2]).convertSRGBToLinear();
 if(name==='Paris_Table_cloth_01'){m.color.set(0xd9cfbd);m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2}
 if(name==='ToffeeJar_Toffee')m.color.set(0x5a3010);
 if(e.n){m.normalMap=tex(e.n,{flip:false});m.normalScale.set(1,1)} // DirectX 法線 + flipY=false → (1,1)
 if(e.rm){const t=tex(e.rm,{flip:false});m.roughnessMap=t;m.metalnessMap=t;m.roughness=1;m.metalness=1}else if(e.rmf){m.roughness=e.rmf[0];m.metalness=e.rmf[1]}else{m.roughness=.8;m.metalness=0}
 if(e.e){m.emissiveMap=tex(e.e,{srgb:1,flip:false});m.emissive.set(0xffffff);m.emissiveIntensity=1.4}else if(e.ef&&Math.max(...e.ef)>.02){m.emissive.setRGB(e.ef[0],e.ef[1],e.ef[2])}
 if(e.alpha){m.alphaTest=.5}
 if(e.ds)m.side=T.DoubleSide;
 m.envMapIntensity=interior?.3:1;m.name=name;bmCache[name]=m;return m}
function applyBistro(root,interior=true){root.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(x=>bistroMat(x.name,interior)):bistroMat(o.material.name,interior)}});return root}
// 從 glTF 場景取出所有 (geometry, material) 並烘焙世界變換，供 InstancedMesh / 合併使用
function parts(root){root.updateMatrixWorld(true);const out=[];root.traverse(o=>{if(o.isMesh){const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);out.push({g,m:o.material})}});return out}
return {b64,glb,tex,bistroMat,applyBistro,parts,setAniso:a=>maxAniso=a,onTexDone:f=>{doneCb=f;if(!pending)f()},pending:()=>pending};
})();

/* 核心：渲染器、物理、材質、預切碎塊、CPU 合批碎片、粒子、音效 */
'use strict';
window.RSTG={};
(function(){
const T=THREE,C=CANNON,V=T.Vector3;
const G=window.RSTG;
G.T=T;G.C=C;
const Q=new URLSearchParams(location.search);G.Q=Q;
G.mobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;
G.low=Q.get('q')==='low'||(G.mobile&&Q.get('q')!=='high');
G.rand=Math.random;
const rnd=(a,b)=>a+(b-a)*Math.random();G.rnd=rnd;
// ---------- host（主遊戲的 renderer / scene / camera） ----------
let R=null,S=null,cam=null;G.INTEG=true;G.stat={lastHit:'',unsupported:0};
G.boot=function(h){R=h.renderer;S=h.scene;cam=h.camera;G.R=R;G.S=S;G.cam=cam;G.host=h;RSTL.setAniso(Math.min(G.low?2:4,R.capabilities.getMaxAnisotropy()))};
// ---------- environment ----------
G.initEnv=function(){};
// ---------- physics ----------
const W=new C.World({gravity:new C.Vec3(0,-9.82,0)});W.broadphase=new C.SAPBroadphase(W);W.allowSleep=true;
W.solver.iterations=G.low?6:9;W.defaultContactMaterial.friction=.45;W.defaultContactMaterial.restitution=.05;
G.W=W;
G.GR={STATIC:1,PLAYER:2,FURN:4,DEBRIS:8};
const PM={static:new C.Material('static'),player:new C.Material('player'),furn:new C.Material('furn'),debris:new C.Material('debris')};G.PM=PM;
W.addContactMaterial(new C.ContactMaterial(PM.player,PM.static,{friction:0,restitution:0}));
W.addContactMaterial(new C.ContactMaterial(PM.player,PM.furn,{friction:0.05,restitution:0}));
W.addContactMaterial(new C.ContactMaterial(PM.player,PM.debris,{friction:0.05,restitution:0}));
W.addContactMaterial(new C.ContactMaterial(PM.furn,PM.static,{friction:.45,restitution:.12}));
W.addContactMaterial(new C.ContactMaterial(PM.debris,PM.static,{friction:.7,restitution:.04}));
W.addContactMaterial(new C.ContactMaterial(PM.debris,PM.debris,{friction:.8,restitution:.02}));
G.defer=[];G.later=f=>G.defer.push(f);
G.staticBody=function(shapes,pos,quat,el){const b=new C.Body({mass:0,material:PM.static,collisionFilterGroup:1,collisionFilterMask:2|4|8});
 for(const s of shapes)b.addShape(s.shape,s.offset||new C.Vec3(),s.q);b.position.set(pos.x,pos.y,pos.z);if(quat)b.quaternion.set(quat.x,quat.y,quat.z,quat.w);b.el=el;W.addBody(b);return b};
G.box=(w,h,d)=>new C.Box(new C.Vec3(w/2,h/2,d/2));
G.rayDown=function(x,y,z,len=60){const r=new C.RaycastResult();W.raycastClosest(new C.Vec3(x,y,z),new C.Vec3(x,y-len,z),{collisionFilterMask:1,skipBackfaces:true},r);return r.hasHit?r.hitPointWorld.y:-0.02};
G.ray=function(from,to,mask=1|4){const r=new C.RaycastResult();W.raycastClosest(new C.Vec3(from.x,from.y,from.z),new C.Vec3(to.x,to.y,to.z),{collisionFilterMask:mask,skipBackfaces:true},r);return r.hasHit?r:null};
// ---------- materials ----------
const M={};G.M=M;
function std(o){const m=new T.MeshStandardMaterial(o);return m}
function pbr(base,o={}){const rep=o.rep||[1,1];const m=std({color:o.color||0xffffff,roughness:o.rough??.85,metalness:o.metal??0});
 m.map=RSTL.tex(base+'_d.webp',{srgb:1});if(o.normal!==false)m.normalMap=RSTL.tex(base+'_n.webp');if(o.ns)m.normalScale.set(o.ns,o.ns);m.envMapIntensity=o.env??1;return m}
G.initMats=function(){
 M.concrete=pbr('cwall',{color:0xd8d4cc,rough:.9});
 M.colConc=pbr('cwall',{color:0xb3ada3,rough:.88,env:.45});
 M.granite=pbr('granite',{color:0x8a8580,rough:.45,env:1});
 M.stucco=pbr('stucco',{color:0xb8a68a,rough:.95,env:.8});
 M.brick=pbr('brick',{color:0xffffff,rough:.9});
 M.roof=pbr('cwall',{color:0x8f8a84,rough:.95});
 const bt=(f,o={})=>{const m=std({color:o.color||0xffffff,roughness:o.rough??.85,metalness:0});m.map=RSTL.tex(f+'_c.jpg',{srgb:1});m.normalMap=RSTL.tex(f+'_n.jpg');m.normalScale.set(1,-1);m.envMapIntensity=o.env??.32;return m};
 M.tile=bt('MASTER_Interior_01_Floor_Tile_Hexagonal_BLENDSHADER',{rough:.5,env:.35});
 M.plaster=bt('MASTER_Interior_01_Plaster',{color:0xf2eee6});
 M.plasterRed=bt('MASTER_Interior_01_Plaster_Red');
 M.ceil=bt('MASTER_Interior_01_Plaster',{color:0xf4efe6,env:.2});
 M.wood=bt('MASTER_Interior_01_Wood',{rough:.6,env:.4});
 M.wainscot=bt('MASTER_Interior_01_Wooden_stuco',{rough:.7});
 M.tile2=pbr('otile',{color:0xc9b9a0,rough:.5,env:.3});
 M.steelBrushed=std({color:0xffffff,roughness:.42,metalness:1});M.steelBrushed.map=RSTL.tex('MASTER_Interior_01_Brushed_Metal_c.jpg',{srgb:1});M.steelBrushed.normalMap=RSTL.tex('MASTER_Interior_01_Brushed_Metal_n.jpg');
 const dj=(f,o={})=>{const m=std({color:o.color||0xffffff,roughness:o.rough??.95,metalness:0});m.map=RSTL.tex(f+'_diff.jpg',{srgb:1});m.normalMap=RSTL.tex(f+'_nor_gl.jpg');m.envMapIntensity=o.env??.5;return m};
 M.raw=dj('concrete_debris',{color:0xcfc8bd});
 M.rubble=dj('rubble');
 M.cracked=dj('cracked_concrete');
 M.rebar=std({color:0x5b4636,roughness:.55,metalness:.75});
 M.alu=std({color:0x33373b,roughness:.32,metalness:.85,envMapIntensity:1.2});
 M.aluLight=std({color:0xa9aeb2,roughness:.3,metalness:.9,envMapIntensity:1.2});
 M.glass=new T.MeshPhysicalMaterial({color:0xcfe3e6,metalness:0,roughness:.03,transparent:true,opacity:.2,reflectivity:.9,envMapIntensity:2.2,depthWrite:false,side:T.DoubleSide,premultipliedAlpha:false});
 M.glassIn=M.glass;
 M.shard=std({color:0xb9d0d4,metalness:.7,roughness:.03,transparent:true,opacity:.5,envMapIntensity:3.2,side:T.DoubleSide,depthWrite:false});
 M.crackLine=new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
 M.dark=std({color:0x1b1c1e,roughness:.6});
 M.rubber=std({color:0x222222,roughness:.9});
};
// metric box geometry: per-face material index [+x,-x,+y,-y,+z,-z], UV in metres/scale
G.boxGeo=function(w,h,d,uvs=1){const g=new T.BoxGeometry(w,h,d);const uv=g.attributes.uv;
 const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*dims[f][0]/uvs,uv.getY(i)*dims[f][1]/uvs)}return g};
G.mesh=function(geo,mat,x,y,z,ry=0,cast=true,recv=true){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=cast;m.receiveShadow=recv;return m};
// ---------- static merge (降低 draw call：同材質合併，可依區段隱藏) ----------
G.plainGeo=function(geo){const g=new T.BufferGeometry();for(const k of ['position','normal','uv']){const a=geo.attributes[k];if(!a)continue;const n=a.count,s=a.itemSize,o=new Float32Array(n*s);const A=a.isInterleavedBufferAttribute?a.data.array:a.array;
 const dv=a.normalized?(A instanceof Int16Array?32767:A instanceof Int8Array?127:A instanceof Uint16Array?65535:A instanceof Uint8Array?255:1):1;
 for(let i=0;i<n;i++){o[i*s]=a.getX(i)/dv;if(s>1)o[i*s+1]=a.getY(i)/dv;if(s>2)o[i*s+2]=a.getZ(i)/dv}if(a.normalized)for(let i=0;i<o.length;i++)o[i]=Math.max(-1,o[i]);g.setAttribute(k,new T.BufferAttribute(o,s))}
 if(geo.index)g.setIndex(geo.index.clone());for(const gr of geo.groups)g.addGroup(gr.start,gr.count,gr.materialIndex);return g};
G.Merge=class{constructor(name){this.name=name;this.items={};this.built=false}
 add(geo,matrix,mats){let g=G.plainGeo(geo);g=g.index?g.toNonIndexed():g;g.applyMatrix4(matrix); /* 整合版：量化／交錯（KHR_mesh_quantization、byteStride）頂點先還原成一般 float 屬性再合併 */const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;
  const groups=g.groups.length?g.groups:[{start:0,count:P.count,materialIndex:0}];const h=[];
  for(const gr of groups){const mat=Array.isArray(mats)?mats[gr.materialIndex]:mats;if(!mat)continue;const it=this.items[mat.uuid]||(this.items[mat.uuid]={mat,p:[],n:[],u:[],count:0});
   const s=gr.start,c=Math.min(gr.count,P.count-s);it.p.push(P.array.slice(s*3,(s+c)*3));it.n.push(N?N.array.slice(s*3,(s+c)*3):new Float32Array(c*3));it.u.push(U?U.array.slice(s*2,(s+c)*2):new Float32Array(c*2));h.push([mat.uuid,it.count,c]);it.count+=c}
  return h}
 build(parent,o={}){for(const k in this.items){const it=this.items[k];const cat=(arrs,n)=>{const out=new Float32Array(it.count*n);let off=0;for(const a of arrs){out.set(a,off);off+=a.length}return out};
   const g=new T.BufferGeometry();g.userData.own=1;it.pos=cat(it.p,3);g.setAttribute('position',new T.BufferAttribute(it.pos,3));g.setAttribute('normal',new T.BufferAttribute(cat(it.n,3),3));g.setAttribute('uv',new T.BufferAttribute(cat(it.u,2),2));it.p=it.n=it.u=null;
   g.computeBoundingSphere();const m=new T.Mesh(g,it.mat);m.castShadow=o.cast!==false&&!it.mat.transparent;m.receiveShadow=true;if(it.mat.transparent)m.renderOrder=3;parent.add(m);it.mesh=m;it.geo=g}
  this.built=true;for(const h of (this.pend||[]))this.hide(h);this.pend=null}
 hide(h){if(!h)return;if(!this.built){(this.pend=this.pend||[]).push(h);return}for(const [k,s,c] of h){const it=this.items[k];if(!it||!it.pos)continue;it.pos.fill(0,s*3,(s+c)*3);it.geo.attributes.position.needsUpdate=true}}
 drawCount(){return Object.keys(this.items).length}};
G.addStatic=function(obj){obj.updateMatrixWorld(true);obj.traverse(m=>{if(m.isMesh)G.SM.add(m.geometry,m.matrixWorld,m.material)})};
G.planeGeo=(w,h,uvs)=>{const g=new T.PlaneGeometry(w,h);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/uvs,uv.getY(i)*h/uvs);return g};
// ---------- pre-fractured fragments ----------
// FR[name] = list of {pos:Float32Array(non-indexed, centred), cen:V, half:V}
const FR={};G.FR=FR;
G.loadFractures=async function(){for(const k of ['wall','cladding','slab','pillar','glass']){const g=await RSTL.glb('d_'+k);g.scene.updateMatrixWorld(true);const list=[];
 g.scene.traverse(o=>{if(!o.isMesh)return;let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrixWorld);
  geo.computeBoundingBox();const bb=geo.boundingBox;list.push({pos:geo.attributes.position.array.slice(),cen:bb.getCenter(new V),half:bb.getSize(new V).multiplyScalar(.5)})});FR[k]=list}};
// Build scaled fragment set with per-triangle material classification. classify(n,p)->material key
// returns frags: [{cen,half,tri:{key:Float32Array pos}, nrm:{key:Float32Array}}]
G.scaleFrags=function(name,sx,sy,sz,classify){const out=[];const n=new V,a=new V,b=new V,c=new V,e1=new V,e2=new V;
 for(const f of FR[name]){const P=f.pos,tris={};
  for(let i=0;i<P.length;i+=9){a.set(P[i]*sx,P[i+1]*sy,P[i+2]*sz);b.set(P[i+3]*sx,P[i+4]*sy,P[i+5]*sz);c.set(P[i+6]*sx,P[i+7]*sy,P[i+8]*sz);
   e1.subVectors(b,a);e2.subVectors(c,a);n.crossVectors(e1,e2);if(n.lengthSq()<1e-14)continue;n.normalize();
   const cx=(a.x+b.x+c.x)/3,cy=(a.y+b.y+c.y)/3,cz=(a.z+b.z+c.z)/3;const key=classify(n,cx,cy,cz);(tris[key]=tris[key]||[]).push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)}
  const t={};for(const k in tris)t[k]=new Float32Array(tris[k]);
  out.push({cen:new V(f.cen.x*sx,f.cen.y*sy,f.cen.z*sz),half:new V(f.half.x*Math.abs(sx),f.half.y*Math.abs(sy),f.half.z*Math.abs(sz)),tri:t,alive:true})}
 return out};
// box-projected UV + flat normals for a triangle list (positions in element-local metres), uvScale metres per repeat; off adds world offset for continuity
function triAttrs(pos,uvs,off){const n=pos.length/3,nr=new Float32Array(n*3),uv=new Float32Array(n*2);const e1=new V,e2=new V,nn=new V;
 for(let i=0;i<n;i+=3){const o=i*3;e1.set(pos[o+3]-pos[o],pos[o+4]-pos[o+1],pos[o+5]-pos[o+2]);e2.set(pos[o+6]-pos[o],pos[o+7]-pos[o+1],pos[o+8]-pos[o+2]);nn.crossVectors(e1,e2).normalize();
  const ax=Math.abs(nn.x),ay=Math.abs(nn.y),az=Math.abs(nn.z);
  for(let k=0;k<3;k++){const p=o+k*3;nr[p]=nn.x;nr[p+1]=nn.y;nr[p+2]=nn.z;const x=pos[p]+off.x,y=pos[p+1]+off.y,z=pos[p+2]+off.z;let u,v;
   if(az>=ax&&az>=ay){u=x;v=y}else if(ax>=ay){u=z;v=y}else{u=x;v=z}uv[(i+k)*2]=u/uvs;uv[(i+k)*2+1]=v/uvs}}
 return {nr,uv}}
G.triAttrs=triAttrs;
// merged, in-place damage mesh: one geometry with a group per material key; each fragment knows its ranges
G.FragMesh=function(frags,mats,uvs,off=new V){const keys=Object.keys(mats);let total=0;for(const f of frags)for(const k of keys)if(f.tri[k])total+=f.tri[k].length/3;
 const pos=new Float32Array(total*3),nor=new Float32Array(total*3),uv=new Float32Array(total*2);const g=new T.BufferGeometry();let at=0;const matList=[];
 keys.forEach((k,mi)=>{const st=at;for(const f of frags){const t=f.tri[k];if(!t)continue;const A=triAttrs(t,uvs,off);pos.set(t,at*3);nor.set(A.nr,at*3);uv.set(A.uv,at*2);(f.rng=f.rng||[]).push([at,t.length/3]);at+=t.length/3}
  g.addGroup(st,at-st,mi);matList.push(mats[k])});
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));
 g.computeBoundingSphere();const m=new T.Mesh(g,matList);m.castShadow=true;m.receiveShadow=true;m.frags=frags;
 m.hideFrag=f=>{if(!f.rng)return;for(const [s,c] of f.rng){for(let i=s*3;i<(s+c)*3;i++)pos[i]=0}g.attributes.position.needsUpdate=true;f.alive=false};
 return m};
// ---------- CPU batched flying debris (one draw call per material) ----------
class Batch{constructor(mat,cap){this.cap=cap;this.g=new T.BufferGeometry();this.p=new Float32Array(cap*3);this.n=new Float32Array(cap*3);this.u=new Float32Array(cap*2);
  this.g.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));this.g.setAttribute('normal',new T.BufferAttribute(this.n,3).setUsage(T.DynamicDrawUsage));this.g.setAttribute('uv',new T.BufferAttribute(this.u,2));
  this.mesh=new T.Mesh(this.g,mat);this.mesh.frustumCulled=false;this.mesh.castShadow=!mat.transparent;this.mesh.receiveShadow=true;this.used=0;S.add(this.mesh)}}
const batches={};G.batches=batches;
function batch(key){if(!batches[key]){const mat=key==='glass'?M.shard:(M[key]||M.raw);batches[key]=new Batch(mat,key==='glass'?60000:key==='raw'?90000:30000)}return batches[key]}
const pieces=[];G.pieces=pieces;
const MAXP=G.low?260:520;
// spawn a flying fragment: tri = {key: Float32Array} in local (centred on cen) ; world transform: obj matrix (Matrix4) of element ; cen local
const _m=new T.Matrix4(),_q=new T.Quaternion(),_p=new V,_s=new V;
G.spawnPiece=function(frag,elMatrix,vel,o={}){
 if(pieces.length>=MAXP){const old=pieces.shift();}
 _m.copy(elMatrix);_m.decompose(_p,_q,_s);
 const wc=frag.cen.clone().applyMatrix4(elMatrix);
 const loc={};for(const k in frag.tri){const t=frag.tri[k],L=new Float32Array(t.length);for(let i=0;i<t.length;i+=3){L[i]=t[i]-frag.cen.x;L[i+1]=t[i+1]-frag.cen.y;L[i+2]=t[i+2]-frag.cen.z}
  const A=triAttrs(t,o.uvs||1,o.off||new V);loc[k]={p:L,n:A.nr,u:A.uv}}
 const r=Math.max(.03,Math.min(frag.half.x,frag.half.y,frag.half.z));
 const p={loc,pos:wc,q:_q.clone(),v:vel.clone(),w:new V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(o.spin??8),r,ground:G.rayDown(wc.x,wc.y+.05,wc.z),life:o.life??rnd(9,14),rest:false,glass:!!o.glass,age:0};
 pieces.push(p);return p};
G.spawnGlassShard=function(tri,cen,half,elMatrix,vel,delay){const f={tri:{glass:tri},cen,half};const p=G.spawnPiece(f,elMatrix,vel,{glass:true,spin:6,life:rnd(10,16)});p.delay=delay||0;return p};
G.refreshGround=function(box){for(const p of pieces){if(p.pos.x>box.min.x-.3&&p.pos.x<box.max.x+.3&&p.pos.z>box.min.z-.3&&p.pos.z<box.max.z+.3&&p.pos.y>=box.min.y-.5){p.ground=G.rayDown(p.pos.x,p.pos.y+.05,p.pos.z);p.rest=false}}
 for(const g of grit){if(g.pos.x>box.min.x&&g.pos.x<box.max.x&&g.pos.z>box.min.z&&g.pos.z<box.max.z){g.ground=G.rayDown(g.pos.x,g.pos.y+.05,g.pos.z);g.rest=false}}};
const _qq=new T.Quaternion(),_w=new V,_vv=new V;
function updatePieces(dt){for(const k in batches)batches[k].used=0;
 for(let i=pieces.length-1;i>=0;i--){const p=pieces[i];p.age+=dt;
  if(p.delay>0){p.delay-=dt}else if(!p.rest){p.v.y-=9.82*dt;p.pos.addScaledVector(p.v,dt);
   const wl=p.w.length();if(wl>1e-3){_qq.setFromAxisAngle(_w.copy(p.w).multiplyScalar(1/wl),wl*dt);p.q.premultiply(_qq)}
   if(p.pos.y-p.r<p.ground){p.pos.y=p.ground+p.r;if(Math.abs(p.v.y)>1.2){p.v.y=-p.v.y*(p.glass?.18:.22);p.v.x*=.55;p.v.z*=.55;p.w.multiplyScalar(.5);if(p.glass&&Math.random()<.04)G.sfx('glass',p.pos,.08)}else{p.v.set(0,0,0);p.w.set(0,0,0);p.rest=true}}}
  if(p.age>p.life){pieces.splice(i,1);continue}
  const sink=p.age>p.life-1.2?(p.life-p.age)/1.2:1; // 小碎片逐步回收：最後 1.2 秒縮小消失
  for(const k in p.loc){const L=p.loc[k],B=batch(k);const nv=L.p.length/3;if(B.used+nv>B.cap)continue;const o=B.used*3;
   for(let j=0;j<nv;j++){_vv.set(L.p[j*3]*sink,L.p[j*3+1]*sink,L.p[j*3+2]*sink).applyQuaternion(p.q).add(p.pos);B.p[o+j*3]=_vv.x;B.p[o+j*3+1]=_vv.y;B.p[o+j*3+2]=_vv.z;
    _vv.set(L.n[j*3],L.n[j*3+1],L.n[j*3+2]).applyQuaternion(p.q);B.n[o+j*3]=_vv.x;B.n[o+j*3+1]=_vv.y;B.n[o+j*3+2]=_vv.z;B.u[B.used*2+j*2]=L.u[j*2];B.u[B.used*2+j*2+1]=L.u[j*2+1]}
   B.used+=nv}}
 for(const k in batches){const B=batches[k];B.g.setDrawRange(0,B.used);B.g.attributes.position.needsUpdate=true;B.g.attributes.normal.needsUpdate=true;B.g.attributes.uv.needsUpdate=true;B.mesh.visible=B.used>0}}
// ---------- grit (instanced) ----------
const grit=[];let gritMesh;const GMAX=G.low?350:700;
function initGrit(){const geo=new T.IcosahedronGeometry(.035,0);gritMesh=new T.InstancedMesh(geo,M.raw,GMAX);gritMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);gritMesh.castShadow=false;gritMesh.receiveShadow=true;gritMesh.count=0;gritMesh.frustumCulled=false;S.add(gritMesh)}
G.spawnGrit=function(pos,dir,n,speed=4,size=1){for(let i=0;i<n;i++){if(grit.length>=GMAX)grit.shift();const v=new V(rnd(-1,1),rnd(-.2,1.2),rnd(-1,1)).multiplyScalar(speed*.5);if(dir)v.addScaledVector(dir,speed*rnd(.3,1));
 grit.push({pos:pos.clone().add(new V(rnd(-.1,.1),rnd(-.1,.1),rnd(-.1,.1))),v,s:rnd(.35,1.4)*size,ground:G.rayDown(pos.x,pos.y,pos.z),rest:false,life:rnd(4,8),age:0,rx:rnd(0,6),ry:rnd(0,6)})}};
const _gm=new T.Matrix4(),_ge=new T.Euler();
function updateGrit(dt){let n=0;for(let i=grit.length-1;i>=0;i--){const g=grit[i];g.age+=dt;if(g.age>g.life){grit.splice(i,1);continue}
 if(!g.rest){g.v.y-=9.82*dt;g.pos.addScaledVector(g.v,dt);g.rx+=dt*7;g.ry+=dt*5;if(g.pos.y<g.ground+.02){g.pos.y=g.ground+.02;if(Math.abs(g.v.y)>1){g.v.y*=-.25;g.v.x*=.5;g.v.z*=.5}else g.rest=true}}}
 for(const g of grit){const s=g.s*Math.min(1,(g.life-g.age)*1.5);_ge.set(g.rx,g.ry,0);_gm.makeRotationFromEuler(_ge).scale(_s.set(s,s,s)).setPosition(g.pos);gritMesh.setMatrixAt(n++,_gm)}
 gritMesh.count=n;gritMesh.instanceMatrix.needsUpdate=true}
// ---------- dust (points) ----------
let dust;const DMAX=G.low?700:1400;
function initDust(){const g=new T.BufferGeometry();const p=new Float32Array(DMAX*3),a=new Float32Array(DMAX),s=new Float32Array(DMAX),c=new Float32Array(DMAX);
 g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('alpha',new T.BufferAttribute(a,1).setUsage(T.DynamicDrawUsage));g.setAttribute('size',new T.BufferAttribute(s,1).setUsage(T.DynamicDrawUsage));g.setAttribute('shade',new T.BufferAttribute(c,1));
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{scale:{value:innerHeight*.5}},
  vertexShader:'attribute float alpha;attribute float size;attribute float shade;varying float va;varying float vs;uniform float scale;void main(){va=alpha;vs=shade;vec4 mv=modelViewMatrix*vec4(position,1.);float z=-mv.z;gl_PointSize=min(size*scale/max(.5,z),scale*.35);va*=smoothstep(.35,1.4,z);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying float va;varying float vs;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;float n=fract(sin(dot(gl_PointCoord,vec2(12.9,78.2)))*437.5);gl_FragColor=vec4(vec3(.62,.6,.56)*vs,va*(1.-r)*(.85+.15*n));}'});
 dust={g,mat,p,a,s,c,list:[]};const pts=new T.Points(g,mat);pts.frustumCulled=false;pts.renderOrder=5;S.add(pts);addEventListener('resize',()=>mat.uniforms.scale.value=innerHeight*.5)}
G.spawnDust=function(pos,n,spread=.6,up=.6,size=1,life=3){for(let i=0;i<n;i++){if(dust.list.length>=DMAX)dust.list.shift();dust.list.push({p:pos.clone().add(new V(rnd(-spread,spread),rnd(-spread*.4,spread*.4),rnd(-spread,spread))),v:new V(rnd(-.6,.6),rnd(.05,up),rnd(-.6,.6)),age:0,life:life*rnd(.6,1.3),s0:size*rnd(.3,.7),sh:rnd(.8,1.15)})}};
function updateDust(dt){const L=dust.list;for(let i=L.length-1;i>=0;i--){const d=L[i];d.age+=dt;if(d.age>d.life){L.splice(i,1);continue}d.p.addScaledVector(d.v,dt);d.v.multiplyScalar(1-dt*.8);d.v.y-=.05*dt}
 for(let i=0;i<L.length;i++){const d=L[i],k=d.age/d.life;dust.p[i*3]=d.p.x;dust.p[i*3+1]=d.p.y;dust.p[i*3+2]=d.p.z;dust.a[i]=Math.min(1,k*6)*(1-k)*.55;dust.s[i]=d.s0*(1+k*3.2);dust.c[i]=d.sh}
 dust.g.setDrawRange(0,L.length);dust.g.attributes.position.needsUpdate=true;dust.g.attributes.alpha.needsUpdate=true;dust.g.attributes.size.needsUpdate=true;dust.g.attributes.shade.needsUpdate=true}
// ---------- audio ----------
let AC=null;const bufs={};let recent=[];
G.unlockAudio=function(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();for(const k of ['chip','break','glass','collapse']){AC.decodeAudioData(RSTL.b64(REST_BIN['s_'+k]),b=>bufs[k]=b,()=>{})}if(AC.state==='suspended')AC.resume()}catch(e){console.warn(e)}};
G.sfx=function(name,pos,vol=1,rate=1){if(!AC||!bufs[name])return;const now=AC.currentTime;recent=recent.filter(t=>now-t<.12);if(recent.length>=5)return;recent.push(now);
 const d=pos?pos.distanceTo(cam.position):0;const g=vol/(1+d*.09);if(g<.02)return;const s=AC.createBufferSource();s.buffer=bufs[name];s.playbackRate.value=rate*(0.92+Math.random()*.16);const gn=AC.createGain();gn.gain.value=Math.min(1,g);s.connect(gn).connect(AC.destination);s.start()};
// ---------- shake ----------
G.shakeAmt=0;G.shake=function(pos,amt){const d=pos?pos.distanceTo(cam.position):0;const a=Math.min(.45,amt/(1+d*.25));if(a>.012&&G.host&&G.host.shake)G.host.shake(a*1.4)};
G.initFX=function(){initGrit();initDust()};
G.updateFX=function(dt){updatePieces(dt);updateGrit(dt);updateDust(dt)};
G.fxCounts=()=>({pieces:pieces.length,grit:grit.length,dust:dust.list.length});
G.clearFX=function(){pieces.length=0;grit.length=0;dust.list.length=0};
})();

/* 建築：柱、梁、樓板、牆、玻璃、女兒牆、樓梯；支撐關係與漸進破壞 */
'use strict';
(function(){
const G=window.RSTG,T=G.T,C=G.C,V=T.Vector3,rnd=G.rnd;
const GX=[-8,-4,0,4,8],GZ=[-6,-2,2,6],FH=3.6,ST=.3,BD=.45,CWD=.45,WH=2.85;
G.GX=GX;G.GZ=GZ;G.FH=FH;
const B={};G.B=B;
let root;
// ---------- helpers ----------
const els=[];G.els=els;
function reg(e){e.id=els.length;e.ok=true;e.state='ok';els.push(e);return e}
const objMatrix=(pos,ry)=>new T.Matrix4().compose(pos,new T.Quaternion().setFromAxisAngle(new V(0,1,0),ry),new V(1,1,1));
const chunks=[];G.chunks=chunks;
const CHMAX=G.low?40:80;
// ---------- dynamic chunk (large debris with rigid body) ----------
G.makeChunk=function(obj,half,mass,pos,quat,vel,o={}){
 while(chunks.filter(c=>c.body&&c.body.type===C.Body.DYNAMIC).length>=CHMAX){const old=chunks.find(c=>c.body&&c.body.type===C.Body.DYNAMIC);if(!old)break;freeze(old,true)}
 const body=new C.Body({mass,material:G.PM.debris,collisionFilterGroup:8,collisionFilterMask:1|2|4|8,linearDamping:.04,angularDamping:.12,allowSleep:true,sleepSpeedLimit:.25,sleepTimeLimit:.6});
 body.addShape(new C.Box(new C.Vec3(Math.max(.04,half.x),Math.max(.04,half.y),Math.max(.04,half.z))));
 body.position.set(pos.x,pos.y,pos.z);if(quat)body.quaternion.set(quat.x,quat.y,quat.z,quat.w);if(vel)body.velocity.set(vel.x,vel.y,vel.z);
 if(o.w)body.angularVelocity.set(o.w.x,o.w.y,o.w.z);
 G.W.addBody(body);root.add(obj);obj.castShadow=true;obj.receiveShadow=true;
 const ch={obj,body,half:half.clone(),mass,age:0,sleepT:0,size:Math.max(half.x,half.y,half.z)*2,canSplit:o.split||null,lastHit:0,big:o.big??(Math.max(half.x,half.y,half.z)*2>.7)};
 body.addEventListener('collide',ev=>onChunkHit(ch,ev));chunks.push(ch);return ch};
function freeze(ch,force){ // 大型殘骸保留：休眠後轉為靜態；小碎塊移除
 if(!ch.body)return;G.W.removeBody(ch.body);
 if(ch.big||force){const p=ch.body.position,q=ch.body.quaternion;ch.body=G.staticBody([{shape:new C.Box(new C.Vec3(ch.half.x,ch.half.y,ch.half.z))}],p,q,{kind:'rubble'});ch.frozen=true}
 else{ch.body=null;ch.fade=1}}
function onChunkHit(ch,ev){const v=Math.abs(ev.contact.getImpactVelocityAlongNormal());const now=performance.now();if(v<2.5||now-ch.lastHit<120)return;ch.lastHit=now;
 const other=ev.body;const ri=ev.contact.bi===ch.body?ev.contact.ri:ev.contact.rj;const p=new V(ch.body.position.x+ri.x,ch.body.position.y+ri.y,ch.body.position.z+ri.z);
 if(v>4){G.spawnDust(p,Math.min(30,4+ch.mass/60|0),ch.size*.4,.8,1+ch.size*.4,3.5);G.spawnGrit(p,null,Math.min(14,3+ch.mass/150|0),3);G.sfx(ch.mass>400?'collapse':'break',p,Math.min(1,ch.mass/900+.2),ch.mass>400?.9:1.1);G.shake(p,Math.min(.35,ch.mass/4000))}
 if(other&&other.el&&v>5)G.later(()=>G.damageAt(other.el,p,new V(ch.body.velocity.x,ch.body.velocity.y,ch.body.velocity.z).normalize(),Math.min(4,ch.mass*v/1500),'impact',v));
 if(ch.canSplit&&v>5&&ch.size>1.3){const f=ch.canSplit;ch.canSplit=null;setTimeout(()=>f(ch),0)}}
let mergeT=0;
function mergeRubble(){const list=chunks.filter(c=>c.frozen&&!c.merged&&c.obj.parent&&c.body&&c.body.position.y<1.2);if(list.length<6)return;const Mg=new G.Merge('rubble');
 for(const c of list){c.obj.updateMatrixWorld(true);c.obj.traverse(m=>{if(m.isMesh)Mg.add(m.geometry,m.matrixWorld,m.material)});root.remove(c.obj);c.merged=true}
 const g=new T.Group();root.add(g);Mg.build(g)}
G.updateChunks=function(dt){mergeT+=dt;if(mergeT>1.5){mergeT=0;mergeRubble()}for(let i=chunks.length-1;i>=0;i--){const c=chunks[i];c.age+=dt;
 if(c.fade!==undefined){c.fade-=dt*.5;c.obj.scale.setScalar(Math.max(.01,c.fade));if(c.fade<=0){root.remove(c.obj);chunks.splice(i,1)}continue}
 if(!c.body||c.frozen)continue;const b=c.body,bp=b.interpolatedPosition,bq=b.interpolatedQuaternion;c.obj.position.set(bp.x,bp.y,bp.z);c.obj.quaternion.set(bq.x,bq.y,bq.z,bq.w);
 if(b.position.y<-20){freeze(c);continue}
 if(b.sleepState===C.Body.SLEEPING){c.sleepT+=dt;if(c.sleepT>3)freeze(c)}else c.sleepT=0;
 if(!c.big&&c.age>16)freeze(c)}};
// split a chunk built from fragment set into halves along its longest axis (on impact)
function splitFragChunk(ch){if(!ch.frags||ch.frags.length<4)return;const b=ch.body;if(!b||ch.frozen)return;
 const ax=ch.half.x>=ch.half.y&&ch.half.x>=ch.half.z?'x':ch.half.z>=ch.half.y?'z':'y';const fr=ch.frags.slice().sort((a,c)=>a.cen[ax]-c.cen[ax]);const m=fr.length>>1;
 const q=new T.Quaternion(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w),P=new V(b.position.x,b.position.y,b.position.z),vel=new V(b.velocity.x,b.velocity.y,b.velocity.z);
 const mats=ch.mats,uvs=ch.uvs;G.W.removeBody(b);root.remove(ch.obj);chunks.splice(chunks.indexOf(ch),1);
 for(const part of [fr.slice(0,m),fr.slice(m)]){fragChunk(part,mats,uvs,P,q,vel.clone().add(new V(rnd(-1,1),rnd(0,1),rnd(-1,1))),ch.mass/2,ch.depth+1)}}
// make a chunk from fragments given in element-local coords; elPos/elQ = element world transform
function fragChunk(frags,mats,uvs,elPos,elQ,vel,mass,depth=0,o={}){if(!frags.length)return null;
 const bb=new T.Box3();for(const f of frags){bb.expandByPoint(f.cen.clone().sub(f.half));bb.expandByPoint(f.cen.clone().add(f.half))}
 const c=bb.getCenter(new V),h=bb.getSize(new V).multiplyScalar(.5);
 const sub=frags.map(f=>{const t={};for(const k in f.tri){const a=f.tri[k],n=new Float32Array(a.length);for(let i=0;i<a.length;i+=3){n[i]=a[i]-c.x;n[i+1]=a[i+1]-c.y;n[i+2]=a[i+2]-c.z}t[k]=n}return {tri:t,cen:f.cen.clone().sub(c),half:f.half,alive:true}});
 const mesh=G.FragMesh(sub,mats,uvs,c);const wp=c.clone().applyQuaternion(elQ).add(elPos);
 const ch=G.makeChunk(mesh,h.clone().multiplyScalar(.82),mass,wp,elQ,vel,{split:depth<2&&frags.length>=6?splitFragChunk:null,w:o.w||new V(rnd(-.4,.4),rnd(-.4,.4),rnd(-.4,.4))});
 ch.frags=sub;ch.mats=mats;ch.uvs=uvs;ch.depth=depth;return ch}
G.fragChunk=fragChunk;
// ---------- materials per element ----------
let MW;
function setupMats(){const M=G.M;
 MW={concrete:M.colConc,granite:M.granite,stucco:M.stucco,brick:M.brick,plaster:M.plaster,plasterRed:M.plasterRed,raw:M.raw,tile:M.tile,tile2:M.tile2,ceil:M.ceil,roof:M.roof,rubble:M.rubble,cracked:M.cracked,wainscot:M.wainscot}}
// ---------- crack decals ----------
function crackTex(seed,heavy){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.lineCap='round';
 const draw=(col,wid)=>{x.strokeStyle=col;for(let i=0;i<(heavy?14:9);i++){let a=i/(heavy?14:9)*Math.PI*2+Math.random()*.5,px=128,py=128;x.lineWidth=wid;x.beginPath();x.moveTo(px,py);
  for(let j=0;j<7;j++){a+=rnd(-.5,.5);const l=rnd(10,19);px+=Math.cos(a)*l;py+=Math.sin(a)*l;x.lineTo(px,py);if(Math.random()<.25){x.moveTo(px,py)}}x.stroke()}};
 draw('rgba(20,16,12,.85)',2.2);draw('rgba(255,255,255,.08)',1);
 const g=x.createRadialGradient(128,128,4,128,128,34);g.addColorStop(0,'rgba(40,34,28,.75)');g.addColorStop(1,'rgba(40,34,28,0)');x.fillStyle=g;x.beginPath();x.arc(128,128,34,0,7);x.fill();
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
const crackMats=[];function crackMat(){if(crackMats.length<6){const m=new T.MeshStandardMaterial({map:crackTex(0,crackMats.length%2),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,roughness:.9});crackMats.push(m);return m}return crackMats[(Math.random()*crackMats.length)|0]}
function addCrack(parent,lp,normalAxis,size){const m=new T.Mesh(new T.PlaneGeometry(size,size),crackMat());m.position.copy(lp);
 if(normalAxis==='z+'){m.position.z+=.004}else if(normalAxis==='z-'){m.rotation.y=Math.PI;m.position.z-=.004}else if(normalAxis==='y+'){m.rotation.x=-Math.PI/2;m.position.y+=.004}else if(normalAxis==='y-'){m.rotation.x=Math.PI/2;m.position.y-=.004}else if(normalAxis==='x+'){m.rotation.y=Math.PI/2;m.position.x+=.004}else if(normalAxis==='x-'){m.rotation.y=-Math.PI/2;m.position.x-=.004}
 m.rotation.z=Math.random()*6;m.renderOrder=2;m.receiveShadow=true;parent.add(m);return m}
// =====================================================================================
// WALL PANELS (also parapets & partitions). local: x width, y height, +z outward. core z∈[-t/2,t/2], cladding outside.
function wallPanel(o){ // o:{L,cx,cy,cz,ry,w,h,t,outer,inner,sup:[els],clad:true,name}
 const t=o.t||.22,ct=o.clad===false?0:.05;const e=reg({kind:'wall',...o,t,ct,spots:[],hp:1});
 const obj=new T.Group();obj.position.set(o.cx,o.cy,o.cz);obj.rotation.y=o.ry;root.add(obj);e.obj=obj;obj.updateMatrixWorld();
 const g=G.boxGeo(o.w,o.h,t+ct,1.6);g.translate(0,0,ct/2);e.intactH=G.WM.add(g,obj.matrixWorld,[MW.concrete,MW.concrete,MW.concrete,MW.concrete,MW[o.outer],MW[o.inner]]);
 // collision cells
 const nx=Math.max(1,Math.round(o.w/.9)),ny=Math.max(1,Math.round(o.h/.95));e.nx=nx;e.ny=ny;e.cells=[];const shapes=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const cw=o.w/nx,chh=o.h/ny;const off=new C.Vec3(-o.w/2+cw*(i+.5),-o.h/2+chh*(j+.5),ct/2);const shape=G.box(cw,chh,t+ct);e.cells.push({i,j,shape,off,alive:true,cut:false,total:0,gone:0});shapes.push({shape,offset:off})}
 e.body=G.staticBody(shapes,obj.position,obj.quaternion,e);return e}
function wallToDamaged(e){if(e.dmg)return;e.dmg=true;const sx=e.w/4,sy=e.h/3;
 const oz=e.t/2,iz=-e.t/2;
 e.core=G.scaleFrags('wall',sx,sy,e.t/.32,(n,x,y,z)=>(n.z<-.85&&z<iz+.01)?'in':'raw');
 e.cladF=e.ct?G.scaleFrags('cladding',sx,sy,e.ct/.06,(n,x,y,z)=>(n.z>.85&&z>e.ct/2-.008)?'out':'raw'):[];
 for(const f of e.cladF){for(const k in f.tri){const a=f.tri[k];for(let i=2;i<a.length;i+=3)a[i]+=oz+e.ct/2}f.cen.z+=oz+e.ct/2}
 const wp=new V();e.obj.getWorldPosition(wp);
 e.coreMesh=G.FragMesh(e.core,{in:MW[e.inner],raw:MW.raw},1.6,new V());e.obj.add(e.coreMesh);
 if(e.cladF.length){e.cladMesh=G.FragMesh(e.cladF,{out:MW[e.outer],raw:MW.raw},1.6,new V());e.obj.add(e.cladMesh)}
 for(const f of e.core){const cell=cellOf(e,f.cen.x,f.cen.y);f.cell=cell;cell.total++}
 // rebar grid inside core
 const sp=.2,nxr=Math.floor(e.w/sp),nyr=Math.floor(e.h/sp);const geo=new T.CylinderGeometry(.011,.011,sp,5);const n=(nxr+1)*nyr+(nyr+1)*nxr;
 const rb=new T.InstancedMesh(geo,G.M.rebar,n);const m=new T.Matrix4(),q=new T.Quaternion(),zr=new T.Quaternion().setFromAxisAngle(new V(0,0,1),Math.PI/2);let k=0;e.rebar=[];
 for(let i=0;i<=nxr;i++)for(let j=0;j<nyr;j++){const x=-e.w/2+(e.w-nxr*sp)/2+i*sp,y=-e.h/2+(e.h-nyr*sp)/2+(j+.5)*sp;m.compose(new V(x,y,.02),q,new V(1,1,1));rb.setMatrixAt(k,m);e.rebar.push({x,y,k,h:0});k++}
 for(let j=0;j<=nyr;j++)for(let i=0;i<nxr;i++){const x=-e.w/2+(e.w-nxr*sp)/2+(i+.5)*sp,y=-e.h/2+(e.h-nyr*sp)/2+j*sp;m.compose(new V(x,y,-.02),zr,new V(1,1,1));rb.setMatrixAt(k,m);e.rebar.push({x,y,k,h:1});k++}
 rb.castShadow=false;e.obj.add(rb);e.rebarMesh=rb;
 G.WM.hide(e.intactH)}
function cellOf(e,x,y){const i=Math.min(e.nx-1,Math.max(0,Math.floor((x+e.w/2)/(e.w/e.nx)))),j=Math.min(e.ny-1,Math.max(0,Math.floor((y+e.h/2)/(e.h/e.ny))));return e.cells[j*e.nx+i]}
function hitWall(e,wp,dir,power,src){if(!e.ok)return;wallToDamaged(e);const lp=e.obj.worldToLocal(wp.clone());lp.x=Math.max(-e.w/2,Math.min(e.w/2,lp.x));lp.y=Math.max(-e.h/2,Math.min(e.h/2,lp.y));
 const ldir=dir.clone().applyQuaternion(e.obj.quaternion.clone().invert());const front=ldir.z<0; // hit from outside if dir points inward (-z)
 let s=e.spots.find(s=>Math.hypot(s.x-lp.x,s.y-lp.y)<.45&&s.front===front);if(!s){s={x:lp.x,y:lp.y,lv:0,front,crack:null};e.spots.push(s)}
 const before=s.lv;s.lv+=power;const n=s.lv;
 const M4=e.obj.matrixWorld;const out=new V(0,0,front?1:-1);
 const wDir=dir.clone().normalize();
 if(!s.crack){s.crack=addCrack(e.obj,new V(lp.x,lp.y,front?e.t/2+e.ct:-e.t/2),front?'z+':'z-',.9+Math.min(power,3)*.25)}
 const grit=new V().copy(wp);G.spawnGrit(grit,wDir.clone().multiplyScalar(-.6).add(out.clone().transformDirection(M4).multiplyScalar(.8)),6+power*4,3.2);G.spawnDust(wp,4+power*3,.15,.4,.6,2.2);
 let sfx='chip';
 // 外層剝落 (face layer on the hit side)
 const surf=front?e.cladF:[];const r1=Math.min(1.1,.28+.16*Math.max(0,n-1.5));
 if(n>=1.6){let c=0;for(const f of (front?e.cladF:[])){if(f.alive&&Math.hypot(f.cen.x-lp.x,f.cen.y-lp.y)<r1){e.cladMesh.hideFrag(f);c++;
   const v=out.clone().multiplyScalar(rnd(1,3)).add(new V(rnd(-1,1),rnd(0,1.5),rnd(-1,1))).transformDirection(M4).multiplyScalar(rnd(1.5,3.5));G.spawnPiece(f,M4,v,{uvs:1.6})}}
  if(c)sfx='break';if(s.crack&&n>=2.2){s.crack.material=s.crack.material;s.crack.scale.setScalar(1.35)}}
 // 核心破洞
 const coreNeed=front?3.2:2.2;const r2=Math.min(1.0,.22+.14*Math.max(0,n-coreNeed));
 if(n>=coreNeed){let c=0;for(const f of e.core){if(f.alive&&Math.hypot(f.cen.x-lp.x,f.cen.y-lp.y)<r2){
   // inner-side crust breaks first when hit from inside
   e.coreMesh.hideFrag(f);f.cell.gone++;c++;const v=out.clone().multiplyScalar(-rnd(1,3)).add(new V(rnd(-1,1),rnd(0,1.2),rnd(-1,1))).transformDirection(M4).multiplyScalar(rnd(1,3)).addScaledVector(wDir,rnd(1,3));G.spawnPiece(f,M4,v,{uvs:1.6})}}
  if(c){sfx='break';G.spawnDust(wp,10+c,.4,.7,1.1,3.4);if(s.crack)s.crack.visible=false}
  // when hit from inside, also knock off cladding behind the hole
  if(!front)for(const f of e.cladF){if(f.alive&&Math.hypot(f.cen.x-lp.x,f.cen.y-lp.y)<r2*.9){e.cladMesh.hideFrag(f);G.spawnPiece(f,M4,out.clone().transformDirection(M4).multiplyScalar(rnd(2,4)),{uvs:1.6})}}}
 // 鋼筋切斷（需要重擊或持續打擊）
 if(n>=coreNeed+2.2&&(power>=2||n>=coreNeed+4)){const rc=r2*.85;const m=new T.Matrix4().makeScale(0,0,0);let cut=0;
  for(const r of e.rebar){if(!r.cut&&Math.hypot(r.x-lp.x,r.y-lp.y)<rc){r.cut=true;e.rebarMesh.setMatrixAt(r.k,m);cut++}}
  if(cut){e.rebarMesh.instanceMatrix.needsUpdate=true;for(const c of e.cells){const cx=-e.w/2+(c.i+.5)*e.w/e.nx,cy=-e.h/2+(c.j+.5)*e.h/e.ny;if(Math.hypot(cx-lp.x,cy-lp.y)<rc+.25)c.cut=true}}}
 // 碰撞同步：核心碎塊移除過半且鋼筋已斷的格子移除碰撞
 let changed=false;for(const c of e.cells){if(c.alive&&c.cut&&c.total&&c.gone/c.total>.5){c.alive=false;e.body.removeShape(c.shape);changed=true}}
 if(changed){G.onChange&&G.onChange(e);e.body.updateBoundingRadius();e.body.aabbNeedsUpdate=true;const bb=new T.Box3().setFromObject(e.obj);G.refreshGround(bb);G.detachNear&&G.detachNear(e,lp)}
 G.sfx(sfx,wp,.5+power*.25);G.shake(wp,.04*power);
 e.dmgLevel=Math.max(e.dmgLevel||0,n);G.stat.lastHit=`牆 ${e.name||e.id} 損傷 ${n.toFixed(1)}`;
 // 整面殘存過少 → 剩餘部分崩落
 const alive=e.core.filter(f=>f.alive).length;if(alive<e.core.length*.35&&e.ok)failWall(e,dir)}
function failWall(e,dir){if(!e.ok)return;e.ok=false;e.state='failed';G.onChange&&G.onChange(e);G.W.removeBody(e.body);const bb=new T.Box3().setFromObject(e.obj);
 wallToDamaged(e);const P=new V(),Q=new T.Quaternion();e.obj.getWorldPosition(P);e.obj.getWorldQuaternion(Q);
 const rem=e.core.filter(f=>f.alive),remC=e.cladF.filter(f=>f.alive);
 // group into 2x2 (or 2x1) chunks, staggered
 const groups=[[],[],[],[]];for(const f of rem.concat(remC)){const gi=(f.cen.x>0?1:0)+(f.cen.y>0?2:0);groups[gi].push(f)}
 const outDir=new V(0,0,1).applyQuaternion(Q);
 groups.forEach((gr,gi)=>{if(!gr.length)return;setTimeout(()=>{const mats={in:MW[e.inner],raw:MW.raw,out:MW[e.outer]};
  fragChunk(gr,mats,1.6,P,Q,outDir.clone().multiplyScalar(rnd(-.6,.9)).add(dir?dir.clone().multiplyScalar(1.5):new V()),Math.max(60,e.w*e.h*e.t*500/4))},gi*rnd(60,160)+rnd(0,120))});
 e.obj.remove(e.coreMesh);if(e.cladMesh)e.obj.remove(e.cladMesh);e.obj.remove(e.rebarMesh);for(const s of e.spots)if(s.crack)s.crack.visible=false;
 // exposed rebar mesh drops as a bent cage piece
 G.spawnDust(P,30,e.w*.4,.8,1.6,4);G.sfx('collapse',P,.7,1.15);G.refreshGround(bb);G.dropAttached(e);setTimeout(()=>G.needEval(),50)}
// =====================================================================================
// GLASS
function glassPane(o){ // o:{cx,cy,cz,ry,w,h,sup,frame:true}
 const e=reg({kind:'glass',...o,hits:0});const obj=new T.Group();obj.position.set(o.cx,o.cy,o.cz);obj.rotation.y=o.ry;root.add(obj);e.obj=obj;
 obj.updateMatrixWorld();e.paneH=G.GM.add(new T.PlaneGeometry(o.w,o.h),obj.matrixWorld,G.M.glass);
 e.body=G.staticBody([{shape:G.box(o.w,o.h,.06)}],obj.position,obj.quaternion,e);return e}
function crackGlass(e,lp,power){if(!e.cv){const c=document.createElement('canvas');const a=e.w/e.h;c.width=a>1?512:Math.round(512*a);c.height=a>1?Math.round(512/a):512;e.cv=c;e.cx=c.getContext('2d');
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;e.ctex=t;const m=new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.2,metalness:.2,envMapIntensity:2,side:T.DoubleSide});
  const cm=new T.Mesh(new T.PlaneGeometry(e.w,e.h),m);cm.renderOrder=4;cm.position.z=.002;e.obj.add(cm);e.crackMesh=cm}
 const x=e.cx,W=e.cv.width,H=e.cv.height;const px=(lp.x/e.w+.5)*W,py=(.5-lp.y/e.h)*H;x.lineCap='round';
 // radial cracks + concentric rings from impact point
 const n=10+power*6;x.strokeStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){let a=i/n*Math.PI*2+rnd(-.2,.2),X=px,Y=py;x.lineWidth=rnd(.8,1.8);x.beginPath();x.moveTo(X,Y);const L=rnd(.25,.7)*Math.max(W,H)*(.6+power*.25);
  for(let s=0;s<12;s++){a+=rnd(-.18,.18);X+=Math.cos(a)*L/12;Y+=Math.sin(a)*L/12;x.lineTo(X,Y)}x.stroke()}
 for(let r=1;r<=2+power;r++){x.lineWidth=1;x.beginPath();const R=r*rnd(10,18)*(W/256);for(let s=0;s<=16;s++){const a=s/16*Math.PI*2,rr=R*rnd(.85,1.15);s?x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr):x.moveTo(px+rr,py)}x.stroke()}
 const g=x.createRadialGradient(px,py,1,px,py,12*W/256);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,12*W/256,0,7);x.fill();
 e.ctex.needsUpdate=true}
function hitGlass(e,wp,dir,power,src,speed){if(!e.ok)return;const lp=e.obj.worldToLocal(wp.clone());e.hits+=power;
 const sp=speed||(power>=2?9:4);
 if(e.hits<2.9&&sp<7.5){crackGlass(e,lp,power);G.sfx('chip',wp,.6,1.6);G.stat.lastHit='玻璃龜裂';e.state='cracked';return}
 shatter(e,lp,dir,sp)}
function shatter(e,lp,dir,speed=6){if(!e.ok)return;e.ok=false;e.state='broken';G.onChange&&G.onChange(e);G.W.removeBody(e.body);if(!lp)lp=new V(0,0,0);
 const frags=G.scaleFrags('glass',e.w/2,e.h/3,1,()=>'glass');const M4=e.obj.matrixWorld;const d=dir?dir.clone().normalize():new V(0,0,-1).transformDirection(M4);
 for(const f of frags){const dist=Math.hypot(f.cen.x-lp.x,f.cen.y-lp.y);const k=Math.max(0,1-dist/(e.w*.7));
  const v=d.clone().multiplyScalar(speed*(.25+k*.9)*rnd(.6,1.1)).add(new V(rnd(-.6,.6),rnd(-.3,.8),rnd(-.6,.6)));
  G.spawnGlassShard(f.tri.glass,f.cen,f.half,M4,v,dist*.05+rnd(0,.05))}
 G.GM.hide(e.paneH);if(e.crackMesh)e.crackMesh.visible=false;const wp=new V();e.obj.getWorldPosition(wp);G.sfx('glass',wp,1);G.shake(wp,.05);G.stat.lastHit='玻璃碎裂';
 G.spawnGrit&&0}
// =====================================================================================
// COLUMNS / BEAMS / SLABS (instanced when intact)
const IM={};
function instanced(name,geo,mats,n){const m=new T.InstancedMesh(geo,mats,n);m.castShadow=m.receiveShadow=true;m.count=0;IM[name]=m;return m} // 整合版：完好的柱/梁/樓板併入 G.SM（每材質 1 個 draw call），損壞時以 hide 移除
function addInst(name,matrix){const m=IM[name];return G.SM.add(m.geometry,matrix,m.material)}
function hideInst(name,k){G.SM.hide(k)}
function column(L,i,j){const per=i===0||i===4||j===0||j===3;const y0=L*FH,h=FH-ST;const e=reg({kind:'col',L,i,j,hp:400,hp0:400,h,per});
 e.pos=new V(GX[i],y0+h/2,GZ[j]);e.inm=(L===0&&per)?'colG':'colC';e.k=addInst(e.inm,new T.Matrix4().makeTranslation(e.pos.x,e.pos.y,e.pos.z));
 e.body=G.staticBody([{shape:G.box(CWD,h,CWD)}],e.pos,null,e);return e}
function colToDamaged(e){if(e.dmg)return;e.dmg=true;hideInst(e.inm,e.k);const s=CWD/1.4,sy=e.h/8.6;const hw=CWD/2;
 e.fr=G.scaleFrags('pillar',s,sy,s,(n,x,y,z)=>((Math.abs(n.x)>.85&&Math.abs(x)>hw-.01)||(Math.abs(n.z)>.85&&Math.abs(z)>hw-.01))?'out':'raw');
 const obj=new T.Group();obj.position.copy(e.pos);root.add(obj);e.obj=obj;obj.updateMatrixWorld();
 e.mesh=G.FragMesh(e.fr,{out:e.inm==='colG'?MW.granite:MW.plaster,raw:MW.raw},1.6,new V());obj.add(e.mesh);
 // rebar: 4 verticals + ties
 const geo=new T.CylinderGeometry(.011,.011,e.h,5);const n=4+Math.floor(e.h/.25);const rb=new T.InstancedMesh(geo,G.M.rebar,n);const m=new T.Matrix4();let k=0;const c=hw-.06;
 for(const [x,z] of [[-c,-c],[c,-c],[-c,c],[c,c]]){m.makeTranslation(x,0,z);rb.setMatrixAt(k++,m)}
 const tie=new T.TorusGeometry(c*1.414,.006,4,4);const tm=new T.InstancedMesh(tie,G.M.rebar,n-4);for(let t=0;t<n-4;t++){const mm=new T.Matrix4().makeRotationX(Math.PI/2).premultiply(new T.Matrix4().makeRotationY(Math.PI/4));mm.setPosition(0,-e.h/2+.15+t*.25,0);tm.setMatrixAt(t,mm)}
 obj.add(rb,tm);e.rebar=[rb,tm];e.cracks=[]}
function hitCol(e,wp,dir,dmg){if(!e.ok)return;colToDamaged(e);const lp=e.obj.worldToLocal(wp.clone());e.hp=Math.max(1,e.hp-dmg);const ratio=1-Math.max(0,e.hp)/e.hp0;
 lp.y=Math.max(-e.h/2+.2,Math.min(e.h/2-.2,lp.y));const M4=e.obj.matrixWorld;
 if(e.cracks.length<4&&Math.random()<.7){const ax=Math.abs(lp.x)>Math.abs(lp.z)?(lp.x>0?'x+':'x-'):(lp.z>0?'z+':'z-');const p=lp.clone();if(ax[0]==='x')p.x=Math.sign(lp.x)*CWD/2;else p.z=Math.sign(lp.z)*CWD/2;e.cracks.push(addCrack(e.obj,p,ax,.5))}
 const r=.12+ratio*.38;let c=0;
 for(const f of e.fr){if(!f.alive)continue;const d=f.cen.distanceTo(lp),outer=Math.max(Math.abs(f.cen.x),Math.abs(f.cen.z))>.06;
  if((d<r&&(outer||ratio>.55))||(e.hp<=0&&Math.abs(f.cen.y-lp.y)<.42)){e.mesh.hideFrag(f);c++;const v=dir.clone().multiplyScalar(rnd(1,3.5)).add(new V(f.cen.x,0,f.cen.z).normalize().multiplyScalar(rnd(.5,2))).add(new V(0,rnd(0,1.5),0));if(c<14)G.spawnPiece(f,M4,v,{uvs:1.6})}}
 G.spawnGrit(wp,dir.clone().multiplyScalar(-1),6+dmg/12|0,3);G.spawnDust(wp,5+dmg/15|0,.15,.5,.8,2.5);G.sfx(c?'break':'chip',wp,.6,.9);G.shake(wp,.05);
 G.stat.lastHit=`柱 ${e.L+1}F(${e.i},${e.j}) HP ${Math.max(0,e.hp)|0}/${e.hp0}`;
 if(e.hp<=0){e.ok=false;e.state='broken';G.W.removeBody(e.body);
  // 斷柱：保留上下殘段碰撞
  const yb=lp.y;const lowH=yb-.42+e.h/2,upH=e.h/2-(yb+.42);e.stubs=[];
  if(lowH>.1)e.stubs.push(G.staticBody([{shape:G.box(CWD,lowH,CWD)}],new V(e.pos.x,e.pos.y-e.h/2+lowH/2,e.pos.z),null,{kind:'rubble'}));
  e.upFr=e.fr.filter(f=>f.alive&&f.cen.y>yb);
  G.spawnDust(wp,40,.5,.6,1.6,4);G.sfx('collapse',wp,.8,1.3);G.shake(wp,.25);G.dropAttached(e);G.needEval()}}
function beam(L,a,b,axis){const y=L*FH+FH-ST-BD/2;const A=axis==='x'?new V((GX[a[0]]+GX[b[0]])/2,y,GZ[a[1]]):new V(GX[a[0]],y,(GZ[a[1]]+GZ[b[1]])/2);
 const per=axis==='x'?(a[1]===0||a[1]===3):(a[0]===0||a[0]===4);const len=4-CWD;const e=reg({kind:'beam',L,a,b,axis,pos:A,len,per,hp:300,hp0:300});
 e.inm=axis==='x'?(per?'beamPX':'beamX'):(per?'beamPZ':'beamZ');e.k=addInst(e.inm,new T.Matrix4().makeTranslation(A.x,A.y,A.z));
 e.body=G.staticBody([{shape:axis==='x'?G.box(len,BD,.35):G.box(.35,BD,len)}],A,null,e);return e}
function slab(L,ci,cj){const x0=GX[ci],x1=GX[ci+1],z0=GZ[cj],z1=GZ[cj+1];const ex0=ci===0?.25:0,ex1=ci===3?.25:0,ez0=cj===0?.25:0,ez1=cj===2?.25:0;
 const w=4+ex0+ex1,d=4+ez0+ez1,cx=(x0+x1)/2+(ex1-ex0)/2,cz=(z0+z1)/2+(ez1-ez0)/2,y=(L+1)*FH-ST/2;
 const e=reg({kind:'slab',L,ci,cj,w,d,pos:new V(cx,y,cz),hp:520,hp0:520,attached:[],furn:[]});
 const sm=new T.Matrix4().compose(e.pos,new T.Quaternion(),new V(w/4,1,d/4));e.inm=L===0?'slab0':'slab1';e.k=addInst(e.inm,sm);
 const shapes=[];e.sub=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++){const off=new C.Vec3((a-.5)*w/2,0,(b-.5)*d/2);const sh=G.box(w/2,ST,d/2);shapes.push({shape:sh,offset:off});e.sub.push({a,b,shape:sh,alive:true,total:0,gone:0})}
 e.body=G.staticBody(shapes,e.pos,null,e);return e}
function slabToDamaged(e){if(e.dmg)return;e.dmg=true;hideInst(e.inm,e.k);
 e.fr=G.scaleFrags('slab',e.w/4,ST/.4,e.d/4,(n,x,y,z)=>(n.y>.85&&y>ST/2-.01)?'top':(n.y<-.85&&y<-ST/2+.01)?'bot':'raw');
 const obj=new T.Group();obj.position.copy(e.pos);root.add(obj);e.obj=obj;obj.updateMatrixWorld();
 e.mats={top:e.L===0?MW.tile2:MW.roof,bot:MW.ceil,raw:MW.raw};e.mesh=G.FragMesh(e.fr,e.mats,e.L===0?1:2,new V());obj.add(e.mesh);
 for(const f of e.fr){const s=e.sub[(f.cen.x>0?2:0)+(f.cen.z>0?1:0)];f.sub=s;s.total++}
 // rebar mesh grid in slab
 const sp=.3,n1=Math.floor(e.w/sp),n2=Math.floor(e.d/sp);const geo=new T.CylinderGeometry(.008,.008,1,4);const rb=new T.InstancedMesh(geo,G.M.rebar,n1+n2+2);const m=new T.Matrix4();let k=0;
 for(let i=0;i<=n1;i++){m.makeRotationX(Math.PI/2).scale(new V(1,e.d,1)).setPosition(-e.w/2+i*sp+(e.w-n1*sp)/2,-.06,0);rb.setMatrixAt(k++,m)}
 for(let i=0;i<=n2;i++){m.makeRotationZ(Math.PI/2).scale(new V(1,e.w,1)).setPosition(0,-.07,-e.d/2+i*sp+(e.d-n2*sp)/2);rb.setMatrixAt(k++,m)}
 rb.count=k;obj.add(rb);e.rebar=rb;e.cracks=[]}
function hitSlab(e,wp,dir,dmg,src){if(!e.ok||e.state==='falling')return;slabToDamaged(e);const lp=e.obj.worldToLocal(wp.clone());e.hp-=dmg;const ratio=1-Math.max(0,e.hp)/e.hp0;
 const top=lp.y>0;if(e.cracks.length<6){e.cracks.push(addCrack(e.obj,new V(lp.x,top?ST/2:-ST/2,lp.z),top?'y+':'y-',1.4+ratio))}
 const r=ratio>.35?.3+ratio*.9:0;let c=0;const M4=e.obj.matrixWorld;
 if(r>0)for(const f of e.fr){if(f.alive&&Math.hypot(f.cen.x-lp.x,f.cen.z-lp.z)<r){e.mesh.hideFrag(f);f.sub.gone++;c++;G.spawnPiece(f,M4,new V(rnd(-1,1),rnd(-2,0),rnd(-1,1)),{uvs:1})}}
 G.spawnDust(wp,8+c*2,.4,.3,1.2,3);G.spawnGrit(wp,new V(0,-1,0),8,2);G.sfx(c?'break':'chip',wp,.8,.85);G.shake(wp,.08+c*.01);
 // 下方也落灰
 G.spawnDust(new V(wp.x,e.pos.y-ST/2-.1,wp.z),6+c,.6,-.1,1.1,3.5);
 let ch=false;for(const s of e.sub){if(s.alive&&s.total&&s.gone/s.total>.45){s.alive=false;e.body.removeShape(s.shape);ch=true}}
 if(ch){G.onChange&&G.onChange(e);e.body.updateBoundingRadius();e.body.aabbNeedsUpdate=true;const bb=new T.Box3().setFromCenterAndSize(e.pos,new V(e.w,3,e.d));bb.max.y=e.pos.y+4;G.refreshGround(bb);G.wakeArea(bb)}
 G.stat.lastHit=`樓板 ${e.L===0?'2F':'屋頂'}(${e.ci},${e.cj}) HP ${Math.max(0,e.hp)|0}/${e.hp0}`;
 const gone=e.fr.filter(f=>!f.alive).length/e.fr.length;
 if(e.hp<=0||gone>.55){failSlab(e,'broken')}}
// remove slab: hinge on one edge or drop as staggered chunks
function failSlab(e,mode,hinge){if(!e.ok)return;e.ok=false;e.state='falling';G.onChange&&G.onChange(e);slabToDamaged(e);G.W.removeBody(e.body);
 const P=e.pos.clone(),Q=new T.Quaternion();const rem=e.fr.filter(f=>f.alive);
 e.obj.remove(e.mesh);e.obj.remove(e.rebar);for(const c of e.cracks)c.visible=false;
 const bb=new T.Box3().setFromCenterAndSize(P,new V(e.w+.4,1,e.d+.4));bb.max.y=P.y+6;
 G.sfx('collapse',P,1,.85);G.shake(P,.3);
 if(hinge&&rem.length>e.fr.length*.7){ // 單邊仍有支撐 → 先繞該邊下垂再脫落
  const ch=fragChunk(rem,e.mats,e.L===0?1:2,P,Q,new V(0,-.5,0),2200,0,{w:new V()});if(ch){const hp=hinge.clone();const loc=new C.Vec3(hp.x-ch.body.position.x,hp.y-ch.body.position.y,hp.z-ch.body.position.z);
   const anchors=[];for(const s of [-1,1]){const a=hinge.clone();const along=Math.abs(hinge.x-P.x)<.01?new V(1,0,0):new V(0,0,1);a.addScaledVector(along,s*(along.x?e.w:e.d)*.45);
    const st=new C.Body({mass:0});st.position.set(a.x,a.y,a.z);G.W.addBody(st);const lc=new C.Vec3(a.x-ch.body.position.x,a.y-ch.body.position.y,a.z-ch.body.position.z);const pc=new C.PointToPointConstraint(ch.body,lc,st,new C.Vec3());G.W.addConstraint(pc);anchors.push([st,pc])}
   setTimeout(()=>{for(const [st,pc] of anchors){G.W.removeConstraint(pc);G.W.removeBody(st)}ch.body.wakeUp();G.sfx('break',P,.8,.8)},rnd(1800,2800))}}
 else{const groups=[[],[],[],[]];for(const f of rem)groups[(f.cen.x>0?1:0)+(f.cen.z>0?2:0)].push(f);
  groups.forEach((gr,gi)=>{if(!gr.length)return;const d=gi*rnd(90,220)+rnd(0,160);setTimeout(()=>{fragChunk(gr,e.mats,e.L===0?1:2,P,Q,new V(rnd(-.3,.3),-.2,rnd(-.3,.3)),600)},d)})}
 G.spawnDust(P,50,e.w*.4,.3,2,5);
 for(const t of [30,500,1100,1900,3000])setTimeout(()=>{G.refreshGround(bb);G.wakeArea(bb)},t);
 for(const a of e.attached)G.drop(a);G.needEval()}
G.failSlab=failSlab;G.shatter=shatter;G.hitWall=hitWall;G.failWall=failWall;
function failBeam(e,anchorEnd){if(!e.ok)return;e.ok=false;e.state='falling';hideInst(e.inm,e.k);G.W.removeBody(e.body);
 const len=e.len,geo=e.axis==='x'?G.boxGeo(len,BD,.35,1.6):G.boxGeo(.35,BD,len,1.6);const mesh=new T.Mesh(geo,e.per?MW.stucco:MW.concrete);
 const half=e.axis==='x'?new V(len/2,BD/2,.175):new V(.175,BD/2,len/2);
 const ch=G.makeChunk(mesh,half,900,e.pos,null,new V(0,-.3,0),{big:true});
 if(anchorEnd){const st=new C.Body({mass:0});st.position.set(anchorEnd.x,anchorEnd.y,anchorEnd.z);G.W.addBody(st);const lc=new C.Vec3(anchorEnd.x-e.pos.x,anchorEnd.y-e.pos.y,anchorEnd.z-e.pos.z);const pc=new C.PointToPointConstraint(ch.body,lc,st,new C.Vec3());G.W.addConstraint(pc);
  setTimeout(()=>{G.W.removeConstraint(pc);G.W.removeBody(st);ch.body.wakeUp()},rnd(2200,3600))}
 G.spawnDust(e.pos,20,1.2,.3,1.4,3.5);G.sfx('break',e.pos,.9,.7);for(const a of (e.attached||[]))G.drop(a);G.needEval()}
function failCol2(e){ // 上層柱失去下方支撐 → 傾倒
 if(e.state==='falling')return;const wasBroken=e.state.startsWith('broken');e.ok=false;e.state='falling';if(!wasBroken){G.W.removeBody(e.body)}
 let mesh,half=new V(CWD/2,e.h/2,CWD/2);
 if(e.dmg){root.remove(e.obj);const fr=e.fr.filter(f=>f.alive);fragChunk(fr,{out:MW.concrete,raw:MW.raw},1.6,e.pos,new T.Quaternion(),new V(rnd(-.5,.5),0,rnd(-.5,.5)),700);}
 else{hideInst(e.inm,e.k);mesh=new T.Mesh(G.boxGeo(CWD,e.h,CWD,1.6),e.inm==='colG'?MW.granite:MW.concrete);G.makeChunk(mesh,half,700,e.pos,null,new V(rnd(-.4,.4),-.2,rnd(-.4,.4)),{big:true,w:new V(rnd(-.6,.6),0,rnd(-.6,.6))})}
 if(e.stubs)for(const s of e.stubs)G.W.removeBody(s);G.needEval()}
function colUpperFall(e){ // 斷柱的上段殘塊在節點失去支撐時一起掉落
 if(!e.upFr||!e.upFr.length||e.upDone)return;e.upDone=true;for(const f of e.upFr)e.mesh.hideFrag(f);fragChunk(e.upFr,{out:e.inm==='colG'?MW.granite:MW.concrete,raw:MW.raw},1.6,e.pos,new T.Quaternion(),new V(0,-.5,0),200)}
// =====================================================================================
// SUPPORT GRAPH
let evalT=-1;G.needEval=()=>{if(evalT<0)evalT=.12};
const pend=[];
function schedule(e,delay,fn){if(e.state!=='ok'&&e.state!=='broken')return;e.state=e.state==='broken'?'broken-pending':'creak';e.creakT=0;pend.push({e,t:delay,fn,dur:delay})}
G.updateStructure=function(dt){if(evalT>=0){evalT-=dt;if(evalT<0)evalSupport()}
 for(let i=pend.length-1;i>=0;i--){const p=pend[i];p.t-=dt;const e=p.e;
  // 下垂與落塵（失去支撐後的預兆）
  if(e.kind==='slab'&&e.state==='creak'){const k=1-p.t/p.dur;const off=-Math.min(.07,k*.07);if(e.dmg&&e.obj)e.obj.position.y=e.pos.y+off;else if(0){const m=new T.Matrix4().compose(new V(e.pos.x,e.pos.y+off,e.pos.z),new T.Quaternion().setFromEuler(new T.Euler(rnd(-.002,.002)*k,0,rnd(-.002,.002)*k)),new V(e.w/4,1,e.d/4));IM[e.inm].setMatrixAt(e.k,m);IM[e.inm].instanceMatrix.needsUpdate=true}
   if(Math.random()<dt*14)G.spawnDust(new V(e.pos.x+rnd(-e.w/2,e.w/2),e.pos.y-ST/2,e.pos.z+rnd(-e.d/2,e.d/2)),2,.2,-.2,.7,2.5);if(Math.random()<dt*2)G.sfx('chip',e.pos,.35,.6)}
  if(p.t<=0){pend.splice(i,1);p.fn()}}};
function J(L,i,j){return B.J[L][i][j]}
function evalSupport(){const col=B.col,bx=B.bx,bz=B.bz;
 const okBeam=b=>b&&b.ok&&b.state!=='creak';
 for(let L=0;L<2;L++){const dir=[],sup=[];
  for(let i=0;i<5;i++){dir[i]=[];for(let j=0;j<4;j++){const c=col[L][i][j];const base=L===0?true:B.J[0][i][j];dir[i][j]=c.ok&&base}}
  for(let i=0;i<5;i++){sup[i]=[];for(let j=0;j<4;j++){if(dir[i][j]){sup[i][j]=true;continue}
   let n=0;const nb=[[i-1,j,bx[L][i-1]&&bx[L][i-1][j]],[i+1,j,bx[L][i]&&bx[L][i][j]],[i,j-1,bz[L][i][j-1]],[i,j+1,bz[L][i][j]]];
   for(const [a,b,bm] of nb){if(a<0||a>4||b<0||b>3)continue;if(dir[a][b]&&okBeam(bm))n++}sup[i][j]=n>=2}}
  B.J[L]=sup;
  // upper columns lose base
  if(L===1)for(let i=0;i<5;i++)for(let j=0;j<4;j++){const c=col[1][i][j];if((c.ok||c.state==='broken')&&!B.J[0][i][j])schedule(c,rnd(.3,.9),()=>failCol2(c))}
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const c=col[L][i][j];if(!sup[i][j]&&c.state==='broken')colUpperFall(c)}
  // beams
  const doBeam=(b,s1,s2,p1,p2)=>{if(!b||!b.ok||b.state!=='ok')return;if(s1&&s2)return;const anchor=s1?p1:s2?p2:null;schedule(b,rnd(.25,.8),()=>failBeam(b,anchor))};
  const yb=L*FH+FH-ST-BD/2;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)doBeam(bx[L][i][j],sup[i][j],sup[i+1][j],new V(GX[i]+.2,yb,GZ[j]),new V(GX[i+1]-.2,yb,GZ[j]));
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)doBeam(bz[L][i][j],sup[i][j],sup[i][j+1],new V(GX[i],yb,GZ[j]+.2),new V(GX[i],yb,GZ[j+1]-.2));}
 // slabs
 for(let L=0;L<2;L++)for(let ci=0;ci<4;ci++)for(let cj=0;cj<3;cj++){const s=B.slab[L][ci][cj];if(!s||!s.ok||s.state!=='ok')continue;
  const edges=[[B.bx[L][ci][cj],'z0'],[B.bx[L][ci][cj+1],'z1'],[B.bz[L][ci][cj],'x0'],[B.bz[L][ci+1][cj],'x1']].filter(([b])=>okBeam(b));
  if(edges.length>=2)continue;let hinge=null;if(edges.length===1){const t=edges[0][1],y=s.pos.y;hinge=t==='z0'?new V(s.pos.x,y,GZ[cj]):t==='z1'?new V(s.pos.x,y,GZ[cj+1]):t==='x0'?new V(GX[ci],y,s.pos.z):new V(GX[ci+1],y,s.pos.z)}
  schedule(s,rnd(.6,1.5),()=>failSlab(s,'support',hinge))}
 // walls / parapets / glass that rest on beams
 for(const e of els){if(!e.ok||e.state!=='ok')continue;if(e.kind==='wall'&&e.sup&&e.sup.some(b=>!okBeam(b)&&!(b.kind==='slab'&&b.ok)))schedule(e,rnd(.3,1.1),()=>failWall(e,new V(0,-1,0)));
  if(e.kind==='glass'&&e.sup&&e.sup.some(b=>!okBeam(b)))schedule(e,rnd(.05,.6),()=>shatter(e,null,new V(0,-1,0),2));}
 G.stat.unsupported=pend.length}
// =====================================================================================
G.damageAt=function(e,wp,dir,power,src,speed){if(!e)return;switch(e.kind){
 case 'wall':return hitWall(e,wp,dir,Math.min(4,power),src);
 case 'glass':return hitGlass(e,wp,dir,power,src,speed);
 case 'col':return hitCol(e,wp,dir,power*38);
 case 'beam':e.hp-=power*30;G.spawnGrit(wp,dir.clone().negate(),6,3);G.sfx('chip',wp,.6,.8);if(e.hp<=0)e.hp=1;return;
 case 'slab':return hitSlab(e,wp,dir,power*45,src);}};
// =====================================================================================
// BUILD
G.buildStructure=function(parent){root=parent;setupMats();els.length=0;chunks.length=0;pend.length=0;G.SM=new G.Merge('static');G.WM=new G.Merge('walls');G.GM=new G.Merge('glass');
 const bg=G.boxGeo(CWD,FH-ST,CWD,1.6);instanced('colG',bg,MW.granite,24);instanced('colC',bg,MW.plaster,24);
 const bgx=G.boxGeo(4-CWD,BD,.35,1.6),bgz=G.boxGeo(.35,BD,4-CWD,1.6);instanced('beamX',bgx,MW.concrete,40);instanced('beamZ',bgz,MW.concrete,40);
 const bpx=G.boxGeo(4-CWD,BD,.45,1.6),bpz=G.boxGeo(.45,BD,4-CWD,1.6);instanced('beamPX',bpx,MW.stucco,40);instanced('beamPZ',bpz,MW.stucco,40);
 const sg=new T.BoxGeometry(4,ST,4);{const uv=sg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*4/1.2,uv.getY(i)*4/1.2)}
 instanced('slab0',sg,[MW.concrete,MW.concrete,MW.tile2,MW.ceil,MW.concrete,MW.concrete],16);instanced('slab1',sg,[MW.concrete,MW.concrete,MW.roof,MW.ceil,MW.concrete,MW.concrete],16);
 B.col=[[],[]];B.J=[[],[]];B.bx=[[],[]];B.bz=[[],[]];B.slab=[[],[]];
 for(let L=0;L<2;L++){for(let i=0;i<5;i++){B.col[L][i]=[];B.J[L][i]=[];for(let j=0;j<4;j++){B.col[L][i][j]=column(L,i,j);B.J[L][i][j]=true}}
  for(let i=0;i<4;i++){B.bx[L][i]=[];for(let j=0;j<4;j++)B.bx[L][i][j]=beam(L,[i,j],[i+1,j],'x')}
  for(let i=0;i<5;i++){B.bz[L][i]=[];for(let j=0;j<3;j++)B.bz[L][i][j]=beam(L,[i,j],[i,j+1],'z')}
  for(let ci=0;ci<4;ci++){B.slab[L][ci]=[];for(let cj=0;cj<3;cj++){if(ci===0&&cj===0){B.slab[L][ci][cj]=null;continue}B.slab[L][ci][cj]=slab(L,ci,cj)}}}
 buildStairCore();buildFacades();buildParapets();buildPartitions();
 for(const k in IM)IM[k].computeBoundingSphere&&IM[k].computeBoundingSphere();
};
// stair core cell (0,0): indestructible stairs + landing slabs
function buildStairCore(){G.camZones=[{x0:-8,x1:-4.9,z0:-6,z1:-2.3,dist:1.9,fade:1.8}];const M=G.M;const mat=MW.concrete,tread=G.M.granite;const grp=new T.Group();
 const flights=[[-7.1,-2.4,-5.0,0,1.8],[-5.8,-5.0,-2.4,1.8,3.6],[-7.1,-2.4,-5.0,3.6,5.4],[-5.8,-5.0,-2.4,5.4,7.2]];
 G.flights=flights;for(const [x,z0,z1,y0,y1] of flights){const n=10,run=z1-z0,rise=y1-y0;
  for(let s=0;s<n;s++){const z=z0+run*(s+.5)/n,y=y0+rise*(s+1)/n;const tl=Math.abs(run)/n+(s===n-1?0:.02);const st=G.mesh(G.boxGeo(1.2,.05,tl,1),tread,x,y-.025,z);grp.add(st); // 最後一階不伸入平台/樓板（避免共面 z-fighting）
   const riser=G.mesh(G.boxGeo(1.2,rise/n,.04,1),mat,x,y-rise/n/2-.05,z-Math.sign(run)*Math.abs(run)/n/2);grp.add(riser)}
  // underside slab (inclined)
  const L=Math.hypot(run,rise),ang=Math.atan2(rise,Math.abs(run))*(run>0?-1:1);const ug=G.mesh(G.boxGeo(1.2,.18,L,1.6),mat,x,(y0+y1)/2-.2,(z0+z1)/2);ug.rotation.x=ang;grp.add(ug);
  // collision ramp
  const q=new T.Quaternion().setFromEuler(new T.Euler(ang,0,0));G.staticBody([{shape:G.box(1.2,.1,L+.05)}],new V(x,(y0+y1)/2-.03,(z0+z1)/2),q,{kind:'stair',mk:'ramp',fl:[x,z0,z1,y0,y1]})}
 // landings
 for(const y of [1.8,5.4]){const l=G.mesh(G.boxGeo(2.6,.2,.9,1.2),tread,-6.45,y-.1,-5.45);grp.add(l);G.staticBody([{shape:G.box(2.6,.2,.9)}],new V(-6.45,y-.1,-5.45),null,{kind:'stair',mk:'landing'})}
 // central stringer wall between flights
 for(const L of [0,1]){const w=G.mesh(G.boxGeo(.12,FH-ST,2.6,1.6),MW.plaster,-6.45,L*FH+(FH-ST)/2,-3.7);grp.add(w);G.staticBody([{shape:G.box(.12,FH-ST,2.6)}],w.position,null,{kind:'stair',mk:'wall'})}
 // floor strips around opening at levels 2F & roof
 for(const L of [0,1]){const y=(L+1)*FH-ST/2;const tm=L===0?MW.tile2:MW.roof;
  const s1=G.mesh(G.boxGeo(4.0,ST,.4,1.2),[MW.concrete,MW.concrete,tm,MW.ceil,MW.concrete,MW.concrete],-6.0,y,-2.2);const s2=G.mesh(G.boxGeo(1.15,ST,3.8,1.2),[MW.concrete,MW.concrete,tm,MW.ceil,MW.concrete,MW.concrete],-4.6,y,-4.15);grp.add(s1,s2);
  G.staticBody([{shape:G.box(4.0,ST,.4)}],s1.position,null,{kind:'stair',mk:'landing'});G.staticBody([{shape:G.box(1.15,ST,3.8)}],s2.position,null,{kind:'stair',mk:'landing'})
  // railings at slab edge of opening
  const rail=G.mesh(G.boxGeo(.05,1,3.2,1),G.M.alu,-5.1,y+ST/2+.5,-4.3,0,false);grp.add(rail);G.staticBody([{shape:G.box(.05,1,3.2)}],rail.position,null,{kind:'stair',mk:'prop'})}
 // roof bulkhead (stair house) walls + roof + door opening on +z face
 const yb=2*FH,hb=2.6;const bw=[[-6,-6+.11,4,.22],[-8+.11,-4,.22,4]];
 grp.add(G.mesh(G.boxGeo(4.2,.25,4.2,1.6),[MW.concrete,MW.concrete,MW.roof,MW.ceil,MW.concrete,MW.concrete],-6,yb+hb+.125,-4));
 const wl=[[-6,yb+hb/2,-5.89,4.2,hb,.22],[-7.89,yb+hb/2,-4,.22,hb,4.2],[-4.11,yb+hb/2,-4,.22,hb,4.2],[-7.25,yb+hb/2,-2.11,1.7,hb,.22],[-4.7,yb+hb/2,-2.11,1.4,hb,.22],[-5.8,yb+2.3,-2.11,1.0,.6,.22]];
 for(const [x,y,z,w,h,d] of wl){const m=G.mesh(G.boxGeo(w,h,d,1.6),MW.stucco,x,y,z);grp.add(m);G.staticBody([{shape:G.box(w,h,d)}],m.position,null,{kind:'stair',mk:'wall'})}
 const door=G.mesh(G.boxGeo(.9,2,.05,1),G.M.alu,-5.85,yb+1,-1.75,0);door.rotation.y=-1.2;door.position.x+=.4;grp.add(door);G.addStatic(grp)
}
// facades
function buildFacades(){
 const mid=(a,b)=>(a+b)/2;const pw=4-CWD;
 // lines: {L, axis, coordinate, outward ry, bays}
 const lines=[{name:'前',ax:'x',c:6,ry:0,n:4},{name:'側',ax:'z',c:8,ry:Math.PI/2,n:3},{name:'後',ax:'x',c:-6,ry:Math.PI,n:4},{name:'左',ax:'z',c:-8,ry:-Math.PI/2,n:3}];
 const spec={ // 1F / 2F per bay
  '前':[['store','door','store','store'],['win','win','win','win']],
  '側':[['solidG','store','store'],['win','win','win']],
  '後':[['solidB','solidB','solidB','solidB'],['solidB','solidB','solidB','solidB']],
  '左':[['solidB','solidB','solidB'],['solidB','solidB','solidB']]};
 for(const ln of lines)for(let L=0;L<2;L++)for(let b=0;b<ln.n;b++){const type=spec[ln.name][L][b];
  const along=ln.ax==='x'?mid(GX[b],GX[b+1]):mid(GZ[b],GZ[b+1]);const y0=L*FH;
  const P=(u,y,o=0)=>ln.ax==='x'?new V(along+u*(ln.ry===Math.PI?-1:1),y,ln.c+o*(ln.c>0?1:-1)):new V(ln.c+o*(ln.c>0?1:-1),y,along+u*(ln.ry===Math.PI/2?-1:1));
  const beamBelow=L===1?(ln.ax==='x'?B.bx[0][b][ln.c>0?3:0]:B.bz[0][ln.c>0?4:0][b]):null;
  const beamAbove=ln.ax==='x'?B.bx[L][b][ln.c>0?3:0]:B.bz[L][ln.c>0?4:0][b];
  const sup=beamBelow?[beamBelow]:null;
  const nm=`${ln.name}${L+1}F-${b+1}`;
  const outer=type==='solidB'?'brick':type==='solidG'?'granite':L===0?'granite':'brick';const inner=L===0?'plasterRed':'plaster';
  const wall=(u,y,w,h,suffix)=>{const p=P(u,y0+y+h/2);return wallPanel({L,cx:p.x,cy:p.y,cz:p.z,ry:ln.ry,w,h,outer,inner,sup,name:nm+suffix})};
  const glass=(u,y,w,h,supA)=>{const p=P(u,y0+y+h/2,.02);const g=glassPane({cx:p.x,cy:p.y,cz:p.z,ry:ln.ry,w:w-.06,h:h-.06,sup:supA,name:nm});frame(p,w,h,ln.ry,g);return g};
  if(type.startsWith('solid'))wall(0,0,pw,WH,'');
  else if(type==='store'){ // 落地窗：花崗岩踢腳 + 兩片玻璃
   const kick=P(0,y0+.15,.02);const km=G.mesh(G.boxGeo(pw,.3,.3,1),MW.granite,kick.x,kick.y,kick.z,ln.ry);G.addStatic(km);km.updateMatrixWorld();G.staticBody([{shape:G.box(pw,.3,.3)}],km.position,km.quaternion,{kind:'stair',mk:'prop'});
   const supA=[beamAbove].concat(beamBelow?[beamBelow]:[]);glass(-pw/4,.3,pw/2,WH-.3,supA);glass(pw/4,.3,pw/2,WH-.3,supA);
   mullion(P(0,y0+(WH+.3)/2,.02),WH-.3,ln.ry)}
  else if(type==='door'){ // 獨立入口：雙開玻璃門（開啟）+ 側窗 + 氣窗
   const supA=[beamAbove];const sw=(pw-1.9)/2;glass(-(1.9/2+sw/2),.3,sw,WH-.3,supA);glass(1.9/2+sw/2,.3,sw,WH-.3,supA);glass(0,2.45,1.9,WH-2.45,supA);
   for(const s of [-1,1]){const k=P(s*(1.9/2+sw/2),y0+.15,.02);G.addStatic(G.mesh(G.boxGeo(sw,.3,.3,1),MW.granite,k.x,k.y,k.z,ln.ry))}
   mullion(P(-.95,y0+WH/2,.02),WH,ln.ry);mullion(P(.95,y0+WH/2,.02),WH,ln.ry);const tb=P(0,y0+2.42,.02);G.addStatic(G.mesh(G.boxGeo(1.9,.07,.12,1),G.M.alu,tb.x,tb.y,tb.z,ln.ry,false));
   for(const s of [-1,1]){const hp=P(s*.93,y0+1.21,-.45);const leaf=new T.Group();leaf.position.copy(P(s*.93,y0+.02,0));leaf.rotation.y=ln.ry-s*1.25;
    const gm=new T.Mesh(new T.PlaneGeometry(.86,2.3),G.M.glass);gm.position.set(-s*.45,1.17,0);gm.renderOrder=3;const fr=new T.Mesh(G.boxGeo(.9,2.38,.05,1),G.M.alu);fr.position.set(-s*.45,1.19,0);fr.scale.set(1,1,1);
    const fr2=new T.Mesh(G.boxGeo(.78,2.24,.06,1),G.M.alu);fr2.visible=false;const hd=new T.Mesh(new T.CylinderGeometry(.015,.015,.6,8),G.M.aluLight);hd.position.set(-s*.8,1.1,.06);
    // frame as 4 bars
    const bars=new T.Group();for(const [w,h,x,y] of [[.9,.06,-s*.45,.03],[.9,.06,-s*.45,2.35],[.06,2.38,-s*.03,1.19],[.06,2.38,-s*.87,1.19]]){const bm=new T.Mesh(G.boxGeo(w,h,.05,1),G.M.alu);bm.position.set(x,y,0);bm.castShadow=true;bars.add(bm)}
    leaf.add(gm,bars,hd);G.addStatic(leaf)}
   const mat=G.mesh(new T.PlaneGeometry(1.8,1.2),G.M.rubber,0,0,0);const mp=P(0,y0+(G.INTEG?.034:.022),-.7);mat.position.copy(mp);mat.rotation.x=-Math.PI/2;mat.rotation.z=ln.ry;G.addStatic(mat)}
  else if(type==='win'){ // 二樓獨立窗：窗台下牆、兩側窗間牆、楣梁
   const ww=2.4,wh=1.7,sill=.9;const side=(pw-ww)/2;
   wall(0,0,pw,sill,'-下');wall(-(ww/2+side/2),sill,side,wh,'-左');wall(ww/2+side/2,sill,side,wh,'-右');wall(0,sill+wh,pw,WH-sill-wh,'-上');
   const supA=[beamAbove,beamBelow];glass(-ww/4,sill,ww/2,wh,supA);glass(ww/4,sill,ww/2,wh,supA);mullion(P(0,y0+sill+wh/2,.02),wh,L?ln.ry:ln.ry);
   const sp=P(0,y0+sill-.03,.2);G.addStatic(G.mesh(G.boxGeo(ww+.2,.06,.16,1),MW.granite,sp.x,sp.y,sp.z,ln.ry))}}
}
function frame(p,w,h,ry,g){const grp=new T.Group();grp.position.copy(p);grp.rotation.y=ry;
 for(const [fw,fh,x,y] of [[w,.06,0,-h/2+.03],[w,.06,0,h/2-.03],[.06,h,-w/2+.03,0],[.06,h,w/2-.03,0]]){const m=new T.Mesh(G.boxGeo(fw,fh,.1,1),G.M.alu);m.position.set(x,y,0);m.castShadow=true;grp.add(m)}
 G.addStatic(grp);g.frame=grp}
function mullion(p,h,ry){const m=G.mesh(G.boxGeo(.08,h,.14,1),G.M.alu,p.x,p.y,p.z,ry);G.addStatic(m)}
// parapets on roof perimeter (wall panels resting on roof beams)
function buildParapets(){const ph=1.05,y=2*FH;
 for(let b=0;b<4;b++){for(const [z,ry,j] of [[6,0,3],[-6,Math.PI,0]]){if(z===-6&&b===0)continue;const cx=(GX[b]+GX[b+1])/2;
   wallPanel({L:2,cx,cy:y+ph/2,cz:z,ry,w:4-CWD+.0,h:ph,t:.2,clad:true,outer:'stucco',inner:'stucco',sup:[B.bx[1][b][j]],name:'女兒牆'})}}
 for(let b=0;b<3;b++){for(const [x,ry,i] of [[8,Math.PI/2,4],[-8,-Math.PI/2,0]]){if(x===-8&&b===0)continue;const cz=(GZ[b]+GZ[b+1])/2;
   wallPanel({L:2,cx:x,cy:y+ph/2,cz,ry,w:4-CWD,h:ph,t:.2,clad:true,outer:'stucco',inner:'stucco',sup:[B.bz[1][i][b]],name:'女兒牆'})}}
 // parapet posts above columns + coping
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(!(i===0||i===4||j===0||j===3))continue;if(i===0&&j===0)continue;const m=G.mesh(G.boxGeo(.5,ph+.08,.5,1.6),MW.stucco,GX[i],y+(ph+.08)/2,GZ[j]);G.addStatic(m);
  const c=B.col[1][i][j];c.attached=c.attached||[];G.staticBody([{shape:G.box(.5,ph,.5)}],m.position,null,{kind:'rubble',mk:'bld'})}
 // cornice band
 const cg=[[0,6.27,16.9,.24],[0,-6.27,16.9,.24]];for(const [x,z,w,d] of cg)G.addStatic(G.mesh(G.boxGeo(w,.18,d,1.6),MW.stucco,x,2*FH-.05,z));
 for(const x of [8.27,-8.27])G.addStatic(G.mesh(G.boxGeo(.24,.18,12.8,1.6),MW.stucco,x,2*FH-.05,0));}
// interior partitions: 1F kitchen walls, 2F private room
function buildPartitions(){
 // 1F kitchen: x[-4,0] z[-6,-2]; wall along z=-2 from x -4..0 with door; wall along x=0 from z -6..-2 with door
 const pw=4-CWD;
 wallPanel({L:0,cx:-2.9,cy:WH/2,cz:-2,ry:0,w:1.75,h:WH,t:.15,clad:false,outer:'plasterRed',inner:'plaster',sup:null,name:'廚房隔牆'});
 wallPanel({L:0,cx:-.65,cy:WH/2,cz:-2,ry:0,w:.9,h:WH,t:.15,clad:false,outer:'plasterRed',inner:'plaster',sup:null,name:'廚房隔牆'});
 wallPanel({L:0,cx:-1.55,cy:2.45+.2,cz:-2,ry:0,w:.9,h:.4,t:.15,clad:false,outer:'plasterRed',inner:'plaster',sup:null,name:'門楣'});
 wallPanel({L:0,cx:0,cy:WH/2,cz:-4.6,ry:Math.PI/2,w:2.3,h:WH,t:.15,clad:false,outer:'plasterRed',inner:'plaster',sup:null,name:'廚房隔牆'});
 wallPanel({L:0,cx:0,cy:WH/2,cz:-2.65,ry:Math.PI/2,w:.85,h:WH,t:.15,clad:false,outer:'plasterRed',inner:'plaster',sup:null,name:'廚房隔牆'});
 // 2F private room x[0,8] z[-6,-2]: wall on z=-2 with door at x≈1
 const y=FH;
 wallPanel({L:1,cx:2.65,cy:y+WH/2,cz:-2,ry:0,w:1.75+.0,h:WH,t:.15,clad:false,outer:'plaster',inner:'wainscot',sup:[B.bx[0][2][1]],name:'包廂隔牆'});
 wallPanel({L:1,cx:.775,cy:y+2.45+.2,cz:-2,ry:0,w:1.1,h:.4,t:.15,clad:false,outer:'plaster',inner:'wainscot',sup:[B.bx[0][2][1]],name:'包廂門楣'});
 wallPanel({L:1,cx:6,cy:y+WH/2,cz:-2,ry:0,w:pw,h:WH,t:.15,clad:false,outer:'plaster',inner:'wainscot',sup:[B.bx[0][3][1]],name:'包廂隔牆'});
 wallPanel({L:1,cx:0,cy:y+WH/2,cz:-4,ry:Math.PI/2,w:pw,h:WH,t:.15,clad:false,outer:'plaster',inner:'wainscot',sup:[B.bz[0][2][0]],name:'包廂隔牆'});
}
G.structStats=()=>{let d=0,a=0;for(const b of G.W.bodies){if(b.type===C.Body.DYNAMIC){d++;if(b.sleepState===C.Body.AWAKE)a++}}return {dyn:d,awake:a}};
function unfreeze(ch){if(!ch.frozen||ch.merged||!ch.body)return;const p=ch.body.position,q=ch.body.quaternion;G.W.removeBody(ch.body);ch.frozen=false;ch.sleepT=0;
 const body=new C.Body({mass:ch.mass,material:G.PM.debris,collisionFilterGroup:8,collisionFilterMask:1|2|4|8,linearDamping:.04,angularDamping:.12,allowSleep:true,sleepSpeedLimit:.25,sleepTimeLimit:.6});body.addShape(new C.Box(new C.Vec3(ch.half.x,ch.half.y,ch.half.z)));body.position.copy(p);body.quaternion.copy(q);G.W.addBody(body);ch.body=body;body.addEventListener('collide',ev=>onChunkHit(ch,ev))}
G.wakeArea=function(bb){for(const ch of chunks){if(ch.frozen&&ch.body){const p=ch.body.position;if(p.x>bb.min.x-.5&&p.x<bb.max.x+.5&&p.z>bb.min.z-.5&&p.z<bb.max.z+.5&&p.y>bb.min.y-.5)unfreeze(ch)}}
 for(const b of G.W.bodies){if(b.type!==C.Body.DYNAMIC)continue;const p=b.position;if(p.x>bb.min.x-.5&&p.x<bb.max.x+.5&&p.z>bb.min.z-.5&&p.z<bb.max.z+.5&&p.y>bb.min.y-.5)b.wakeUp()}};
})();

/* 家具（Instancing + LOD + 動態剛體/休眠）、室內外裝修、街道、屋頂設備、燈光 */
'use strict';
(function(){
const G=window.RSTG,T=G.T,C=G.C,V=T.Vector3,rnd=G.rnd;
let root;const FT={};G.FT=FT;const furn=[];G.furn=furn;const decor=[];G.decor=decor;
const LODD=G.low?11:16;
// ---------- furniture type ----------
async function ftype(name,glb,o={}){const g=await RSTL.glb(glb);if(o.bistro)RSTL.applyBistro(g.scene,true);fixMats(g.scene,o.interior!==false);
 const parts=RSTL.parts(g.scene);const bb=new T.Box3();for(const p of parts){p.g.computeBoundingBox();bb.union(p.g.boundingBox)}
 let lo=null;if(o.lo){const gl=await RSTL.glb(o.lo);if(o.bistro)RSTL.applyBistro(gl.scene,true);fixMats(gl.scene,true);lo=RSTL.parts(gl.scene)}
 let extra=null;if(o.extra){const ge=await RSTL.glb(o.extra);RSTL.applyBistro(ge.scene,true);extra=RSTL.parts(ge.scene)}
 const t={name,parts,lo,extra,bb,size:bb.getSize(new V()),cen:bb.getCenter(new V()),mass:o.mass||10,shape:o.shape||'box',cap:o.cap||8,list:[],scale:o.scale||1,label:o.label||name};
 const mk=(list,cast)=>list.map(p=>{const m=new T.InstancedMesh(p.g,p.m,t.cap);m.castShadow=cast;m.receiveShadow=true;m.count=t.cap;m.instanceMatrix.setUsage(T.DynamicDrawUsage);for(let i=0;i<t.cap;i++)m.setMatrixAt(i,ZERO);m.frustumCulled=false;root.add(m);return m});
 t.hi=mk(parts,true);t.loM=lo?mk(lo,true):null;t.exM=extra?mk(extra,false):null;FT[name]=t;return t}
const ZERO=new T.Matrix4().makeScale(0,0,0);
function fixMats(sc,interior){sc.traverse(o=>{if(o.isMesh){const f=m=>{if(m.envMapIntensity!==undefined&&!m.transparent)m.envMapIntensity=interior?.5:1;return m};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)}})}
function shapeFor(t){const s=t.size,h=new C.Vec3(s.x/2*.92,s.y/2*.96,s.z/2*.92);
 if(t.shape==='chair'){return [{shape:new C.Box(new C.Vec3(s.x/2*.9,.05,s.z/2*.9)),off:new C.Vec3(0,-s.y/2+.47,0)},{shape:new C.Box(new C.Vec3(s.x/2*.85,s.y*.3,.04)),off:new C.Vec3(0,s.y*.18,-s.z/2*.8)},{shape:new C.Box(new C.Vec3(s.x/2*.8,.22,s.z/2*.8)),off:new C.Vec3(0,-s.y/2+.22,0)}]}
 if(t.shape==='table'){return [{shape:new C.Box(new C.Vec3(s.x/2*.98,.03,s.z/2*.98)),off:new C.Vec3(0,s.y/2-.03,0)},{shape:new C.Box(new C.Vec3(s.x/2*.8,s.y/2*.9,s.z/2*.8)),off:new C.Vec3(0,-.05,0)}]}
 return [{shape:new C.Box(h),off:new C.Vec3()}]}
function addFurn(type,x,y,z,ry,o={}){const t=FT[type];if(!t||t.list.length>=t.cap)return null;const idx=t.list.length;
 const body=new C.Body({mass:t.mass,material:G.PM.furn,collisionFilterGroup:4,collisionFilterMask:1|2|4|8,allowSleep:true,sleepSpeedLimit:.15,sleepTimeLimit:.5,linearDamping:.05,angularDamping:.15});
 for(const s of shapeFor(t))body.addShape(s.shape,s.off);
 const q=new T.Quaternion().setFromAxisAngle(new V(0,1,0),ry);const c=t.cen.clone().applyQuaternion(q);
 body.position.set(x+c.x,y+c.y+.005,z+c.z);body.quaternion.set(q.x,q.y,q.z,q.w);G.W.addBody(body);body.sleep();
 const f={t,idx,body,home:[x,y,z,ry],extra:!!t.exM,lod:-1,dirty:true,label:t.label,heavy:t.mass>=40};body.furn=f;
 body.addEventListener('collide',ev=>onFurnHit(f,ev));t.list.push(f);furn.push(f);return f}
G.addFurn=addFurn;
function onFurnHit(f,ev){const v=Math.abs(ev.contact.getImpactVelocityAlongNormal());if(v<3)return;const now=performance.now();if(f.lastHit&&now-f.lastHit<140)return;f.lastHit=now;
 const ri=ev.contact.bi===f.body?ev.contact.ri:ev.contact.rj;const p=new V(f.body.position.x+ri.x,f.body.position.y+ri.y,f.body.position.z+ri.z);
 const o=ev.body;const dir=new V(f.body.velocity.x,f.body.velocity.y,f.body.velocity.z);const sp=dir.length();dir.normalize();
 // 二次破壞：被丟出/撞飛的家具撞到結構
 if(o&&o.el&&(f.thrown>0||sp>5)){const power=Math.min(4,f.t.mass*v/55);G.later(()=>G.damageAt(o.el,p,dir,power,'throw',v));}
 if(o&&o.furn&&v>4){o.wakeUp();if(o.furn.extra)G.later(()=>detachExtra(o.furn))}
 if(v>4){G.sfx('chip',p,Math.min(1,v/10),f.t.mass>20?.7:1.2);G.spawnDust(p,3,.15,.3,.5,1.5)}
 if(f.extra&&v>3.5)detachExtra(f)}
function detachExtra(f){if(!f.extra)return;f.extra=false;f.dirty=true;const p=new V(f.body.position.x,f.body.position.y+.4,f.body.position.z);G.sfx('glass',p,.45,1.4);
 // 餐具掉落：玻璃杯與盤子碎成小片
 for(let i=0;i<8;i++){const tri=new Float32Array(9);for(let k=0;k<9;k++)tri[k]=rnd(-.04,.04);G.spawnGlassShard(tri,new V(),new V(.03,.03,.03),new T.Matrix4().makeTranslation(p.x+rnd(-.4,.4),p.y,p.z+rnd(-.3,.3)),new V(rnd(-1.5,1.5),rnd(.5,2),rnd(-1.5,1.5)),0)}}
G.detachExtra=detachExtra;
const _m=new T.Matrix4(),_q=new T.Quaternion(),_p=new V(),_c=new V(),_s=new V(1,1,1);
let chk=0;const _rr=new C.RaycastResult();
// 防懸空：休眠家具定期檢查腳下是否仍有支撐，沒有就喚醒讓它落下
function supportCheck(){if(!furn.length)return;for(let n=0;n<6;n++){chk=(chk+1)%furn.length;const f=furn[chk],b=f.body;if(f.held||b.sleepState!==C.Body.SLEEPING)continue;const hy=(f.t.size?f.t.size.y:1)/2;
 _rr.reset();G.W.raycastClosest(b.position,new C.Vec3(b.position.x,b.position.y-hy-.15,b.position.z),{collisionFilterMask:1|4|8,skipBackfaces:true},_rr);if(!_rr.hasHit||_rr.body===b){b.wakeUp()}}}
G.updateFurn=function(){supportCheck();const cp=G.cam.position;for(const f of furn){const b=f.body,t=f.t;
 const awake=b.sleepState!==C.Body.SLEEPING||f.held;const d=Math.hypot(b.position.x-cp.x,b.position.z-cp.z,b.position.y-cp.y);const lod=t.loM?(f.lod===1?(d>LODD-1.5?1:0):(d>LODD+1.5?1:0)):0; // LOD 遲滯 ±1.5m
 if(!awake&&!f.dirty&&lod===f.lod)continue;f.dirty=false;
 if(b.position.y<-30){b.position.set(f.home[0],f.home[1]+1,f.home[2]);b.velocity.set(0,0,0)}
 const bp=b.interpolatedPosition,bq=b.interpolatedQuaternion;_q.set(bq.x,bq.y,bq.z,bq.w);_c.copy(t.cen).applyQuaternion(_q);_p.set(bp.x-_c.x,bp.y-_c.y,bp.z-_c.z);_m.compose(_p,_q,_s);
 if(lod!==f.lod){const off=lod?t.hi:t.loM;if(off)for(const m of off){m.setMatrixAt(f.idx,ZERO);m.instanceMatrix.needsUpdate=true}f.lod=lod}
 const on=lod?t.loM:t.hi;for(const m of on){m.setMatrixAt(f.idx,_m);m.instanceMatrix.needsUpdate=true}
 if(t.exM){for(const m of t.exM){m.setMatrixAt(f.idx,f.extra&&!lod?_m:ZERO);m.instanceMatrix.needsUpdate=true}}
 if(f.extra){const up=new V(0,1,0).applyQuaternion(_q);if(up.y<.9||Math.hypot(b.velocity.x,b.velocity.z)>2.2)detachExtra(f)}}};
// ---------- static decor that can be dropped (attached to an element) ----------
function deco(obj,attachTo,o={}){const d={obj,mass:o.mass||6,light:o.light||null,dropped:false,el:attachTo};if(G.INTEG){obj.updateMatrixWorld(true);d.h=[];obj.traverse(c=>{if(c.isMesh)d.h.push(...G.SM.add(c.geometry,c.matrixWorld,c.material))})}else{root.add(obj);obj.traverse(c=>{if(c.isMesh){c.castShadow=o.cast!==false;c.receiveShadow=true}})}
 if(attachTo){(attachTo.attached=attachTo.attached||[]).push(d)}decor.push(d);
 if(o.collide){const bb=new T.Box3().setFromObject(obj);const s=bb.getSize(new V()),c=bb.getCenter(new V());d.sbody=G.staticBody([{shape:G.box(s.x,s.y,s.z)}],c,null,{kind:'deco'})}return d}
G.drop=function(d){if(!d||d.dropped)return;d.dropped=true;if(d.h)G.SM.hide(d.h);if(d.light){d.light.intensity=0}/* 不切 visible：燈數改變會觸發全場 shader 重編譯造成卡頓閃爍 */if(d.sbody){G.W.removeBody(d.sbody);d.sbody=null}
 const bb=new T.Box3().setFromObject(d.obj);if(bb.isEmpty()){root.remove(d.obj);return}const c=bb.getCenter(new V()),h=bb.getSize(new V()).multiplyScalar(.5);
 d.obj.updateMatrixWorld(true);const g=new T.Group();g.position.copy(c);root.add(g);const mw=new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z);
 d.obj.traverse(o=>{if(o.isMesh){const m=new T.Mesh(o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(mw,o.matrixWorld)),o.material);m.castShadow=true;g.add(m)}});root.remove(d.obj);
 G.makeChunk(g,h,d.mass,c,null,new V(rnd(-.5,.5),0,rnd(-.5,.5)),{big:false,w:new V(rnd(-2,2),rnd(-2,2),rnd(-2,2))})};
G.dropAttached=e=>{for(const d of (e.attached||[]))G.drop(d)};
G.detachNear=(e,lp)=>{const wp=e.obj.localToWorld(lp.clone());for(const d of (e.attached||[])){if(d.dropped)continue;const c=new T.Box3().setFromObject(d.obj).getCenter(new V());if(c.distanceTo(wp)<1.3)G.drop(d)}};
function place(sc,x,y,z,ry,s=1){sc.position.set(x,y,z);sc.rotation.y=ry;sc.scale.setScalar(s);return sc}
async function inst(glb,bistro,interior=true){const g=await RSTL.glb(glb);if(bistro)RSTL.applyBistro(g.scene,interior);fixMats(g.scene,interior);return g.scene}
function hangTop(sc,ceil){const bb=new T.Box3().setFromObject(sc);sc.position.y+=ceil-bb.max.y}
// ---------- procedural textures ----------
function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
// ---------- build ----------
G.buildFurnish=async function(parent){root=parent;furn.length=0;decor.length=0;for(const k in FT)delete FT[k];
 const M=G.M,B=G.B,FH=G.FH;
 // types
 await ftype('chair','g_chair',{bistro:1,lo:'g_chair_lo',mass:6,shape:'chair',cap:22,label:'餐椅'});
 await ftype('table','g_table',{bistro:1,extra:G.INTEG?null:'g_tableset',mass:22,shape:'table',cap:8,label:'四人桌'});
 await ftype('table2','g_table2',{bistro:1,mass:16,shape:'table',cap:6,label:'雙人桌'});
 await ftype('stool','g_barstool',{bistro:1,lo:'g_barstool_lo',mass:7,cap:8,label:'吧台椅'});
 await ftype('dchair','p_dining_chair_02',{lo:'p_dining_chair_02_lo',mass:7,shape:'chair',cap:14,label:'皮革餐椅'});
 await ftype('rtable','p_round_wooden_table_01',{mass:28,shape:'table',cap:3,label:'圓桌'});
 await ftype('ltable','p_dining_table',{mass:45,shape:'table',cap:1,label:'長桌'});
 if(!G.INTEG)await ftype('cabinet','p_modern_wooden_cabinet',{mass:55,cap:2,label:'矮櫃'});
 if(!G.INTEG)await ftype('stove','p_electric_stove',{mass:60,cap:3,label:'電爐'});
 await ftype('plant','p_potted_plant_02',{mass:14,cap:4,label:'盆栽',interior:false});
 if(!G.INTEG)await ftype('cart','g_barcart',{bistro:1,mass:18,cap:1,label:'餐車'});
 if(!G.INTEG)await ftype('rack','g_coatrack',{bistro:1,mass:8,cap:2,label:'衣帽架'});
 if(!G.INTEG)await ftype('pot','g_flowerpot',{bistro:1,mass:20,cap:2,label:'花盆'});
 await ftype('terrace','p_outdoor_table_chair_set_01',{mass:20,cap:2,label:'戶外桌椅',interior:false});
 // ===== 1F =====
 // bar (Bistro 擷取：吧台、酒櫃、收銀機、啤酒龍頭)
 const bar=await inst('g_bar',true);place(bar,4,0,-3.78,0);if(G.INTEG){const keep=/^(MASTER_Interior_01_(Wood|Brushed_Metal|Paris_Bartrim|Material|Paris_Lantern|Plaster_Red)|Paris_Beertap|Paris_Cashregister|Paris_Cashregister_Buttons|Metal_Chrome1)$/;bar.updateMatrixWorld(true);bar.traverse(o=>{if(o.isMesh&&keep.test(o.material.name||''))G.SM.add(o.geometry,o.matrixWorld,o.material)})}else root.add(bar);bar.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});G.barObj=bar;
 for(const [x,z,w,d,h] of [[4.03,-3.78+.43,6.3,.66,1.15],[4.03,-3.78-1.75,6.4,.55,2.4],[.95,-3.78-.6,.5,1.6,1.15]])G.staticBody([{shape:G.box(w,h,d)}],new V(x,h/2,z),null,{kind:'bar'});
 for(const x of [1.4,2.25,3.05,4.95,5.75,6.6])addFurn('stool',x,0,-2.55,rnd(-.6,.6));
 // dining: 4-seat tables w/ settings & chairs, along front windows / side window
 const T4=[[-6,4.4,0],[2.2,4.4,0],[6.1,4.4,0],[6.3,.3,Math.PI/2],[-5.8,.4,0]];
 for(const [x,z,r] of T4){addFurn('table',x,0,z,r);const ax=new V(Math.cos(r),0,-Math.sin(r)),az=new V(Math.sin(r),0,Math.cos(r));
  for(const [u,v,rr] of [[-.38,.62,Math.PI],[.38,.62,Math.PI],[-.38,-.62,0],[.38,-.62,0]]){const p=new V(x,0,z).addScaledVector(ax,u).addScaledVector(az,v);addFurn('chair',p.x,0,p.z,r+rr+rnd(-.15,.15))}}
 for(const [x,z,r] of [[-2.2,.6,.3],[2.1,.2,-.2]]){addFurn('table2',x,0,z,r);for(const s of [-1,1]){const p=new V(x+Math.sin(r)*s*.62,0,z+Math.cos(r)*s*.62);addFurn('chair',p.x,0,p.z,r+(s>0?Math.PI:0))}}
 addFurn('cart',-1.2,0,-1.1,.4);addFurn('rack',-4.6,0,5.4,0);addFurn('pot',-.6,0,5.2,.3);addFurn('plant',-4.7,0,6.75,0);addFurn('plant',.7,0,6.75,1.3);
 // kitchen x[-4,0] z[-6,-2]
 addFurn('stove',-3.4,0,-5.45,0);addFurn('stove',-2.85,0,-5.45,0);
 if(!G.INTEG){const kit=new T.Group();root.add(kit);
 const steel=M.steelBrushed;
 const fridge=new T.Group();fridge.add(G.mesh(G.boxGeo(.8,2,.72,.8),steel,0,1,0));fridge.add(G.mesh(G.boxGeo(.03,.8,.03,1),M.aluLight,.3,1.35,.37));fridge.add(G.mesh(G.boxGeo(.78,.01,.01,1),M.dark,0,1.05,.365));
 const prep=new T.Group();prep.add(G.mesh(G.boxGeo(1.6,.05,.75,.8),steel,0,.9,0));prep.add(G.mesh(G.boxGeo(1.5,.03,.65,.8),steel,0,.25,0));for(const [x,z] of [[-.75,-.33],[.75,-.33],[-.75,.33],[.75,.33]])prep.add(G.mesh(new T.CylinderGeometry(.02,.02,.9,8),steel,x,.45,z));
 const hood=new T.Group();hood.add(G.mesh(G.boxGeo(1.4,.35,.75,.8),steel,0,0,0));hood.add(G.mesh(G.boxGeo(.35,.9,.35,.8),steel,0,.6,-.15));
 place(hood,-3.1,2.25,-5.45,0);deco(hood,G.wallByName('後1F-2'),{mass:25});
 // fridge/prep as dynamic simple bodies
 G.addBoxProp(fridge,-.55,0,-5.4,0,.8,2,.72,90,'冰箱');G.addBoxProp(prep,-2.2,0,-3.9,0,1.6,.92,.75,40,'不鏽鋼備料台');
 const wine=await inst('p_wine_bottles_01',false);place(wine,-1.5,.93,-3.9,0);G.attachTo&&0;root.add(wine);}
 // wall decor 1F: radiators/paintings/wall lights on left wall interior (x=-8 → face +x)
 const lw=['左1F-2','左1F-3'];
 if(!G.INTEG)for(const [z,wn] of [[0,lw[0]],[3.8,lw[1]]]){const r=await inst('g_radiator',true);place(r,-7.74,.12,z,Math.PI/2);deco(r,G.wallByName(wn),{mass:30})}
 for(const [z,wn] of [[-.8,lw[0]],[2.2,lw[1]],[4.6,lw[1]]]){const l=await inst('g_walllight',true);place(l,-7.8,2.0,z,Math.PI/2);deco(l,G.wallByName(wn),{mass:3})}
 {const p=await inst('g_paintD',true);place(p,-7.83,1.55,1.4,Math.PI/2);deco(p,G.wallByName(lw[0]),{mass:4});const p2=await inst('g_paintB',true);place(p2,-7.83,1.6,-.3+4.4,Math.PI/2);deco(p2,G.wallByName(lw[1]),{mass:3})}
 // ceiling items 1F (attached to 2F floor slab cells)
 const cell=(L,x,z)=>B.slab[L][Math.min(3,Math.max(0,Math.floor((x+8)/4)))][Math.min(2,Math.max(0,Math.floor((z+6)/4)))];
 for(const [x,z] of [[-6,4.4],[2.2,4.4],[6.1,4.4],[-5.8,.4]]){const l=await inst('g_ceillight',true);place(l,x,0,z,0);hangTop(l,FH-.3);deco(l,cell(0,x,z),{mass:5})}
 for(const [x,z] of [[-2,2.4],[2,2.2]]){const f=await inst('g_fan',true);place(f,x,0,z,0);hangTop(f,FH-.3);deco(f,cell(0,x,z),{mass:8})}
 // lights (室內暖光 vs 室外日光)
 const lights=[[-3,2.5,2.4,0xffc985,1.25,12,cell(0,-3,2.4)],[-2,6.1,1,0xffd29a,1.35,11,cell(1,-2,1)],[4,2.6,-1.4,0xffb870,1.1,10,cell(0,4,-1.4)],[4.5,6.1,3,0xffd29a,1.2,10,cell(1,4.5,3)],
  [2.4,2.5,3.2,0xffc985,1.0,9,cell(0,2.4,3.2)],[-2,2.6,-4,0xe8f0ff,.9,6,null],[4,6.1,-4,0xffc070,1.1,7,cell(1,4,-4)]];
 G.lights=[];if(!G.INTEG)for(const [x,y,z,c,i,d,el] of lights){if(G.low&&G.lights.length>=4)break;const L=new T.PointLight(c,i,d,1.6);L.position.set(x,y,z);root.add(L);G.lights.push(L);if(el)(el.attached=el.attached||[]).push({obj:new T.Group(),light:L,dropped:false,mass:1})}
 // ===== 2F =====
 const y2=FH;
 // private room x[0,8] z[-6,-2]
 addFurn('ltable',4,y2,-4,0);for(const [x,z,r] of [[3.3,-4.85,0],[4.7,-4.85,0],[3.3,-3.15,Math.PI],[4.7,-3.15,Math.PI],[2.55,-4,Math.PI/2],[5.45,-4,-Math.PI/2]])addFurn('dchair',x,y2,z,r);
 addFurn('cabinet',4,y2,-5.55,0);{if(!G.INTEG){const w=await inst('p_wine_bottles_01',false);place(w,3.5,y2+.69,-5.6,0);root.add(w)}const lp=await inst('p_modern_ceiling_lamp_01',false);place(lp,4,0,-4,0);hangTop(lp,2*FH-.3);deco(lp,cell(1,4,-4),{mass:4})}
 // dining hall
 for(const [x,z] of [[-1.8,.8],[2.6,1.4]]){addFurn('rtable',x,y2,z,rnd(0,1));for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;addFurn('dchair',x+Math.sin(a)*.95,y2,z+Math.cos(a)*.95,a+Math.PI)}
  const h=await inst('p_hanging_industrial_lamp',false);place(h,x,0,z,0);hangTop(h,2*FH-.3);deco(h,cell(1,x,z),{mass:4})}
 for(const [x,z] of [[-6,4.6],[6.2,4.6]]){addFurn('table2',x,y2,z,0);for(const s of [-1,1])addFurn('chair',x,y2,z+s*.62,s>0?Math.PI:0)}
 addFurn('cabinet',-1.5,y2,5.6,Math.PI);addFurn('plant',-7.4,y2,5.3,0);addFurn('rack',-3.1,y2,-1.1,0);addFurn('pot',6.8,y2,-1.1,0);
 for(const [z,wn] of [[0,'左2F-2'],[3.6,'左2F-3']]){const l=await inst('g_walllight',true);place(l,-7.8,y2+2.0,z,Math.PI/2);deco(l,G.wallByName(wn),{mass:3})}
 {const p=await inst('g_paintB',true);place(p,-7.83,y2+1.5,1.8,Math.PI/2);deco(p,G.wallByName('左2F-2'),{mass:3})}
 // ===== exterior: terrace, wall lamps, sign, awnings =====
 addFurn('terrace',2.2,0,7.9,Math.PI/2);addFurn('terrace',6.2,0,7.9,Math.PI/2+.2);
 for(const i of (G.INTEG?[2,4]:[1,2,3,4])){const l=await inst('p_industrial_wall_lamp',false);place(l,G.GX[i],2.45,6.24,0);deco(l,G.B.col[0][i][3],{mass:3})}
 for(const j of (G.INTEG?[]:[1,2])){const l=await inst('p_industrial_wall_lamp',false);place(l,8.24,2.45,G.GZ[j],Math.PI/2);deco(l,G.B.col[0][4][j],{mass:3})}
 buildSign();buildAwnings();await buildRoof();buildStreet();
 if(G.INTEG)for(const k in FT){const t=FT[k];for(const m of [...t.hi,...(t.loM||[]),...(t.exM||[])]){m.count=t.list.length;m.visible=t.list.length>0}}
 G.SM.build(root);G.WM.build(root);G.GM.build(root,{cast:false});
};
G.addBoxProp=function(obj,x,y,z,ry,w,h,d,mass,label){if(G.INTEG){obj.position.set(x,y,z);obj.rotation.y=ry;G.addStatic(obj);return null}obj.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}});
 const t={name:label,parts:[],bb:null,cen:new V(0,h/2,0),size:new V(w,h,d),mass,list:[],hi:[],label};
 const body=new C.Body({mass,material:G.PM.furn,collisionFilterGroup:4,collisionFilterMask:1|2|4|8,allowSleep:true,sleepSpeedLimit:.15,sleepTimeLimit:.5});body.addShape(new C.Box(new C.Vec3(w/2,h/2,d/2)));
 body.position.set(x,y+h/2+.005,z);body.quaternion.setFromAxisAngle(new C.Vec3(0,1,0),ry);G.W.addBody(body);body.sleep();root.add(obj);
 const f={t,idx:0,body,obj,home:[x,y,z,ry],label,heavy:mass>=40,custom:true};body.furn=f;body.addEventListener('collide',ev=>onFurnHit(f,ev));furn.push(f);return f};
// custom-object furniture sync (non instanced)
const _q2=new T.Quaternion();G.updateCustom=function(){for(const f of furn){if(!f.custom)continue;const b=f.body;if(b.sleepState===C.Body.SLEEPING&&!f.held&&f.synced)continue;f.synced=true;
 const bp=b.interpolatedPosition,bq=b.interpolatedQuaternion;_q2.set(bq.x,bq.y,bq.z,bq.w);const c=f.t.cen.clone().applyQuaternion(_q2);f.obj.position.set(bp.x-c.x,bp.y-c.y,bp.z-c.z);f.obj.quaternion.copy(_q2)}};
function buildSign(){const M=G.M;const tex=canvasTex(1024,180,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1f3a32');g.addColorStop(1,'#14271f');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle='#c9a45a';x.lineWidth=6;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#e8cf8a';x.font='bold 92px Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BISTRO  都市小館',w/2,h/2+4)});
 const m=new T.MeshStandardMaterial({map:tex,roughness:.5,metalness:.2,emissive:0x221a08,emissiveMap:tex,emissiveIntensity:.6});
 const s=G.mesh(G.boxGeo(3.4,.6,.08,1),[M.alu,M.alu,M.alu,M.alu,m,M.alu],-2,3.25,6.28);if(!G.INTEG)root.add(s);deco(s,G.B.bx[0][1][3],{mass:20});
 // blade sign at corner
 const tb=canvasTex(256,512,(x,w,h)=>{x.fillStyle='#14271f';x.fillRect(0,0,w,h);x.fillStyle='#e8cf8a';x.font='bold 70px serif';x.textAlign='center';for(const [i,c] of [...'小館'].entries())x.fillText(c,w/2,170+i*170)});
 const bm=new T.MeshStandardMaterial({map:tb,roughness:.5,emissive:0x221a08,emissiveMap:tb,emissiveIntensity:.6});const b=G.mesh(G.boxGeo(.08,1.4,.6,1),[bm,bm,M.alu,M.alu,M.alu,M.alu],8.55,5.0,6.55);if(!G.INTEG)root.add(b);deco(b,G.B.col[1][4][3],{mass:10})}
function buildAwnings(){const tex=canvasTex(512,256,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#e9e2d0':'#7a2a24';x.fillRect(i*w/16,0,w/16,h)}x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,h*.82,w,h*.18)});
 const m=new T.MeshStandardMaterial({map:tex,roughness:.85,side:T.DoubleSide});
 const mk=(cx,cz,ry,beam)=>{const g=new T.Group();g.position.set(cx,2.78,cz);g.rotation.y=ry;const p=new T.Mesh(new T.PlaneGeometry(3.3,1.25),m);p.rotation.x=-1.15;p.position.set(0,-.26,.55);const v=new T.Mesh(new T.PlaneGeometry(3.3,.22),m);v.position.set(0,-.62,1.1);g.add(p,v);
  for(const s of [-1,1]){const arm=new T.Mesh(new T.CylinderGeometry(.012,.012,1.25,6),G.M.alu);arm.rotation.x=-1.15+Math.PI/2;arm.position.set(s*1.6,-.26,.55);g.add(arm)}deco(g,beam,{mass:8,cast:true})};
 mk(-6,6.25,0,G.B.bx[0][0][3]);mk(2,6.25,0,G.B.bx[0][2][3]);mk(6,6.25,0,G.B.bx[0][3][3]);mk(8.25,0,Math.PI/2,G.B.bz[0][4][1]);mk(8.25,4,Math.PI/2,G.B.bz[0][4][2])}
async function buildRoof(){const M=G.M,y=2*G.FH;
 const louver=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#b9bcbc';x.fillRect(0,0,w,h);for(let i=0;i<h;i+=8){const g=x.createLinearGradient(0,i,0,i+8);g.addColorStop(0,'#6d7172');g.addColorStop(.5,'#d8dada');g.addColorStop(1,'#8d9192');x.fillStyle=g;x.fillRect(0,i,w,7)}});
 const grill=canvasTex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#2a2c2d';x.lineWidth=5;for(let r=20;r<124;r+=16){x.beginPath();x.arc(128,128,r,0,7);x.stroke()}for(let a=0;a<12;a++){x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a/12*6.283)*124,128+Math.sin(a/12*6.283)*124);x.stroke()}x.lineWidth=8;x.beginPath();x.arc(128,128,124,0,7);x.stroke()});
 const galv=new T.MeshStandardMaterial({color:0xd5d8d8,roughness:.45,metalness:.75,map:louver});const galvP=new T.MeshStandardMaterial({color:0xc8cccc,roughness:.4,metalness:.8});galvP.map=RSTL.tex('MASTER_Interior_01_Brushed_Metal_c.jpg',{srgb:1});
 const grillM=new T.MeshStandardMaterial({map:grill,transparent:true,alphaTest:.4,metalness:.6,roughness:.5,side:T.DoubleSide});const fanM=new T.MeshStandardMaterial({color:0x202224,roughness:.6});
 const ac=(x,z,ry)=>{const g=new T.Group();g.add(G.mesh(G.boxGeo(1.0,.85,.5,.5),[galv,galv,galvP,galvP,galv,galv],0,.48,0));
  const gr=new T.Mesh(new T.CircleGeometry(.3,24),grillM);gr.position.set(.0,.48,.255);g.add(gr);const fan=new T.Mesh(new T.CylinderGeometry(.27,.27,.02,3),fanM);fan.rotation.x=Math.PI/2;fan.position.set(0,.48,.2);g.add(fan);
  for(const s of [-1,1])g.add(G.mesh(G.boxGeo(.08,.05,.5,1),M.dark,s*.4,.025,0));g.add(G.mesh(new T.CylinderGeometry(.018,.018,.6,6),M.aluLight,-.42,.3,-.32));
  G.addBoxProp(g,x,y,z,ry,1.0,.9,.5,85,'冷氣室外機')};
 ac(1.5,-4.8,0);ac(2.8,-4.8,0);ac(4.1,-4.8,0);ac(6.8,1.0,-Math.PI/2);
 // 大型空調箱 AHU + 風管
 const ahu=new T.Group();ahu.add(G.mesh(G.boxGeo(2.6,1.3,1.2,.6),[galvP,galvP,galvP,galvP,galv,galv],0,.7,0));ahu.add(G.mesh(G.boxGeo(2.7,.1,1.3,.6),M.dark,0,.05,0));
 for(const s of [-.7,.7]){const gr=new T.Mesh(new T.CircleGeometry(.42,24),grillM);gr.rotation.x=-Math.PI/2;gr.position.set(s,1.36,0);ahu.add(gr)}
 G.addBoxProp(ahu,-1.5,y,2.5,0,2.6,1.35,1.2,380,'空調箱');
 const duct=new T.Group();duct.add(G.mesh(G.boxGeo(.6,.45,2.2,.6),galvP,0,.22,0));duct.add(G.mesh(G.boxGeo(.6,.6,.6,.6),galvP,0,.3,1.1));place(duct,-1.5,y,.6,0);deco(duct,G.B.slab[1][1][1],{mass:30,collide:true});
 // 屋頂排水溝/欄杆細節：管線
 const pipe=G.mesh(new T.CylinderGeometry(.05,.05,10,8),M.aluLight,3,y+.12,-5.3);pipe.rotation.z=Math.PI/2;deco(pipe,G.B.slab[1][2][0],{mass:10})}
function buildStreet(){const M=G.M;if(G.INTEG){G.groundBody=new C.Body({mass:0,material:G.PM.static,collisionFilterGroup:1,collisionFilterMask:2|4|8});G.groundBody.addShape(new C.Plane());G.groundBody.quaternion.setFromEuler(-Math.PI/2,0,0);G.groundBody.position.set(0,.01,0);G.groundBody.el={kind:'ground'};G.W.addBody(G.groundBody);
  const fl=G.mesh(G.planeGeo(16,12,1.6),M.tile,0,.024,0,0,false,true);fl.rotation.x=-Math.PI/2;G.addStatic(fl);return}const set=(m,r)=>{for(const k of ['map','normalMap'])if(m[k]){m[k]=m[k].clone();m[k].needsUpdate=true;m[k].repeat.set(r[0],r[1])}return m};
 // sidewalk around (top y=0), street at -0.15
 const sw=G.mesh(G.boxGeo(23,.3,19.5,2.2),M.walk,.25,-.15,.25,0,false,true);G.addStatic(sw);
 G.staticBody([{shape:G.box(23,.3,19.5)}],new V(.25,-.15,.25),null,{kind:'ground'});
 const st=G.mesh(G.planeGeo(120,120,5),M.asphalt,0,-.15,0,0,false,true);st.rotation.x=-Math.PI/2;G.addStatic(st);
 G.groundBody=new C.Body({mass:0,material:G.PM.static,collisionFilterGroup:1,collisionFilterMask:2|4|8});G.groundBody.addShape(new C.Plane());G.groundBody.quaternion.setFromEuler(-Math.PI/2,0,0);G.groundBody.position.set(0,-.15,0);G.groundBody.el={kind:'ground'};G.W.addBody(G.groundBody);
 // interior floor finish
 const fl=G.mesh(G.planeGeo(16,12,1.6),M.tile,0,.006,0,0,false,true);fl.rotation.x=-Math.PI/2;G.addStatic(fl);
 // curb
 G.addStatic(G.mesh(G.boxGeo(23,.2,.25,1),M.granite,.25,-.07,10.0));G.addStatic(G.mesh(G.boxGeo(.25,.2,19.5,1),M.granite,11.75,-.07,.25)); /* 路緣石頂 +3cm，不與人行道頂面共面 */
 // lane markings
 const lane=canvasTex(512,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(240,240,230,.9)';for(let i=0;i<w;i+=128)x.fillRect(i,24,70,14)});lane.wrapS=T.RepeatWrapping;lane.repeat.set(12,1);
 const lm=new T.MeshStandardMaterial({map:lane,transparent:true,roughness:.8,depthWrite:false});const l1=G.mesh(new T.PlaneGeometry(100,.5),lm,0,-.145,13.6,0,false);l1.rotation.x=-Math.PI/2;root.add(l1);
 const l2=l1.clone();l2.rotation.z=Math.PI/2;l2.position.set(16,-.145,0);root.add(l2);
 const zebra=canvasTex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(240,240,232,.92)';for(let i=0;i<w;i+=42)x.fillRect(i,0,24,h)});const zm=new T.MeshStandardMaterial({map:zebra,transparent:true,roughness:.8,depthWrite:false});
 const z1=G.mesh(new T.PlaneGeometry(4,7),zm,13.8,-.144,12.6,0,false);z1.rotation.x=-Math.PI/2;root.add(z1);
 // neighbouring buildings (背景建築：有窗格貼圖，不可破壞)
 const nb=(x,z,w,h,d,m,r)=>{const b=G.mesh(G.boxGeo(w,h,d,r[0]===3?5:6),m,x,h/2-.15,z,0,true,true);G.addStatic(b);G.staticBody([{shape:G.box(w,h,d)}],b.position,null,{kind:'ground'})};
 nb(-19,-1,14,15,16,M.neighbor2,[3,3]);nb(.5,-17.5,24,19,15,M.neighbor,[4,4]);nb(-8,26,22,16,16,M.neighbor,[4,3]);nb(16,26,22,22,16,M.neighbor2,[4,4]);nb(29,2,16,14,30,M.neighbor,[5,3]);nb(-34,22,20,12,30,M.neighbor2,[3,2]);
 // alley dumpster-ish crates (static)
}
G.wallByName=n=>G.els.find(e=>e.kind==='wall'&&e.name===n)||null;
})();

