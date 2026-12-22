
{
/* ===== 程式產生的 Mixamo 骨架動作（不需要下載動作檔） =====
 * Poses are rotations in the character's bind (T-pose) frame, degrees [x,y,z] applied Z→Y→X.
 * Character faces +Z, its left is +X. Right-side values are mirrored from the left unless given.
 * Conventions (bind frame): arm lower = z (L −, R +); arm swing fwd = x −; elbow bend fwd = y (L −, R +);
 * thigh fwd = x −; knee bend = x +; spine lean fwd = x +; twist = y.
 */
const MIXANIM=(()=>{
const D=Math.PI/180;
const B={hips:'Hips',sp:'Spine',sp1:'Spine1',sp2:'Spine2',neck:'Neck',head:'Head',
  shL:'LeftShoulder',armL:'LeftArm',foreL:'LeftForeArm',handL:'LeftHand',shR:'RightShoulder',armR:'RightArm',foreR:'RightForeArm',handR:'RightHand',
  upL:'LeftUpLeg',legL:'LeftLeg',footL:'LeftFoot',upR:'RightUpLeg',legR:'RightLeg',footR:'RightFoot'};
const FING=['Index','Middle','Ring','Pinky'];
const mir=v=>[v[0],-v[1],-v[2]];
// expand a pose: L-keys auto-mirror to R unless the R key is given; 'fist' curls fingers
function full(p){const o={};for(const k in p)o[k]=p[k];
  for(const k in p){if(k.endsWith('L')){const r=k.slice(0,-1)+'R';if(!(r in p))o[r]=mir(p[k])}}
  return o}
const ARMDOWN=-72;
const relax={armL:[0,0,ARMDOWN],foreL:[0,-14,0],handL:[0,0,-6],upL:[0,0,1.5],legL:[2,0,0],sp:[2,0,0],fist:.25};
const guard={hips:[0,0,0,-.05],sp:[6,8,0],sp1:[4,6,0],sp2:[2,4,0],neck:[-4,-8,0],head:[-4,-6,0],
  armL:[-42,-10,-60],foreL:[0,-118,0],handL:[0,0,-10],armR:[-38,10,64],foreR:[0,122,0],handR:[0,0,10],
  upL:[-20,-6,4],legL:[30,0,0],footL:[-10,0,0],upR:[10,10,-5],legR:[24,0,0],footR:[-12,0,0],fist:1};
function lerpPose(a,b,t){const o={};const ks=new Set([...Object.keys(a),...Object.keys(b)]);for(const k of ks){const x=a[k],y=b[k];
  if(typeof x==='number'||typeof y==='number'){o[k]=(x||0)+((y||0)-(x||0))*t;continue}
  const u=x||[0,0,0,0],v=y||[0,0,0,0];o[k]=u.map((n,i)=>n+((v[i]||0)-n)*t);if(v.length>u.length)o[k].push(...v.slice(u.length))}return o}
function add(a,b){const o=Object.assign({},a);for(const k in b){if(typeof b[k]==='number'){o[k]=(o[k]||0)+b[k];continue}const u=o[k]||[0,0,0,0];o[k]=b[k].map((n,i)=>n+(u[i]||0));if(u.length>b[k].length)o[k].push(...u.slice(b[k].length))}return o}
const cyc=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
// ---- clip definitions: [ [time, pose], ... ] ----
const LIB={
 Idle:{dur:2.4,loop:1,keys:cyc(8,t=>{const s=Math.sin(t*2*Math.PI);return[t*2.4,add(guard,{sp2:[s*1.6,0,0],neck:[-s,0,0],armL:[s*2,0,0],armR:[s*2,0,0],hips:[0,0,0,s*.012]})]})},
 Run:{dur:.72,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*2*Math.PI),c=Math.cos(t*2*Math.PI),b=Math.abs(Math.sin(t*2*Math.PI));
  return[t*.72,{hips:[0,a*6,0,-.02+b*.05],sp:[12,-a*7,0],sp1:[3,-a*4,0],neck:[-8,a*5,0],head:[-4,a*4,0],
   upL:[-a*38-8,0,3],legL:[Math.max(0,c)*70+12,0,0],footL:[a*12-6,0,0],upR:[a*38-8,0,-3],legR:[Math.max(0,-c)*70+12,0,0],footR:[-a*12-6,0,0],
   armL:[a*42,0,-74],foreL:[0,-92,0],armR:[-a*42,0,74],foreR:[0,92,0],fist:.8}]})},
 Walk:{dur:1.1,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*2*Math.PI),c=Math.cos(t*2*Math.PI),b=Math.abs(Math.sin(t*2*Math.PI));
  return[t*1.1,{hips:[0,a*4,0,b*.02],sp:[3,-a*3,0],neck:[-2,a*2,0],
   upL:[-a*24,0,2],legL:[Math.max(0,c)*42+4,0,0],footL:[a*8,0,0],upR:[a*24,0,-2],legR:[Math.max(0,-c)*42+4,0,0],footR:[-a*8,0,0],
   armL:[a*20,0,ARMDOWN],foreL:[0,-18-Math.max(0,a)*12,0],armR:[-a*20,0,-ARMDOWN],foreR:[0,18+Math.max(0,-a)*12,0],fist:.25}]})},
 Stand:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*2*Math.PI);return[t*3,add(relax,{sp2:[s*1.2,0,0],head:[0,s*4,0]})]})},
 Panic:{dur:.6,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*2*Math.PI),c=Math.cos(t*2*Math.PI),b=Math.abs(Math.sin(t*2*Math.PI));
  return[t*.6,{hips:[0,a*6,0,b*.05],sp:[16,-a*6,0],neck:[-14,0,0],head:[-6,a*10,0],
   upL:[-a*40-6,0,3],legL:[Math.max(0,c)*72+12,0,0],upR:[a*40-6,0,-3],legR:[Math.max(0,-c)*72+12,0,0],
   armL:[-60+a*16,-30,-40],foreL:[0,-120,0],armR:[-60-a*16,30,40],foreR:[0,120,0],fist:.4}]})},
 Cower:{dur:1.2,loop:1,keys:cyc(4,t=>{const s=Math.sin(t*2*Math.PI);return[t*1.2,{hips:[0,0,0,-.38],sp:[34+s*2,0,0],sp1:[12,0,0],neck:[18,0,0],head:[10,0,0],
   upL:[-82,-8,8],legL:[120,0,0],footL:[-24,0,0],upR:[-82,8,-8],legR:[120,0,0],footR:[-24,0,0],
   armL:[-80,-40,-30],foreL:[0,-140,0],armR:[-80,40,30],foreR:[0,140,0],fist:.6}]})},
 Jump:{dur:.66,loop:1,keys:[[0,add(guard,{upL:[-40,0,4],legL:[70,0,0],upR:[-10,0,-4],legR:[60,0,0],armL:[-30,0,-30],armR:[-30,0,30],foreL:[0,-60,0],foreR:[0,60,0]})],
  [.33,add(guard,{upL:[-55,0,4],legL:[90,0,0],upR:[-20,0,-4],legR:[80,0,0],armL:[-36,0,-24],armR:[-36,0,24],foreL:[0,-50,0],foreR:[0,50,0]})],
  [.66,add(guard,{upL:[-40,0,4],legL:[70,0,0],upR:[-10,0,-4],legR:[60,0,0],armL:[-30,0,-30],armR:[-30,0,30],foreL:[0,-60,0],foreR:[0,60,0]})]]},
 // right cross
 Attack1:{dur:.53,loop:0,keys:[[0,guard],[.07,add(guard,{sp:[0,-6,0]})],[.15,add(guard,{sp:[4,28,0],sp1:[2,14,0],armR:[-50,-6,10],foreR:[0,-112,0],upR:[0,6,0],footR:[0,0,0]})],[.3,add(guard,{sp:[4,24,0],sp1:[2,12,0],armR:[-46,-6,12],foreR:[0,-104,0]})],[.53,guard]]},
 // left straight
 Attack2:{dur:.53,loop:0,keys:[[0,guard],[.08,add(guard,{sp:[0,10,0]})],[.16,add(guard,{sp:[4,-26,0],sp1:[2,-12,0],armL:[-50,6,-12],foreL:[0,108,0],upL:[-6,0,0]})],[.3,add(guard,{sp:[4,-22,0],sp1:[2,-10,0],armL:[-46,6,-10],foreL:[0,100,0]})],[.53,guard]]},
 // right front kick
 Attack3:{dur:.53,loop:0,keys:[[0,guard],[.1,add(guard,{upR:[-70,0,0],legR:[90,0,0],sp:[-6,0,0]})],[.2,add(guard,{upR:[-96,0,0],legR:[4,0,0],footR:[30,0,0],sp:[-14,0,0],upL:[10,0,0],legL:[10,0,0]})],[.34,add(guard,{upR:[-80,0,0],legR:[40,0,0],sp:[-10,0,0]})],[.53,guard]]},
 Guard:{dur:.53,loop:1,keys:[[0,add(guard,{armL:[-6,-10,-10],foreL:[0,-20,0],armR:[-4,10,8],foreR:[0,26,0],sp:[8,0,0],neck:[8,0,0]})],[.53,add(guard,{armL:[-6,-10,-10],foreL:[0,-20,0],armR:[-4,10,8],foreR:[0,26,0],sp:[8,0,0],neck:[8,0,0]})]]},
 Channel:{dur:.83,loop:1,keys:cyc(4,t=>{const s=Math.sin(t*2*Math.PI);return[t*.83,{hips:[0,0,0,-.04],sp:[-8,0,0],neck:[-14,0,0],head:[-10,0,0],
  armL:[-70+s*4,-10,-30],foreL:[0,-10,0],handL:[0,0,20],armR:[-70-s*4,10,30],foreR:[0,10,0],handR:[0,0,-20],upL:[-6,0,6],legL:[10,0,0],upR:[-6,0,-6],legR:[10,0,0],fist:0}]})},
 Limp:{dur:1,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*2*Math.PI),c=Math.cos(t*2*Math.PI),b=Math.abs(a);
  return[t*1,{hips:[0,a*5,a*6,-.03+b*.03],sp:[14,-a*4,a*5],neck:[-10,0,0],
   upL:[-a*30-6,0,3],legL:[Math.max(0,c)*55+10,0,0],upR:[a*14-4,0,-3],legR:[8,0,0],footR:[4,0,0],
   armL:[-30,-40,-50],foreL:[0,-110,0],armR:[-a*16,0,70],foreR:[0,30,0],fist:.4}]})},
 Crawl:{dur:1.6,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*2*Math.PI),b=Math.cos(t*2*Math.PI);return[t*1.6,{neck:[-30,a*6,0],head:[-18,0,0],sp:[-6,a*4,0],
   armL:[a*28,0,78+a*12],foreL:[0,-35-Math.max(0,a)*30,0],armR:[-a*28,0,-(78-a*12)],foreR:[0,35+Math.max(0,-a)*30,0],
   upL:[-a*18-6,0,10],legL:[28+Math.max(0,b)*35,0,0],upR:[a*18-6,0,-10],legR:[28+Math.max(0,-b)*35,0,0],fist:.5}]})},
 Down:{dur:1,loop:1,keys:[[0,{hips:[0,0,0,0],sp:[0,0,0],armL:[0,0,-40],armR:[0,0,40],upL:[0,0,8],upR:[0,0,-8],legL:[8,0,0],legR:[14,0,0],fist:.3}],[1,{hips:[0,0,0,0],sp:[0,0,0],armL:[0,0,-40],armR:[0,0,40],upL:[0,0,8],upR:[0,0,-8],legL:[8,0,0],legR:[14,0,0],fist:.3}]]}
};
function boneMap(root){const m={};root.traverse(o=>{if(!o.isBone)return;const n=o.name.replace(/^mixamorig\d*[:_]?/,'');if(!m[n])m[n]=o});return m}
function build(root){
  const bones=boneMap(root);if(!bones.Hips)return[];
  root.updateMatrixWorld(true);
  const info={};const rootQ=new T.Quaternion();root.getWorldQuaternion(rootQ);const rootInv=rootQ.clone().invert();
  for(const n in bones){const b=bones[n];const pw=new T.Quaternion();if(b.parent)b.parent.getWorldQuaternion(pw);pw.premultiply(rootInv);
    info[n]={b,bind:b.quaternion.clone(),pw,pwi:pw.clone().invert(),pos:b.position.clone()}}
  const hipsH=Math.abs(info.Hips.pos.y)||1;
  // size of the whole character in hips-local units, for vertical offsets given in metres of a 1.8 m figure
  const box=new T.Box3().setFromObject(root),hgt=box.getSize(new T.Vector3()).y||1;const sc=new T.Vector3();info.Hips.b.parent.getWorldScale(sc);const unit=1/(1.8*(sc.y||1))*hgt/ (hgt||1);
  const e=new T.Euler(),q=new T.Quaternion(),tmp=new T.Quaternion();
  function local(n,deg){const I=info[n];e.set(deg[0]*D,deg[1]*D,deg[2]*D,'XYZ');q.setFromEuler(e);
    tmp.copy(I.pwi).multiply(q).multiply(I.pw).multiply(I.bind);return tmp}
  const clips=[];
  const hipsY0=info.Hips.pos.y;const hipsScale=(()=>{const w=new T.Vector3();info.Hips.b.getWorldPosition(w);const r=new T.Vector3();root.getWorldPosition(r);const hw=Math.max(.001,w.y-r.y);return hipsY0/hw})(); // local units per world unit
  const bh=box.getSize(new T.Vector3()).y;const perMetre=hipsScale*bh/1.8;
  for(const name in LIB){const L=LIB[name];const tracks=[];const series={};
    for(const [t,p0] of L.keys){const p=full(p0);
      for(const k in B){const bn=B[k];if(!info[bn])continue;const v=p[k];const deg=v?[v[0],v[1],v[2]]:[0,0,0];
        // bones not mentioned stay at bind
        const lq=local(bn,deg);(series[bn]=series[bn]||{t:[],v:[]}).t.push(t);series[bn].v.push(lq.x,lq.y,lq.z,lq.w)}
      const f=p.fist||0;
      for(const side of['Left','Right'])for(const fg of FING)for(let j=1;j<=3;j++){const bn=side+'Hand'+fg+j;if(!info[bn])continue;
        const ang=f*(j===1?62:j===2?80:55);const lq=local(bn,side==='Left'?[0,0,-ang]:[0,0,ang]);(series[bn]=series[bn]||{t:[],v:[]}).t.push(t);series[bn].v.push(lq.x,lq.y,lq.z,lq.w)}
      const hy=(p.hips&&p.hips[3])||0;(series.__hp=series.__hp||{t:[],v:[]}).t.push(t);series.__hp.v.push(info.Hips.pos.x,hipsY0+hy*perMetre,info.Hips.pos.z)}
    for(const bn in series){if(bn==='__hp')continue;tracks.push(new T.QuaternionKeyframeTrack(info[bn].b.name+'.quaternion',series[bn].t,series[bn].v))}
    tracks.push(new T.VectorKeyframeTrack(info.Hips.b.name+'.position',series.__hp.t,series.__hp.v));
    const clip=new T.AnimationClip(name,L.dur,tracks);clip.userData={loop:!!L.loop};clips.push(clip)}
  return clips}
return {build,LIB};
})();
/* ===== [LIFE-A] 生活動作（坐、用餐、打電腦、服務生、櫃檯、講電話…）：加進 MIXANIM.LIB，由 MIXANIM.build 一起產生 =====
 * Same conventions as MIXANIM. Seated clips drop the pelvis by LIFE_SIT_DROP (m of a 1.8 m figure) so that, with thighs level and
 * knees at 90 deg, the buttocks rest on a seat LIFE_SEAT high (for 1.8 m); updRealCivs then fine-tunes per figure height. */
const LIFE_SIT_DROP=.42,LIFE_SEAT=.48;
(()=>{const L=MIXANIM.LIB;
 const add=(a,b)=>{const o=Object.assign({},a);for(const k in b){if(typeof b[k]==='number'){o[k]=(o[k]||0)+b[k];continue}const u=o[k]||[0,0,0,0];o[k]=b[k].map((n,i)=>n+(u[i]||0));if(u.length>b[k].length)o[k].push(...u.slice(b[k].length))}return o};
 const ov=(a,b)=>Object.assign({},a,b);
 const cyc=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
 const TAU=Math.PI*2;
 // seated base: thighs level, shins vertical, back upright, hands resting on the thighs
 const SIT={hips:[0,0,0,-LIFE_SIT_DROP],sp:[-2,0,0],sp1:[0,0,0],neck:[2,0,0],
  upL:[-86,0,6],legL:[86,0,0],footL:[2,0,0],upR:[-86,0,-6],legR:[86,0,0],footR:[2,0,0],
  armL:[-22,0,-78],foreL:[0,-50,0],handL:[0,0,-4],fist:.3};
 const STAND={armL:[0,0,-72],foreL:[0,-14,0],handL:[0,0,-6],upL:[0,0,1.5],legL:[2,0,0],sp:[2,0,0],fist:.25};
 Object.assign(L,{
  Sit:{dur:4,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);return[t*4,ov(SIT,{sp2:[s*1.2,0,0],head:[0,s*6,0]})]})},
  // forearms on the desk, fingers tapping, head a little down
  SitType:{dur:1.2,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*TAU*3),b=Math.sin(t*TAU*4+1.3),s=Math.sin(t*TAU);
   return[t*1.2,ov(SIT,{sp:[8,0,0],sp1:[3,0,0],neck:[10,s*2,0],head:[6,s*3,0],
    armL:[-30,6,-76],foreL:[0,-58+a*3,0],handL:[a*6,0,4],armR:[-30,-6,76],foreR:[0,58+b*3,0],handR:[b*6,0,-4],fist:.15})]})},
  // phone held in front of the chest with both hands, head bowed (waiting)
  SitPhone:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);
   return[t*3,ov(SIT,{sp:[6,0,0],neck:[22,0,0],head:[14,s*3,0],
    armL:[-26,-16,-74],foreL:[0,-104,0],handL:[0,0,10],armR:[-28,16,74],foreR:[0,108,0],handR:[0,0,-14],fist:.2})]})},
  // eating: left hand on the table, right hand table -> mouth -> table
  SitEat:{dur:3.2,loop:1,keys:[0,.18,.32,.45,.62,1].map(u=>{const lift=u<.18?0:u<.32?(u-.18)/.14:u<.45?1:u<.62?1-(u-.45)/.17:0;
   return[u*3.2,ov(SIT,{sp:[10-lift*3,0,0],neck:[12-lift*10,0,0],head:[6-lift*4,0,0],
    armL:[-30,6,-76],foreL:[0,-56,0],handL:[0,0,4],
    armR:[-30-lift*24,-6+lift*14,76-lift*16],foreR:[0,58+lift*84,0],handR:[lift*-20,0,-4],fist:.45})]})},
  // seated chat: hands on the table, the right hand gestures now and then, head turns to the partner
  SitTalk:{dur:4,loop:1,keys:cyc(8,t=>{const g=Math.max(0,Math.sin(t*TAU)),w=Math.sin(t*TAU*3);
   return[t*4,ov(SIT,{sp:[6,0,0],neck:[4,10*Math.sin(t*TAU),0],head:[2,6*Math.sin(t*TAU),0],
    armL:[-30,6,-76],foreL:[0,-56,0],armR:[-30-g*10,-6+g*10,76-g*10],foreR:[0,58+g*36+w*g*8,0],handR:[0,w*g*14,-4-g*20],fist:.2})]})},
  // waiter walking with a tray on the left hand (forearm level, palm up); right arm swings
  Serve:{dur:1.1,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*TAU),c=Math.cos(t*TAU),b=Math.abs(Math.sin(t*TAU));
   return[t*1.1,{hips:[0,a*3,0,b*.02],sp:[1,-a*2,0],neck:[-2,a*2,0],
    upL:[-a*22,0,2],legL:[Math.max(0,c)*40+4,0,0],footL:[a*8,0,0],upR:[a*22,0,-2],legR:[Math.max(0,-c)*40+4,0,0],footR:[-a*8,0,0],
    armL:[-26,8,-70],foreL:[0,-92,0],handL:[-80,0,0],armR:[-a*18,0,72],foreR:[0,18+Math.max(0,-a)*10,0],fist:.15}]})},
  // standing still with the tray (taking an order / serving at a table)
  ServeIdle:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);
   return[t*3,ov(STAND,{sp:[6,0,0],neck:[10,s*6,0],armL:[-26,8,-70],foreL:[0,-92,0],handL:[-80,0,0],armR:[-30,-10,66],foreR:[0,70+s*10,0],fist:.15})]})},
  // behind a counter: lean in, hands working on the counter top
  Counter:{dur:2.4,loop:1,keys:cyc(8,t=>{const a=Math.sin(t*TAU*2),b=Math.sin(t*TAU*3+1),s=Math.sin(t*TAU);
   return[t*2.4,ov(STAND,{sp:[12,s*4,0],sp1:[4,0,0],neck:[10,s*6,0],head:[6,0,0],
    armL:[-30,-12,-74],foreL:[0,-58+a*6,0],handL:[0,0,6],armR:[-30,12,74],foreR:[0,58+b*6,0],handR:[0,0,-6],fist:.2})]})},
  // standing talk with hand gestures
  Talk:{dur:3.6,loop:1,keys:cyc(8,t=>{const g=Math.max(0,Math.sin(t*TAU)),h=Math.max(0,-Math.sin(t*TAU)),w=Math.sin(t*TAU*3);
   return[t*3.6,ov(STAND,{sp:[2,6*Math.sin(t*TAU),0],neck:[0,8*Math.sin(t*TAU),0],
    armR:[-30-g*18,-10,64-g*14],foreR:[0,40+g*50+w*g*10,0],handR:[0,w*g*16,-g*24],armL:[-20-h*16,8,-66+h*12],foreL:[0,-30-h*46,0],handL:[0,0,h*20]})]})},
  // sitting on the ground (park lawn): legs forward, leaning back on the hands
  SitGround:{dur:4,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);return[t*4,{hips:[0,0,0,-.84],sp:[-14,0,0],sp1:[-4,0,0],neck:[10,s*8,0],head:[6,s*5,0],
   upL:[-84,-6,10],legL:[14,0,0],footL:[-20,0,0],upR:[-80,6,-12],legR:[30,0,0],footR:[-20,0,0],armL:[34,-10,-74],foreL:[0,-8,0],handL:[0,0,40],armR:[34,10,74],foreR:[0,8,0],handR:[0,0,-40],fist:.1}]})},
  // phone at the right ear, left arm across the waist
  Phone:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);
   return[t*3,ov(STAND,{neck:[4,s*10,-4],head:[2,s*6,-6],armR:[-20,-60,30],foreR:[0,150,0],handR:[0,0,-30],armL:[-24,30,-66],foreL:[0,-96,0],fist:.3})]})}
 })})();
/* ===== [LIFE-A] end ===== */
/* ===== [ANIM-MOCAP] 動捕動作重定向（ACCAD CC BY 3.0 / Quaternius CC0，資料在 anim_bin.js 的 window.ANIM_BIN） =====
 * 來源骨架所有骨頭的靜止旋轉都是單位四元數（T-pose、Y 上、面向 +Z），因此每格的 local 旋轉 q 就是「相對綁定姿勢、在 root 座標系」的旋轉，
 * 與 MIXANIM 的慣例相同：target local = pw⁻¹ · Cp⁻¹ · q · Cb · pw · bind（pw=父骨在 root 系的綁定世界旋轉，C=骨向對齊：把角色綁定骨向轉到來源 T-pose 骨向）。
 * 以骨名（去掉 mixamorig/mixamorig1..12 前綴）綁定，不用 UUID，所以同一範本 clone 出來的市民可共用片段。
 * 包裝 MIXANIM.build：先產生原本的程式動作，再用同名動捕片段覆蓋；缺資料或失敗時保留程式動作。 */
const ANIMX=(()=>{const T=THREE;
 const BIN=window.ANIM_BIN;const stat={ok:[],fail:[],roots:0,ms:0};
 const clean=n=>n.toLowerCase().replace(/.*mixamorig[0-9_:]*/,'').replace(/[^a-z0-9]/g,'');
 const i16=s=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return new Int16Array(u.buffer)};
 let dec=null;
 function decode(){if(dec)return dec;dec=[];if(!BIN)return dec;
  for(const c of BIN.clips){try{dec.push({c,q:i16(c.q),y:i16(c.y),xz:c.xz?i16(c.xz):null})}catch(e){stat.fail.push(c.n+': decode')}}
  return dec}
 const _q=new T.Quaternion(),_q2=new T.Quaternion(),_v=new T.Vector3(),_v2=new T.Vector3(),PRONE=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2);
 function info(root){
  const bones={};root.traverse(o=>{if(o.isBone){const k=clean(o.name);if(!bones[k])bones[k]=o}});if(!bones.hips)return null;
  root.updateMatrixWorld(true);const rq=new T.Quaternion();root.getWorldQuaternion(rq);const ri=rq.clone().invert();
  const rmi=new T.Matrix4().copy(root.matrixWorld).invert();
  const I={};for(const k in bones){const b=bones[k];const g=new T.Quaternion();b.getWorldQuaternion(g);g.premultiply(ri);
   const pw=new T.Quaternion();if(b.parent)b.parent.getWorldQuaternion(pw);pw.premultiply(ri);
   const wp=new T.Vector3();b.getWorldPosition(wp);wp.applyMatrix4(rmi);I[k]={b,g,pw,bind:b.quaternion.clone(),pos:b.position.clone(),wp,C:new T.Quaternion()}}
  // bone-direction alignment (target bind → source T-pose), limited to 40° so odd rigs fall back to plain bind
  let al=0;for(const k in I){const s=BIN.rest[k];if(!s)continue;const ch=childOf(k);if(!ch||!I[ch]||I[ch].b.parent!==I[k].b)continue;
   _v.copy(I[ch].wp).sub(I[k].wp);if(_v.lengthSq()<1e-10)continue;_v.normalize();_v2.set(s[0],s[1],s[2]).normalize();
   const C=new T.Quaternion().setFromUnitVectors(_v,_v2);if(2*Math.acos(Math.min(1,Math.abs(C.w)))<40*Math.PI/180){I[k].C.copy(C);al++}}
  const toes=['lefttoebase','righttoebase'].filter(k=>I[k]).map(k=>I[k].wp.y);const toeY=toes.length?Math.min(...toes):0;
  const hipH=Math.max(1e-4,I.hips.wp.y-toeY);
  const pm=new T.Matrix4();if(I.hips.b.parent){pm.copy(rmi).multiply(I.hips.b.parent.matrixWorld)}const pmi=pm.clone().invert();
  return {bones,I,toeY,hipH,pmi,al,root}}
 const CH={spine:'spine1',spine1:'spine2',spine2:'neck',neck:'head',leftshoulder:'leftarm',leftarm:'leftforearm',leftforearm:'lefthand',lefthand:'lefthandmiddle1',
  rightshoulder:'rightarm',rightarm:'rightforearm',rightforearm:'righthand',righthand:'righthandmiddle1',leftupleg:'leftleg',leftleg:'leftfoot',leftfoot:'lefttoebase',rightupleg:'rightleg',rightleg:'rightfoot',rightfoot:'righttoebase'};
 const childOf=k=>CH[k]||(/hand[a-z]+[12]$/.test(k)?k.slice(0,-1)+(+k.slice(-1)+1):null);
 function clipFor(X,D,kind){const c=D.c,F=c.f,I=X.I;if(c.use&&kind&&c.use.indexOf(kind[0])<0)return null;
  const times=new Float32Array(F);for(let i=0;i<F;i++)times[i]=c.d*i/(F-1);
  const tracks=[];let off=0;const kS=X.hipH/(BIN.hipY-BIN.toeY);   // root units per source metre (hip-height ratio)
  const prone=c.frame==='prone';
  for(let bi=0;bi<c.b.length;bi++){const name=c.b[bi],n=c.k[bi],T0=I[name];const vals=new Float32Array(n*4);
   if(T0){const par=T0.b.parent,pk=par&&par.isBone?clean(par.name):null,Cp=pk&&I[pk]?I[pk].C:null;
    const L=T0.pw.clone().invert();if(Cp)L.multiply(Cp.clone().invert());const R=T0.C.clone().multiply(T0.pw).multiply(T0.bind);
    for(let j=0;j<n;j++){const o=off+j*4;_q.set(D.q[o]/32767,D.q[o+1]/32767,D.q[o+2]/32767,D.q[o+3]/32767).normalize();
     if(prone&&name==='hips')_q.premultiply(PRONE);
     _q2.copy(L).multiply(_q).multiply(R);vals[j*4]=_q2.x;vals[j*4+1]=_q2.y;vals[j*4+2]=_q2.z;vals[j*4+3]=_q2.w}
    tracks.push(new T.QuaternionKeyframeTrack(T0.b.name+'.quaternion',n===1?[0]:times,vals))}
   off+=n*4}
  // hips translation: source metres → target root units (scaled by hip height), then into the hips' parent space
  const hv=new Float32Array(F*3),H=I.hips;
  for(let i=0;i<F;i++){const sx=D.xz?D.xz[i*2]/1000:0,sy=D.y[i]/1000,sz=D.xz?D.xz[i*2+1]/1000:0;
   if(prone){const lift=(c.lift||.31);_v.set(H.wp.x+sx*kS,X.toeY+(1.0+sz)*kS,H.wp.z-(sy-lift)*kS)}
   else _v.set(H.wp.x+sx*kS,X.toeY+(sy-BIN.toeY)*kS,H.wp.z+sz*kS);
   _v.applyMatrix4(X.pmi);hv[i*3]=_v.x;hv[i*3+1]=_v.y;hv[i*3+2]=_v.z}
  tracks.push(new T.VectorKeyframeTrack(H.b.name+'.position',times,hv));
  const clip=new T.AnimationClip(c.n,c.d,tracks);
  clip.userData={loop:!!c.loop,once:!!c.once,mocap:true,src:c.src,v:c.v||0,hipH:X.hipH,ground:c.g||null};
  return clip}
 // per-character ground check: sample the clip on this rig and lift/lower the pelvis so the lowest toe/heel matches the bind contact
 function ground(X,clip){if(clip.userData.ground!=='feet')return 0;const I=X.I,root=X.root;const ft=['lefttoebase','righttoebase','leftfoot','rightfoot'].filter(k=>I[k]);if(ft.length<4)return 0;
  const save=[];for(const k in I){const b=I[k].b;save.push([b,b.position.clone(),b.quaternion.clone()])}
  const mixer=new T.AnimationMixer(root),a=mixer.clipAction(clip);a.play();const rmi=new T.Matrix4().copy(root.matrixWorld).invert();let lo=1e9;
  const rest={};for(const k of ft)rest[k]=I[k].wp.y;
  for(let s=0;s<=12;s++){mixer.setTime(clip.duration*s/12);root.updateMatrixWorld(true);
   for(const k of ft){I[k].b.getWorldPosition(_v);_v.applyMatrix4(rmi);lo=Math.min(lo,_v.y-rest[k])}}
  a.stop();mixer.uncacheRoot(root);for(const [b,p,q] of save){b.position.copy(p);b.quaternion.copy(q)}root.updateMatrixWorld(true);
  if(!(Math.abs(lo)<X.hipH*.25))return 0;
  const tr=clip.tracks[clip.tracks.length-1];_v.set(0,-lo,0);_v2.set(0,0,0);_v.applyMatrix4(X.pmi);_v2.applyMatrix4(X.pmi);_v.sub(_v2);
  for(let i=0;i<tr.values.length;i+=3){tr.values[i]+=_v.x;tr.values[i+1]+=_v.y;tr.values[i+2]+=_v.z}
  return lo}
 function build(root,kind){const t0=performance.now();const out=[];if(!BIN)return out;const X=info(root);if(!X){stat.fail.push('no hips');return out}stat.roots++;
  for(const D of decode()){try{const c=clipFor(X,D,kind);if(!c)continue;const lo=ground(X,c);c.userData.groundFix=lo;out.push(c);if(stat.ok.indexOf(D.c.n)<0)stat.ok.push(D.c.n)}catch(e){stat.fail.push(D.c.n+': '+e.message)}}
  stat.ms+=performance.now()-t0;stat.align=X.al;return out}
 // three.js: one-shot clips play once and hold their last frame (KO, knock-down, attacks)
 const oca=T.AnimationMixer.prototype.clipAction;
 T.AnimationMixer.prototype.clipAction=function(clip,root,bm){const a=oca.call(this,clip,root,bm);const c=a&&(a._clip||(typeof clip==='object'?clip:null));
  if(a&&c&&c.userData&&c.userData.mocap&&c.userData.once&&!a._ax){a._ax=1;a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true}return a};
 if(typeof MIXANIM!=='undefined'){const ob=MIXANIM.build;
  MIXANIM.build=function(root,kind){const base=ob(root);let mc=[];try{mc=build(root,kind)}catch(e){console.warn('ANIMX',e);stat.fail.push('build: '+e.message)}
   const by={};for(const c of mc)by[c.name]=c;const res=base.map(c=>by[c.name]||c);for(const c of mc)if(!base.some(b=>b.name===c.name))res.push(c);return res}}
 /* ---- fighters: map game state → clip key (state machine unchanged; this only reads it) ---- */
 const FADE={Attack1:.05,Attack2:.05,Attack3:.05,Hook:.05,Hit:.05,Hit2:.05,Knock:.06,Dodge:.06,JumpUp:.07,Jump:.14,Land:.06,Guard:.1,KO:.12,GetUp:.2,Channel:.15};
 function fighterKey(v,f,dt,baseKey){const A=v.actions,S=v.ax||(v.ax={air:0,prevG:true,prevStun:0,stun0:0,hitN:0,land:0,dodge:0,getup:0,last:null,hipK:0});
  const has=k=>!!(A[k]&&A[k]._clip.userData.mocap);
  const g=f.onGround,sp=Math.hypot(f.vx||0,f.vz||0),mvI=Math.hypot(f.inp.x,f.inp.z)>.15;
  if(f.stun>0&&S.prevStun<=0){S.stun0=f.stun;S.hitN++;S.getup=0}
  const stunEnd=f.stun<=0&&S.prevStun>0;S.prevStun=f.stun;
  if(stunEnd&&S.last==='Knock'&&g&&has('GetUp'))S.getup=A.GetUp._clip.duration;
  if(g&&!S.prevG&&S.air>.3&&f.stun<=0)S.land=.22;
  S.air=g?0:S.air+dt;S.prevG=g;S.land-=dt;S.getup-=dt;S.dodge-=dt;if(f.dashT>0&&S.dodge<.0)S.dodge=.4;
  const busy=f.swing>0||f.guard||f.chan||mvI||sp>1.2;
  let k;
  if(f.hp<=0&&has('KO'))k='KO';
  else if(f.chan)k='Channel';
  else if(f.stun>0)k=(S.stun0>=.6||!g)&&has('Knock')?'Knock':(S.hitN%2&&has('Hit2')?'Hit2':'Hit');
  else if(f.guard)k='Guard';
  else if(f.swing>0)k=f.swingK===2&&f.team==='v'&&has('Hook')?'Hook':'Attack'+(f.swingK+1);
  else if(S.getup>0&&!busy)k='GetUp';
  else if((f.dashT>0||S.dodge>0)&&has('Dodge'))k='Dodge';
  else if(!g)k=S.air<.32&&has('JumpUp')?'JumpUp':'Jump';
  else if(S.land>0&&!mvI&&sp<1.2)k='Land';
  else if(mvI||sp>.6)k=sp<2.6&&has('Walk')?'Walk':sp>9&&has('Sprint')?'Sprint':has('FRun')?'FRun':'Run';
  else k='Idle';
  if(!A[k])k=baseKey;S.last=k;return k}
 function fighterFade(v,k){return FADE[k]||.18}
 function fighterSpeed(v,f,action,k){const c=action._clip;if(!c.userData.mocap)return false;
  if(k==='Run'||k==='FRun'||k==='Sprint'||k==='Walk'){const S=v.ax;if(!S.hipK){const m=v.holder.children[0];const s=new T.Vector3();m.getWorldScale(s);S.hipK=Math.max(.2,c.userData.hipH*s.y/(BIN.hipY-BIN.toeY))}
   const sp=Math.hypot(f.vx||0,f.vz||0),nat=(c.userData.v||1)*S.hipK;action.timeScale=Math.max(.45,Math.min(2.2,(f.dashT>0?22:sp)/nat))}
  else action.timeScale=1;return true}
 return {build,fighterKey,fighterFade,fighterSpeed,stat,info,clean}
})();
window.__animx=ANIMX;
/* ===== [ANIM-MOCAP] end ===== */

const $=id=>document.getElementById(id);
const T=THREE,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[(Math.random()*a.length)|0];
const ROADS=[-50,50],EDGE=147,EXIT=152,ROUND_T=240;
const CIV_N=[45,25,10];

/* ---------- renderer / scene ---------- */
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;
$('game').appendChild(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color(0x2b1f40);
scene.fog=new T.Fog(0x2b1f40,90,260);
const cam=new T.PerspectiveCamera(55,1,.15,500);
let rotated=false;
function resize(){
  rotated=innerHeight>innerWidth;
  const w=rotated?innerHeight:innerWidth,h=rotated?innerWidth:innerHeight;
  renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
scene.add(new T.HemisphereLight(0xffd9b0,0x3a2a55,.8));
const sun=new T.DirectionalLight(0xffa868,.95);
sun.position.set(-80,120,60);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-160,right:160,top:160,bottom:-160,far:400});
scene.add(sun);

/* 3x3 city: centre plaza, 4 commercial blocks (N/S/E/W), 4 residential corners */
const CELLS=[];for(const cx of[-100,0,100])for(const cz of[-100,0,100])CELLS.push({cx,cz,type:cx===0&&cz===0?'plaza':(cx===0||cz===0)?'office':'home'});
{
  const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d'),s=2048/300,p=v=>(v+150)*s;
  g.fillStyle='#2a2631';g.fillRect(0,0,2048,2048);
  for(const k of CELLS){g.fillStyle=k.type==='plaza'?'#5b5060':k.type==='office'?'#46404f':'#4a4a44';g.fillRect(p(k.cx-42),p(k.cz-42),84*s,84*s);
    if(k.type==='office'){g.fillStyle='#34303c';for(const o of[-14,14]){g.fillRect(p(k.cx+o-3),p(k.cz-42),6*s,84*s);g.fillRect(p(k.cx-42),p(k.cz+o-3),84*s,6*s)}}}
  g.strokeStyle='#d8c58a';g.lineWidth=4;g.setLineDash([24,24]);
  for(const r of ROADS){g.beginPath();g.moveTo(p(r),0);g.lineTo(p(r),2048);g.stroke();g.beginPath();g.moveTo(0,p(r));g.lineTo(2048,p(r));g.stroke()}
  const tex=new T.CanvasTexture(c);tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
  const gr=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshLambertMaterial({map:tex}));
  gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;scene.add(gr);
}
const facade=(()=>{const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');
  g.fillStyle='#ffffff';g.fillRect(0,0,64,64);
  for(let x=0;x<4;x++)for(let y=0;y<4;y++){g.fillStyle=Math.random()<.45?'#ffd98a':'#3d3650';g.fillRect(4+x*16,4+y*16,9,10)}
  return c})();

/* ---------- city ---------- */
let blds=[],parks=[];
const tints=[0x9a8fb4,0x7f97b8,0xb09f8a,0x8caa9e,0xab8a9f,0xa5a0a8],homeT=[0xc9a27e,0xb7c4a0,0xd1b3a8,0xa8b8c9];
const treeGeo=new T.ConeGeometry(2.2,6,8),trunkGeo=new T.CylinderGeometry(.3,.4,2,6),treeM=new T.MeshLambertMaterial({color:0x3f7a4a}),trunkM=new T.MeshLambertMaterial({color:0x5a4030});
function addBld(x,z,w,d,h,color,razable){
  const tex=new T.CanvasTexture(facade);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(Math.max(1,Math.round(w/12)),Math.max(.25,(h-1)/12));
  const mat=new T.MeshLambertMaterial({color,map:tex});
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;scene.add(m);
  const b={m,mat,x,z,w,d,h,hp:h*25,max:h*25,dead:false,frame:false,razable,ts:1,flash:0,unstable:false,uT:0,ring:null};blds.push(b);initPillars(b);
  b.col=addCol({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:0,y1:h,kind:'bld',ref:b});
}
function buildCity(){
  for(const f of falls)scene.remove(f.wm);falls=[];
  for(const b of blds){scene.remove(b.m);if(b.ring)scene.remove(b.ring);for(const r of b.rub||[])scene.remove(r)}for(const p of parks)scene.remove(p);
  for(const k of cores)for(const m of k.ms)scene.remove(m);
  blds=[];parks=[];cols=[];cores=[];flowDirty=true;
  makeCore(0,20,1);makeCore(0,-20,-1);
  const offices=CELLS.filter(k=>k.type==='office').sort(()=>Math.random()-.5),sky=new Set(offices.slice(0,2));
  for(const k of CELLS){
    if(k.type==='office')for(const ox of[-28,0,28])for(const oz of[-28,0,28]){
      const tall=sky.has(k)&&ox===0&&oz===0,w=22-rnd(0,2),d=22-rnd(0,2),h=tall?Math.round(rnd(13,16))*3+1:Math.round(rnd(6,8))*3+1;
      addBld(k.cx+ox,k.cz+oz,w,d,h,pick(tints),!tall&&Math.random()<.45);
    }
    if(k.type==='home')tpeHomeCell(k);   // P1.6 TPE: Taipei-style residential corner (see tpeHomeCell)
  }
}
/* ---------- P1.6 TPE: residential corners as Taipei 住商混合 blocks ----------
   Same 3x3 lot grid as before (one lot stays a pocket park, ~12% stay open lots). Lots are packed to the block: street faces end
   at the arcade line (cell-local 35.7 + 3.2 m arcade = 38.9, just inside the 39 m sidewalk edge), alley faces leave 8-10 m lanes
   at cell-local +-14 (street nodes added there, like the office blocks). 4-7 floors (h = 3*floors + 1). ~35% of the lots are two
   buildings with a 2 m fire lane (防火巷) between them that opens to the street. b.tpe = {kind:'apt', arc:[faces with an arcade]}
   (faces 0..3 = +z,-z,+x,-x, the shop-band order); the arcade itself is built in the Art layer (TPE). Math.random only. */
const TPE_ARC=3.2,TPE_EDGE=38.9;
function tpeHomeCell(k){
  const park=[pick([-28,0,28]),pick([-28,0,28])];
  for(const ox of[-28,0,28])for(const oz of[-28,0,28]){
    if(ox===park[0]&&oz===park[1]){for(let i=0;i<5;i++){const t=new T.Group(),a=new T.Mesh(treeGeo,treeM),b=new T.Mesh(trunkGeo,trunkM);a.position.y=5;b.position.y=1;t.add(a,b);t.position.set(k.cx+ox+rnd(-7,7),0,k.cz+oz+rnd(-7,7));scene.add(t);parks.push(t)}continue}
    if(Math.random()<.12)continue;
    const ext=o=>o<0?[-(TPE_EDGE-TPE_ARC),-18-rnd(0,1)]:o>0?[18+rnd(0,1),TPE_EDGE-TPE_ARC]:[-10+rnd(0,1),10-rnd(0,1)];
    const[xa,xb]=ext(ox),[za,zb]=ext(oz),arc=[];if(oz>0)arc.push(0);if(oz<0)arc.push(1);if(ox>0)arc.push(2);if(ox<0)arc.push(3);
    const put=(x0,x1,z0,z1,a)=>{const h=Math.round(rnd(3.6,7.4))*3+1;addBld(k.cx+(x0+x1)/2,k.cz+(z0+z1)/2,x1-x0,z1-z0,h,pick(homeT),Math.random()<.4);blds[blds.length-1].tpe={kind:'apt',arc:a}};
    if(Math.random()<.35){
      // fire lane perpendicular to the street face (corner / inner lots: random axis)
      const cutX=(arc.includes(0)||arc.includes(1))&&!(arc.includes(2)||arc.includes(3))?true:(arc.includes(2)||arc.includes(3))&&!(arc.includes(0)||arc.includes(1))?false:Math.random()<.5;
      if(cutX){const m=(xa+xb)/2+rnd(-1.5,1.5);put(xa,m-1,za,zb,arc.filter(f=>f!==2));put(m+1,xb,za,zb,arc.filter(f=>f!==3))}
      else{const m=(za+zb)/2+rnd(-1.5,1.5);put(xa,xb,za,m-1,arc.filter(f=>f!==0));put(xa,xb,m+1,zb,arc.filter(f=>f!==1))}
    }else put(xa,xb,za,zb,arc);
  }
}
function boxDist(b,x,z){const dx=Math.max(Math.abs(x-b.x)-b.w/2,0),dz=Math.max(Math.abs(z-b.z)-b.d/2,0);return Math.hypot(dx,dz)}
const top=b=>b.h*b.m.scale.y;
const solid=b=>!b.dead;
/* ---------- unified box colliders ---------- */
let cols=[],cores=[];
const HITTABLE=new Set(['bld','glass','rail','pillar','ebox']);
function addCol(o){cols.push(o);return o}
function rampH(c,x,z){const u=c.ramp.axis==='x'?(x-c.x0)/(c.x1-c.x0):(z-c.z0)/(c.z1-c.z0);return c.y0+(c.y1-c.y0)*(c.ramp.dir>0?u:1-u)}
function groundAt(x,z,y){let g=0,gc=null;for(const c of cols){if(c.off||x<c.x0||x>c.x1||z<c.z0||z>c.z1)continue;const t=c.ramp?rampH(c,x,z):c.y1;if(t<=y+.6&&t>g){g=t;gc=c}}return[g,gc]}
function ceilAt(x,z,y){let cl=1e9;for(const c of cols){if(c.off||c.ramp||x<c.x0||x>c.x1||z<c.z0||z>c.z1)continue;if(c.y0>=y+1.2&&c.y0<cl)cl=c.y0}return cl}
function pushOut(p,r,y,f){let hit=null;
  for(const c of cols){if((c.off&&!(f===null&&c.kind==='edoor'))||c.ramp)continue;if(c.y1<=y+.6||c.y0>=y+1.8)continue;
    const ox=Math.min(p.x+r-c.x0,c.x1-p.x+r),oz=Math.min(p.z+r-c.z0,c.z1-p.z+r);
    if(ox>0&&oz>0){
      if(f&&(c.kind==='glass'||c.kind==='rail')&&(f.kb.length()>8||f.dashT>0)){breakCol(c,f);continue}
      if(ox<oz)p.x+=(p.x<(c.x0+c.x1)/2)?-ox:ox;else p.z+=(p.z<(c.z0+c.z1)/2)?-oz:oz;hit=c}}
  return hit}
function collide(p,r){pushOut(p,r,0,null)}
const inFoot=(k,x,z,m=0)=>x>k.x0-m&&x<k.x1+m&&z>k.z0-m&&z<k.z1+m;
const coreAt=(x,z)=>cores.find(k=>!k.ruined&&inFoot(k,x,z));
const LM=(c,e=0)=>new T.MeshLambertMaterial({color:c,emissive:e});
const CM={wall:LM(0x8d8697),slab:LM(0x77727f),glass:new T.MeshLambertMaterial({color:0x9fd3ff,transparent:true,opacity:.3,depthWrite:false}),
  pillar:LM(0xc2bacb),stair:LM(0x8a8494),desk:LM(0x6a5442),rail:LM(0xd8d8e0),car:LM(0xc8bf9a),ebox:LM(0xff4040,0x600000),rubble:LM(0x5a5360),heli:new T.MeshBasicMaterial({color:0xffe08a,side:T.DoubleSide})};
const glassGeo=new T.BoxGeometry(.35,.35,.08),glassShardM=new T.MeshBasicMaterial({color:0xcfeeff});
function makeCore(cx,cz,s){
  const k={cx,cz,s,ms:[],cs:[],elevOK:true,ehp:150,carY:0,falling:false,pillars:0,cracked:false,ruinPending:false,ruined:false};
  const X=(a,b)=>[Math.min(cx+s*a,cx+s*b),Math.max(cx+s*a,cx+s*b)],Z=(a,b)=>[Math.min(cz+s*a,cz+s*b),Math.max(cz+s*a,cz+s*b)];
  k.W=(lx,lz,y=0)=>({x:cx+s*lx,z:cz+s*lz,y});
  [k.x0,k.x1]=X(-16,16);[k.z0,k.z1]=Z(-12,12);
  k.doorIn=k.W(10,9.5);k.doorOut=k.W(10,14.5);k.roof=k.W(4,2,18);
  const box=(lx0,lx1,y0,y1,lz0,lz1,kind,mat,extra)=>{
    const[x0,x1]=X(lx0,lx1),[z0,z1]=Z(lz0,lz1);
    const m=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.castShadow=kind!=='glass';m.receiveShadow=true;scene.add(m);k.ms.push(m);
    const c=addCol({x0,x1,y0,y1,z0,z1,kind,m,core:k,...extra});k.cs.push(c);return c};
  const ramp=(lx0,lx1,lz0,lz1,ya,yb,axis,ldir)=>{
    const[x0,x1]=X(lx0,lx1),[z0,z1]=Z(lz0,lz1),dir=ldir*s,len=axis==='x'?x1-x0:z1-z0,rise=yb-ya;
    const m=new T.Mesh(new T.BoxGeometry(axis==='x'?Math.hypot(len,rise):x1-x0,.3,axis==='z'?Math.hypot(len,rise):z1-z0),CM.stair);
    m.position.set((x0+x1)/2,(ya+yb)/2-.15,(z0+z1)/2);const ang=Math.atan2(rise,len)*dir;if(axis==='x')m.rotation.z=ang;else m.rotation.x=-ang;
    m.castShadow=m.receiveShadow=true;scene.add(m);k.ms.push(m);
    const c=addCol({x0,x1,z0,z1,y0:ya,y1:yb,kind:'ramp',ramp:{axis,dir},core:k,m});k.cs.push(c);return c};
  // solid north & west walls (unbreakable)
  box(-16,16,0,18,-12,-11.6,'wall',CM.wall);box(-16,-15.6,0,18,-11.6,12,'wall',CM.wall);
  // glass curtain walls east & south, per floor; gaps = 1F entrance (S) and 2F balcony door (E)
  for(const[y0,y1,fl]of[[0,9,1],[9,18,2]]){
    for(const z of[-11.6,-8,-4,0,4,8]){if(fl===2&&z===8)continue;box(15.6,16,y0,y1,z,z===8?11.6:z+(z===-11.6?3.6:4),'glass',CM.glass)}
    for(const x of[-15.6,-12,-8,-4,0,4,8,12]){if(fl===1&&x===8)continue;box(x,x===-15.6?-12:x+4,y0,y1,11.6,12,'glass',CM.glass)}
  }
  // floor slabs as 4 m tiles (holes: shaft, stairwell, 2F atrium, roof skylight over atrium)
  const shaftT=(x,z)=>x>=-4&&x<4&&z<-8,stairT=(x,z)=>x<-8&&z>=4;
  const tiles=(y,skip)=>{for(let x=-16;x<16;x+=4)for(let z=-12;z<12;z+=4){if(skip(x,z))continue;const c=box(x,x+4,y-.4,y,z,z+4,'slab',CM.slab);c.tile=y}};
  tiles(9,(x,z)=>shaftT(x,z)||stairT(x,z)||(x>=8&&z>=-4&&z<8));
  tiles(18,(x,z)=>shaftT(x,z)||stairT(x,z)||(x===8&&z===-4));
  box(-16,-14.5,8.6,9,4,12,'slab',CM.slab);box(-16,-14.5,17.6,18,4,12,'slab',CM.slab);
  // 1F lobby: 4 load-bearing pillars + service desk
  for(const[px,pz]of[[-6,-4],[6,-4],[-6,3],[6,3]])box(px-.7,px+.7,0,8.6,pz-.7,pz+.7,'pillar',CM.pillar,{hp:400});
  box(-3,3,0,1.1,0,2,'desk',CM.desk);
  // 2F office desks (west side)
  for(const[dx,dz]of[[-11,-7],[-6,-7],[-11,-2],[-6,-2]])box(dx-1.5,dx+1.5,9,9.9,dz-.8,dz+.8,'desk',CM.desk);
  // elevator shaft (north centre) + machine room roof
  box(-3,-2.6,0,21.4,-11.6,-7,'wall',CM.wall);box(2.6,3,0,21.4,-11.6,-7,'wall',CM.wall);box(-3,3,21,21.4,-11.6,-7,'wall',CM.wall);
  k.car=box(-2.4,2.4,-.3,0,-11.4,-7.2,'car',CM.car);k.carC=k.W(0,-9.3);
  k.eb=[box(3,3.8,.8,1.8,-7.6,-6.8,'ebox',CM.ebox),box(3,3.8,18.8,19.8,-7.6,-6.8,'ebox',CM.ebox)];
  // zig-zag stairwell (south-west), indestructible
  ramp(-15.6,-9.5,8,11.6,0,4.5,'x',1);box(-9.5,-7,4.1,4.5,4,11.6,'landing',CM.stair);ramp(-15.6,-9.5,4,8,4.5,9,'x',-1);
  ramp(-15.6,-9.5,8,11.6,9,13.5,'x',1);box(-9.5,-7,13.1,13.5,4,11.6,'landing',CM.stair);ramp(-15.6,-9.5,4,8,13.5,18,'x',-1);
  // exterior fire escape from 2F balcony
  box(16,19.5,8.6,9,6,12,'slab',CM.slab);ramp(16,19.5,-10,6,0,9,'z',1);
  // roof: low breakable railing + heliport mark
  for(let a=-16;a<16;a+=4){box(a,a+4,18,19.2,-12,-11.7,'rail',CM.rail);box(a,a+4,18,19.2,11.7,12,'rail',CM.rail)}
  for(let a=-12;a<12;a+=4){box(-16,-15.7,18,19.2,a,a+4,'rail',CM.rail);box(15.7,16,18,19.2,a,a+4,'rail',CM.rail)}
  const h=new T.Mesh(new T.RingGeometry(3,3.5,40),CM.heli);h.rotation.x=-Math.PI/2;h.position.set(k.roof.x,18.03,k.roof.z);scene.add(h);k.ms.push(h);
  liftInit(k);cores.push(k);return k;
}
function breakCol(c,by){
  if(c.off)return;c.off=true;c.m.visible=false;flowDirty=true;
  const n=c.kind==='glass'?14:6;
  for(let i=0;i<n;i++){const m=new T.Mesh(glassGeo,c.kind==='glass'?glassShardM:CM.rail);m.position.set(rnd(c.x0,c.x1),rnd(c.y0,c.y1),rnd(c.z0,c.z1));scene.add(m);
    fx.push({m,t:0,dur:1.6,kind:'deb',shared:true,v:new T.Vector3(rnd(-5,5),rnd(1,5),rnd(-5,5))})}
  shake(.15);
}
const STRUCT_H=3.2,LIGHT_HIT=30,LIGHT_MUL=.2;
function hitCol(c,dmg,by,px,pz,py){
  if(c.off)return;
  if(c.kind==='bld')return hitBld(c.ref,dmg,by,px,pz,py);
  if(c.kind==='glass'||c.kind==='rail')return breakCol(c,by);
  const mx=(c.x0+c.x1)/2,mz=(c.z0+c.z1)/2;ring(mx,mz,1.6,0xffb070,.2,c.y0+.2);
  if(c.kind==='pillar'){c.hp-=(by&&by.g&&dmg<LIGHT_HIT)?dmg*LIGHT_MUL:dmg;if(by&&by.team==='v')by.busy=1.5;chaos(mx,mz,by,by&&by.team==='v');if(c.hp<=0){breakCol(c,by);pillarDown(c.core,by)}}
  if(c.kind==='ebox'){const k=c.core;if(!k.elevOK)return;k.ehp-=dmg;if(k.ehp<=0)elevDown(k,by)}
}
function pillarDown(k,by){
  k.pillars++;shake(.6);if(by&&by.team==='v')gain(by,20,'摧毀承重柱 +20');
  if(k.pillars>=3&&!k.cracked){k.cracked=true;toast('大樓結構受損，樓板出現破洞','#ffa020');
    const ts=k.cs.filter(c=>c.tile&&!c.off).sort(()=>Math.random()-.5);let a=0,b=0;
    for(const c of ts){if(c.tile===9&&a<6){breakCol(c);a++}else if(c.tile===18&&b<3){breakCol(c);b++}}}
  if(k.pillars>=4&&!k.ruinPending){k.ruinPending=true;toast('承重柱全毀，這棟大樓將在回合結束時倒塌','#ff8080')}
}
function elevDown(k,by){
  k.elevOK=false;k.falling=true;for(const c of k.eb){c.off=true;c.m.visible=false}
  ring(k.carC.x,k.carC.z,4,0xff4040,.5,k.carY+.2);shake(.5);toast('電梯被破壞，只能走樓梯','#ffa020');
  for(const f of[F.h,F.v])if(f.ride&&f.ride.k===k){f.ride=null;f.vy=-4;f.onGround=false;f.hp=Math.max(0,f.hp-25);if(f.hp<=0&&state==='play')endRound(foe(f).team,'ko')}
}
function ruinCore(k){
  flowDirty=true;
  for(const c of k.cs){c.off=true}for(const m of k.ms)m.visible=false;
  k.ruined=true;k.elevOK=false;
  const m=new T.Mesh(new T.BoxGeometry(k.x1-k.x0,2,k.z1-k.z0),CM.rubble);m.position.set((k.x0+k.x1)/2,1,(k.z0+k.z1)/2);m.receiveShadow=true;scene.add(m);k.ms.push(m);
  k.cs.push(addCol({x0:k.x0,x1:k.x1,z0:k.z0,z1:k.z1,y0:0,y1:2,kind:'rubble',m,core:k}));
}
function updCores(dt){
  for(const k of cores){if(k.ruined)continue;
    if(k.falling){k.carY=Math.max(0,k.carY-22*dt);if(k.carY===0){k.falling=false;shake(.4);
      for(const f of[F.h,F.v]){const p=f.g.position;if(p.y<2&&p.x>k.car.x0&&p.x<k.car.x1&&p.z>k.car.z0&&p.z<k.car.z1)hurt(f,15,foe(f),10,.5,true,false)}}}
    k.car.y0=k.carY-.3;k.car.y1=k.carY;k.car.m.position.y=k.carY-.15;
  }
}
/* elevator riding */
const LEVELS=[0,9,18];
/* elevator (P1.3c): real lift cycle — call button, doors close, ride, doors open. Ride time stays 2.5 s per trip. */
const LIFT_OPEN=1,LIFT_CLOSE=1.2,LIFT_HOLD=4,LIFT_RIDE=2.5;
const liftMat={door:new T.MeshStandardMaterial({color:0xa9b1b6,metalness:.85,roughness:.28}),frame:new T.MeshStandardMaterial({color:0x2b373f,metalness:.75,roughness:.34}),
  clad:new T.MeshStandardMaterial({color:0x5d6368,roughness:.42,metalness:.35}),hide:new T.MeshBasicMaterial({visible:false})};
const liftTex={};function liftSignTex(s){if(liftTex[s])return liftTex[s];const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.fillStyle='#0b0f12';g.fillRect(0,0,256,96);g.fillStyle='#ff9a3c';g.font='bold 64px Arial';g.textAlign='center';g.fillText(s,128,72);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return liftTex[s]=t}
const flName=y=>y>15?'RF':y>6?'2F':'1F';
function liftInit(k){
  const L={lv:0,door:0,st:'idle',t:0,hold:0,dest:null,queue:[],y0:0};k.lift=L;
  const X=(a,b)=>[Math.min(k.cx+k.s*a,k.cx+k.s*b),Math.max(k.cx+k.s*a,k.cx+k.s*b)],Z=(a,b)=>[Math.min(k.cz+k.s*a,k.cz+k.s*b),Math.max(k.cz+k.s*a,k.cz+k.s*b)];
  const col=(lx0,lx1,y0,y1,lz0,lz1,kind,extra)=>{const[x0,x1]=X(lx0,lx1),[z0,z1]=Z(lz0,lz1),m=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),liftMat.hide);
    m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.visible=false;scene.add(m);const c=addCol({x0,x1,y0,y1,z0,z1,kind,m,core:k,...extra});k.cs.push(c);return c};
  // landing side: sliding door leaves (block when closed), fixed side panels and the wall above, on every floor
  L.doors=LEVELS.map(y=>col(-1.2,1.2,y,y+2.6,-7.2,-7,'edoor',{lv:y}));
  for(const y of LEVELS){col(-2.6,-1.2,y,y+2.6,-7.2,-7,'wall');col(1.2,2.6,y,y+2.6,-7.2,-7,'wall');col(-2.6,2.6,y+2.6,y===18?21:y+8.6,-7.2,-7,'wall')}
  // visuals in core-local space (the mirrored core is the same group turned 180°)
  const G=new T.Group();G.position.set(k.cx,0,k.cz);G.rotation.y=k.s<0?Math.PI:0;G.userData.keep=true;scene.add(G);k.ms.push(G);L.G=G;
  const bx=(p,m,x,y,z,w,h,d)=>{const a=new T.Mesh(new T.BoxGeometry(w,h,d),m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p.add(a);return a};
  L.leaves=[];L.signs=[];
  for(const y of LEVELS){const top=y===18?21:y+8.6;
    bx(G,liftMat.clad,-1.9,y+1.3,-6.95,1.4,2.6,.1);bx(G,liftMat.clad,1.9,y+1.3,-6.95,1.4,2.6,.1);bx(G,liftMat.clad,0,(y+2.6+top)/2,-6.95,5.2,top-y-2.6,.1);
    bx(G,liftMat.frame,-1.25,y+1.35,-6.88,.1,2.7,.08);bx(G,liftMat.frame,1.25,y+1.35,-6.88,.1,2.7,.08);bx(G,liftMat.frame,0,y+2.65,-6.88,2.6,.1,.08);
    const lf=[-1,1].map(s=>bx(G,liftMat.door,s*.6,y+1.3,-7.1,1.2,2.6,.05));L.leaves.push({y,lf});
    const sg=new T.Mesh(new T.PlaneGeometry(.75,.28),new T.MeshBasicMaterial({map:liftSignTex('1F'),toneMapped:false}));sg.position.set(0,y+3,-6.89);G.add(sg);L.signs.push(sg);
    // call button panel beside the door
    bx(G,liftMat.frame,1.65,y+1.2,-6.88,.16,.32,.04);const bt=new T.Mesh(new T.CylinderGeometry(.045,.045,.03,16),new T.MeshBasicMaterial({color:0x9ad8ff,toneMapped:false}));bt.rotation.x=Math.PI/2;bt.position.set(1.65,y+1.2,-6.85);G.add(bt)}
  // car front: fixed panels + its own pair of door leaves, riding with the car
  const C=new T.Group();G.add(C);L.C=C;bx(C,liftMat.door,-1.8,1.4,-7.3,1.2,2.8,.06);bx(C,liftMat.door,1.8,1.4,-7.3,1.2,2.8,.06);bx(C,liftMat.door,0,2.9,-7.3,4.8,.2,.06);
  L.carLf=[-1,1].map(s=>bx(C,liftMat.door,s*.6,1.4,-7.25,1.2,2.8,.04));C.traverse(m=>{if(m.isMesh)m.receiveShadow=false});
}
const liftLocal=(k,p)=>[(p.x-k.cx)*k.s,(p.z-k.cz)*k.s];
const inCar=(k,p)=>{const[x,z]=liftLocal(k,p);return x>-2.4&&x<2.4&&z>-11.4&&z<-7.2&&Math.abs(p.y-k.carY)<.8};
function doorBlocked(k){const L=k.lift;for(const q of[F.h,F.v,...civs]){if(q.st==='gone'||q.st==='dead')continue;const p=q.g.position,[x,z]=liftLocal(k,p);if(Math.abs(x)<1.3&&z>-7.7&&z<-6.6&&Math.abs(p.y-L.lv)<1)return true}return false}
function liftCall(k,y){const L=k.lift;if(!L||!k.elevOK||k.ruined)return;
  if(L.lv===y&&L.st!=='moving'){if(L.st==='open')L.hold=Math.max(L.hold,2);else if(L.st!=='opening'){L.st='opening';L.dest=null}return}
  if(L.dest!==y&&!L.queue.includes(y))L.queue.push(y)}
function liftGo(k,y){const L=k.lift;if(!L||L.st==='moving')return;if(y===L.lv){liftCall(k,y);return}if(!L.queue.includes(y))L.queue.unshift(y);if(L.st==='open')L.hold=Math.min(L.hold,.4)}
function liftAct(f){const p=f.g.position;for(const k of cores){if(!k.elevOK||k.ruined||!k.lift)continue;
  const lv=LEVELS.find(l=>Math.abs(p.y-l)<.8);if(lv===undefined)continue;
  if(inCar(k,p))return{k,mode:'car',lv};const[x,z]=liftLocal(k,p);if(Math.abs(x)<2.4&&z>-7&&z<-4)return{k,mode:'call',lv}}return null}
function updLifts(dt){
  for(const k of cores){const L=k.lift;if(!L)continue;
    if(k.ruined){L.G.visible=false;continue}
    if(!k.elevOK){L.dest=null;L.queue=[];if(!k.falling){L.lv=0;L.door=Math.min(1,L.door+dt/LIFT_OPEN)}else L.door=0;L.st='dead'}
    else switch(L.st){
      case 'idle':if(L.queue.length){const n=L.queue.shift();if(n===L.lv)L.st='opening';else{L.dest=n;L.st='moving';L.t=0;L.y0=L.lv;board(k)}}break;
      case 'opening':L.door=Math.min(1,L.door+dt/LIFT_OPEN);if(L.door>=1){L.st='open';L.hold=LIFT_HOLD}break;
      case 'open':L.hold-=dt;if(L.hold<=0){if(doorBlocked(k))L.hold=.8;else L.st='closing'}break;
      case 'closing':if(doorBlocked(k)){L.st='opening';break}L.door=Math.max(0,L.door-dt/LIFT_CLOSE);
        if(L.door<=0){if(L.queue.length){const n=L.queue.shift();if(n===L.lv){L.st='opening';break}L.dest=n;L.st='moving';L.t=0;L.y0=L.lv;board(k)}else L.st='idle'}break;
      case 'moving':{L.t+=dt;const u=Math.min(1,L.t/LIFT_RIDE),e=u*u*(3-2*u);k.carY=L.y0+(L.dest-L.y0)*e;
        for(const f of[F.h,F.v])if(f.ride&&f.ride.k===k)f.g.position.y=k.carY;
        if(u>=1){k.carY=L.lv=L.dest;L.dest=null;L.queue=L.queue.filter(q=>q!==L.lv);L.st='opening';
          for(const f of[F.h,F.v])if(f.ride&&f.ride.k===k){const p=f.g.position;p.y=k.carY;f.ride=null;f.vy=0;f.onGround=true;f.peak=p.y}}}break}
    for(const d of L.doors)d.off=d.lv===L.lv&&L.door>.8&&L.st!=='moving';
    // door leaves: centre-opening, each slides 1.1 m behind the fixed panels
    const o=L.door*1.1;for(const{y,lf}of L.leaves){const a=y===L.lv&&L.st!=='moving'?o:0;lf[0].position.x=-.6-a;lf[1].position.x=.6+a}
    L.carLf[0].position.x=-.6-(L.st!=='moving'?o:0);L.carLf[1].position.x=.6+(L.st!=='moving'?o:0);L.C.position.y=k.carY;
    const s=(L.st==='moving'?(L.dest>L.y0?'▲ ':'▼ '):'')+flName(k.carY);if(L.sTxt!==s){L.sTxt=s;for(const sg of L.signs){sg.material.map=liftSignTex(s);sg.material.needsUpdate=true}}
  }
}
function board(k){for(const f of[F.h,F.v]){const p=f.g.position;if(!f.ride&&inCar(k,p)){f.ride={k};f.chan=null;f.vy=0}}}
function updRide(f,dt){const p=f.g.position,k=f.ride.k;p.y=k.carY;f.vy=0;const[x,z]=liftLocal(k,p),cx=clamp(x,-1.9,1.9),cz=clamp(z,-10.9,-7.7);p.x=k.cx+k.s*cx;p.z=k.cz+k.s*cz}
function liftReset(k){const L=k.lift;if(!L)return;Object.assign(L,{lv:0,door:0,st:'idle',t:0,hold:0,dest:null,queue:[]});for(const d of L.doors)d.off=false}
/* bodies push each other apart (fighters .5 m, civilians .35 m); the heavier fighter barely moves for a civilian */
function separateBodies(){
  const L=[];for(const f of[F.h,F.v])if(!f.ride&&f.g.visible)L.push({p:f.g.position,r:.5,w:f.stun>0?.5:.15,f});
  for(const c of civs)if(c.st!=='gone'&&c.st!=='dead'&&c.g.visible)L.push({p:c.g.position,r:.35,w:1,c});
  for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){const A=L[a],B=L[b];if(Math.abs(A.p.y-B.p.y)>1.6)continue;
    const dx=B.p.x-A.p.x,dz=B.p.z-A.p.z,d=Math.hypot(dx,dz),m=A.r+B.r;if(d>=m)continue;
    const nx=d>1e-4?dx/d:1,nz=d>1e-4?dz/d:0,o=m-d,s=A.w+B.w;A.p.x-=nx*o*A.w/s;A.p.z-=nz*o*A.w/s;B.p.x+=nx*o*B.w/s;B.p.z+=nz*o*B.w/s;
    for(const q of[A,B])pushOut(q.p,q.r,q.f?q.p.y:0,q.f||null)}
}
/* AI routes through core buildings */
const lvOf=y=>y>15?2:y>6?1:0;
function stairPts(k,from){const W=k.W;
  const a=[W(-13,1,0),W(-15.1,6,0),W(-15.1,10,0),W(-9.6,10,4.5),W(-8.7,6,4.5),W(-15.1,6,9)];
  const b=[W(-13,1,9),W(-15.1,6,9),W(-15.1,10,9),W(-9.6,10,13.5),W(-8.7,6,13.5),W(-15.1,6,18),W(-12,0,18)];
  return from===0?[...a,...b.slice(1)]:b}
function elevPts(k,lv){const W=k.W,y=LEVELS[lv];
  return lv===0?[W(4.5,5,0),W(1.2,-4.6,0),{...k.carC,y:0,act:'elev',k}]:[W(1.2,-4.6,y),{...k.carC,y,act:'elev',k}]}
function buildRoute(f,tx,tz,ty){
  const p=f.g.position,my=coreAt(p.x,p.z),tk=coreAt(tx,tz),ml=lvOf(p.y),tl=tk?lvOf(ty):0;
  if(my&&tk===my&&ml===tl)return null;
  const r=[];
  if(my&&(tk!==my||tl<ml)){ // go down / exit
    if(ml>0)r.push({...my.W(10,-2,0),drop:true});
    if(tk!==my)r.push({...my.doorIn},{...my.doorOut});
  }
  if(tk&&(my!==tk||tl>ml)){
    let lv=my===tk?ml:0;
    if(my!==tk)r.push({...tk.doorOut},{...tk.doorIn});
    if(tl>lv){if(tk.elevOK)r.push(...elevPts(tk,lv));else r.push(...stairPts(tk,lv))}
  }
  return r.length?r:null;
}
function followRoute(f,dt){
  const p=f.g.position,i=f.inp,w=f.route[f.ri];
  if(!w){f.route=null;return null}
  if(w.act==='elev'){const k=w.k,L=k.lift;if(!k.elevOK||k.ruined){f.route=null;return null}
    if(f.ride)return[p.x,p.z,0];
    if(inCar(k,p)){if(Math.abs(p.y-18)<1){if(L.st!=='moving'){liftCall(k,18);f.ri++}return[p.x,p.z,0]}if(L.st==='open'||L.st==='idle'||L.st==='opening')i.ctx=true;return[w.x,w.z,.2]}
    const here=L.lv===Math.round(w.y||0)&&L.door>.85&&L.st!=='moving';
    if(here)return[w.x,w.z,.2];
    const wp=k.W(0,-5.6,w.y||0);if(Math.hypot(p.x-wp.x,p.z-wp.z)<1.6){i.ctx=true;return[wp.x,wp.z,0]}return[wp.x,wp.z,.2]}
  if(w.drop){if(p.y<2)f.ri++;return[w.x,w.z,0]}
  const pw=f.route[f.ri-1];if(pw&&!pw.act&&!pw.drop&&p.y<(pw.y||0)-2.5){f.route=null;f.rT=0;return null}
  const stair=(w.y||0)>0||(pw&&(pw.y||0)>0);
  if(Math.hypot(w.x-p.x,w.z-p.z)<(stair?.8:1.2)&&Math.abs(p.y-(w.y||0))<(stair?.8:2.5))f.ri++;
  return[w.x,w.z,.2];
}
/* street lamps */
let lamps=[];
{
  const pole=new T.CylinderGeometry(.1,.12,6,6),lampM=new T.MeshLambertMaterial({color:0x2c2834}),bulb=new T.SphereGeometry(.3,8,6),bulbM=new T.MeshBasicMaterial({color:0xffe2a0});
  for(const r of ROADS)for(let t=-140;t<=140;t+=20)for(const[x,z]of[[r+7.5,t+8],[t,r-7.5]]){
    const g=new T.Group(),p=new T.Mesh(pole,lampM),b=new T.Mesh(bulb,bulbM);p.position.y=3;b.position.y=6;g.add(p,b);g.position.set(x,0,z);scene.add(g);lamps.push({g,down:false})}
}
function resetLamps(){for(const l of lamps){l.down=false;l.g.rotation.set(0,0,0)}}

/* ---------- fx ---------- */
const fx=[];
function ring(x,z,r,color,dur=.45,y=.15){
  const m=new T.Mesh(new T.RingGeometry(.8,1,40),new T.MeshBasicMaterial({color,transparent:true,side:T.DoubleSide}));
  m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);fx.push({m,t:0,dur,r,kind:'ring'});
}
const debrisGeo=new T.BoxGeometry(1.2,1.2,1.2);
function debris(b,n=14){
  for(let i=0;i<n;i++){
    const m=new T.Mesh(debrisGeo,RUB.debMat());m.scale.set(rnd(.35,1),rnd(.25,.8),rnd(.35,1));m.castShadow=true; // P1.5: shared concrete-chunk material (was the facade's white base colour)
    m.position.set(b.x+rnd(-b.w/2,b.w/2),rnd(2,top(b)*.7),b.z+rnd(-b.d/2,b.d/2));scene.add(m);
    fx.push({m,t:0,dur:2.4,kind:'deb',shared:true,v:new T.Vector3(rnd(-8,8),rnd(4,12),rnd(-8,8))});
  }
}
function updFx(dt){
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;const k=f.t/f.dur;
    if(f.kind==='ring'){f.m.scale.setScalar(.5+k*f.r);f.m.material.opacity=1-k}
    else{f.v.y-=22*dt;f.m.position.addScaledVector(f.v,dt);if(f.m.position.y<.35){f.m.position.y=.35;f.v.multiplyScalar(.5);f.v.y=0}f.m.rotation.x+=dt*4}
    if(k>=1){scene.remove(f.m);if(!f.shared)f.m.material.dispose();fx.splice(i,1)}
  }
}
let shakeA=0;const shake=a=>{shakeA=Math.max(shakeA,a)};
function toast(t,c){const d=document.createElement('div');d.textContent=t;d.style.color=c||'#fff';$('toast').append(d);setTimeout(()=>d.remove(),1600)}

/* ---------- civilians ---------- */
let civs=[],decals=[],fled=0,casualties=0;
const skin=new T.MeshLambertMaterial({color:0xf0c8a0});
const civBody=new T.CylinderGeometry(.26,.3,.8,8),civHead=new T.SphereGeometry(.2,8,6),markGeo=new T.ConeGeometry(.22,.4,8);
const bloodGeo=new T.CircleGeometry(1,16),bloodMat=new T.MeshBasicMaterial({color:0x6e0b0b,transparent:true,opacity:.88,polygonOffset:true,polygonOffsetFactor:-2});
const dropGeo=new T.BoxGeometry(.14,.14,.14),dropMat=new T.MeshBasicMaterial({color:0xa01010});
const civCols=[0x4f86c6,0x6bbf8a,0xe08a5a,0xc76bb0,0xe6d26a,0x8f8fd6];
const ALIVE=new Set(['walk','panic','danger','rescued','coerced','held','call']);
/* escape flow field: 1 m grid, distance (in steps) to the map edge, walls/buildings blocked */
const FN=304,FO=152;let fDist=null,fBlk=null,flowDirty=true;
const fIdx=(x,z)=>{const i=Math.floor(x+FO),j=Math.floor(z+FO);return(i<0||j<0||i>=FN||j>=FN)?-1:j*FN+i};
function buildFlow(){
  fBlk=new Uint8Array(FN*FN);fDist=new Int32Array(FN*FN).fill(1e9);
  for(const c of cols){if(c.off||c.ramp||c.y0>=1.5||c.y1<=.6)continue;
    const x0=Math.max(0,Math.floor(c.x0-.45+FO+.5)),x1=Math.min(FN-1,Math.floor(c.x1+.45+FO-.5)),z0=Math.max(0,Math.floor(c.z0-.45+FO+.5)),z1=Math.min(FN-1,Math.floor(c.z1+.45+FO-.5));
    for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++)fBlk[j*FN+i]=1}
  const q=new Int32Array(FN*FN);let h=0,t=0;
  for(let k=0;k<FN;k++)for(const id of[k,(FN-1)*FN+k,k*FN,k*FN+FN-1])if(!fBlk[id]&&fDist[id]>0){fDist[id]=0;q[t++]=id}
  while(h<t){const id=q[h++],i=id%FN,j=(id/FN)|0,d=fDist[id]+1;
    if(i>0&&!fBlk[id-1]&&fDist[id-1]>d){fDist[id-1]=d;q[t++]=id-1}
    if(i<FN-1&&!fBlk[id+1]&&fDist[id+1]>d){fDist[id+1]=d;q[t++]=id+1}
    if(j>0&&!fBlk[id-FN]&&fDist[id-FN]>d){fDist[id-FN]=d;q[t++]=id-FN}
    if(j<FN-1&&!fBlk[id+FN]&&fDist[id+FN]>d){fDist[id+FN]=d;q[t++]=id+FN}}
  flowDirty=false;
}
function flowDir(p){
  const i=Math.floor(p.x+FO),j=Math.floor(p.z+FO);let best=1e9,bi=0,bj=0;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>=FN||jj>=FN)continue;
    const id=jj*FN+ii;if(fBlk[id])continue;const d=fDist[id]+(di&&dj?.4:0);if(d<best){best=d;bi=ii;bj=jj}}
  if(best>=1e9)return null;
  const dx=bi-FO+.5-p.x,dz=bj-FO+.5-p.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l];
}
/* things civilians react to: bodies, injured people */
let horrors=[],reports=0;
function roadPoint(){const r=pick(ROADS),t=rnd(-140,140),o=rnd(-6,6);
  const q=Math.random();if(q<.15)return{x:rnd(-38,38),z:pick([rnd(-6,6),rnd(34,40),rnd(-40,-34)])};
  return q<.57?{x:r+o,z:t}:{x:t,z:r+o}}
function roadNext0(c){const p=c.g.position;
  for(const r of ROADS){if(Math.abs(p.x-r)<8)return{x:r+rnd(-6,6),z:clamp(p.z+rnd(-60,60),-140,140)};if(Math.abs(p.z-r)<8)return{x:clamp(p.x+rnd(-60,60),-140,140),z:r+rnd(-6,6)}}
  if(Math.abs(p.x)<42&&Math.abs(p.z)<42){const z=pick([rnd(-6,6),rnd(34,40),rnd(-40,-34)]);return{x:rnd(-38,38),z}}
  const r=pick(ROADS);return Math.abs(p.x-r)<Math.abs(p.z-r)?{x:r,z:p.z}:{x:p.x,z:r}}
/* walkers never head into (or past) a disaster: retry the street target a few times, else walk away from the danger */
function roadNext(c){let q=roadNext0(c);if(!AMB.dz.length)return q;const p=c.g.position;
  for(let i=0;i<8&&ambPathBad(p.x,p.z,q.x,q.z);i++)q=roadNext0(c);
  if(ambPathBad(p.x,p.z,q.x,q.z)){const d=AMB.dz[ambNearDz(p.x,p.z)],dx=p.x-d.x,dz=p.z-d.z,l=Math.hypot(dx,dz)||1;q={x:clamp(p.x+dx/l*30,-140,140),z:clamp(p.z+dz/l*30,-140,140)}}
  return q}
function lobbyPt(k){let q;do{q=k.W(rnd(-12,13),rnd(-6,9))}while(Math.abs(q.x-k.cx)<4&&Math.abs(q.z-k.W(0,1).z)<2);return q}
function civDir(c,tx,tz){const p=c.g.position;
  if(c.core&&!inFoot(c.core,tx,tz)){if(!c.route)c.route=[c.core.doorIn,c.core.doorOut];const w=c.route[0],dx=w.x-p.x,dz=w.z-p.z,l=Math.hypot(dx,dz);if(l<1.2){c.route.shift();if(!c.route.length){c.core=null;c.route=null}}return[dx/(l||1),dz/(l||1),99]}
  const dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz);return[dx/(l||1),dz/(l||1),l]}
function makeCiv(x,z,st='walk'){
  const g=new T.Group(),bod=new T.Group();
  const b=new T.Mesh(civBody,new T.MeshLambertMaterial({color:pick(civCols)}));b.position.y=.5;b.castShadow=true;
  const h=new T.Mesh(civHead,skin);h.position.y=1.1;bod.add(b,h);
  const mk=new T.Mesh(markGeo,new T.MeshBasicMaterial({color:0xff3b3b}));mk.position.y=1.8;mk.rotation.x=Math.PI;mk.visible=false;
  g.add(bod,mk);g.position.set(x,0,z);g.scale.setScalar(1.35);scene.add(g);
  const c={g,bod,mk,st:'walk',tgt:{x,z},t:0,fx:0,fz:0,pool:null,trap:null,scan:Math.random()*.5,last:new T.Vector3(x,0,z),stuck:0};civs.push(c);c.tgt=roadNext(c);if(st!=='walk')setCiv(c,st);return c;
}
function spawnCivs(n){
  for(const c of civs)scene.remove(c.g);civs=[];
  for(const d of decals)scene.remove(d);decals=[];fled=0;casualties=0;horrors=[];reports=0;
  const inside=Math.round(6*n/45);
  for(let i=0;i<n-inside*cores.filter(k=>!k.ruined).length;i++){const p=roadPoint();makeCiv(p.x,p.z)}
  for(const k of cores)if(!k.ruined)for(let i=0;i<inside;i++){const q=lobbyPt(k),c=makeCiv(q.x,q.z);c.core=k;c.tgt=lobbyPt(k)}
  ambSpawn(n);
}
function setCiv(c,st,sx,sz){
  if(c.act&&st!=='walk')ambStop(c);if(st!=='panic')c.willCall=null;
  c.st=st;c.t=0;c.mk.visible=['danger','rescued','hurt','coerced','held','call'].includes(st);
  c.mk.material.color.set(st==='rescued'?0x5dff8a:st==='call'?0x4aa8ff:(st==='coerced'||st==='held')?0xffa020:0xff3b3b);
  if(st==='panic'||st==='rescued'){const p=c.g.position;
    let dx=p.x-(sx??p.x),dz=p.z-(sz??p.z);
    if(Math.abs(p.x)>Math.abs(p.z))dx+=Math.sign(p.x)*20;else dz+=Math.sign(p.z)*20;
    const l=Math.hypot(dx,dz)||1;c.fx=dx/l;c.fz=dz/l}
}
function standUp(c){c.bod.rotation.x=0;c.bod.position.y=0}
/* civilian wounds (GHC-style ladder): 1st blow = bleeding, limping escape; 2nd = downed (rescue window); 3rd = dead.
   Skills, ultimates, crushes and heavy blows (dmg >= CIV_LETHAL) kill outright. Gauge rewards/penalties are paid once per civilian, as before. */
const CIV_LETHAL=30;
function bleedDrop(c){const p=c.g.position;const d=new T.Mesh(bloodGeo,bloodMat);d.rotation.x=-Math.PI/2;d.position.set(p.x+rnd(-.2,.2),p.y+.035,p.z+rnd(-.2,.2));d.scale.setScalar(rnd(.05,.09));scene.add(d);decals.push(d)}
function bloodBurst(p,kx,kz,n){for(let i=0;i<n;i++){const m=new T.Mesh(dropGeo,dropMat);m.position.set(p.x,p.y+1.1,p.z);scene.add(m);
    fx.push({m,t:0,dur:.9,kind:'deb',shared:true,v:new T.Vector3(kx*4+rnd(-3,3),rnd(2,5),kz*4+rnd(-3,3))})}}
function civPay(c,by){if(c.paid||!by)return;c.paid=true;if(by.team==='v')gain(by,10,'傷害市民 +10');else{gain(by,-25,'誤傷市民 −25・集氣凍結 5 秒');by.freezeT=5}}
function killCiv(c,by){if(c.st==='dead'||c.st==='gone')return;const p=c.g.position;
  if(c.st!=='hurt'){c.bod.rotation.x=Math.PI/2;c.bod.position.y=.2}
  if(!c.pool){const pool=new T.Mesh(bloodGeo,bloodMat);pool.rotation.x=-Math.PI/2;pool.position.set(p.x,p.y+.04,p.z);pool.scale.setScalar(.2);scene.add(pool);decals.push(pool);c.pool=pool}
  c.pool.scale.setScalar(1.1);c.st='dead';c.trap=null;c.inj=false;c.mk.visible=false;casualties++;civPay(c,by)}
const hurtCiv0=hurtCiv0Impl;
function hurtCiv(c,by,kx=0,kz=0,dmg=0){
  if(c.st==='hurt'){const p=c.g.position;bloodBurst(p,kx,kz,6);horrors.push({x:p.x,z:p.z});killCiv(c,by);chaos(p.x,p.z,null,false);return}
  if(!ALIVE.has(c.st))return;
  const p=c.g.position;
  if(dmg>=CIV_LETHAL){c.trap=null;p.x+=kx*1.5;p.z+=kz*1.5;collide(p,.4);bloodBurst(p,kx,kz,12);horrors.push({x:p.x,z:p.z});standUp(c);killCiv(c,by);chaos(p.x,p.z,null,false);return}
  if(!c.inj){c.inj=true;c.trap=null;p.x+=kx*.8;p.z+=kz*.8;collide(p,.4);standUp(c);bloodBurst(p,kx,kz,8);bleedDrop(c);horrors.push({x:p.x,z:p.z});
    setCiv(c,'panic',p.x-kx,p.z-kz);civPay(c,by);chaos(p.x,p.z,null,false);if(by===player)toast('市民受傷逃跑','#ff8080');return}
  return hurtCiv0(c,by,kx,kz)}
function hurtCiv0Impl(c,by,kx=0,kz=0){
  if(!ALIVE.has(c.st))return;
  const p=c.g.position;c.trap=null;c.inj=false;
  p.x+=kx*1.5;p.z+=kz*1.5;collide(p,.4);
  setCiv(c,'hurt');c.bod.rotation.x=Math.PI/2;c.bod.position.y=.22;
  {const l=Math.hypot(kx,kz);const a=l>.01?Math.atan2(kx,kz):Math.random()*Math.PI*2;c.fx=Math.sin(a);c.fz=Math.cos(a);c.g.rotation.y=a}
  const pool=new T.Mesh(bloodGeo,bloodMat);pool.rotation.x=-Math.PI/2;pool.position.set(p.x,.04,p.z);pool.scale.setScalar(.2);
  scene.add(pool);decals.push(pool);c.pool=pool;horrors.push({x:p.x,z:p.z});
  for(let i=0;i<8;i++){const m=new T.Mesh(dropGeo,dropMat);m.position.set(p.x,1,p.z);scene.add(m);
    fx.push({m,t:0,dur:.9,kind:'deb',shared:true,v:new T.Vector3(kx*4+rnd(-3,3),rnd(3,6),kz*4+rnd(-3,3))})}
  civPay(c,by);
  chaos(p.x,p.z,null,false);
}
function rescue(c,label,amt=25){if(c.zone>0){amt=40;label='極限救援 +40'}c.zone=0;standUp(c);c.trap=null;setCiv(c,'rescued');ring(c.g.position.x,c.g.position.z,3,0x5dff8a);gain(F.h,amt,label,'rescue')}
/* panic within 25 m; endanger within 4 m (villain only) */
function chaos(x,z,by,endanger){
  for(const c of civs){if(c.st!=='walk'&&c.st!=='panic'&&c.st!=='call')continue;
    const d=Math.hypot(c.g.position.x-x,c.g.position.z-z);
    if(endanger&&d<4)setCiv(c,'danger');
    else if(d<25&&(c.st==='walk'||c.st==='call'))setCiv(c,'panic',x,z);
  }
}
function updCivs(dt){
  if(flowDirty)buildFlow();
  ambTick(dt);
  const h=F.h.g.position,heroOK=state==='play'&&h.y<2&&F.h.g.visible,heroUp=state==='play'&&F.h.g.visible;
  for(const c of civs){if(c.st==='gone'||c.st==='dead')continue;const p=c.g.position;c.t+=dt;let sp=0,dx=0,dz=0;
    // (upstairs office civilians can also be reached by the hero standing on the same floor)
    const nearHero=(heroOK||(p.y>2&&heroUp&&Math.abs(h.y-p.y)<2))&&Math.hypot(h.x-p.x,h.z-p.z)<2.2;
    if(c.st==='walk'){
      if(c.act&&ambStep(c,dt)){dx=AMV[0];dz=AMV[1];sp=AMV[2]}
      else{let l;[dx,dz,l]=civDir(c,c.tgt.x,c.tgt.z);if(l<1){c.tgt=c.core?lobbyPt(c.core):roadNext(c);c.legs--}sp=c.spd||1.4}
      c.scan-=dt;if(c.scan<=0){c.scan=.4;
        // witnesses: 30% will phone the police, but only after running to >= 22 m from the horror (see the panic branch)
        for(const hz of horrors)if(Math.hypot(hz.x-p.x,hz.z-p.z)<15){const call=Math.random()<.3;setCiv(c,'panic',hz.x,hz.z);if(call)c.willCall=hz;break}}}
    else if(c.st==='call'){c.g.rotation.y=c.face;c.mk.position.y=1.8+Math.sin(c.t*4)*.1;
      if(c.t>4){reports++;if(reports===1||reports%5===0)toast(`已有 ${reports} 名市民報警`,'#9fd3ff');setCiv(c,'panic',p.x-Math.sin(c.face),p.z-Math.cos(c.face))}}
    else if(c.st==='panic'&&c.zone>0&&nearHero){rescue(c,'極限救援 +40')}
    else if(c.st==='panic'&&c.willCall&&Math.hypot(c.willCall.x-p.x,c.willCall.z-p.z)>=22){const hz=c.willCall;setCiv(c,'call');c.face=Math.atan2(hz.x-p.x,hz.z-p.z)}
    else if(c.st==='panic'||c.st==='rescued'){sp=c.zone>0?8:5.5*evacSpd(c);if(c.inj){sp*=.5;c.dripT=(c.dripT||0)-dt;if(c.dripT<=0){c.dripT=.45;bleedDrop(c)}}if(c.zone>0){c.zone-=dt;dx=c.fx;dz=c.fz}else{
      if(c.core&&inFoot(c.core,p.x,p.z))[dx,dz]=civDir(c,c.core.doorOut.x+c.fx*60,c.core.doorOut.z+c.fz*60);
      else{c.core=null;const fd=fDist&&flowDir(p);
        // first few metres: run away from the source, then follow the escape route around buildings
        if(Math.abs(p.x)>146||Math.abs(p.z)>146){if(Math.abs(p.x)>Math.abs(p.z)){dx=Math.sign(p.x);dz=0}else{dx=0;dz=Math.sign(p.z)}}
        else if(fd&&c.t>.8){dx=fd[0];dz=fd[1]}else{dx=c.fx;dz=c.fz}
        if(c.stuck>.6){const a=rnd(-1,1);dx=-c.fz*a+dx*.3;dz=c.fx*a+dz*.3;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l}}}}
    else if(c.st==='danger'){c.bod.position.y=Math.abs(Math.sin(c.t*12))*.08;c.mk.position.y=1.8+Math.sin(c.t*6)*.15;
      if(!c.trap){if(c.t>15)setCiv(c,'panic');else if(nearHero)rescue(c,'救援市民 +25')}
    }
    else if(c.st==='coerced'||c.st==='held'){
      if(nearHero)rescue(c,'解救人質 +25');
      else if(c.st==='coerced'&&rally){let l;[dx,dz,l]=civDir(c,rally.x,rally.z);
        if(l<2){c.st='held';c.bod.rotation.x=.45;c.bod.position.y=-.15;dx=dz=0}else sp=2.6}
    }
    else if(c.st==='hurt'){
      c.mk.position.y=1.3+Math.sin(c.t*8)*.15;c.pool.scale.setScalar(Math.min(1.1,.2+c.t*.25));
      if(c.t<7.5){const cs=.32*(1-c.t/8);p.x+=c.fx*cs*dt;p.z+=c.fz*cs*dt;collide(p,.4);c.g.rotation.y=Math.atan2(c.fx,c.fz);c.bod.position.y=.22+Math.abs(Math.sin(c.t*4))*.03}
      if(nearHero)rescue(c,'急救市民 +25');
      else if(c.t>8){c.st='dead';c.mk.visible=false;casualties++}
    }
    if(sp&&p.y>.5&&c.st!=='walk'&&ambDown(c)){dx=AMV[0];dz=AMV[1]}   // upstairs: take the stairs before any escape / rally route
    if(sp){p.x+=dx*sp*dt;p.z+=dz*sp*dt;c.g.rotation.y=Math.atan2(dx,dz);if(p.y>.5)pushOut(p,.4,p.y,null);else collide(p,.4);
      if(p.distanceTo(c.last)<sp*dt*.3){c.stuck+=dt;if(c.stuck>1.2){c.stuck=0;if(c.st==='walk')c.tgt=roadNext(c)}}else c.stuck=Math.max(0,c.stuck-dt);c.last.copy(p)}
    if(p.y>.01)ambFloor(c,p,dt);
    c.mv=sp||c.mvs||0;c.mvs=0;
    if(Math.abs(p.x)>EXIT||Math.abs(p.z)>EXIT){c.st='gone';scene.remove(c.g);fled++}
  }
}

/* ---------- ambient activities: civilians living their own lives (GTA-style scenario points) ----------
   An activity is only a sub-mode of the calm 'walk' state: c.st stays 'walk' and the activity lives in c.act,
   so every witness / threat / rescue / scoring rule that looks at c.st works exactly as before. Any alarm
   (setCiv to another state) ends it at once (ambStop) and the existing logic takes over.
   Points (AMB.grps) are rebuilt by AMB.build (Art layer, data-driven from the built city: benches, bus stops,
   shop faces, parks, zebra crossings, sidewalks, the Atrium cores) at every spawnCivs and whenever late-loading
   models change the scene; a missing object simply yields no point.
   GHC rule: nobody gawks at disasters — calm civilians within AMB_DZ of an active event flee, and no walker /
   activity target or path comes within AMB_DZ of an active event or an unstable building. */
const AMB={tc:{},grps:[],build:null,sigf:null,sig:'',sigT:0,acc:0,share:0,nodes:[],adj:[],carts:[],dz:[],D:null,P:null,U:null,G:null};
const AMV=[0,0,0],AMB_DZ=20;
// dur: seconds at the point; w: attraction; only: reserved for one role; stand: standing-only (bag carriers may use it)
const AMT={bench:{dur:[20,60],w:1.1},bus:{dur:[15,45],w:1,stand:1},shop:{dur:[8,20],w:1.25,stand:1},cart:{dur:[6,15],w:.9,stand:1},vendor:{dur:[90,200],only:'vendor'},
  cross:{dur:[4,12],w:1,stand:1},chat:{dur:[15,40],w:1.3,stand:1},phone:{dur:[10,30],w:.7},sweep:{dur:[60,150],only:'sweep'},park:{dur:[20,60],w:1},
  desk:{dur:[50,120],w:3,only:'office'},shelf:{dur:[8,16],only:'office'},sofa2:{dur:[20,45],only:'office'},recept:{dur:[60,140],only:'recept'},
  lift:{dur:[10,25],w:1.2,stand:1},sofa:{dur:[20,45],w:1},lchat:{dur:[15,35],w:1.2,stand:1},lphone:{dur:[10,25],w:.7}};
// stairs down from the 2F office (core-local x, z, floor y): reverse of the fighters' stair route
const AMB_DOWN=[[-13,1,9],[-15.1,6,9],[-8.7,6,4.5],[-9.6,10,4.5],[-15.1,10,0],[-15.1,6,0],[-13,1,0]];
function ambGrp(type,x,z,o){const g={type,x,z,y:0,core:null,b:null,ok:null,spots:[],key:type+'@'+Math.round(x*2)+','+Math.round(z*2)};if(o)Object.assign(g,o);AMB.grps.push(g);return g}
function ambSpot(g,x,z,f,pose,o){const s={g,x,z,y:g.y,f,pose,ax:x,az:z,occ:null,res:null,to:null,tx:0,tz:0,look:0,key:g.key+'#'+g.spots.length};if(o)Object.assign(s,o);g.spots.push(s);return s}
function ambOK(g){return!(g.core&&g.core.ruined)&&!(g.b&&(g.b.dead||g.b.frame))&&(!g.ok||g.ok())&&!ambBad(g.x,g.z)}
/* danger zones: active events + unstable buildings (refreshed every tick) */
function ambBad(x,z){for(const d of AMB.dz)if(Math.hypot(x-d.x,z-d.z)<d.r)return true;return false}
function ambNearDz(x,z){let bi=0,bd=1e9;AMB.dz.forEach((d,i)=>{const q=Math.hypot(x-d.x,z-d.z)-d.r;if(q<bd){bd=q;bi=i}});return bi}
function ambPathBad(ax,az,bx,bz){if(!AMB.dz.length)return false;const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/3));
  for(let i=1;i<=n;i++){const t=i/n;if(ambBad(ax+(bx-ax)*t,az+(bz-az)*t))return true}return false}
function ambRouteBad(p,a){if(!AMB.dz.length||!a.wp)return false;let x=p.x,z=p.z;for(let i=a.i;i<a.wp.length;i++){const w=a.wp[i];if(ambPathBad(x,z,w.x,w.z))return true;x=w.x;z=w.z}return false}
function ambDangerScan(){const L=AMB.dz;L.length=0;
  for(const ev of events)L.push({x:ev.x,z:ev.z,r:AMB_DZ,ev});
  for(const b of blds)if(b.unstable&&!b.dead)L.push({x:b.x,z:b.z,r:AMB_DZ+Math.hypot(b.w,b.d)*.45,ev:null})}
/* straight-line walkability (buildings + cores), used for routing between points */
function ambClear(ax,az,bx,bz){const L=Math.hypot(bx-ax,bz-az);if(L<1.6)return true;const n=Math.ceil(L/1.5);
  for(let s=1;s<n;s++){const t=s/n,d=t*L;if(d<.8||L-d<.8)continue;const x=ax+(bx-ax)*t,z=az+(bz-az)*t;
    for(const b of blds)if(!b.dead&&Math.abs(x-b.x)<b.w/2+.35&&Math.abs(z-b.z)<b.d/2+.35)return false;
    for(const k of cores)if(inFoot(k,x,z,.35))return false}
  return true}
function ambGraph(){
  const N=AMB.nodes=NODES.filter(q=>!blds.some(b=>!b.dead&&Math.abs(q.x-b.x)<b.w/2+.4&&Math.abs(q.z-b.z)<b.d/2+.4)&&!cores.some(k=>inFoot(k,q.x,q.z,.4)));
  AMB.adj=N.map(()=>[]);
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const d=Math.hypot(N[i].x-N[j].x,N[i].z-N[j].z);if(d<46&&ambClear(N[i].x,N[i].z,N[j].x,N[j].z)){AMB.adj[i].push(j,d);AMB.adj[j].push(i,d)}}
  const n=N.length;AMB.D=new Float32Array(n);AMB.P=new Int16Array(n);AMB.U=new Uint8Array(n);AMB.G=new Float32Array(n)}
/* waypoints from (sx,sz) to (gx,gz) through the street node graph (Dijkstra), avoiding danger zones; null = unreachable */
function ambPath(sx,sz,gx,gz){
  if(ambClear(sx,sz,gx,gz)){return ambPathBad(sx,sz,gx,gz)?null:[{x:gx,z:gz}]}
  const N=AMB.nodes,n=N.length;if(!n)return null;const D=AMB.D,P=AMB.P,U=AMB.U,G=AMB.G;D.fill(1e9);P.fill(-1);U.fill(0);G.fill(1e9);
  for(let i=0;i<n;i++){const q=N[i];if(ambBad(q.x,q.z))continue;const d=Math.hypot(q.x-sx,q.z-sz),e=Math.hypot(q.x-gx,q.z-gz);
    if(d<50&&ambClear(sx,sz,q.x,q.z)&&!ambPathBad(sx,sz,q.x,q.z))D[i]=d;if(e<50&&ambClear(q.x,q.z,gx,gz)&&!ambPathBad(q.x,q.z,gx,gz))G[i]=e}
  let best=-1,bt=1e9;
  for(;;){let u=-1,ud=1e9;for(let i=0;i<n;i++)if(!U[i]&&D[i]<ud){ud=D[i];u=i}if(u<0||ud>=bt)break;U[u]=1;
    if(G[u]<1e9&&ud+G[u]<bt){bt=ud+G[u];best=u}
    const A=AMB.adj[u];for(let j=0;j<A.length;j+=2){const v=A[j],w=ud+A[j+1];if(!U[v]&&w<D[v]&&!ambBad(N[v].x,N[v].z)){D[v]=w;P[v]=u}}}
  if(best<0)return null;const r=[{x:gx,z:gz}];for(let u=best;u>=0;u=P[u])r.unshift({x:N[u].x,z:N[u].z});return r}
const ambOffRoad=p=>!(Math.abs(p.x)<42&&Math.abs(p.z)<42)&&!ROADS.some(r=>Math.abs(p.x-r)<12||Math.abs(p.z-r)<12);
function ambStop(c){const a=c.act;if(a&&a.s&&a.s.occ===c)a.s.occ=null;c.act=null;c.pose=null}
function ambMates(g,c){for(const s of g.spots){const o=s.occ;if(o&&o!==c&&o.act&&o.act.ph==='do')return true}return false}
/* choose a point (seed = round start: put them straight there) */
function ambPick(c,seed){
  const p=c.g.position,core=c.core||null,role=c.role;let best=null,bs=null,bw=0;
  for(const g of AMB.grps){const T=AMT[g.type];
    if(g.core!==core)continue;
    if(T.only){if(T.only!==role)continue}else if(role&&role!=='bags')continue;else if(role==='bags'&&!T.stand)continue;
    if(!ambOK(g))continue;
    let free=null,n=0;for(const s of g.spots){if(s.occ)n++;else if(!free&&(!s.res||s.res===c))free=s}
    if(!free)continue;
    const d=Math.hypot(g.x-p.x,g.z-p.z);if(!seed&&d>(core?45:60))continue;
    let w=(T.w||1)*(seed?1/(1+d/20):1/(1+d/14))*(.3+Math.random())/Math.sqrt(AMB.tc[g.type]||1);   // per type, not per point: 300 shop windows must not drown 4 benches
    if(g.type==='chat'||g.type==='lchat'){if(n===1)w*=seed?8:4;else if(n===2)w*=2}
    if(c.home&&g===c.home.g)w*=c.lastG===g?.02:30;
    if(g===c.lastG)w*=.1;
    if(w>bw){bw=w;best=g;bs=free}}
  if(!best)return false;
  const T=AMT[best.type],a={g:best,s:bs,ph:'go',t:0,dur:rnd(T.dur[0],T.dur[1]),wp:null,i:0,ox:0,ot:rnd(2,5),v:Math.random()<.45,mY:0,mT:0};
  if(seed){p.set(bs.x,bs.y,bs.z);c.last.copy(p);c.g.rotation.y=bs.f;a.ph='do';a.t=rnd(0,a.dur*.7)}
  else if(core)a.wp=[{x:bs.ax,z:bs.az}];
  else{a.wp=ambPath(p.x,p.z,bs.ax,bs.az);if(!a.wp)return false}
  bs.occ=c;c.lastG=best;if(best.type==='desk'&&!c.home){c.home=bs;bs.res=c}
  c.act=a;return true}
/* the activity is over: decide what to do next (keeps roughly half of the calm people busy) */
function ambNext(c){
  const r=c.role,p=c.g.position;
  if(r==='jog'||r==='walker'){c.legs=3;return}
  const post=r&&r!=='bags';
  const go=post?true:AMB.share>.56?Math.random()<.15:AMB.share<.45?Math.random()<.9:Math.random()<.55;
  if(go&&ambPick(c,false))return;
  if(p.y>4){c.act={g:null,s:null,ph:'down',wp:null,i:0};c.dn=null;return}   // nothing to do upstairs: take the stairs, become a lobby visitor
  c.legs=1+(Math.random()*2|0);
  c.tgt=c.core?lobbyPt(c.core):roadNext(c);
  if(!c.core&&ambOffRoad(p)){let g=null,gd=1e9;for(const R of ROADS)for(const q of[{x:R,z:clamp(p.z,-140,140)},{x:clamp(p.x,-140,140),z:R}]){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<gd&&!ambBad(q.x,q.z)){gd=d;g=q}}
    const wp=g&&ambPath(p.x,p.z,g.x,g.z);if(wp)c.act={g:null,s:null,ph:'leave',wp,i:0}}}
function ambDone(c){const a=c.act;
  if(a.g&&a.g.type==='cross'&&a.ph==='do'&&a.s.to){if(a.s.occ===c)a.s.occ=null;
    if(!ambPathBad(c.g.position.x,c.g.position.z,a.s.to.x,a.s.to.z)){a.ph='cross';a.wp=[a.s.to];a.i=0;return}}
  ambStop(c);ambNext(c)}
/* per-frame motion of a civilian with an activity; writes AMV = [dx,dz,speed]; false = fall back to plain walking */
function ambStep(c,dt){const a=c.act,p=c.g.position;AMV[0]=AMV[1]=AMV[2]=0;
  if(a.ph==='down'){if(!ambDown(c)){c.act=null;c.role=null;c.dn=null;c.legs=1;if(!c.core)c.core=coreAt(p.x,p.z)||null;c.tgt=c.core?lobbyPt(c.core):roadNext(c);return false}
    AMV[2]=c.spd||1.4;c.pose=null;return true}
  if(a.ph!=='do'){
    const w=a.wp[a.i],dx=w.x-p.x,dz=w.z-p.z,l=Math.hypot(dx,dz),last=a.i===a.wp.length-1;
    if(l<(last?(a.ph==='go'?.4:.8):1.1)||(last&&a.ph==='go'&&l<1.8&&c.stuck>.5)){a.i++;
      if(a.i>=a.wp.length){if(a.ph==='go'){a.ph='do';a.t=0;c.stuck=0;return true}
        const was=a.ph;c.act=null;if(was==='cross')ambNext(c);else c.tgt=c.core?lobbyPt(c.core):roadNext(c);return !!c.act}
      return true}
    if(c.stuck>.9){ambStop(c);c.legs=1;c.tgt=c.core?lobbyPt(c.core):roadNext(c);return false}
    AMV[0]=dx/l;AMV[1]=dz/l;AMV[2]=(c.spd||1.4)*(a.ph==='cross'?1.1:1);c.pose=null;return true}
  // at the point
  const s=a.s,g=a.g;
  if(!ambOK(g)){ambStop(c);c.legs=1;c.tgt=c.core?lobbyPt(c.core):roadNext(c);return false}
  if(g.type==='sweep'){const tx=a.dir?g.x1:g.x0,tz=a.dir?g.z1:g.z0,dx=tx-p.x,dz=tz-p.z,l=Math.hypot(dx,dz);
    if(l<.5||c.stuck>.8){a.dir=!a.dir;c.stuck=0}else{AMV[0]=dx/l;AMV[1]=dz/l;AMV[2]=.45}c.pose='sweep';return true}
  const tx=s.x+s.tx*a.ox,tz=s.z+s.tz*a.ox,ex=tx-p.x,ez=tz-p.z,l=Math.hypot(ex,ez);
  if(l>.02){const m=Math.min(l,dt*(l>.6?1.4:.7));p.x+=ex/l*m;p.z+=ez/l*m;c.mvs=m/dt}
  let d=((s.f-c.g.rotation.y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;c.g.rotation.y+=d*Math.min(1,dt*5);
  const seat=s.pose==='sit'||s.pose==='sitground'||s.pose==='type';
  c.pose=(g.type==='chat'||g.type==='lchat')&&!ambMates(g,c)?'phone':seat&&l>.15?null:s.pose==='sit'&&a.v&&g.type==='bench'?'sitphone':s.pose==='type'&&!(g.core&&g.core.atr)?'standtype':s.pose==='sitground'&&a.v?'sitphone_g':s.pose;
  return true}
/* stairs down for upstairs civilians (any moving state) */
function ambDown(c){const p=c.g.position,k=c.core||coreAt(p.x,p.z);if(!k)return false;
  if(!k.amDn)k.amDn=AMB_DOWN.map(w=>({...k.W(w[0],w[1]),y:w[2]}));
  if(c.dn==null)c.dn=p.y>8?0:p.y>3?2:p.y>.5?4:6;
  let w=k.amDn[c.dn];if(Math.hypot(w.x-p.x,w.z-p.z)<.7&&Math.abs(p.y-w.y)<1.3){c.dn++;if(c.dn>=k.amDn.length){c.dn=null;return false}w=k.amDn[c.dn]}
  const dx=w.x-p.x,dz=w.z-p.z,l=Math.hypot(dx,dz)||1;AMV[0]=dx/l;AMV[1]=dz/l;return true}
/* upstairs civilians follow the floor / stairs; a floor that gives way drops them (and that is an alarm) */
function ambFloor(c,p,dt){const g=groundAt(p.x,p.z,p.y)[0];
  if(g<p.y){if(p.y-g>2&&c.st==='walk')setCiv(c,'panic',p.x,p.z);p.y=Math.max(g,p.y-dt*8)}else p.y=g}
function ambSpawn(n){
  for(const o of AMB.carts)scene.remove(o);AMB.carts=[];AMB.grps=[];ambDangerScan();
  if(AMB.build)try{AMB.build()}catch(e){console.warn('ambient build',e);AMB.grps=[]}
  AMB.sig=AMB.sigf?AMB.sigf():'';AMB.sigT=2;ambGraph();AMB.tc={};for(const g of AMB.grps)AMB.tc[g.type]=(AMB.tc[g.type]||0)+1;
  const street=[],byCore=new Map();
  for(const c of civs){c.spd=rnd(1.2,1.6);c.role=null;c.act=null;c.legs=0;c.pose=null;c.home=null;c.lastG=null;c.dn=null;
    if(c.core){if(!byCore.has(c.core))byCore.set(c.core,[]);byCore.get(c.core).push(c)}else street.push(c)}
  let i=0;const take=(k,role)=>{for(let j=0;j<k&&i<street.length;j++)street[i++].role=role};
  const carts=AMB.grps.filter(g=>g.type==='vendor').length;
  take(n>=40?2:n>=20?1:0,'jog');take(n>=20?1:0,'sweep');take(Math.min(carts,n>=40?2:n>=20?1:0),'vendor');take(Math.round(n*.07),'bags');take(Math.round(street.length*.12),'walker');
  for(const c of street){if(c.role==='jog'){c.spd=rnd(3,3.5);c.legs=3}else if(c.role==='bags')c.spd=rnd(1.15,1.35);else if(c.role==='walker')c.legs=3}
  for(const L of byCore.values()){const R=['recept','office',null,'office',null,null];L.forEach((c,j)=>c.role=R[j%R.length])}
  // about half of the people start right in the middle of something, so the city is lived-in from the first frame
  for(const c of civs){if(c.role==='jog'||c.role==='walker')continue;const post=c.role&&c.role!=='bags';
    if(!post&&Math.random()>.52)continue;
    if(!ambPick(c,true)&&post)c.role=null}
  AMB.share=.5}
function ambRebuild(){
  const keep=new Map();for(const c of civs){if(c.act&&c.act.s)keep.set(c,c.act.s.key)}
  for(const g of AMB.grps)for(const s of g.spots)s.occ=null;
  for(const o of AMB.carts)scene.remove(o);AMB.carts=[];AMB.grps=[];
  if(AMB.build)try{AMB.build()}catch(e){console.warn('ambient build',e);AMB.grps=[]}
  AMB.sig=AMB.sigf?AMB.sigf():'';ambGraph();AMB.tc={};for(const g of AMB.grps)AMB.tc[g.type]=(AMB.tc[g.type]||0)+1;
  const map=new Map();for(const g of AMB.grps)for(const s of g.spots)map.set(s.key,s);
  for(const c of civs){if(c.home){const h=map.get(c.home.key);c.home=h||null;if(h)h.res=c}
    const a=c.act;if(!a||!a.s)continue;const s=map.get(keep.get(c));
    if(s&&!s.occ){if(a.ph==='go'||a.ph==='do')s.occ=c;a.s=s;a.g=s.g}else{c.act=null;c.pose=null;c.legs=1}}}
/* low-frequency decisions (every 0.25 s): timers, next activity, danger avoidance, disaster flight */
function ambTick(dt){AMB.acc+=dt;if(AMB.acc<.25)return;const T=AMB.acc;AMB.acc=0;
  if(AMB.sigf&&(AMB.sigT-=T)<=0){AMB.sigT=2;const s=AMB.sigf();if(s!==AMB.sig)ambRebuild()}
  ambDangerScan();const dz=AMB.dz.length>0;
  let doing=0,calm=0;
  for(const c of civs){if(c.st!=='walk'){if(c.act)ambStop(c);continue}
    const p=c.g.position;
    if(dz){let ev=null;for(const d of AMB.dz)if(d.ev&&Math.hypot(p.x-d.x,p.z-d.z)<AMB_DZ){ev=d.ev;break}
      if(ev){setCiv(c,'panic',ev.x,ev.z);continue}}                    // disaster nearby: no gawking, run
    calm++;const a=c.act;
    if(!a){if(c.legs<=0)ambNext(c);else if(dz&&c.tgt&&ambPathBad(p.x,p.z,c.tgt.x,c.tgt.z))c.tgt=c.core?lobbyPt(c.core):roadNext(c);continue}
    if(dz&&a.ph!=='do'&&a.ph!=='down'&&ambRouteBad(p,a)){ambStop(c);c.legs=1;c.tgt=c.core?lobbyPt(c.core):roadNext(c);continue}
    if(a.ph!=='do')continue;doing++;a.t+=T;
    const ty=a.g.type;
    if((ty==='chat'||ty==='lchat')&&a.t>12&&!ambMates(a.g,c)){ambDone(c);continue}
    if(ty==='shop'&&a.t>a.ot){a.ot=a.t+rnd(3,7);a.ox=clamp(a.ox+rnd(-.8,.8),-.9,.9)}
    if(a.t>=a.dur)ambDone(c)}
  AMB.share=calm?doing/calm:0;
  for(const o of AMB.carts){const b=o.userData.b;o.visible=!(b&&(b.dead||b.frame))}}

/* ---------- fighters ---------- */
const lam=(c,e=0)=>new T.MeshLambertMaterial({color:c,emissive:e});
const cyl=(a,b,h,m)=>new T.Mesh(new T.CylinderGeometry(a,b,h,10),m);
function limb(len,r,m,x,y){const piv=new T.Group();piv.position.set(x,y,0);const l=cyl(r,r*.85,len,m);l.position.y=-len/2;piv.add(l);return piv}
function makeHero(){
  const g=new T.Group(),white=lam(0xf4efe6),gold=lam(0xffc93c,0x5a3800),dark=lam(0x3b3350);
  const body=cyl(.46,.36,1.15,white);body.position.y=1.3;
  const chest=new T.Mesh(new T.BoxGeometry(.56,.3,.1),gold);chest.position.set(0,1.55,.42);
  const head=new T.Mesh(new T.SphereGeometry(.32,12,10),white);head.position.y=2.15;
  const visor=new T.Mesh(new T.BoxGeometry(.5,.12,.2),gold);visor.position.set(0,2.18,.24);
  const cape=new T.Mesh(new T.PlaneGeometry(.95,1.4),new T.MeshLambertMaterial({color:0xff9d2e,side:T.DoubleSide}));cape.position.set(0,1.15,-.4);cape.rotation.x=.15;
  const aL=limb(.85,.12,white,-.6,1.8),aR=limb(.85,.12,white,.6,1.8),lL=limb(.75,.15,dark,-.2,.78),lR=limb(.75,.15,dark,.2,.78);
  g.add(body,chest,head,visor,cape,aL,aR,lL,lR);g.scale.setScalar(.78);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return {g,aL,aR,lL,lR};
}
function makeVillain(){
  const g=new T.Group(),rust=lam(0xa4532e),iron=lam(0x3a3038),eye=lam(0xff7a2a,0xff5a00);
  const body=new T.Mesh(new T.BoxGeometry(1.15,1.2,.8),rust);body.position.y=1.35;
  const belly=new T.Mesh(new T.BoxGeometry(.9,.4,.7),iron);belly.position.y=.78;
  const head=new T.Mesh(new T.BoxGeometry(.58,.52,.55),iron);head.position.y=2.2;
  const e1=new T.Mesh(new T.BoxGeometry(.14,.07,.05),eye),e2=e1.clone();e1.position.set(-.13,2.24,.28);e2.position.set(.13,2.24,.28);
  const sp=new T.ConeGeometry(.16,.5,6),s1=new T.Mesh(sp,iron),s2=new T.Mesh(sp,iron);s1.position.set(-.62,2.05,0);s2.position.set(.62,2.05,0);
  const aL=limb(1,.22,rust,-.78,1.85),aR=limb(1,.22,rust,.78,1.85),lL=limb(.7,.2,iron,-.28,.7),lR=limb(.7,.2,iron,.28,.7);
  const fist=new T.Mesh(new T.BoxGeometry(.5,.45,.5),iron);fist.position.y=-1.05;aR.add(fist);aL.add(fist.clone());
  g.add(body,belly,head,e1,e2,s1,s2,aL,aR,lL,lR);g.scale.setScalar(.93);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return {g,aL,aR,lL,lR};
}
function fighter(team){
  const parts=team==='h'?makeHero():makeVillain();scene.add(parts.g);
  return {...parts,team,name:team==='h'?'熾光':'鏽王',color:team==='h'?0xffc93c:0xff5a36,regen:team==='h'?1.5:.5,
    hp:100,gauge:0,face:0,kb:new T.Vector3(),vy:0,onGround:true,peak:0,atkT:0,swing:0,swingK:0,combo:0,comboT:0,
    dashT:0,dashCd:0,dodgeT:0,guard:false,stun:0,walk:0,elev:null,specCd:0,lastBy:null,combatT:99,freezeT:0,noGain:false,chan:null,busy:0,
    inp:{x:0,z:0,sprint:false,atk:false,dodge:false,guard:false,jump:false,ult:false,spec:false,ctx:false},
    ai:true,aiT:0,mode:'fight',stuckT:0,side:1,last:new T.Vector3(),guardT:0,wp:null,wpT:0};
}
const F={h:fighter('h'),v:fighter('v')};
const foe=f=>f===F.h?F.v:F.h;
const dist=(a,b)=>Math.hypot(a.g.position.x-b.g.position.x,a.g.position.z-b.g.position.z);
let player=F.h;

/* ---------- round state: cube, events, zone, hostages ---------- */
let state='menu',round=1,wins={h:0,v:0},timer=ROUND_T,role='h',lastCube=null;
const el=()=>ROUND_T-timer;
const CUBE_SPOTS=[{x:0,z:0,y:0,nm:'城市中央廣場'},{x:50,z:0,y:0,nm:'東側大街'},{x:-50,z:0,y:0,nm:'西側大街'},{x:0,z:-50,y:0,nm:'北側路口'}];
let cube=null;   // {x,z,phase:'warn'|'live',m,pillar}
let zoneR=999,zoneM=null;
let events=[];
let rally=null;
const rallyMat=new T.MeshBasicMaterial({color:0xff3b3b,transparent:true,opacity:.6,side:T.DoubleSide});
function clearRally(release){if(!rally)return;scene.remove(rally.m);
  if(release)for(const c of civs)if(c.st==='coerced'||c.st==='held'){standUp(c);setCiv(c,'panic',rally.x,rally.z)}
  rally=null}
const hostages=()=>civs.filter(c=>c.st==='coerced'||c.st==='held');

function gain(f,n,label,type){
  if(state!=='play'||f.noGain)return;
  if(n>0&&f.freezeT>0)return;
  if(round>1&&type==='rescue'&&f.team==='h')n*=1.3;
  if(round>1&&type==='combat'&&f.team==='v')n*=1.25;
  f.gauge=clamp(f.gauge+n,0,100);
  if(label&&f===player)toast(label,n<0?'#ff8080':f.team==='h'?'#ffc93c':'#ff7a52');
}
function hurt(e,n,from,kb,stun,launch,skill){
  if(state!=='play'||e.elev)return;
  const ep=e.g.position,dx=ep.x-from.g.position.x,dz=ep.z-from.g.position.z,l=Math.hypot(dx,dz)||1;
  e.combatT=0;from.combatT=0;
  if(e.dodgeT>0){if(e===player||from===player)toast('閃避','#9fe8ff');return}
  if(e.chan){
    if(e.chan.kind==='cube'){if(launch){e.gauge=Math.max(0,e.gauge-40);toast(`${e.name} 的魔方讀條被打斷・量表 −40`,'#fff');e.chan=null}else{n*=.8;stun=0;kb*=.3}}
    else e.chan=null;
  }
  if(e.guard&&(Math.sin(e.face)*-dx+Math.cos(e.face)*-dz)/l>0){
    if(launch){e.guard=false;e.stun=.7;toast('破防','#ff8080');n*=.5}
    else{n*=.2;kb*=.3;stun=0;ring(ep.x,ep.z,1.8,0x9fe8ff,.2);if(e===player||from===player)toast('格擋','#9fe8ff')}
  }
  e.hp=Math.max(0,e.hp-n);e.lastBy=from;
  e.kb.set(dx/l*kb,0,dz/l*kb);e.stun=Math.max(e.stun,stun);if(launch){e.vy=8;e.onGround=false}
  gain(from,skill?6:2,'','combat');
  // hero interrupting villain mischief
  if(from.team==='h'&&e.busy>0)gain(from,6,'阻止破壞 +6');
  ring(ep.x,ep.z,2.5,0xffffff,.25);shake(launch?.45:.22);
  if(e.hp<=0)endRound(from.team,'ko');
}
/* ---------- structural collapse (GHC-style): 4 load-bearing corner pillars per collapsible building ---------- */
let falls=[];
const warnTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='rgba(255,40,40,.35)';g.fillRect(0,0,64,64);
  g.strokeStyle='rgba(255,60,60,.9)';g.lineWidth=10;for(let i=-64;i<128;i+=24){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const rubbleMat=new T.MeshLambertMaterial({color:0x6a655f});
/* ---------- P1.5: realistic collapse rubble (VISUAL ONLY — the rubble colliders and their heights are unchanged) ----------
   Each collapsed street building gets one merged mesh per material: debris heap (Poly Haven CC0 'rubble'), broken concrete
   chunks/slabs (Poly Haven CC0 'concrete_debris'), facade fragments (the building's own facade material b.mat) and steel
   (rebar + bent window frames) -> 4 draw calls, ~3-6k triangles per pile. Meshes go into b.rub so buildCity removes them. */
const RUB=(()=>{
 const tl=new T.TextureLoader();
 const tex=(n,srgb)=>{const t=tl.load('./assets/ph/'+n+'.webp');t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 let M=null;
 const mats=()=>M||(M={
  heap:new T.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0,vertexColors:true,map:tex('rubble_d',true),normalMap:tex('rubble_n',false),normalScale:new T.Vector2(1.3,1.3)}),
  chunk:new T.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,vertexColors:true,map:tex('cdeb_d',true),normalMap:tex('cdeb_n',false)}),
  steel:new T.MeshStandardMaterial({color:0x4b4038,roughness:.55,metalness:.55}),
  deb:null,dust:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,31);
   gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(.5,'rgba(255,255,255,.42)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
   const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})()});
 const rng=n=>{let s=n>>>0;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)};
 const hash=(i,j,s)=>{let h=(Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
 const vn=(x,z,s)=>{const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz),a=hash(i,j,s),b=hash(i+1,j,s),c=hash(i,j+1,s),d=hash(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,z,s)=>vn(x*.38,z*.38,s)*.55+vn(x*1.1,z*1.1,s+7)*.3+vn(x*2.7,z*2.7,s+13)*.15;
 const sst=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
 // heap surface: sits 0-0.34 m (fallen body: 0.2-0.5 m) under each collider top, slopes to the ground ~1 m outside the collider edge
 function surf(B,x,z,s){let h=-.06;for(const k of B){const d=Math.min(x-k.x0,k.x1-x,z-k.z0,k.z1-z);if(d<-1.1)continue;const t=sst(-1.1,.9,d);
  h=Math.max(h,(k.h-(k.sink||.34)+fbm(x,z,s)*(k.sink?.3:.36))*t-.06*(1-t))}return h}
 const topAt=(B,x,z)=>{let t=0;for(const k of B)if(x>=k.x0&&x<=k.x1&&z>=k.z0&&z<=k.z1)t=Math.max(t,k.h);return t};
 function colorize(g,c){const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c[0];a[i*3+1]=c[1];a[i*3+2]=c[2]}g.setAttribute('color',new T.BufferAttribute(a,3));return g}
 function heapGeo(B,s){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const k of B){x0=Math.min(x0,k.x0);x1=Math.max(x1,k.x1);z0=Math.min(z0,k.z0);z1=Math.max(z1,k.z1)}
  x0-=1.2;x1+=1.2;z0-=1.2;z1+=1.2;const nx=Math.max(4,Math.min(40,Math.ceil((x1-x0)/1.3))),nz=Math.max(4,Math.min(40,Math.ceil((z1-z0)/1.3)));
  const pos=[],uv=[],col=[],idx=[],H=[];
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,y=surf(B,x,z,s);pos.push(x,y,z);uv.push(x/2,z/2);H.push(y);
   const n=fbm(x*1.9+40,z*1.9,s+3),c=.36+n*.26,w=y<.5?.88:1;col.push(c*w*.9,c*w*.93,c*w)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;if(Math.max(H[a],H[b],H[c],H[d])<=0)continue;idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
 // broken box: corners jittered (faces stay closed), optional sheared top (wedge) or a knocked-off corner; planar UVs at ~2 m per tile
 function piece(r,sx,sy,sz,jit,o={}){const g=new T.BoxGeometry(sx,sy,sz),p=g.attributes.position,u=g.attributes.uv,cor={},fin={};
  for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=(X>0)+2*(Y>0)+4*(Z>0);
   if(!fin[k]){const j=cor[k]=[(r()-.5)*jit*sx,(r()-.5)*jit*sy,(r()-.5)*jit*sz];let x=X+j[0],y=Y+j[1],z=Z+j[2];
    if(o.wedge&&Y>0&&X>0)y=-sy/2+sy*(.15+r()*.3);if(o.cut===k){x*=.3;y*=.55}fin[k]=[x,y,z]}
   const f=fin[k];p.setXYZ(i,f[0],f[1],f[2])}
  const ts=.5,ou=r()*4,ov=r()*4;
  for(let i=0;i<p.count;i++){const f=Math.floor(i/4),X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);u.setXY(i,ou+(f<2?Z:X)*ts,ov+(f===2||f===3?Z:Y)*ts)}
  g.computeVertexNormals();const t=(o.tint||.85+r()*.15)*.62,w=r()*.06;colorize(g,[t*(1+w),t,t*(1-w)]);g.userData.fin=fin;return g}
 // facade skin on the +z face of a piece, UVs in the facade's 12 m-per-repeat space (fu/fv = wall position in metres)
 function skin(pg,sx,sy,fu,fv){const g=new T.PlaneGeometry(sx,sy),p=g.attributes.position,u=g.attributes.uv,fin=pg.userData.fin;
  for(let i=0;i<4;i++){const k=(p.getX(i)>0)+2*(p.getY(i)>0)+4,c=fin[k];p.setXYZ(i,c[0],c[1],c[2]+.015);u.setXY(i,(c[0]+sx/2+fu)/12,(c[1]+sy/2+fv)/12)}
  g.computeVertexNormals();return g}
 const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3(1,1,1),_u=new T.Vector3(0,1,0),_d=new T.Vector3();
 const mat4=(x,y,z,rx,ry,rz)=>{_e.set(rx,ry,rz,'YXZ');_q.setFromEuler(_e);return _m.compose(_v.set(x,y,z),_q,_s).clone()};
 const yr=(gs,ref)=>{let lo=1e9,hi=-1e9;for(const g of ref||gs){g.computeBoundingBox();lo=Math.min(lo,g.boundingBox.min.y);hi=Math.max(hi,g.boundingBox.max.y)}return[lo,hi]};
 function bar(a,dir,L,rad){const g=new T.CylinderGeometry(rad,rad,L,4,1,true);g.deleteAttribute('uv');g.translate(0,L/2,0);
  _q.setFromUnitVectors(_u,_d.copy(dir).normalize());g.applyMatrix4(_m.makeRotationFromQuaternion(_q));g.translate(a.x,a.y,a.z);return g}
 // rebar tufts sticking out of the +x edge of a piece (in its local frame)
 function rebar(r,out,sx,sz,n){const L0=.5+r()*1.2;for(let i=0;i<n;i++){const z=(i/(Math.max(1,n-1))-.5)*Math.min(sz*.8,n*.28),L=L0*(.7+r()*.6),a=new T.Vector3(sx/2-.15,(r()-.5)*.08,z),
  d=new T.Vector3(1,(r()-.3)*.7,(r()-.5)*.35);out.push(bar(a,d,L,.032));if(r()<.4){const e=a.clone().addScaledVector(d.clone().normalize(),L-.02);out.push(bar(e,new T.Vector3(r()-.2,r()*1.2-.3,r()-.5),.3+r()*.5,.032))}}}
 function frame(r,out){const w=1.1+r()*.5,h=1.1+r()*.5,t=.07,miss=r()<.5?Math.floor(r()*4):-1,bs=[[0,h/2,w,t],[0,-h/2,w,t],[-w/2,0,t,h],[w/2,0,t,h],[0,0,t*.7,h]];
  bs.forEach(([x,y,a,c],i)=>{if(i===miss)return;const g=new T.BoxGeometry(a,c,t);g.deleteAttribute('uv');g.rotateZ((r()-.5)*.12);g.translate(x,y,0);out.push(g)})}
 const piles=[];let last={tris:0,pieces:0};
 function build(b,f,B){const mm=mats();
  for(let i=piles.length-1;i>=0;i--)if(!piles[i].parent){piles[i].geometry.dispose();if(piles[i].userData.ownMat)piles[i].material.dispose();piles.splice(i,1)} // piles removed by buildCity on reset
  const r=rng(Math.round(b.x*73.1+b.z*131.7)+(b.h*17|0)),s=(r()*1e5)|0,G={heap:[],chunk:[],fac:[],steel:[]},R=(a,c)=>a+r()*(c-a);
  const put=(list,m,mode,yv)=>{for(const g of list)g.applyMatrix4(m);const ref=list.filter(g=>!g.userData.noRef),[lo,hi]=yr(list,ref.length?ref:list),dy=mode==='top'?yv-hi:yv-lo;for(const g of list)g.translate(0,dy,0)};
  if(B[1])B[1].sink=.5; // fallen body: heap sits lower so the facade panels lying on it stay visible
  G.heap.push(heapGeo(B,s));const K=B[0],fw=b.w,fd=b.d;
  // 1) pancaked floor slabs on the footprint, many with rebar tufts
  const nS=Math.round(clamp(fw*fd/18,6,24));
  for(let i=0;i<nS;i++){const sx=R(2.4,5.4),sz=R(2.2,4.8),sy=R(.22,.34),x=R(K.x0+sx*.45,K.x1-sx*.45),z=R(K.z0+sz*.45,K.z1-sz*.45),steep=r()<.25;
   const g=piece(r,sx,sy,sz,.14,{cut:r()<.4?Math.floor(r()*8):-1,tint:R(.78,.95)}),list=[g];G.chunk.push(g);if(r()<.6){const reb=[];rebar(r,reb,sx,sz,3+Math.floor(r()*4));reb.forEach(q=>q.userData.noRef=1);G.steel.push(...reb);list.push(...reb)}
   put(list,mat4(x,0,z,R(-1,1)*(steep?.8:.32),r()*6.28,R(-1,1)*(steep?.7:.3)),'top',K.h+R(-.18,.3))}
  // 2) broken facade walls: leaning stubs along the footprint edges + a few face-up wall panels on the heap
  const sides=[[0,1,fw],[0,-1,fw],[1,0,fd],[-1,0,fd]];
  for(const[nx,nz,L]of sides){if(r()<.3)continue;const cnt=1+(L>14&&r()<.6?1:0);for(let i=0;i<cnt;i++){
   const W=R(2.8,5.5),H=R(2.6,4.2),t=.28,a=R(-.5,.5)*(L-W-1),cx=b.x+(nx?nx*(fw/2-.45):a),cz=b.z+(nz?nz*(fd/2-.45):a);
   const g=piece(r,W,H,t,.1,{cut:r()<.6?(r()<.5?6:7):-1,tint:.8}),sk=skin(g,W,H,3*Math.floor(r()*4),3+3*Math.floor(r()*2));
   put([g,sk],mat4(cx,0,cz,R(.15,.55),Math.atan2(nx,nz),R(-.12,.12)),'top',K.h+R(0,.38));G.chunk.push(g);G.fac.push(sk)}}
  for(let i=0;i<3+Math.floor(r()*3);i++){const W=R(3,5.5),H=R(3,6),x=R(K.x0+2.5,K.x1-2.5),z=R(K.z0+2.5,K.z1-2.5);
   const g=piece(r,W,H,.3,.12,{cut:Math.floor(r()*8),tint:.8}),sk=skin(g,W,H,3*Math.floor(r()*4),3*Math.floor(1+r()*3));
   put([g,sk],mat4(x,0,z,-Math.PI/2+R(-.3,.3),r()*6.28,R(-.25,.25)),'top',K.h+R(-.05,.3));G.chunk.push(g);G.fac.push(sk)}
  // 3) the fallen body: facade panels lying face-up along the fall direction (storeys run outward), floor slabs standing on edge between them
  const S=B[1];if(S){const dx=f.dx,dz=f.dz,along=dx?'x':'z',e0=dx>0?S.x0:dx<0?S.x1:dz>0?S.z0:S.z1,len=along==='x'?S.x1-S.x0:S.z1-S.z0,
    a0=along==='x'?S.z0:S.x0,a1=along==='x'?S.z1:S.x1,wid=a1-a0,ry=Math.atan2(-dx,-dz),sg=dx||dz;let t=0;
   const at=(u,v)=>along==='x'?[e0+sg*u,a0+v]:[a0+v,e0+sg*u];
   while(t<len-1){const sl=Math.min(len-t,R(3,6.2)),nP=wid>9?3:2;let v=R(0,.8);
    for(let p=0;p<nP&&v<wid-1.2;p++){const W=Math.min(wid-v,wid/nP*R(.75,1.05)),[x,z]=at(t+sl/2,v+W/2);
     if(r()<.82){const g=piece(r,W,sl,.34,.1,{cut:r()<.5?Math.floor(r()*8):-1,tint:.8}),sk=skin(g,W,sl,3*Math.floor(r()*4)+R(0,1),t+4.2);
      put([g,sk],mat4(x,0,z,-Math.PI/2+R(-.2,.2),ry+R(-.1,.1),R(-.22,.22)),'top',S.h+R(-.12,.22));G.chunk.push(g);G.fac.push(sk)}
     v+=W+R(.15,.6)}
    if(r()<.7&&t>0){const W=R(wid*.35,wid*.8),[x,z]=at(t+R(-.3,.3),R(.5,wid-W-.5)+W/2),g=piece(r,W,R(.8,1.3),.26,.2,{wedge:r()<.5,tint:R(.75,.9)}),list=[g];
     if(r()<.6){const reb=[];rebar(r,reb,W,.26,3+Math.floor(r()*3));reb.forEach(q=>q.userData.noRef=1);G.steel.push(...reb);list.push(...reb)}
     put(list,mat4(x,0,z,R(-.2,.2),ry+R(-.15,.15),0),'top',S.h+R(.05,.36));G.chunk.push(g)}
    t+=sl}}
  // 4) broken window frames lying on the heap
  for(let i=0;i<3+Math.floor(r()*4);i++){const k=B[Math.floor(r()*B.length)],x=R(k.x0+1,k.x1-1),z=R(k.z0+1,k.z1-1),fr=[];frame(r,fr);
   put(fr,mat4(x,0,z,-Math.PI/2+R(-.5,.5),r()*6.28,R(-.4,.4)),'bot',surf(B,x,z,s)-.05);G.steel.push(...fr)}
  // 5) loose rubble: chunks on top of the heap and a spill ring on the street around it
  const nC=Math.round(clamp((fw*fd+(S?(S.x1-S.x0)*(S.z1-S.z0):0))/7,36,110));
  for(let i=0;i<nC;i++){const spill=i%3===0,k=B[Math.floor(r()*B.length)];let x,z;
   if(spill){const side=Math.floor(r()*4),o=R(.2,2.2);x=side<2?(side?k.x1+o:k.x0-o):R(k.x0,k.x1);z=side<2?R(k.z0,k.z1):(side===2?k.z1+o:k.z0-o)}else{x=R(k.x0+.5,k.x1-.5);z=R(k.z0+.5,k.z1-.5)}
   const a=spill?R(.22,.55):R(.35,1.1),g=piece(r,a*R(.7,1.5),a*R(.5,1),a*R(.7,1.5),.45,{wedge:r()<.4,tint:R(.7,.98)});
   put([g],mat4(x,0,z,r()*6.28,r()*6.28,r()*6.28),'bot',Math.max(0,surf(B,x,z,s))-a*.2);
   if(spill||topAt(B,x,z)===0){g.computeBoundingBox();if(g.boundingBox.max.y>.6)g.translate(0,.6-g.boundingBox.max.y,0)}
   G.chunk.push(g)}
  // 6) jagged edge: broken blocks along every collider edge so the silhouette is not a smooth mound
  for(const k of B)for(const[ax,az,bx,bz]of[[k.x0,k.z0,k.x1,k.z0],[k.x1,k.z0,k.x1,k.z1],[k.x1,k.z1,k.x0,k.z1],[k.x0,k.z1,k.x0,k.z0]]){const L=Math.hypot(bx-ax,bz-az),n=Math.floor(L/2.3);
   for(let i=0;i<n;i++){if(r()<.3)continue;const t=(i+R(.2,.8))/n,ix=(bz-az)/L,iz=-(bx-ax)/L,o=R(-.9,.7),x=ax+(bx-ax)*t+ix*o,z=az+(bz-az)*t+iz*o; // (ix,iz) = outward edge normal
    if(topAt(B,x,z)>k.h)continue;const a=R(.55,1.3),g=piece(r,a*R(.8,1.6),a*R(.5,.9),a*R(.7,1.3),.4,{wedge:r()<.5,tint:R(.68,.92)});
    put([g],mat4(x,0,z,R(-.6,.6),r()*6.28,R(-.6,.6)),'top',Math.min(k.h+.3,Math.max(.25,surf(B,x,z,s))+a*R(.2,.5)));G.chunk.push(g)}}
  // merge -> one mesh per material
  let tris=0;const out=[],fm=b.mat.clone();fm.color.multiplyScalar(.74);if(fm.emissive)fm.emissive.set(0); // dusty copy of the facade (shares its textures)
  for(const[k,list]of Object.entries(G)){if(!list.length)continue;const mat=k==='fac'?fm:mm[k];
   const geo=T.BufferGeometryUtils.mergeBufferGeometries(list,false);list.forEach(g=>g.dispose());if(!geo)continue;
   const m=new T.Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;m.updateMatrix();m.userData.ownMat=k==='fac';scene.add(m);(b.rub=b.rub||[]).push(m);piles.push(m);out.push(m);
   tris+=(geo.index?geo.index.count:geo.attributes.position.count)/3}
  last={tris:Math.round(tris),meshes:out.length,pieces:Object.values(G).reduce((a,l)=>a+l.length,0)};return out}
 // dust cloud: soft billboards that grow and fade (<2 s). Uses the existing fx 'ring' updater (scale grows, opacity 1->0).
 function dust(c,n=14,h0=1,big=1){const mm=mats(),cx=(c.x0+c.x1)/2,cz=(c.z0+c.z1)/2,W=c.x1-c.x0,D=c.z1-c.z0;
  for(let i=0;i<n;i++){const m=new T.Sprite(new T.SpriteMaterial({map:mm.dust,color:i%3?0xa9a092:0x948b7e,transparent:true,depthWrite:false,rotation:Math.random()*6.28}));
   m.position.set(cx+(Math.random()-.5)*W*.95,h0+Math.random()*3*big,cz+(Math.random()-.5)*D*.95);m.scale.setScalar(.5);m.renderOrder=2;scene.add(m);
   fx.push({m,t:0,dur:1.2+Math.random()*.7,r:(6+Math.random()*8)*big,kind:'ring'})}}
 const debMat=()=>mats().deb||(M.deb=new T.MeshStandardMaterial({color:0x9b948a,roughness:.95,map:M.chunk.map,normalMap:M.chunk.normalMap}));
 mats(); // create materials + start the (small) texture downloads at load, so the first collapse doesn't pop
 return{build,dust,debMat,stats:()=>last}
})();
function initPillars(b){if(!b.razable)return;const ix=Math.min(1.5,b.w/4),iz=Math.min(1.5,b.d/4),hp=b.max/2.5;
  b.pil=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx,sz])=>({sx,sz,x:b.x+sx*(b.w/2-ix),z:b.z+sz*(b.d/2-iz),hp,max:hp,dead:false}))}
function pillarHit(b,dmg,by,px,pz){
  const live=b.pil.filter(p=>!p.dead);if(!live.length)return;
  if(px===undefined){const s=by?by.g.position:{x:b.x,z:b.z};px=s.x;pz=s.z}
  const p=live.reduce((a,c)=>Math.hypot(c.x-px,c.z-pz)<Math.hypot(a.x-px,a.z-pz)?c:a);
  p.hp-=dmg;
  if(p.hp<=0){p.dead=true;p.hp=0;ring(p.x,p.z,3,0xff8040,.4);shake(.35);debris(b,6);
    if(player.team==='v'||by===player)toast('承重柱斷裂','#ffb070');
    const dead=b.pil.filter(q=>q.dead),side=(f,v)=>b.pil.filter(q=>q[f]===v).every(q=>q.dead);
    if(dead.length>=3||side('sx',-1)||side('sx',1)||side('sz',-1)||side('sz',1))startFall(b,by);}
  b.hp=b.pil.reduce((s,q)=>s+q.hp,0);
}
function startFall(b,by){
  if(b.falling||b.dead)return;b.falling=true;b.unstable=false;if(b.ring){scene.remove(b.ring);b.ring=null}
  // tilt toward the broken side, snapped to the dominant axis
  const dead=b.pil.filter(q=>q.dead);let ax=dead.reduce((s,q)=>s+q.sx,0),az=dead.reduce((s,q)=>s+q.sz,0);
  if(!ax&&!az)ax=1;const dx=Math.abs(ax)>=Math.abs(az)?Math.sign(ax):0,dz=dx?0:Math.sign(az);
  const h=b.h,x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2;
  const crush={x0:dx<0?x0-h:x0,x1:dx>0?x1+h:x1,z0:dz<0?z0-h:z0,z1:dz>0?z1+h:z1};
  const shock={x0:crush.x0-8,x1:crush.x1+8,z0:crush.z0-8,z1:crush.z1+8};
  const wm=new T.Mesh(new T.PlaneGeometry(crush.x1-crush.x0,crush.z1-crush.z0),new T.MeshBasicMaterial({map:warnTex.clone(),transparent:true,depthWrite:false}));
  wm.material.map.needsUpdate=true;wm.material.map.repeat.set((crush.x1-crush.x0)/4,(crush.z1-crush.z0)/4);
  wm.rotation.x=-Math.PI/2;wm.position.set((crush.x0+crush.x1)/2,.07,(crush.z0+crush.z1)/2);scene.add(wm);
  falls.push({b,by,t:0,dx,dz,crush,shock,wm,base:b.m.position.clone()});
  toast('大樓即將倒塌！快離開紅色區域','#ff6060');shake(.5);
  const cx=(crush.x0+crush.x1)/2,cz=(crush.z0+crush.z1)/2;
  for(const c of civs){const p=c.g.position;if(!inBox(crush,p.x,p.z,2))continue;c.zone=2;
    if(c.st==='walk'||c.st==='panic'||c.st==='call'||c.st==='rescued'){setCiv(c,'panic',cx,cz);c.zone=2;
      // run straight out of the zone the short way
      const ex=Math.min(p.x-crush.x0,crush.x1-p.x),ez=Math.min(p.z-crush.z0,crush.z1-p.z);
      if(ex<ez){c.fx=p.x-crush.x0<crush.x1-p.x?-1:1;c.fz=0}else{c.fz=p.z-crush.z0<crush.z1-p.z?-1:1;c.fx=0}}}
}
const inBox=(r,x,z,m=0)=>x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m;
function updFalls(dt){
  for(const f of[...falls]){f.t+=dt;const b=f.b,m=b.m;
    f.wm.material.opacity=.55+Math.sin(f.t*18)*.35;
    if(f.t<1.5){m.rotation.set(0,0,0);m.position.copy(f.base);const w=Math.sin(f.t*40)*.01*f.t;m.rotation.z=-f.dx*w;m.rotation.x=f.dz*w}
    else if(f.t<2){if(!f.puff){f.puff=1;RUB.dust({x0:b.x-b.w/2,x1:b.x+b.w/2,z0:b.z-b.d/2,z1:b.z+b.d/2},7,.3,.6)} // P1.5: dust bursting from the failed base as it tips
      const k=(f.t-1.5)/.5,a=k*k*Math.PI/2;
      const px=b.x+f.dx*b.w/2,pz=b.z+f.dz*b.d/2,q=new T.Quaternion().setFromAxisAngle(new T.Vector3(f.dz,0,-f.dx),a);
      const rel=new T.Vector3(f.base.x-px,f.base.y,f.base.z-pz).applyQuaternion(q);m.position.set(px+rel.x,rel.y,pz+rel.z);m.quaternion.copy(q)}
    else{impact(f);falls=falls.filter(x=>x!==f)}
  }
}
function impact(f){
  const b=f.b,c=f.crush,s=f.shock;
  scene.remove(f.wm);b.dead=true;b.falling=false;b.col.off=true;b.ts=1;b.m.visible=false;flowDirty=true;
  shake(1.1);debris(b,24);ring((c.x0+c.x1)/2,(c.z0+c.z1)/2,Math.max(c.x1-c.x0,c.z1-c.z0)*.7,0xc8bfb0,.8);
  // permanent rubble: footprint heap + the fallen body lying along the tilt direction (both low enough to jump onto)
  // P1.5: colliders exactly as before; the visible pile is built by RUB.build from the same boxes (plain boxes only as a fallback)
  const RB=[],addR=(x0,x1,z0,z1,h)=>{RB.push({x0,x1,z0,z1,h});addCol({x0,x1,z0,z1,y0:0,y1:h,kind:'rubble'})};
  addR(b.x-b.w/2,b.x+b.w/2,b.z-b.d/2,b.z+b.d/2,1.9);
  if(f.dx>0)addR(b.x+b.w/2,c.x1,c.z0+1,c.z1-1,1.4);if(f.dx<0)addR(c.x0,b.x-b.w/2,c.z0+1,c.z1-1,1.4);
  if(f.dz>0)addR(c.x0+1,c.x1-1,b.z+b.d/2,c.z1,1.4);if(f.dz<0)addR(c.x0+1,c.x1-1,c.z0,b.z-b.d/2,1.4);
  try{RUB.build(b,f,RB)}catch(e){console.warn('P1.5 rubble fallback',e);for(const k of RB){const r=new T.Mesh(new T.BoxGeometry(k.x1-k.x0,k.h,k.z1-k.z0),rubbleMat);r.position.set((k.x0+k.x1)/2,k.h/2,(k.z0+k.z1)/2);r.castShadow=r.receiveShadow=true;scene.add(r);(b.rub=b.rub||[]).push(r)}}
  RUB.dust(c,20,.8,1.2);
  // fighters: crush = 45% max HP (never below 1 HP) + 1.8 s knockdown; shockwave = light damage + blown 6 m away
  for(const p of[F.h,F.v]){const q=p.g.position;if(p.ride)continue;
    if(inBox(c,q.x,q.z)){p.hp=Math.max(1,p.hp-45);p.stun=1.8;q.y=Math.max(q.y,groundAt(q.x,q.z,50)[0]);p.vy=0;p.onGround=true;p.peak=q.y;if(p.chan&&p.chan.kind==='cube'){p.gauge=Math.max(0,p.gauge-40);p.chan=null}else p.chan=null;
      if(p===player)toast('被倒塌的大樓壓中 −45','#ff6060');ring(q.x,q.z,3,0xffffff,.3)}
    else if(inBox(s,q.x,q.z)){p.hp=Math.max(1,p.hp-8);const ax=q.x-(c.x0+c.x1)/2,az=q.z-(c.z0+c.z1)/2,l=Math.hypot(ax,az)||1;p.kb.set(ax/l*23,0,az/l*23);p.vy=7;p.onGround=false;p.stun=.8;
      if(p.chan&&p.chan.kind==='cube'){p.gauge=Math.max(0,p.gauge-40)}p.chan=null;if(p===player)toast('被倒塌氣浪吹飛','#ffb070')}}
  // civilians still inside the crush zone are lost
  let lost=0;for(const v of civs){const q=v.g.position;if(v.st==='gone'||v.st==='dead')continue;
    if(inBox(c,q.x,q.z)){v.st='gone';scene.remove(v.g);casualties++;lost++}else v.zone=0}
  // glass shatters inside the shockwave; buildings under the falling body take heavy damage (can chain)
  for(const g of cols)if(!g.off&&g.kind==='glass'&&inBox(s,(g.x0+g.x1)/2,(g.z0+g.z1)/2))breakCol(g);
  for(const o of blds)if(o!==b&&solid(o)&&!o.frame&&!o.falling&&o.x+o.w/2>c.x0&&o.x-o.w/2<c.x1&&o.z+o.d/2>c.z0&&o.z-o.d/2<c.z1)hitBld(o,o.max*.6,null,b.x,b.z);
  for(const l of lamps)if(!l.down&&inBox(c,l.g.position.x,l.g.position.z)){l.down=true;l.g.rotation.z=Math.PI/2*.92}
  chaos((c.x0+c.x1)/2,(c.z0+c.z1)/2,null,false);
  if(lost&&f.by&&f.by.team==='h'){gain(f.by,-25,'倒塌誤傷市民 −25・集氣凍結 5 秒');f.by.freezeT=5}
  if(f.by&&f.by.team==='v'){gain(f.by,35,'大樓倒塌 +35');if(lost)gain(f.by,Math.min(40,lost*8),`波及市民 ${lost} 人 +${Math.min(40,lost*8)}`)}
  if(lost&&(player.team==='h'))toast(`倒塌造成 ${lost} 名市民罹難`,'#ff8080');
}
function finishFalls(){for(const f of[...falls]){const by=f.by;f.by=null;impact(f)}falls=[]}
function hitBld(b,dmg,by,px,pz,py){
  if(!solid(b)||b.frame||b.falling)return;b.flash=.15;
  // a fighter's blow above the ground floor only cracks the facade; light normal attacks only scratch the 1F structure
  const fighter=by&&by.g,upper=fighter&&py!==undefined&&py>STRUCT_H;
  if(fighter&&dmg<LIGHT_HIT)dmg*=LIGHT_MUL;
  if(!upper){if(b.pil)pillarHit(b,dmg,by,px,pz);else b.hp-=dmg}
  chaos(b.x,b.z,by,by&&by.team==='v');
  for(const c of civs)if((c.st==='walk'||c.st==='panic')&&boxDist(b,c.g.position.x,c.g.position.z)<4&&by&&by.team==='v')setCiv(c,'danger');
  if(b.falling)return;
  if(!b.unstable&&(b.pil?b.pil.some(q=>q.dead):b.hp<b.max*.4)&&b.hp>0){b.unstable=true;b.uT=0;
    b.ring=new T.Mesh(new T.RingGeometry(Math.max(b.w,b.d)*.5+1,Math.max(b.w,b.d)*.5+2,40),new T.MeshBasicMaterial({color:0xffa020,transparent:true,opacity:.6,side:T.DoubleSide}));
    b.ring.rotation.x=-Math.PI/2;b.ring.position.set(b.x,.08,b.z);scene.add(b.ring);
    if(player.team==='h')toast('出現危樓，可前往加固','#ffa020')}
  if(!b.pil&&b.hp<=0)collapse(b,by);
}
function collapse(b,by){
  if(b.pil){startFall(b,by);return}
  flowDirty=true;
  b.unstable=false;if(b.ring){scene.remove(b.ring);b.ring=null}
  if(b.razable){b.dead=true;b.ts=1.4/b.h;b.mat.map=null;b.mat.color.set(0x5a5360)}
  else{b.frame=true;b.ts=.5;b.mat.map=null;b.mat.color.set(0x3c3844)}
  b.mat.needsUpdate=true;debris(b);shake(.6);
  {let hk=0;for(const c of civs)if((ALIVE.has(c.st)||c.st==='hurt')&&boxDist(b,c.g.position.x,c.g.position.z)<3){hk++;hurtCiv(c,by&&by.team==='v'?by:null,Math.sign(c.g.position.x-b.x),Math.sign(c.g.position.z-b.z),999)}
   if(hk&&by&&by.team==='h'){gain(by,-25,'倒塌誤傷市民 −25・集氣凍結 5 秒');by.freezeT=5}}   // hero-caused collapse: one −25 per collapse (author 2026-12-22)
  chaos(b.x,b.z,by,false);
  if(by&&by.team==='v')gain(by,20,b.razable?'摧毀建築 +20':'打成鋼骨 +20');
}
const COMBO=[{d:6,kb:5,st:.28,cd:.3},{d:7,kb:6,st:.32,cd:.34},{d:13,kb:20,st:.8,cd:.6,launch:true}];
function attack(f){
  const e=foe(f),p=f.g.position;
  if(dist(f,e)<5.5&&Math.abs(e.g.position.y-p.y)<3)f.face=Math.atan2(e.g.position.x-p.x,e.g.position.z-p.z);
  else if(f===player&&Math.hypot(f.inp.x,f.inp.z)<.15)f.face=yaw+Math.PI;
  f.combo=f.comboT>0?(f.combo+1)%3:0;const k=COMBO[f.combo],m=f.team==='v'?1.15:1;
  f.swing=.28;f.swingK=f.combo;f.atkT=k.cd*m;f.comboT=k.cd*m+.45;
  const fw={x:Math.sin(f.face),z:Math.cos(f.face)};
  const ex=e.g.position.x-p.x,ez=e.g.position.z-p.z,d=Math.hypot(ex,ez);
  if(d<2.8&&Math.abs(e.g.position.y-p.y)<2&&(ex*fw.x+ez*fw.z)/(d||1)>.2)hurt(e,k.d*m,f,k.kb,k.st,k.launch,false);
  if(p.y<2)for(const c of civs){if(!ALIVE.has(c.st)&&c.st!=='hurt')continue;const cx=c.g.position.x-p.x,cz=c.g.position.z-p.z,cd=Math.hypot(cx,cz);
    if(cd<2.4&&(cx*fw.x+cz*fw.z)/(cd||1)>.3){if(f.team==='v')f.busy=1.5;hurtCiv(c,f,cx/(cd||1),cz/(cd||1),k.d*m)}}
  {const qx=p.x+fw.x*1.3,qz=p.z+fw.z*1.3,qy=p.y+1;let best=null,bd=1.3;
    for(const c of cols){if(c.off||!HITTABLE.has(c.kind)||qy<c.y0-.6||qy>c.y1+.6)continue;if(c.kind==='bld'&&(c.ref.frame||c.y1<=p.y+.5))continue;
      const d=Math.hypot(Math.max(c.x0-qx,0,qx-c.x1),Math.max(c.z0-qz,0,qz-c.z1));if(d<bd){bd=d;best=c}}
    if(best){hitCol(best,k.launch?40:24,f,qx,qz,p.y+.5);if(f.team==='v'&&best.kind==='bld')f.busy=1.5}}
  // street lamps fall to anyone's blows (hero too); only the villain is rewarded for it
  if(p.y<2)for(const l of lamps)if(!l.down&&Math.hypot(l.g.position.x-p.x-fw.x,l.g.position.z-p.z-fw.z)<2.2){l.down=true;l.g.rotation.z=Math.PI/2*.92;l.g.rotation.y=f.face;if(f.team==='v'){gain(f,8,'撞倒路燈 +8');f.busy=1.5}}
  if(f.team==='v'){
    if(p.y<2){
      chaos(p.x,p.z,f,true);
      for(const ev of events)if(Math.hypot(ev.x-p.x,ev.z-p.z)<5)detonate(ev,f)}
  }else if(p.y<2)chaos(p.x,p.z,f,false);
}
function ult(f){
  const e=foe(f),p=f.g.position;f.gauge=0;shake(.9);f.noGain=true;
  if(f.team==='h'){
    ring(p.x,p.z,16,0xffc93c,.7);ring(p.x,p.z,10,0xffffff,.5);toast('必殺・晨光壁壘','#ffc93c');
    if(dist(f,e)<14)hurt(e,28,f,20,1,true,true);
    for(const c of civs)if(['danger','hurt','coerced','held'].includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<16){standUp(c);setCiv(c,'rescued')}
  }else{
    ring(p.x,p.z,14,0xff5a36,.7);ring(p.x,p.z,8,0xffb070,.5);toast('必殺・鏽蝕崩落','#ff7a52');
    if(dist(f,e)<12)hurt(e,28,f,20,1,true,true);
    for(const c of civs){const cx=c.g.position.x-p.x,cz=c.g.position.z-p.z,cd=Math.hypot(cx,cz);if(cd<10)hurtCiv(c,f,cx/(cd||1),cz/(cd||1),999)}
    for(const b of blds)if(solid(b)&&boxDist(b,p.x,p.z)<12)hitBld(b,500,f,p.x,p.z);
    for(const c of cols)if(!c.off&&c.core&&HITTABLE.has(c.kind)&&Math.abs((c.y0+c.y1)/2-p.y)<6&&Math.hypot((c.x0+c.x1)/2-p.x,(c.z0+c.z1)/2-p.z)<12)hitCol(c,300,f);
    chaos(p.x,p.z,f,true);
  }
  f.noGain=false;
}
function special(f){
  const p=f.g.position;
  if(f.team==='v'){
    const hs=hostages();
    if(hs.length&&rally&&Math.hypot(F.h.g.position.x-rally.x,F.h.g.position.z-rally.z)<14){
      for(const c of hs){standUp(c);hurtCiv(c,null,rnd(-1,1),rnd(-1,1),999)}
      gain(f,15,'處決人質 +15');clearRally(false);f.specCd=4;f.busy=2;return}
    if(hs.length)return;
    const tg=civs.filter(c=>['walk','panic','danger','call'].includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<12);
    if(!tg.length){if(f===player)toast('附近沒有市民','#ff8080');return}
    clearRally(false);
    const m=new T.Mesh(new T.RingGeometry(2.2,2.6,40),rallyMat);m.rotation.x=-Math.PI/2;m.position.set(p.x,.06,p.z);scene.add(m);
    rally={x:p.x,z:p.z,t:0,m};
    for(const c of tg)setCiv(c,'coerced');
    ring(p.x,p.z,12,0xff3b3b,.6);if(f===player)toast(`威脅 ${tg.length} 名市民集合`,'#ff7a52');f.specCd=5;f.busy=2;
  }else{
    const tg=civs.filter(c=>['walk','panic','danger','call'].includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<12);
    for(const c of tg){standUp(c);setCiv(c,'rescued',p.x,p.z)}
    ring(p.x,p.z,12,0x5dff8a,.6);if(tg.length)gain(f,Math.min(10,tg.length*2),`疏散 ${tg.length} 名市民`);f.specCd=8;
  }
}
/* ===== 通用情境鍵 #bCtx（作者 2026-12-22：疏散/威脅併入情境鍵、移除 #bSpec） =====
   優先順序：啟動魔方 ＞ 電梯 ＞ 處決 ＞ 疏散（英雄）／威脅（反派）。
   只做「判定＋轉成原本的 i.ctx / i.spec」，規則與數值仍完全由 special()／魔方／電梯原碼決定。
   玩家與連線客機送 i.cx；AI 不送 i.cx，照舊直接用 i.spec / i.ctx。 */
const CTX_CIV_ST=['walk','panic','danger','call'];   // 與 special() 相同的可影響市民狀態
let ctxRemoteRally=null;   // 連線客機：本機沒有 rally 物件，由 net.js 依快照填 {x,z} 供 HUD 判定「處決」
function ctxPick(f){
  if(nearCube(f)&&f.gauge>=100)return{a:'cube',t:'啟動魔方'};
  const la=liftAct(f);if(la)return{a:'lift',t:la.mode==='call'?'呼叫電梯':'電梯',la};
  const p=f.g.position;
  if(f.team==='v'){const hs=hostages();
    const rl=rally||ctxRemoteRally;
    if(hs.length&&rl&&Math.hypot(F.h.g.position.x-rl.x,F.h.g.position.z-rl.z)<14)return{a:'spec',t:'處決'};
    if(hs.length)return{a:null,t:'處決'}}   // 已有人質但英雄不在 14m 內：special() 本來就不會動作
  const n=civs.some(c=>CTX_CIV_ST.includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<12);
  return{a:n?'spec':null,t:f.team==='v'?'威脅':'疏散'}}
function ctxPress(f){const k=ctxPick(f);if(k.a==='cube'||k.a==='lift')f.inp.ctx=true;else if(k.a==='spec')f.inp.spec=true}
/* ===== /通用情境鍵 ===== */
/* ===== 英雄疏散加成（作者 2026-12-22 定案方案 A） =====
   只限「英雄疏散 special() 這一下」轉成 rescued 的市民：
   1) 撤離跑速 ×1.3（5.5→7.15 m/s；跛行仍先減半再 ×1.3），轉成其他狀態即失效；
   2) 3 秒護盾：非致命傷（hurtCiv 的 dmg<CIV_LETHAL）只推開不受傷，致命傷（必殺/倒塌/≥30）照常；
   3) 頭上沿用 rescued 綠色標記（c.mk 0x5dff8a），護盾期間腳下淡綠光圈（房主端）；
   4) 撤離路線沿用既有 rescued 流程/流場。集氣、冷卻、範圍皆不變（全在原 special()）。 */
const EVAC_SHIELD=3,EVAC_SPD=1.3;
const evacRingGeo=new T.RingGeometry(.55,.75,28),evacRingMat=new T.MeshBasicMaterial({color:0x5dff8a,transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false});
const evacShielded=new Set();
function evacSpd(c){return c.evacRun&&c.st==='rescued'?EVAC_SPD:1}
function evacDrop(c){c.evacT=0;evacShielded.delete(c);if(c.evacRing){scene.remove(c.evacRing);c.evacRing=null}}
const specialEvac0=special;
special=function(f){
  if(f.team!=='h')return specialEvac0(f);
  const was=new Set(civs.filter(c=>c.st==='rescued'));
  specialEvac0(f);
  for(const c of civs)if(c.st==='rescued'&&!was.has(c)){c.evacRun=true;c.evacT=EVAC_SHIELD;evacShielded.add(c);
    if(!c.evacRing){c.evacRing=new T.Mesh(evacRingGeo,evacRingMat);c.evacRing.rotation.x=-Math.PI/2;scene.add(c.evacRing)}}};
const setCivEvac0=setCiv;
setCiv=function(c,st,sx,sz){if(st!=='rescued'){c.evacRun=false;if(c.evacT>0)evacDrop(c)}return setCivEvac0(c,st,sx,sz)};
const hurtCivEvac0=hurtCiv;
let evacBlocked=false;   // 這一下被護盾擋掉（intel.js 據此不發「市民傷亡」情報）
hurtCiv=function(c,by,kx=0,kz=0,dmg=0){evacBlocked=false;
  if(c.evacT>0&&ALIVE.has(c.st)&&dmg<CIV_LETHAL){const p=c.g.position;p.x+=kx*.8;p.z+=kz*.8;collide(p,.4);evacBlocked=true;return}   // 護盾：只推開
  return hurtCivEvac0(c,by,kx,kz,dmg)};
const updCivsEvac0=updCivs;
updCivs=function(dt){const r=updCivsEvac0(dt);
  for(const c of evacShielded){if(!ALIVE.has(c.st)||!civs.includes(c)){evacDrop(c);continue}c.evacT-=dt;if(c.evacT<=0){evacDrop(c);continue}
    if(c.evacRing){const p=c.g.position;c.evacRing.position.set(p.x,p.y+.06,p.z);c.evacRing.visible=c.g.visible}}
  return r};
/* ===== /英雄疏散加成 ===== */
function land(f,h){
  h=Math.min(h,30);const p=f.g.position,e=foe(f),r=3+h*.25;
  ring(p.x,p.z,r,f.color,.5);shake(Math.min(.8,.2+h*.03));
  const ep=e.g.position;if(Math.hypot(ep.x-p.x,ep.z-p.z)<r&&Math.abs(ep.y-p.y)<3)hurt(e,Math.min(22,4+h*.8),f,14,.6,true,true);
  if(p.y<1)for(const c of civs){if(!ALIVE.has(c.st))continue;const cx=c.g.position.x-p.x,cz=c.g.position.z-p.z,cd=Math.hypot(cx,cz);
    if(cd<r){if(f.team==='v')hurtCiv(c,f,cx/(cd||1),cz/(cd||1),Math.min(22,4+h*.8)>=20?999:0);else if(c.st==='walk')setCiv(c,'panic',p.x,p.z)}}
  if(f===player&&h>8)toast(`高空落地 ${h|0}m`,'#fff');
}

/* events: fire / crash */
const fireM=new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.85}),smokeM=new T.MeshLambertMaterial({color:0x555060,transparent:true,opacity:.7});
const carGeo=new T.BoxGeometry(2,1.3,4.4);
function spawnEvent(){
  const far=(x,z)=>Math.hypot(x-F.h.g.position.x,z-F.h.g.position.z)>40&&Math.hypot(x-F.v.g.position.x,z-F.v.g.position.z)>40;
  let ev=null;
  const cand=blds.filter(b=>solid(b)&&!b.frame&&far(b.x,b.z));
  if(Math.random()<.5&&cand.length){const b=pick(cand),side=Math.random()<.5?1:-1,x=b.x+side*(b.w/2+2.5),z=b.z;
    ev={type:'fire',x,z,b,ms:[],trapped:[],t:0,prog:0};
    for(let i=0;i<6;i++){const f=new T.Mesh(new T.ConeGeometry(1.2,3,6),fireM);f.position.set(b.x+side*(b.w/2+.2),rnd(1,top(b)*.6),b.z+rnd(-b.d/2,b.d/2));scene.add(f);ev.ms.push(f)}
  }else{let p;for(let k=0;k<20;k++){p=roadPoint();if(far(p.x,p.z))break}
    ev={type:'crash',x:p.x,z:p.z,ms:[],trapped:[],t:0,prog:0};
    for(const[o,r,c]of[[-1.6,.5,0x3a6ea8],[1.6,-.4,0xb03a3a]]){const m=new T.Mesh(carGeo,lam(c));m.position.set(p.x+o,.65,p.z);m.rotation.y=r;m.castShadow=true;scene.add(m);ev.ms.push(m)}
    for(let i=0;i<3;i++){const s=new T.Mesh(new T.SphereGeometry(1,8,6),smokeM);s.position.set(p.x+rnd(-1,1),2+i*1.4,p.z);scene.add(s);ev.ms.push(s)}
  }
  for(let i=0;i<3;i++){const c=makeCiv(ev.x+rnd(-2,2),ev.z+rnd(-2,2),'danger');c.trap=ev;ev.trapped.push(c)}
  events.push(ev);
  toast(ev.type==='fire'?'突發災害：大樓失火，有市民受困':'突發災害：車禍，有市民受困','#ffa020');
}
function endEvent(ev){for(const m of ev.ms)scene.remove(m);events=events.filter(e=>e!==ev)}
function resolveEvent(ev){for(const c of ev.trapped)if(c.st==='danger'){standUp(c);c.trap=null;setCiv(c,'rescued')}
  ring(ev.x,ev.z,6,0x5dff8a,.6);endEvent(ev);gain(F.h,30,'解除災害 +30','rescue')}
function detonate(ev,by){
  ring(ev.x,ev.z,10,0xff7a1a,.6);ring(ev.x,ev.z,6,0xffe08a,.4);shake(.7);
  for(const c of ev.trapped)if(c.st==='danger'){c.trap=null;hurtCiv(c,null,rnd(-1,1),rnd(-1,1),999)}
  if(ev.b)hitBld(ev.b,150,by);
  const ep=F.h.g.position;if(Math.hypot(ep.x-ev.x,ep.z-ev.z)<8)hurt(F.h,10,by,14,.5,true,true);
  endEvent(ev);gain(by,15,'引爆災害 +15');by.busy=1.5;
}

/* ---------- channeling ---------- */
function nearCube(f){const p=f.g.position;return cube&&cube.phase==='live'&&Math.abs(p.y-cube.y)<2&&Math.hypot(p.x-cube.x,p.z-cube.z)<3.5}
function startChan(f,kind,ref,dur){f.chan={kind,ref,t:0,dur}}
function updChan(f,dt){
  const c=f.chan;if(!c)return;const p=f.g.position,i=f.inp;
  if(Math.hypot(i.x,i.z)>.3||i.atk||i.jump||i.dodge||f.stun>0){f.chan=null;return}
  c.t+=dt;
  if(c.kind==='cube'){if(!nearCube(f)||f.gauge<100){f.chan=null;return}if(c.t>=c.dur){f.chan=null;endRound(f.team,'cube')}}
  else if(c.kind==='event'){if(!events.includes(c.ref)||Math.hypot(p.x-c.ref.x,p.z-c.ref.z)>5){f.chan=null;return}if(c.t>=c.dur){f.chan=null;resolveEvent(c.ref)}}
  else if(c.kind==='fix'){const b=c.ref;if(!b.unstable||boxDist(b,p.x,p.z)>3){f.chan=null;return}
    if(c.t>=c.dur){f.chan=null;b.unstable=false;b.hp=b.max*.7;if(b.pil){for(const q of b.pil)if(q.dead){q.dead=false;q.hp=q.max*.5}b.hp=b.pil.reduce((s,q)=>s+q.hp,0)}if(b.ring){scene.remove(b.ring);b.ring=null}ring(b.x,b.z,Math.max(b.w,b.d)*.6,0x5dff8a,.6);gain(F.h,20,'加固危樓 +20','rescue')}}
}
/* hero auto-starts rescue channels when standing still nearby */
function heroAutoChan(f){
  if(f.team!=='h'||f.chan||!f.onGround||f.g.position.y>1||Math.hypot(f.inp.x,f.inp.z)>.3)return;
  const p=f.g.position;
  for(const ev of events)if(Math.hypot(p.x-ev.x,p.z-ev.z)<5){startChan(f,'event',ev,3);return}
  for(const b of blds)if(b.unstable&&boxDist(b,p.x,p.z)<3){startChan(f,'fix',b,3);return}
}

function updFighter(f,dt){
  const p=f.g.position,i=f.inp;
  f.atkT-=dt;f.dashCd-=dt;f.dashT-=dt;f.dodgeT-=dt;f.swing-=dt;f.comboT-=dt;f.specCd-=dt;f.freezeT-=dt;f.busy-=dt;f.combatT+=dt;
  if(state==='play'&&f.combatT>5)gain(f,f.regen*dt);
  if(f.ride){updRide(f,dt);return}
  const kbSp=f.kb.length();let mx=f.kb.x*dt,mz=f.kb.z*dt;f.kb.multiplyScalar(Math.pow(.02,dt));
  let mv=0;f.guard=false;
  if(f.stun>0){f.stun-=dt;f.vx=f.vz=0}
  else if(state==='play'){
    updChan(f,dt);
    if(f.chan)f.vx=f.vz=0;
    if(!f.chan){
      f.guard=i.guard&&f.onGround;
      const slow=1;   // stairs no longer slow fighters down (author 2026-12-22)
      const l=Math.hypot(i.x,i.z),base=(f.guard?(f.team==='v'?11:12)*.35:(f.team==='v'?(i.sprint?11:6.5):(i.sprint?12:7)))*slow;  // guarding keeps the original 35% of top speed
      if(f.dashT>0){mx+=Math.sin(f.face)*22*dt*slow;mz+=Math.cos(f.face)*22*dt*slow}
      else{let tx=0,tz=0;if(l>.15){const nx=i.x/l,nz=i.z/l,sp=base*Math.min(1,l);tx=nx*sp;tz=nz*sp;if(!f.guard||f.atkT>0)f.face=Math.atan2(nx,nz)}
        f.vx=f.vx||0;f.vz=f.vz||0;const up=tx*tx+tz*tz>f.vx*f.vx+f.vz*f.vz,k=Math.min(1,dt*(up?7:11));f.vx+=(tx-f.vx)*k;f.vz+=(tz-f.vz)*k;
        mx+=f.vx*dt;mz+=f.vz*dt;if(Math.hypot(f.vx,f.vz)>.6)mv=1}
      if(i.dodge&&f.dashCd<=0){if(l>.15)f.face=Math.atan2(i.x,i.z);f.dashT=.25;f.dodgeT=.3;f.dashCd=1;ring(p.x,p.z,2,0x9fe8ff,.3,p.y+.15)}
      if(i.jump&&f.onGround){f.vy=12;f.onGround=false;f.peak=p.y}
      if(i.atk&&f.atkT<=0&&!f.guard)attack(f);
      if(i.ult&&f.gauge>=100)ult(f);
      if(i.cx){i.cx=false;ctxPress(f)}   // 通用情境鍵：依優先順序轉成 i.ctx / i.spec
      if(i.spec&&f.specCd<=0)special(f);
      if(i.ctx){
        if(nearCube(f)&&f.gauge>=100){startChan(f,'cube',null,el()>=210?2:4);toast(`${f.name} 開始啟動魔方！`,'#fff')}
        else{const a=liftAct(f);if(a){if(a.mode==='call'){liftCall(a.k,a.lv);if(f===player)toast('已呼叫電梯','#9ad8ff')}else liftGo(a.k,a.lv<17?18:0)}}
      }
      heroAutoChan(f);
    }
  }
  const wasG=f.onGround;
  f.vy-=30*dt;let ny=p.y+f.vy*dt;
  if(f.vy>0&&ny+1.8>ceilAt(p.x,p.z,p.y)){f.vy=0;ny=p.y}
  p.y=ny;f.peak=Math.max(f.peak,p.y);
  const steps=Math.max(1,Math.ceil(Math.hypot(mx,mz)/.3));let wall=null;
  for(let st=0;st<steps;st++){p.x+=mx/steps;p.z+=mz/steps;
    if(wasG){const[g]=groundAt(p.x,p.z,p.y);if(g>p.y)p.y=g}
    wall=pushOut(p,.5,p.y,f)||wall}
  if(wall&&kbSp>11&&HITTABLE.has(wall.kind)){const by=f.lastBy||foe(f);hitCol(wall,60,by,p.x,p.z,p.y+.5);f.hp=Math.max(0,f.hp-6);f.kb.set(0,0,0);shake(.5);ring(p.x,p.z,3,0xffb070,.3,p.y+.2);
    if(f===player||by===player)toast('撞進牆裡','#ffb070');if(f.hp<=0&&state==='play')endRound(foe(f).team,'ko')}
  p.x=clamp(p.x,-EDGE,EDGE);p.z=clamp(p.z,-EDGE,EDGE);
  const[gy]=groundAt(p.x,p.z,p.y);
  if(wasG&&f.vy<=0&&p.y>gy&&p.y-gy<.7)p.y=gy;
  if(p.y<=gy){const fall=f.peak-gy;if(!f.onGround&&fall>4&&f.vy<-12)land(f,fall);p.y=gy;f.vy=0;f.onGround=true;f.peak=gy}
  else if(p.y-gy>.05)f.onGround=false;
  let r=f.g.rotation.y,dr=((f.face-r+Math.PI*3)%(Math.PI*2))-Math.PI;f.g.rotation.y=r+dr*Math.min(1,dt*14);
  f.walk+=dt*(mv&&f.onGround?13:0);const sw=mv&&f.onGround?Math.sin(f.walk)*.8:0;
  f.lL.rotation.x=f.onGround?sw:-.6;f.lR.rotation.x=f.onGround?-sw:.3;
  const s=f.swing>0?Math.sin((f.swing/.28)*Math.PI):0,ch=f.chan?-2.6:null;
  f.aR.rotation.x=ch??(f.guard?-1.4:(s&&f.swingK!==1)?-1.6*s:sw*.6);
  f.aL.rotation.x=ch??(f.guard?-1.4:(s&&f.swingK!==0)?-1.6*s:-sw*.6);
}

/* ---------- AI with simple road waypoints ---------- */
const NODES=[];for(const r of ROADS)for(let t=-140;t<=140;t+=20){NODES.push({x:r,z:t},{x:t,z:r})}
for(const k of CELLS)if(k.type==='office')for(const o of[-14,14])for(const q of[-28,0,28]){NODES.push({x:k.cx+o,z:k.cz+q},{x:k.cx+q,z:k.cz+o})}
NODES.push(...CUBE_SPOTS);
for(const k of CELLS)if(k.type==='home')for(const o of[-14,14])for(const q of[-28,0,28])NODES.push({x:k.cx+o,z:k.cz+q},{x:k.cx+q,z:k.cz+o}); // P1.6 TPE: lanes of the residential corners
function clearLine(ax,az,bx,bz,y){
  const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/2);
  for(let s=1;s<n;s++){const t=s/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;
    for(const b of blds)if(solid(b)&&top(b)>y+.5&&Math.abs(x-b.x)<b.w/2+.6&&Math.abs(z-b.z)<b.d/2+.6)return false;
    for(const k of cores)if(!k.ruined&&inFoot(k,x,z,.6))return false}
  return true}
function steer(f,tx,tz,dt){
  const p=f.g.position;f.wpT-=dt;
  if(f.wpT<=0){f.wpT=.5;f.wp=null;
    if(!clearLine(p.x,p.z,tx,tz,p.y)){let best=null,bs=1e9;
      for(const n of NODES){const d1=Math.hypot(n.x-p.x,n.z-p.z);if(d1<2||d1>90)continue;const s=d1+Math.hypot(tx-n.x,tz-n.z)+(clearLine(n.x,n.z,tx,tz,0)?0:40);
        if(s<bs&&clearLine(p.x,p.z,n.x,n.z,p.y)){bs=s;best=n}}
      f.wp=best}}
  if(f.wp){if(Math.hypot(f.wp.x-p.x,f.wp.z-p.z)<2){f.wp=null;f.wpT=0}else{tx=f.wp.x;tz=f.wp.z}}
  return[tx,tz];
}
function nearestCiv(p,states,maxd){let best=null,bd=maxd;for(const c of civs)if(states.includes(c.st)&&!c.trap){const d=Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z);if(d<bd){bd=d;best=c}}return[best,bd]}
function runAI(f,dt){
  const e=foe(f),p=f.g.position,ep=e.g.position,i=f.inp,d=dist(f,e);
  for(const k of['atk','dodge','jump','ult','spec','ctx'])i[k]=false;
  let tx=ep.x,tz=ep.z,stop=1.6,act=null;f.aiT-=dt;f.guardT-=dt;i.guard=f.guardT>0;
  if(d<3.6&&e.swing>.2&&f.guardT<=0&&Math.random()<dt*6){if(Math.random()<.5)f.guardT=.45;else i.dodge=true}
  if(f.chan||f.ride){i.x=i.z=0;i.guard=false;i.sprint=false;f.last.copy(p);return}
  const fightNear=d<3.4&&Math.abs(ep.y-p.y)<2;
  const cubeLive=cube&&cube.phase==='live';
  if(e.chan&&e.chan.kind==='cube'){tx=ep.x;tz=ep.z;if(fightNear)i.atk=true;if(d>8&&Math.random()<dt*2)i.dodge=true}
  else if(cubeLive&&f.gauge>=100&&d>14){tx=cube.x;tz=cube.z;stop=.5;if(nearCube(f))i.ctx=true}
  else if(f.team==='v'){
    if(f.gauge>=100&&d<9)i.ult=true;
    if(f.specCd<=0){if(rally&&hostages().length&&Math.hypot(ep.x-rally.x,ep.z-rally.z)<11&&Math.random()<dt*2)i.spec=true;
      else if(!rally&&p.y<1&&civs.filter(c=>['walk','panic','danger','call'].includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<12).length>=4)i.spec=true}
    if(f.aiT<=0){f.aiT=rnd(4,7);const r=Math.random();f.mode=r<.35?'wreck':r<.7?'hunt':'fight'}
    const ev=events.find(ev=>Math.hypot(ev.x-p.x,ev.z-p.z)<90);
    if(fightNear)i.atk=!i.guard&&Math.random()<.6;
    else if(ev){tx=ev.x;tz=ev.z;stop=.5;if(Math.hypot(ev.x-p.x,ev.z-p.z)<4)i.atk=true}
    else if(rally&&hostages().length&&Math.hypot(p.x-rally.x,p.z-rally.z)>14&&d>6){tx=rally.x;tz=rally.z}
    else if(f.mode==='wreck'){let best=null,bs=1e9;for(const b of blds){if(!solid(b)||b.frame||top(b)<4)continue;const s=boxDist(b,p.x,p.z);if(s<bs){bs=s;best=b}}
      if(best){const dx=p.x-best.x,dz=p.z-best.z;tx=best.x+Math.sign(dx||1)*Math.min(Math.abs(dx),best.w/2+1.2);tz=best.z+Math.sign(dz||1)*Math.min(Math.abs(dz),best.d/2+1.2);stop=.4;
        if(bs<2){i.atk=true;f.face=Math.atan2(best.x-p.x,best.z-p.z)}}else f.mode='fight'}
    else if(f.mode==='hunt'){const[c,cd]=nearestCiv(p,['walk','panic','danger','held','call'],120);if(c){tx=c.g.position.x;tz=c.g.position.z;stop=1.2;if(cd<2)i.atk=true}else f.mode='wreck'}
  }else{
    if(f.gauge>=100&&d<10)i.ult=true;
    const near=civs.filter(c=>['walk','panic','danger','call'].includes(c.st)&&!c.trap&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<12).length;
    if(f.specCd<=0&&p.y<1&&near>=5&&d<40)i.spec=true;
    const ev=events.length?events.reduce((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)<Math.hypot(b.x-p.x,b.z-p.z)?a:b):null;
    const[c,cd]=nearestCiv(p,['danger','hurt','coerced','held'],80);
    const ub=blds.find(b=>b.unstable&&boxDist(b,p.x,p.z)<60);
    if(fightNear&&(e.busy>0||Math.random()<.5))i.atk=!i.guard&&Math.random()<.6;
    else if(c&&(c.st==='hurt'||cd<d)){tx=c.g.position.x;tz=c.g.position.z;stop=.3}
    else if(ev&&Math.hypot(ev.x-p.x,ev.z-p.z)<120){tx=ev.x;tz=ev.z;stop=1}
    else if(ub){tx=ub.x+Math.sign(p.x-ub.x||1)*(ub.w/2+1.5);tz=ub.z;stop=.6}
    else if(fightNear)i.atk=!i.guard&&Math.random()<.55;
  }
  if(!fightNear&&d>40&&Math.random()<dt*.8)i.dodge=true;
  i.sprint=Math.hypot(tx-p.x,tz-p.z)>8; /* 遠距離追擊/趕往事件或魔方時衝刺，戰鬥距離內一般跑 */
  let ty=0;if(tx===ep.x&&tz===ep.z)ty=ep.y;else if(cube&&tx===cube.x&&tz===cube.z)ty=cube.y;
  const key=`${(coreAt(tx,tz)||{}).cz},${lvOf(ty)}`;f.rT=(f.rT||0)-dt;
  if(key!==f.rkey||(!f.route&&f.rT<=0)){f.rkey=key;f.rT=1;f.route=buildRoute(f,tx,tz,ty);f.ri=0}
  if(f.route){const r=followRoute(f,dt);if(r){[tx,tz,stop]=r;if(!coreAt(p.x,p.z)&&!coreAt(tx,tz))[tx,tz]=steer(f,tx,tz,dt)}}
  if(!f.route)[tx,tz]=steer(f,tx,tz,dt);
  let dx=tx-p.x,dz=tz-p.z;const l=Math.hypot(dx,dz);
  if(l<stop){i.x=i.z=0}else{dx/=l;dz/=l;
    if(f.stuckT>0){f.stuckT-=dt;const sx=-dz*f.side,sz=dx*f.side;dx=dx*.3+sx;dz=dz*.3+sz}
    i.x=dx;i.z=dz}
  if(p.distanceTo(f.last)<dt*1.2&&Math.hypot(i.x,i.z)>.5&&f.stuckT<=0){f.stuck=(f.stuck||0)+dt;if(f.stuck>.4){f.stuckT=.7;f.side=Math.random()<.5?1:-1;f.stuck=0;i.jump=true;f.wpT=0}}else f.stuck=0;
  f.last.copy(p);
}

/* ---------- input ---------- */
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true});
addEventListener('keyup',e=>{keys[e.code]=false});
const stick={x:0,z:0,id:null,cx:0,cy:0,sprint:false};
const STICK_RUN=.85,STICK_SPRINT_ON=.92,STICK_SPRINT_OFF=.86;let sprintCue=false;
const zone=$('stickZone'),knob=$('knob'),stickEl=$('stick');
zone.addEventListener('pointerdown',e=>{stick.id=e.pointerId;const r=stickEl.getBoundingClientRect();stick.cx=r.left+r.width/2;stick.cy=r.top+r.height/2;zone.setPointerCapture(e.pointerId);moveStick(e)});
zone.addEventListener('pointermove',e=>{if(e.pointerId===stick.id)moveStick(e)});
const endStick=e=>{if(e.pointerId!==stick.id)return;stick.id=null;stick.x=stick.z=0;stick.sprint=false;knob.style.transform=''};
zone.addEventListener('pointerup',endStick);zone.addEventListener('pointercancel',endStick);
function moveStick(e){let dx=e.clientX-stick.cx,dy=e.clientY-stick.cy;
  if(rotated){const t=dx;dx=dy;dy=-t}const l=Math.hypot(dx,dy),m=48;if(l>m){dx*=m/l;dy*=m/l}
  knob.style.transform=`translate(${dx}px,${dy}px)`;stick.x=dx/m;stick.z=dy/m}
const held={},pv={};
for(const b of document.querySelectorAll('#liftP button')){const go=e=>{e.preventDefault();e.stopPropagation();const a=liftAct(player);if(a&&a.mode==='car')liftGo(a.k,+b.dataset.y)};b.addEventListener('touchstart',go,{passive:false});b.addEventListener('mousedown',go)}
for(const[id,k]of[['bAtk','atk'],['bDodge','dodge'],['bGuard','guard'],['bJump','jump'],['bUlt','ult'],['bCtx','cx']]){const b=$(id);
  b.addEventListener('pointerdown',e=>{e.preventDefault();held[k]=true;b.setPointerCapture(e.pointerId)});
  for(const ev of['pointerup','pointercancel'])b.addEventListener(ev,()=>{held[k]=false})}
let yaw=0,pitch=.18;
const look={id:null,x:0,y:0,tap:0},lz=$('lookZone');
lz.addEventListener('pointerdown',e=>{look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;lz.setPointerCapture(e.pointerId)});
lz.addEventListener('pointermove',e=>{if(e.pointerId!==look.id)return;look.last=performance.now();let dx=e.clientX-look.x,dy=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY;
  if(rotated){const t=dx;dx=dy;dy=-t}yaw-=dx*.0055;pitch=clamp(pitch+dy*.0045,-.35,1)});
for(const ev of['pointerup','pointercancel'])lz.addEventListener(ev,e=>{if(e.pointerId===look.id)look.id=null});
const edge=(k,v)=>{const r=!!v&&!pv[k];pv[k]=!!v;return r};
function readPlayer(){
  const i=player.inp;let x=stick.x,z=stick.z;
  /* 搖桿：推到 85% 即為一般跑全速；推到底 (≥92%) 進入衝刺，退到 86% 以下才解除（遲滯防閃爍） */
  const sl=Math.hypot(x,z);
  if(sl<.15){x=z=0;stick.sprint=false}
  else{const sc=Math.min(1,sl/STICK_RUN)/sl;x*=sc;z*=sc;stick.sprint=sl>=(stick.sprint?STICK_SPRINT_OFF:STICK_SPRINT_ON)}
  if(keys.KeyQ)yaw+=.04;if(keys.KeyE)yaw-=.04;
  if(keys.KeyA||keys.ArrowLeft)x-=1;if(keys.KeyD||keys.ArrowRight)x+=1;if(keys.KeyW||keys.ArrowUp)z-=1;if(keys.KeyS||keys.ArrowDown)z+=1;
  const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}
  const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
  i.x=rx*x-fx*z;i.z=rz*x-fz*z;
  i.sprint=(stick.sprint||!!keys.KeyC)&&Math.hypot(i.x,i.z)>.15;
  if(i.sprint!==sprintCue){sprintCue=i.sprint;stickEl.classList.toggle('sprint',sprintCue)}
  i.atk=!!(held.atk||keys.KeyJ);i.guard=!!(held.guard||keys.ShiftLeft||keys.ShiftRight);
  i.dodge=edge('dodge',held.dodge||keys.KeyK);i.jump=edge('jump',held.jump||keys.Space);
  i.ult=edge('ult',held.ult||keys.KeyL);i.spec=false;i.ctx=false;i.cx=edge('cx',held.cx||keys.KeyR||keys.KeyF);   // R/F＝通用情境鍵（E 仍是轉視角）
}

/* ---------- match flow ---------- */
function banner(html,ms){const b=$('banner');b.innerHTML=html;b.style.display='grid';clearTimeout(banner.t);if(ms)banner.t=setTimeout(()=>b.style.display='none',ms)}
function place(f,x,z,face){f.g.position.set(x,0,z);Object.assign(f,{vy:0,onGround:true,peak:0,ride:null,route:null,rkey:'',combo:0,specCd:0,guard:false,hp:100,gauge:0,stun:0,face,chan:null,freezeT:0,combatT:99,busy:0,wp:null,vx:0,vz:0});f.g.visible=true;f.kb.set(0,0,0);f.g.rotation.y=face}
function clearCube(){if(cube){scene.remove(cube.m);scene.remove(cube.pillar)}cube=null}
function clearZone(){if(zoneM)scene.remove(zoneM);zoneM=null;zoneR=999}
function startRound(){
  finishFalls();
  const flip=Math.random()<.5?1:-1;
  place(F.h,-50*flip,-90*flip,flip>0?0:Math.PI);place(F.v,50*flip,90*flip,flip>0?Math.PI:0);
  clearRally(false);clearCube();clearZone();for(const ev of[...events])endEvent(ev);
  for(const k of cores){if(k.ruinPending&&!k.ruined)ruinCore(k);if(k.elevOK)k.carY=0;liftReset(k)}
  spawnCivs(CIV_N[round-1]);timer=ROUND_T;state='intro';yaw=player.face+Math.PI;pitch=.18;
  const alive=blds.filter(b=>solid(b)&&!b.frame).length;
  banner(`第${round}回合<small>${round>1?`完好建築 ${alive} 棟・市民剩 ${CIV_N[round-1]} 人`:'演好你的身分來集氣'}</small>`,1800);
  setTimeout(()=>{if(state==='intro'){state='play';banner('開打！',700)}},1800);
}
function endRound(w,how){
  if(state!=='play')return;state='between';wins[w]++;for(const f of[F.h,F.v])f.chan=null;
  const nm=w==='h'?'熾光':'鏽王',why=how==='cube'?'啟動混沌魔方':how==='time'?'時間到・剩餘血量較高':'擊倒對手';
  banner(`${nm} 拿下第${round}回合<small>${why}・${wins.h} : ${wins.v}</small>`);
  setTimeout(()=>{
    if(wins[w]>=2||round>=3){state='over';$('banner').style.display='none';for(const id of['hud','ctl','lookZone','radar','chan'])$(id).hidden=true;
      const win=wins.h>wins.v?'h':'v';
      $('endT').textContent=win===role?'勝利':'落敗';$('endT').style.color=win==='h'?'var(--hero)':'var(--vil)';
      $('endS').textContent=`${win==='h'?'熾光':'鏽王'} 以 ${wins.h} : ${wins.v} 獲勝・城市損毀 ${blds.filter(b=>b.dead||b.frame).length} 棟`;$('end').hidden=false}
    else{round++;startRound()}
  },2800);
}
function startMatch(){
  player=F[role];F.h.ai=role!=='h';F.v.ai=role!=='v';
  $('bUlt').style.setProperty('--glow',role==='h'?'#ffc93c':'#ff5a36');
  try{const r=document.documentElement.requestFullscreen?.();r?.then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});r?.catch?.(()=>{})}catch(e){}
  buildCity();resetLamps();round=1;wins={h:0,v:0};lastCube=null;
  $('menu').hidden=$('end').hidden=true;for(const id of['hud','ctl','lookZone','radar'])$(id).hidden=false;startRound();
}
/* round timeline */
const cubeMat=new T.MeshBasicMaterial({color:0xffffff}),pillarMat=new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.35});
function timeline(dt){
  const e=el();
  for(const t of[30,60])if(e>=t&&e-dt<t)spawnEvent();
  if(e>=90&&!cube){const roofs=cores.filter(k=>!k.ruined).map(k=>k.roof);
    // GHC-style: every candidate (4 street spots + intact core roofs) is equally likely; never the previous round's spot
    const spots=[...CUBE_SPOTS,...roofs].filter(s=>s!==lastCube),s=pick(spots);lastCube=s;
    const pillar=new T.Mesh(new T.CylinderGeometry(1.6,1.6,120,16,1,true),pillarMat);pillar.position.set(s.x,60,s.z);scene.add(pillar);
    const m=new T.Mesh(new T.BoxGeometry(1.4,1.4,1.4),cubeMat);m.position.set(s.x,30,s.z);m.visible=false;scene.add(m);
    cube={x:s.x,z:s.z,y:s.y,phase:'warn',m,pillar};banner(`核心魔方即將降臨<small>20 秒後落在${s.y>1?'核心大樓頂樓停機坪':(s.nm||'城市街道')}的光柱處</small>`,2400);}
  if(cube&&cube.phase==='warn'){
    for(const c of civs)if((c.st==='walk'||c.st==='panic')&&Math.hypot(c.g.position.x-cube.x,c.g.position.z-cube.z)<30)setCiv(c,'panic',cube.x,cube.z);
    if(e>=110){cube.phase='live';cube.m.visible=true;cube.m.position.y=cube.y+1.4;banner('混沌魔方降臨<small>量表全滿時站上去按「啟動魔方」讀條 4 秒</small>',2200)}}
  if(cube&&cube.phase==='live'){cube.m.rotation.y+=dt*1.5;cube.m.rotation.x+=dt;cube.m.position.y=cube.y+1.4+Math.sin(e*3)*.2}
  if(e>=210){
    if(!zoneM){zoneM=new T.Mesh(new T.CylinderGeometry(1,1,40,64,1,true),new T.MeshBasicMaterial({color:0xff3b6b,transparent:true,opacity:.25,side:T.DoubleSide}));zoneM.position.y=20;scene.add(zoneM);
      banner('驟死加時<small>魔方讀條縮短為 2 秒・場外持續扣血</small>',2000)}
    zoneR=clamp(150-(e-210)/30*120,30,150);zoneM.scale.set(zoneR,1,zoneR);
    const cx=cube?cube.x:0,cz=cube?cube.z:0;zoneM.position.x=cx;zoneM.position.z=cz;
    for(const f of[F.h,F.v])if(Math.hypot(f.g.position.x-cx,f.g.position.z-cz)>zoneR){f.hp=Math.max(0,f.hp-5*dt);if(f.hp<=0)endRound(foe(f).team,'ko')}
  }
  if(rally){rally.t+=dt;const n=civs.filter(c=>c.st==='held').length,dv=Math.hypot(F.v.g.position.x-rally.x,F.v.g.position.z-rally.z);
    rally.m.material.opacity=.4+Math.sin(e*6)*.2;if(dv<30&&n){gain(F.v,n*.3*dt);F.v.busy=Math.max(F.v.busy,.3)}
    if(rally.t>40||dv>40||!hostages().length)clearRally(true)}
  for(const ev of[...events]){ev.t+=dt;for(const m of ev.ms)if(m.material===fireM)m.scale.y=.8+Math.random()*.5;if(ev.t>60){for(const c of ev.trapped)if(c.st==='danger'){c.trap=null;setCiv(c,'panic')}endEvent(ev)}}
  for(const b of blds)if(b.unstable){b.uT+=dt;b.ring.material.opacity=.4+Math.sin(e*5)*.25;if(b.uT>40)collapse(b,null)}
  updFalls(dt);
  if(timer<=0){timer=0;endRound(F.h.hp>=F.v.hp?'h':'v','time')}
}
const phaseName=()=>{const e=el();return e<90?'角色扮演期':e<110?`魔方預警 ${Math.ceil(110-e)}`:e<210?'魔方爭奪期':'驟死加時'};

for(const b of document.querySelectorAll('.role'))b.addEventListener('click',()=>{role=b.dataset.r;for(const x of document.querySelectorAll('.role'))x.setAttribute('aria-pressed',x===b)});
$('go').addEventListener('click',startMatch);
$('again').addEventListener('click',()=>{$('end').hidden=true;$('menu').hidden=false;state='menu'});
window.claude?.hot?.snapshot(()=>({role}));
const boot=d=>{if(d&&d.role){role=d.role;for(const x of document.querySelectorAll('.role'))x.setAttribute('aria-pressed',x.dataset.r===role)}};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);

/* ---------- radar ---------- */
const rc=$('radar').getContext('2d');
function drawRadar(){
  const R=110,S=R/120,p=player.g.position,cs=Math.cos(yaw),sn=Math.sin(yaw);
  rc.clearRect(0,0,220,220);rc.save();rc.translate(R,R);
  rc.beginPath();rc.arc(0,0,R-2,0,Math.PI*2);rc.clip();
  const toS=(x,z)=>{const dx=x-p.x,dz=z-p.z;return[(dx*cs-dz*sn)*S,(dx*sn+dz*cs)*S]};
  rc.fillStyle='rgba(255,255,255,.12)';
  for(const b of blds){if(!solid(b))continue;const[sx,sy]=toS(b.x,b.z);if(Math.abs(sx)>R+30||Math.abs(sy)>R+30)continue;
    rc.save();rc.translate(sx,sy);rc.rotate(yaw);rc.fillStyle=b.frame?'rgba(255,255,255,.06)':b.unstable?'rgba(255,160,32,.6)':'rgba(255,255,255,.16)';rc.fillRect(-b.w/2*S,-b.d/2*S,b.w*S,b.d*S);rc.restore()}
  for(const k of cores){const[sx,sy]=toS((k.x0+k.x1)/2,(k.z0+k.z1)/2);rc.save();rc.translate(sx,sy);rc.rotate(yaw);rc.strokeStyle=k.ruined?'rgba(255,255,255,.2)':'#bfe8ff';rc.lineWidth=2;rc.strokeRect(-(k.x1-k.x0)/2*S,-(k.z1-k.z0)/2*S,(k.x1-k.x0)*S,(k.z1-k.z0)*S);rc.restore()}
  const dot=(x,z,c,r,sq)=>{let[sx,sy]=toS(x,z);const L=Math.hypot(sx,sy);if(L>R-8){sx*=(R-8)/L;sy*=(R-8)/L}rc.fillStyle=c;if(sq)rc.fillRect(sx-r,sy-r,r*2,r*2);else{rc.beginPath();rc.arc(sx,sy,r,0,Math.PI*2);rc.fill()}};
  for(const c of civs)if(['danger','hurt','held','coerced'].includes(c.st))dot(c.g.position.x,c.g.position.z,c.st==='hurt'?'#ff3b3b':'#ffa020',3);
  for(const ev of events)dot(ev.x,ev.z,'#ff7a1a',7,true);
  if(cube)dot(cube.x,cube.z,cube.phase==='live'?'#fff':'#bfe8ff',8,true);
  const e=foe(player);if(typeof INTEL==='undefined'||INTEL.visible())dot(e.g.position.x,e.g.position.z,e.team==='h'?'#ffc93c':'#ff5a36',7);
  // crime / structure pings (hero side) — expanding rings, 3 s
  if(typeof INTEL!=='undefined'&&player.team==='h')for(const pg of INTEL.pings){let[sx,sy]=toS(pg.x,pg.z);const L=Math.hypot(sx,sy);if(L>R-8){sx*=(R-8)/L;sy*=(R-8)/L}const u=1-pg.t/3;
    rc.strokeStyle=pg.kind==='crime'?`rgba(255,60,50,${1-u})`:`rgba(255,150,60,${1-u})`;rc.lineWidth=3;rc.beginPath();rc.arc(sx,sy,5+u*22,0,Math.PI*2);rc.stroke();rc.fillStyle=rc.strokeStyle;rc.beginPath();rc.arc(sx,sy,4,0,Math.PI*2);rc.fill()}
  if(zoneR<999){const[zx,zy]=toS(cube?cube.x:0,cube?cube.z:0);rc.strokeStyle='#ff3b6b';rc.lineWidth=2;rc.beginPath();rc.arc(zx,zy,zoneR*S,0,Math.PI*2);rc.stroke()}
  rc.restore();
  rc.fillStyle='#fff';rc.beginPath();rc.moveTo(R,R-9);rc.lineTo(R-6,R+6);rc.lineTo(R+6,R+6);rc.fill();
}

/* ===== [REST-1] 寫實餐廳地塊：在所有美術層（Art/TPE/商店/場所）之前，把中央廣場北側街角 office 地塊 (28,-72) 的原大樓移出城市。
   該地塊臨主幹道 x=50 與 z=-50 交口、面對中央廣場（原本為「食堂 小館」餐廳場所）。只在建城當下（種子化）執行一次，主機與客機結果相同；
   餐廳本體在 [REST-2]（game_core 結尾）於所有 buildCity 包裝之後加入 blds/cols。 ===== */
let REST_LOT=null;
{const bcRest=buildCity;buildCity=function(){bcRest();REST_LOT=null;
  try{const b=blds.find(o=>Math.abs(o.x-28)<4&&Math.abs(o.z+72)<4&&!o.tpe);
   if(b){scene.remove(b.m);blds.splice(blds.indexOf(b),1);const i=cols.indexOf(b.col);if(i>=0)cols.splice(i,1);
    REST_LOT={x0:b.x-b.w/2,x1:b.x+b.w/2,z0:b.z-b.d/2,z1:b.z+b.d/2,h0:b.h,raz0:!!b.razable}}}catch(e){console.warn('REST lot',e)}}}
/* ---------- loop ---------- */
/* ---------- PHASE 1: independent art layer (no gameplay rules changed) ---------- */
const Art=(()=>{
 const assets=window.URBAN_ASSETS, texLoader=new T.TextureLoader(), loader=new T.GLTFLoader();
 const quality={low:{dpr:.8,shadows:false,size:512},balanced:{dpr:1.15,shadows:true,size:1024},high:{dpr:1.55,shadows:true,size:2048}};
 let q='balanced', fps=0, frameTime=0, sampleN=0, lastMetric=performance.now(), lastArt=performance.now(), loaded=0,failed=[];
 const stats={modelClips:[], streetLamps:0, benches:0, characterReady:false, environmentReady:false};
 const seed=(n)=>{let s=n>>>0;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)};
 const loadTex=(name,repeatX=1,repeatY=1,color=true)=>{const t=texLoader.load(assets[name],()=>{loaded++},undefined,()=>failed.push(name));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeatX,repeatY);t.encoding=color?T.sRGBEncoding:T.LinearEncoding;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t};
 const asphalt=loadTex('asphalt',75,75),pavers=loadTex('pavers',1,1),paveN=loadTex('pavers_normal',1,1,false),concrete=loadTex('concrete'),brick=loadTex('brick');
 const std=(color,roughness=.75,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
 renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.physicallyCorrectLights=false;
 scene.background=new T.Color(0xb7c0c7);
 scene.fog=new T.Fog(0xb7c0c7,140,330);
 scene.children.filter(o=>o.isHemisphereLight).forEach(o=>{o.color.set(0xcbdff0);o.groundColor.set(0x7c7567);o.intensity=.75});
 sun.color.set(0xffe2bd);sun.intensity=2.2;sun.position.set(83,80,60);  // matches the sun in the Poly Haven sky (az ~36 deg, elev 38 deg)
 sun.shadow.bias=-.00035;sun.shadow.normalBias=.035;sun.shadow.camera.left=-46;sun.shadow.camera.right=46;sun.shadow.camera.top=46;sun.shadow.camera.bottom=-46;sun.shadow.camera.near=1;sun.shadow.camera.far=210;sun.shadow.camera.updateProjectionMatrix();scene.add(sun.target);
 // A photographic HDRI drives PBR reflections, but the visible sky stays an original scene.
 let envEq=null;
 const hdrDone=t=>{envEq=t;t.mapping=T.EquirectangularReflectionMapping;
  try{const pmrem=new T.PMREMGenerator(renderer);pmrem.compileEquirectangularShader();const rt=pmrem.fromEquirectangular(t);scene.environment=rt.texture;pmrem.dispose();stats.environmentReady=true;loaded++;}catch(e){failed.push('hdr');console.warn('P1: HDR environment fallback',e)}finally{t.dispose()}
 };
 {const hb=(()=>{const s=window.URBAN_BIN&&window.URBAN_BIN.hdr;if(!s)return null;const r=atob(s),u=new Uint8Array(r.length);for(let k=0;k<r.length;k++)u[k]=r.charCodeAt(k);return u.buffer})();
  if(hb){try{const L=new T.RGBELoader().setDataType(T.HalfFloatType),d=L.parse(hb);const t=new T.DataTexture(d.data,d.width,d.height,d.format||T.RGBAFormat,d.type);
    t.encoding=T.LinearEncoding;t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.flipY=true;t.needsUpdate=true;hdrDone(t)}catch(e){failed.push('hdr')}}
  else new T.RGBELoader().setDataType(T.HalfFloatType).load(assets.hdr,hdrDone,undefined,()=>failed.push('hdr'));}
 // Gradient sky dome: no gameplay geometry or collision.
 const sky=new T.Mesh(new T.SphereGeometry(390,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color(0x548fc5)},horizon:{value:new T.Color(0xd6dfe2)},warm:{value:new T.Color(0xffe4bb)}},vertexShader:'varying vec3 vDir; void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vDir; uniform vec3 top; uniform vec3 horizon; uniform vec3 warm; void main(){vec3 d=normalize(vDir);float t=pow(max(d.y,0.),.62);vec3 c=mix(horizon,top,t);c=mix(c,warm,pow(max(dot(d,normalize(vec3(-.65,.35,.45))),0.),10.)*.45);gl_FragColor=vec4(c,1.);\n #include <tonemapping_fragment>\n #include <encodings_fragment>\n}'}));
 sky.frustumCulled=false;scene.add(sky);
 // P1.4: photographic sky (Poly Haven CC0 kloofendal_38d_partly_cloudy, tone-mapped) replaces the gradient once loaded; same equirect mapping as the HDR lighting
 new T.TextureLoader().load('./assets/ph/sky.webp',t=>{t.encoding=T.LinearEncoding;t.minFilter=T.LinearFilter;t.generateMipmaps=false;
  sky.material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{map:{value:t}},vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform sampler2D map;varying vec3 vDir;void main(){vec3 d=normalize(vDir);d.y=max(d.y,.004);vec2 uv=vec2(atan(d.z,d.x)*.159155+.5,asin(clamp(d.y,-1.,1.))*.31831+.5);gl_FragColor=vec4(texture2D(map,uv).rgb,1.);}'});stats.photoSky=true});
 const road=scene.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===300);
 road.material=new T.MeshStandardMaterial({color:0x777d80,map:asphalt,roughness:.94});
 const groundArt=new T.Group();scene.add(groundArt);
 function flat(w,d,x,z,y,m){let o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;groundArt.add(o);return o}
 const paveMat=std(0xbcc0ba,.88,0,{map:pavers,normalMap:paveN,normalScale:new T.Vector2(.25,.25)});
 const painted=std(0xc7c6bb,.88),yellow=std(0xc6a150,.88),edgeMat=std(0xb2b1a8,.95);
 function tileUV(mesh,rx,ry){let uv=mesh.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*rx,uv.getY(i)*ry);uv.needsUpdate=true}
 // Same 84m block extents and office lanes from v0.4; thin decoration only.
 for(const k of CELLS){
  const o=flat(84,84,k.cx,k.cz,.012,paveMat);tileUV(o,21,21);
  if(k.type==='office')for(const off of[-14,14]){
   const a=flat(6,84,k.cx+off,k.cz,.018,road.material);tileUV(a,.02,.28);
   const b=flat(84,6,k.cx,k.cz+off,.019,road.material);tileUV(b,.28,.02);
  }
  for(const s of[-1,1]){flat(.23,84,k.cx+s*41.7,k.cz,.025,edgeMat);flat(84,.23,k.cx,k.cz+s*41.7,.025,edgeMat)}
 }
 // Thin markings have no collision and retain the original street layout.
 const markings=[],yellows=[];
 for(const r of ROADS){
  for(let t=-145;t<146;t+=9){
   if(Math.abs(t-50)<10||Math.abs(t+50)<10)continue;
   yellows.push([r,t,.13,3.4],[t,r,3.4,.13]);
  }
  for(const s of[-1,1]){markings.push([r+s*7.5,0,.15,300],[0,r+s*7.5,300,.15])}
 }
 for(const x of ROADS)for(const z of ROADS)for(let j=-5;j<=5;j+=1.2){
  markings.push([x+j,z-10,.55,2.6],[x+j,z+10,.55,2.6],[x-10,z+j,2.6,.55],[x+10,z+j,2.6,.55]);
 }
 function flatInstances(items,mat){const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),mat,items.length);const d=new T.Object3D();items.forEach(([x,z,w,h],i)=>{d.position.set(x,.032,z);d.rotation.x=-Math.PI/2;d.scale.set(w,h,1);d.updateMatrix();mesh.setMatrixAt(i,d.matrix)});mesh.receiveShadow=true;mesh.frustumCulled=false;groundArt.add(mesh)}
 flatInstances(markings,painted);flatInstances(yellows,yellow);
 // Hand-authored repeating architectural facade tiles, updated with photographic concrete/brick.
 const facadeCanvases=[];
 function facadeTex(type){
  const c=document.createElement('canvas');c.width=512;c.height=512;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;facadeCanvases.push({c,t,type});return t
 }
 const glassFacade=facadeTex('glass'),officeFacade=facadeTex('office'),homeFacade=facadeTex('home');
 function redrawFacade(){
  for(const {c,t,type} of facadeCanvases){
   const g=c.getContext('2d'),rnd=seed(type==='home'?14:type==='glass'?81:76),wall=type==='home'?brick:concrete;
   g.fillStyle=type==='home'?'#9d806d':type==='glass'?'#3b515e':'#a4a29c';g.fillRect(0,0,512,512);
   if(wall.image?.complete&&wall.image.naturalWidth){g.globalAlpha=type==='glass'?.20:.66;g.drawImage(wall.image,0,0,512,512);g.globalAlpha=1}
   for(let y=0;y<4;y++)for(let x=0;x<4;x++){let px=x*128,py=y*128;
    let a=type==='glass'?8:type==='home'?24:16,b=type==='glass'?8:20,w=128-2*a,h=92;
    g.fillStyle='#313d43';g.fillRect(px+a-3,py+b-3,w+6,h+6);
    let grad=g.createLinearGradient(px,py,px+w,py+h);grad.addColorStop(0,type==='home'?'#647888':'#829aa9');grad.addColorStop(.45,'#475d6b');grad.addColorStop(1,'#233642');
    g.fillStyle=grad;g.fillRect(px+a,py+b,w,h);
    if(rnd()<.18){g.fillStyle='rgba(203,175,119,.35)';g.fillRect(px+a+3,py+b+3,w-6,h-7)}
    g.fillStyle='rgba(216,232,238,.14)';g.beginPath();g.moveTo(px+a,py+b);g.lineTo(px+a+w,py+b);g.lineTo(px+a,py+b+h*.75);g.fill();
    g.fillStyle='#71808a';g.fillRect(px+a+w*.5-1,py+b,3,h);g.fillRect(px+a,py+b+h*.6,w,2);
    g.fillStyle='rgba(17,26,34,.45)';g.fillRect(px,py+119,128,9);
    if(type!=='glass'){g.fillStyle='#c2bbb1';g.fillRect(px+a-5,py+b+h,w+10,5)}
   }
   t.needsUpdate=true;
  }
 }
 redrawFacade();
 let lastReady=false;
 const roofMat=std(0x797d7d,.9,0,{map:concrete}),rim=std(0x7a8588,.56,.35);
 function building(b){
  const home=b.h<13,detail=Math.abs(b.x)<43&&b.z<-57&&b.z>-143;
  const map=home?homeFacade:((Math.round(b.x+b.z)%3===0)?glassFacade:officeFacade);
  const color=home?new T.Color(0xe1d5c6):new T.Color(0xcbd1d4);
  const material=std(color,home?.85:.54,home?0:.16,{map});
  // Existing gameplay references still point to b.m, b.mat and b.col.
  b.mat=material;b.m.material=[material,material,roofMat,material,material,material];
  const uv=b.m.geometry.attributes.uv;const width=b.w,depth=b.d;
  // Each BoxGeometry face has four vertices. Scale side UVs to realistic 3m x 3m floor modules.
  for(let i=0;i<uv.count;i++){let side=Math.floor(i/4),u=uv.getX(i),v=uv.getY(i);const horizontal=side===0||side===1?depth:width;
   const isRoof=side===2||side===3;uv.setXY(i,u*(isRoof?width/4:Math.max(.5,Math.round(horizontal/3)/4)),v*(isRoof?depth/4:Math.max(.5,Math.round(b.h/3)/4)))}
  uv.needsUpdate=true;
  if(detail){
   const group=new T.Group();b.m.add(group);b.artTrim=group;
   
   for(let y=-b.h/2+3;y<b.h/2-.4;y+=3){const m=new T.Mesh(new T.BoxGeometry(b.w+.035,.07,b.d+.035),rim);m.position.y=y;group.add(m)}
   // Rooftop décor within the original footprint; no raised walkable geometry.
   const cap=new T.Mesh(new T.BoxGeometry(b.w+.025,.24,b.d+.025),rim);cap.position.y=b.h/2-.12;group.add(cap);
  }
 }
 const coreWall=std(0xbcbab1,.85,0,{map:concrete}),coreSlab=std(0xaaa9a4,.79,0,{map:pavers,normalMap:paveN,normalScale:new T.Vector2(.13,.13)}),coreWindow=std(0x689ab2,.16,.35,{transparent:true,opacity:.29,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.2}),coreSteel=std(0x899498,.36,.65),coreDesk=std(0x60564b,.56,.05),coreRail=std(0x45535a,.4,.65);
 const frameMaterial=std(0x5a6467,.43,.6),frameGeo=new T.BoxGeometry(1,1,1);
 function core(k){
  for(const c of k.cs){
   const m=c.m;if(!m)continue;
   const material=({wall:coreWall,slab:coreSlab,glass:coreWindow,pillar:coreWall,ramp:coreSlab,landing:coreSlab,desk:coreDesk,rail:coreRail,car:coreSteel})[c.kind];
   if(material)m.material=material;
   if(c.kind==='glass'){
    const w=c.x1-c.x0,h=c.y1-c.y0,d=c.z1-c.z0;
    const sizes=[];const box=(a,b,cc,x,y,z)=>sizes.push([a,b,cc,x,y,z]);
    if(w>d){for(const x of[-w/2,w/2])box(.075,h,d+.035,x,0,0);for(const y of[-h/2,0,h/2])box(w,.09,d+.035,0,y,0)}
    else{for(const z of[-d/2,d/2])box(w+.035,h,.075,0,0,z);for(const y of[-h/2,0,h/2])box(w+.035,.09,d,0,y,0)}
    const frames=new T.InstancedMesh(frameGeo,frameMaterial,sizes.length),temp=new T.Object3D();sizes.forEach(([a,b,cc,x,y,z],i)=>{temp.position.set(x,y,z);temp.scale.set(a,b,cc);temp.updateMatrix();frames.setMatrixAt(i,temp.matrix)});frames.frustumCulled=false;m.add(frames);
   }
   if(c.kind==='slab'){tileUV(m,(c.x1-c.x0)/2,(c.z1-c.z0)/2)}
  }
  // Painted H on the existing roof, within the current helipad area.
  const mark=new T.Group();mark.position.set(k.roof.x,18.045,k.roof.z);
  for(const [x,z,w,d] of[[-1.1,0,.32,2.8],[1.1,0,.32,2.8],[0,0,2.2,.32]]){
   const m=new T.Mesh(new T.PlaneGeometry(w,d),painted);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);mark.add(m);
  }
  // Match core lifecycle (ruinCore hides k.ms).
  scene.add(mark);k.ms.push(mark);
 }
 // Real street lamp GLB is attached to original destructible lamp groups.
 let lampTemplate=null,benchTemplate=null;
 const bin=name=>{const s=window.URBAN_BIN&&window.URBAN_BIN[name];if(!s)return null;const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
 const model=(name,onOk)=>{const buf=bin(name);if(buf){try{loader.parse(buf,'',g=>{loaded++;onOk(g)},()=>failed.push(name))}catch(e){failed.push(name)}return}loader.load(assets[name],g=>{loaded++;onOk(g)},undefined,()=>failed.push(name))};
 function normalize(obj,height){const box=new T.Box3().setFromObject(obj),sz=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());const s=height/Math.max(.001,sz.y);obj.scale.multiplyScalar(s);obj.position.set(-c.x*s,-box.min.y*s,-c.z*s);return obj}
 function mountLamp(l){if(l.art||!lampTemplate)return;const vis=lampTemplate.clone(true);{const p=l.g.position;vis.rotation.y=ROADS.some(r=>Math.abs(p.x-(r+7.5))<.1)?-Math.PI/2:0}vis.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}});l.g.add(vis);vis.visible=false;l.art=vis;stats.streetLamps++}
 model('led_lamp',g=>{const holder=new T.Group();holder.add(normalize(g.scene,6.5));lampTemplate=holder;for(const l of lamps)mountLamp(l)});
 model('bench2',g=>{const container=new T.Group();container.add(normalize(g.scene,.85));benchTemplate=container;
  // benches restricted to the sample office district, along sidewalk away from existing routes; decorative only.
  for(const [x,z,r] of[[-39,-115,Math.PI/2],[-39,-86,Math.PI/2],[39,-112,-Math.PI/2],[39,-84,-Math.PI/2]]){
   const m=container.clone(true);m.position.set(x,.02,z);m.rotation.y=r;m.traverse(o=>{if(o.isMesh)o.receiveShadow=true});groundArt.add(m);stats.benches++;
  }
 });
 // Vehicle visual attached to the exact original disaster car mesh.
 const carMat=std(0x39566d,.3,.45),carWindow=std(0x263d49,.19,.35),rubber=std(0x26292b,.94),lights=std(0xe8e3cd,.22,.06),rear=std(0x8a2720,.43),hub=std(0x8d9193,.37,.7);
 function detailedCar(m){
  let g=new T.Group();m.add(g);let c=carMat.clone();c.color.copy(m.material.color).multiplyScalar(.75);
  const add=(w,h,d,x,y,z,ma)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),ma);o.position.set(x,y,z);g.add(o);return o};
  add(1.98,.55,4.4,0,-.17,0,c);add(1.65,.48,2.12,0,.31,-.12,carWindow);add(1.5,.09,1.85,0,.57,-.12,c);
  for(const x of[-.87,.87])for(const z of[-1.36,1.36]){const w=new T.Mesh(new T.CylinderGeometry(.35,.35,.23,12),rubber);w.rotation.z=Math.PI/2;w.position.set(x,-.32,z);g.add(w);const h=new T.Mesh(new T.CylinderGeometry(.20,.20,.24,10),hub);h.rotation.z=Math.PI/2;h.position.copy(w.position);g.add(h)}
  for(const x of[-.65,.65]){add(.42,.14,.045,x,-.15,2.21,lights);add(.42,.13,.045,x,-.15,-2.21,rear)}
  add(1.55,.15,.05,0,-.29,2.22,hub);
  const hidden=m.material.clone();hidden.colorWrite=false;hidden.depthWrite=false;m.material=hidden;m.castShadow=false;
  m.artCar=g;
 }
 const oldSpawnEvent=spawnEvent;spawnEvent=function(){oldSpawnEvent();const ev=events[events.length-1];if(ev?.type==='crash')for(const m of ev.ms)if(m.geometry===carGeo)detailedCar(m)};
 // Temporary human-shaped city population. Original state machine and movement remain unchanged.
 const npcGeo={torso:new T.SphereGeometry(1,8,6),head:new T.SphereGeometry(1,8,6),limb:new T.CylinderGeometry(1,1,1,7),shoe:new T.BoxGeometry(1,1,1)};
 const npcSkin=[std(0xb58165,.9),std(0xbb987e,.88),std(0x7e5340,.9),std(0xd4ab8a,.9)],npcPants=std(0x303840,.92),npcShoe=std(0x303233,.84),npcHair=std(0x322e2b,.9);
 const npcShirts=[0x4d606a,0x76766f,0x755e50,0x45566d,0x817865,0x586c5c].map(c=>std(c,.91));
 function npcPart(par,geo,ma,x,y,z,sx,sy,sz){const m=new T.Mesh(geo,ma);m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m}
 const baseCiv=makeCiv;
 // jointed figure (hips + knees, shoulders + elbows, spine, neck) for ambient poses — still 11 meshes per person:
 // short sleeves (skin forearm+hand merged), shoe merged into the shin
 const g2=(geo,sx,sy,sz,x,y,z)=>{const q=geo.clone();q.scale(sx,sy,sz);q.translate(x,y,z);return q};
 const npcFore=T.BufferGeometryUtils.mergeBufferGeometries([g2(npcGeo.limb,.042,.13,.042,0,-.065,0),g2(npcGeo.head,.047,.07,.047,0,-.14,0)]);
 const npcShin=T.BufferGeometryUtils.mergeBufferGeometries([g2(npcGeo.limb,.068,.27,.066,0,-.135,0),g2(npcGeo.shoe,.13,.085,.19,0,-.30,.023)]);
 makeCiv=function(x,z,st='walk'){
  const c=baseCiv(x,z,st),i=civs.length;
  const shirt=npcShirts[i%npcShirts.length],skinMaterial=npcSkin[i%npcSkin.length],v=new T.Group();c.bod.add(v);
  for(const ch of c.bod.children)if(ch!==v)ch.visible=false;
  const sp=new T.Group();sp.position.y=.63;sp.rotation.order='YXZ';v.add(sp);
  npcPart(sp,npcGeo.torso,shirt,0,.22,0,.185,.27,.108);
  const nk=new T.Group();nk.position.y=.47;nk.rotation.order='YXZ';sp.add(nk);
  npcPart(nk,npcGeo.head,skinMaterial,0,.08,0,.085,.115,.082);
  npcPart(nk,npcGeo.head,npcHair,0,.15,-.018,.086,.048,.083);
  const joints=[];
  for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.17,.39,0);sp.add(a);npcPart(a,npcGeo.limb,shirt,0,-.07,0,.052,.14,.052);
   const e=new T.Group();e.position.y=-.14;a.add(e);e.add(new T.Mesh(npcFore,skinMaterial));
   const l=new T.Group();l.position.set(s*.09,.63,0);v.add(l);npcPart(l,npcGeo.limb,npcPants,0,-.145,0,.075,.29,.073);
   const k=new T.Group();k.position.y=-.29;l.add(k);k.add(new T.Mesh(npcShin,npcPants));joints.push({a,l,e,k,s})}
  c.artCiv={v,sp,nk,joints,phase:i*.67,cur:new Float32Array(18),tt:Math.random()*100,seed:Math.random()*7,ph:null,bags:null,broom:null};return c;
 };
 // Genuine skeletal GLB test model, same rig temporarily used for the two identities.
 const mixers=[];
 /* mobile safety: GLTFLoader hands JPEG textures over as ImageBitmap + RGBFormat; some phone GPUs/WebKit upload those as black.
    Redraw them into a canvas (same path as the city's canvas textures) and keep RGBA. */
 const safeMapC=new WeakMap();
 function safeMap(t){if(safeMapC.has(t))return safeMapC.get(t);let r=t;try{const im=t.image;if(typeof ImageBitmap!=='undefined'&&im instanceof ImageBitmap&&im.width>0){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);
  r=new T.CanvasTexture(c);r.flipY=t.flipY;r.encoding=t.encoding;r.wrapS=t.wrapS;r.wrapT=t.wrapT;r.magFilter=t.magFilter;r.minFilter=t.minFilter;r.offset.copy(t.offset);r.repeat.copy(t.repeat);r.name=t.name;if(im.close)try{im.close()}catch(e){}}
  r.format=T.RGBAFormat;r.needsUpdate=true}catch(e){console.warn('P1: safeMap',e);r=t}safeMapC.set(t,r);return r}
 { const cp=renderer.capabilities;stats.gpu={webgl2:cp.isWebGL2,floatVertexTextures:cp.floatVertexTextures,maxVertexUniforms:cp.maxVertexUniforms,maxTextures:cp.maxTextures,maxVertexTextures:cp.maxVertexTextures};
  if(!cp.floatVertexTextures)console.warn('P1: no float vertex textures; skinned bones limited to',Math.floor((cp.maxVertexUniforms-20)/4)) }
 function mountFighter(f,g){
  const model=g.scene;const mixa=!g.animations.some(a=>a.name==='Idle');const height=mixa?(f.team==='h'?1.9:2.05):(f.team==='h'?1.9:2.3);
  if(mixa){g.animations=MIXANIM.build(model,'fighter');/*[ANIM-MOCAP] kind*/model.traverse(o=>{if(o.isMesh){o.frustumCulled=false;const fix=m=>{m=m.clone();m.metalness=0;m.roughness=Math.max(.6,m.roughness??.8);if(m.map&&!m.map.image)m.map=null;if(m.map)m.map=safeMap(m.map);if(m.opacity<.05){m.visible=false}else{m.transparent=false;m.opacity=1;m.depthWrite=true}m.color.setRGB(1,1,1);return m};o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material)}})}const holder=new T.Group();if(mixa){holder.add(model);normBones(model,height/f.g.scale.y)}else holder.add(normalize(model,height/f.g.scale.y));f.g.add(holder);
  for(const child of f.g.children)if(child!==holder)child.visible=false;
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;
   if(f.team==='v'&&!mixa){const recolor=m=>{let x=m.clone();if(/armor/i.test(m.name))x.color.set(0x7f4939);if(/identity/i.test(m.name))x.color.set(0xf04822);return x};o.material=Array.isArray(o.material)?o.material.map(recolor):recolor(o.material)}
  });
  const mixer=new T.AnimationMixer(model),actions={};for(const clip of g.animations)actions[clip.name]=mixer.clipAction(clip);
  mixers.push({f,mixer,actions,active:null,holder});stats.modelClips=g.animations.map(a=>a.name);stats.characterReady=mixers.length===2;
 }
 // Load separately to avoid sharing Skeleton transforms between players.
 const hasBin=k=>!!(window.URBAN_BIN&&window.URBAN_BIN[k]);
 model(hasBin('hero')?'hero':'fighter',g=>mountFighter(F.h,g));model(hasBin('villain')?'villain':'fighter',g=>mountFighter(F.v,g));
 /* realistic citizens (Mixamo models, generated clips): the nearest few people get a full skinned body, the rest keep the light figure */
 const civTpl=[];const REAL_MAX=10,REAL_R=42;
 function normBones(obj,height){obj.updateMatrixWorld(true);const bn={};obj.traverse(o=>{if(o.isBone){const n=o.name.replace(/^mixamorig\d*[:_]?/,'');if(!bn[n])bn[n]=o}});
  const wy=n=>{const v=new T.Vector3();bn[n].getWorldPosition(v);return v};if(!bn.HeadTop_End||!bn.Hips)return normalize(obj,height);
  const top=wy('HeadTop_End').y,bot=Math.min(...['LeftToe_End','RightToe_End','LeftToeBase','RightToeBase'].filter(n=>bn[n]).map(n=>wy(n).y));
  const s=height/Math.max(.001,top-bot);obj.scale.multiplyScalar(s);obj.updateMatrixWorld(true);const hp=wy('Hips'),b2=Math.min(...['LeftToe_End','RightToe_End','LeftToeBase','RightToeBase'].filter(n=>bn[n]).map(n=>wy(n).y));
  const par=obj.parent;const off=new T.Vector3(hp.x,b2-.025*height/1.75,hp.z);if(par){par.updateMatrixWorld(true);const pinv=new T.Matrix4().copy(par.matrixWorld).invert();const o0=new T.Vector3().setFromMatrixPosition(par.matrixWorld);off.sub(o0)}
  obj.position.x-=off.x;obj.position.y-=off.y;obj.position.z-=off.z;return obj}
 function cloneSkinned(src){const cl=src.clone(true);const a=[],b=[];src.traverse(o=>a.push(o));cl.traverse(o=>b.push(o));
  for(let i=0;i<a.length;i++){const s0=a[i],c0=b[i];if(!s0.isSkinnedMesh)continue;const bones=s0.skeleton.bones.map(x=>b[a.indexOf(x)]);c0.bind(new T.Skeleton(bones,s0.skeleton.boneInverses),s0.bindMatrix)}return cl}
 for(let i=0;i<8;i++)if(hasBin('civ'+i))model('civ'+i,g=>{const sc=g.scene;sc.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=false;const fix=m=>{m=m.clone();m.metalness=0;m.roughness=Math.max(.6,m.roughness??.8);if(m.map&&!m.map.image)m.map=null;if(m.map)m.map=safeMap(m.map);if(m.opacity<.05){m.visible=false}else{m.transparent=false;m.opacity=1;m.depthWrite=true}m.color.setRGB(1,1,1);return m};o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material)}});
   const clips=MIXANIM.build(sc,'civ');/*[ANIM-MOCAP] kind*/civTpl.push({sc,clips});stats.realCivTemplates=civTpl.length});
 function realFor(c,i){if(c.real!==undefined)return c.real;if(!civTpl.length)return null;const tp=civTpl[(c.tplI??(c.tplI=(Math.random()*civTpl.length)|0))%civTpl.length];
  const m=cloneSkinned(tp.sc);const h=1.62+Math.random()*.2;const holder=new T.Group();holder.add(m);normBones(m,h);holder.visible=false;c.bod.add(holder);
  const mixer=new T.AnimationMixer(m),acts={};for(const cl of tp.clips)acts[cl.name]=mixer.clipAction(cl);c.real={holder,mixer,acts,cur:null};return c.real}
 let realT=0,realSet=new Set();
 function updRealCivs(dt){if(!civTpl.length)return;realT-=dt;
  if(realT<=0){realT=.35;const cp=cam.position;const cand=[];for(const c of civs){if(c.st==='gone')continue;const d=c.g.position.distanceToSquared(cp);if(d<REAL_R*REAL_R&&c.g.visible!==false)cand.push([d,c])}
   cand.sort((x,y)=>x[0]-y[0]);const next=new Set(cand.slice(0,REAL_MAX).map(x=>x[1]));
   for(const c of realSet)if(!next.has(c)&&c.real){c.real.holder.visible=false}
   realSet=next}
  for(const c of realSet){const r=realFor(c);if(!r)continue;r.holder.visible=true;
   for(const ch of c.bod.children)if(ch!==r.holder)ch.visible=false;
   const st=c.st,mv=c.mv||0;let k='Stand',ts=1;
   if(st==='hurt')k='Crawl';else if(st==='dead')k='Down';
   else if(st==='held'||st==='danger'||st==='coerced'&&mv<.25)k='Cower';
   else if(mv>.25){if(st==='walk'){k=mv>2.4?'Run':'Walk';ts=k==='Walk'?Math.max(.6,Math.min(1.6,mv/1.35)):Math.max(.7,mv/4.5)}else{k=c.inj?'Limp':'Panic';ts=c.inj?Math.max(.8,mv/2.4):Math.max(.8,mv/4.2)}}
   else if(st==='panic')k='Cower';
   const a=r.acts[k];if(a&&a!==r.cur){if(r.cur)r.cur.fadeOut(.2);a.reset().fadeIn(.2).play();r.cur=a}if(a)a.timeScale=ts;r.mixer.update(dt)}
 }
 window.__realCivs=()=>realSet.size;
 const broadleaf=new T.IcosahedronGeometry(2.25,1),leafMat=std(0x4f6a40,.94),barkMat=std(0x605044,.95);
 const baseCity=buildCity;
 buildCity=function(){baseCity();for(const b of blds)building(b);for(const k of cores)core(k);
  // Existing park trees keep placement, but replace pointed crowns with broadleaf outlines.
  for(const p of parks){const crown=p.children[0];crown.geometry=broadleaf;crown.scale.set(1,1.25,1);crown.material=leafMat;p.children[1].material=barkMat}
 };
 /* ---------- P1.2: selected V2 assets + complete building structure ---------- */
 const tpl={};
 const fit=(obj,{h,len})=>{const box=new T.Box3().setFromObject(obj),sz=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());
   const s=h?h/Math.max(.001,sz.y):len/Math.max(.001,sz.z);obj.scale.multiplyScalar(s);obj.position.set(-c.x*s,-box.min.y*s,-c.z*s);const g=new T.Group();g.add(obj);return g};
 const shadowy=(o,cast)=>{o.traverse(m=>{if(m.isMesh){m.castShadow=cast;m.receiveShadow=true}});return o};
 const firstMesh=o=>{let r=null;o.traverse(m=>{if(!r&&m.isMesh)r=m});return r};
 // world transform of a template's (single) mesh, for InstancedMesh use
 function meshOf(group){group.updateMatrixWorld(true);const m=firstMesh(group);return m?{geo:m.geometry,mat:m.material,local:m.matrixWorld.clone()}:null}
 const want=(name,opts,cb)=>model(name,g=>{tpl[name]=shadowy(fit(g.scene,opts),true);cb&&cb(tpl[name])});
 const placed=[];   // decorative clones, rebuilt with the city
 const sceneAdd=o=>{scene.add(o);placed.push(o);return o};
 function propCol(x,z,w,d,h){addCol({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:0,y1:h,kind:'prop'})}
 // Parked cars and street furniture in the north office test district (sidewalk strip 38.5..42 m, kerb lanes at ±44.5 m)
 const CARS=['sedan','suv','taxi','hatch'];
 const PARK=[[44.4,-130,0],[44.4,-117,Math.PI],[44.4,-96,0],[44.4,-70,Math.PI],[-44.4,-124,Math.PI],[-44.4,-104,0],[-44.4,-84,Math.PI],[-44.4,-66,0]];
 const PROPS=[['busstop',40.4,-101,-Math.PI/2,{h:2.6},[1.6,4,2.6]],['bin',40.6,-111,-Math.PI/2,{h:1.1}],['bin',-40.6,-90,Math.PI/2,{h:1.1}],
   ['hydrant',40.9,-89,0,{h:.8}],['hydrant',-40.9,-121,0,{h:.8}],['planter',-40.4,-98,Math.PI/2,{h:.6},[1.2,2,.6]],['planter',40.4,-125,-Math.PI/2,{h:.6},[1.2,2,.6]],
   ['dumpster',15.9,-118,Math.PI/2,{h:1.5},[1.8,2.6,1.5]],['dumpster',-15.9,-84,-Math.PI/2,{h:1.5},[1.8,2.6,1.5]],
   ['barrier',-47,-79,0,{h:.82},[.7,1.6,.82]],['barrier',-47,-77.4,0,{h:.82},[.7,1.6,.82]],['cone',-48.6,-81.5,0,{h:.7}],['cone',-48.6,-75,0,{h:.7}],['cone',-46,-83,0,{h:.7}]];
 for(const n of CARS)want(n,{len:4.6},()=>placeCars());
 for(const n of['busstop','bin','hydrant','planter','dumpster','barrier','cone','bollard'])model(n,g=>{tpl[n]=g.scene;placeStreet()});
 function placeStreet(){
  for(const o of placed.filter(o=>o.userData.street))scene.remove(o);
  for(const[n,x,z,r,opt]of PROPS){if(!tpl[n])continue;let src=tpl[n].clone(true);
   if(n==='hydrant'){src.children.slice().forEach(part=>{if(part.name.endsWith('_aged'))src.remove(part);else part.position.x=0})}
   const o=shadowy(fit(src,opt),n!=='cone');o.position.set(x,0,z);o.rotation.y=r;o.userData.street=1;sceneAdd(o)}
  if(tpl.bollard)for(let x=-6;x<=6;x+=2){const o=shadowy(fit(tpl.bollard.clone(true),{h:.92}),true);o.position.set(x,0,-58.6);o.userData.street=1;sceneAdd(o)}
 }
 function placeCars(){
  for(const o of placed.filter(o=>o.userData.car))scene.remove(o);
  PARK.forEach(([x,z,r],i)=>{const t=tpl[CARS[i%CARS.length]];if(!t)return;const o=t.clone(true);o.position.set(x,0,z);o.rotation.y=r;o.userData.car=1;sceneAdd(o)});
 }
 // Parked cars are solid like real cars (low obstacle, can be jumped onto); added every time the city is rebuilt.
 function carCols(){for(const[x,z]of PARK)propCol(x,z,2,4.6,1.5);for(const p of PROPS)if(p[5])propCol(p[1],p[2],...p[5].slice(0,1).concat(p[5].slice(1,2)),p[5][2])}
 // Crash-event cars use the real car models (visual only, same footprint as before).
 let crashI=0;
 const prevSpawn=spawnEvent;spawnEvent=function(){prevSpawn();const ev=events[events.length-1];if(ev?.type!=='crash')return;
  for(const m of ev.ms)if(m.geometry===carGeo){const t=tpl[CARS[(crashI++)%CARS.length]];if(!t)continue;
   if(m.artCar)m.artCar.visible=false;const o=t.clone(true);o.position.y=-.65;o.rotation.z=.04;m.add(o);m.realCar=o}};
 // Queen palms (the only realistic tree in V2) replace park trees: one instanced draw call.
 let palmIM=null,skyIM=[];
 want('palm',{h:9},()=>plantPalms());
 function plantPalms(){
  if(!tpl.palm||!parks.length)return;const mo=meshOf(tpl.palm);if(!mo)return;
  if(palmIM){scene.remove(palmIM)}
  palmIM=new T.InstancedMesh(mo.geo,mo.mat,parks.length);palmIM.castShadow=true;palmIM.receiveShadow=true;
  const s=seed(9),M=new T.Matrix4(),R=new T.Matrix4();
  parks.forEach((p,i)=>{M.makeRotationY(s()*6.28);M.setPosition(p.position.x,0,p.position.z);const sc=.85+s()*.35;R.makeScale(sc,sc,sc);M.multiply(R).multiply(mo.local);palmIM.setMatrixAt(i,M);for(const c of p.children)c.visible=false});
  palmIM.instanceMatrix.needsUpdate=true;scene.add(palmIM);
 }
 // Distant skyline beyond the playable 300 m square (no collision, never reachable).
 const SKY=[[-215,-190,120,'sky1'],[-120,-230,95,'sky2'],[10,-240,140,'sky1'],[140,-225,100,'sky2'],[230,-120,85,'sky2'],[235,60,125,'sky1'],[210,200,90,'sky2'],[40,235,110,'sky1'],[-110,225,95,'sky2'],[-230,140,130,'sky1'],[-240,0,90,'sky2']];
 let skyDone=0;
 want('sky1',{h:1},()=>{if(++skyDone===2)raiseSkyline()});want('sky2',{h:1},()=>{if(++skyDone===2)raiseSkyline()});
 function raiseSkyline(){for(const n of['sky1','sky2']){const mo=meshOf(tpl[n]),list=SKY.filter(s=>s[3]===n),im=new T.InstancedMesh(mo.geo,mo.mat,list.length),M=new T.Matrix4(),S=new T.Matrix4();
   list.forEach(([x,z,h],i)=>{M.makeRotationY(Math.atan2(-x,-z));M.setPosition(x,0,z);S.makeScale(h*.42,h,h*.42);M.multiply(S).multiply(mo.local);im.setMatrixAt(i,M)});im.frustumCulled=false;scene.add(im);skyIM.push(im)}}
 /* Complete building structure for every regular building: street-facing entrance (frame, glass doors, canopy, step), plinth, parapet and rooftop units.
    All instanced (a handful of draw calls); hidden per building when it collapses or is reduced to a steel frame. Visual only, no new collision. */
 const SM={frame:std(0x2c3236,.45,.6),glass:std(0x5d7f90,.12,.4,{transparent:true,opacity:.55,envMapIntensity:1.3}),wood:std(0x5b3a26,.6),canopy:std(0x3a4044,.5,.5),
   plinth:std(0x8e8a84,.9,0,{map:concrete}),parapet:std(0x9a9893,.88,0,{map:concrete}),unit:std(0xb9bcbc,.55,.4),step:std(0xa9a59d,.9)};
 const UB=new T.BoxGeometry(1,1,1);
 let STR=null;
 function faceToStreet(b){ // pick the side whose face is closest to a road or alley centreline
  const cell=CELLS.find(k=>Math.abs(b.x-k.cx)<43&&Math.abs(b.z-k.cz)<43);const xs=[...ROADS],zs=[...ROADS];
  if(cell){xs.push(cell.cx-42,cell.cx+42);zs.push(cell.cz-42,cell.cz+42);if(cell.type==='office'){xs.push(cell.cx-14,cell.cx+14);zs.push(cell.cz-14,cell.cz+14)}}
  const sides=[[1,0,b.x+b.w/2],[-1,0,b.x-b.w/2],[0,1,b.z+b.d/2],[0,-1,b.z-b.d/2]];let best=sides[0],bd=1e9;
  for(const s of sides){const list=s[0]?xs:zs;for(const v of list){const d=(v-s[2])*(s[0]||s[1]);if(d>.5&&d<bd){bd=d;best=s}}}return best}
 function buildStructure(){
  if(STR)for(const im of Object.values(STR.ims))scene.remove(im);
  const parts={frame:[],glass:[],wood:[],canopy:[],plinth:[],parapet:[],unit:[],step:[]};
  const push=(k,b,x,y,z,sx,sy,sz)=>parts[k].push({b,x,y,z,sx,sy,sz});
  for(const b of blds){
   const home=b.h<13,[nx,nz,fv]=faceToStreet(b),along=nx?b.d:b.w,fx=nx?fv:b.x,fz=nz?fv:b.z,o=.06;
   const box=(k,u,y,depth,w,h,out)=>{const cx=fx+nx*(out+depth/2)+(nz?u:0),cz=fz+nz*(out+depth/2)+(nx?u:0);push(k,b,cx,y,cz,nx?depth:w,h,nz?depth:w)};
   if(home){box('frame',0,1.15,.18,1.5,2.4,o);box('wood',0,1.1,.06,1.1,2.2,o+.17);box('canopy',0,2.6,1.1,2.2,.12,o);box('step',0,.09,.7,1.8,.18,o)}
   else{const w=Math.min(8,along*.4);box('frame',0,1.8,.25,w+.5,3.6,o);box('glass',0,1.65,.06,w,3.2,o+.24);
    for(const u of[-w/4,0,w/4])box('frame',u,1.65,.1,.12,3.2,o+.27);box('canopy',0,3.75,2.2,w+1.4,.22,o);box('step',0,.07,1.2,w+.8,.14,o)}
   push('plinth',b,b.x,.3,b.z,b.w+.16,.6,b.d+.16);
   const t=b.h,ph=home?.5:.9;push('parapet',b,b.x,t+ph/2,b.z-b.d/2+.12,b.w,ph,.24);push('parapet',b,b.x,t+ph/2,b.z+b.d/2-.12,b.w,ph,.24);
   push('parapet',b,b.x-b.w/2+.12,t+ph/2,b.z,.24,ph,b.d-.48);push('parapet',b,b.x+b.w/2-.12,t+ph/2,b.z,.24,ph,b.d-.48);
   if(!home){push('unit',b,b.x-b.w*.2,t+.55,b.z+b.d*.15,2.2,1.1,1.6);push('unit',b,b.x+b.w*.18,t+.55,b.z-b.d*.2,1.6,1.1,1.6);push('unit',b,b.x+b.w*.22,t+1.2,b.z+b.d*.22,1.4,2.4,1.4)}
   else push('unit',b,b.x+b.w*.2,t+.45,b.z,1,.9,.8);
  }
  const ims={};
  for(const[k,list]of Object.entries(parts)){if(!list.length)continue;const im=new T.InstancedMesh(UB,SM[k],list.length);im.castShadow=k!=='glass'&&k!=='step';im.receiveShadow=true;
   const M=new T.Matrix4();list.forEach((p,i)=>{M.makeScale(p.sx,p.sy,p.sz);M.setPosition(p.x,p.y,p.z);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;scene.add(im);ims[k]=im}
  STR={parts,ims,shown:new Map()};
 }
 const Z0=new T.Matrix4().makeScale(0,0,0);
 function updStructure(){if(!STR)return;
  for(const[k,list]of Object.entries(STR.parts)){const im=STR.ims[k];if(!im)continue;let dirty=false;const M=new T.Matrix4();
   list.forEach((p,i)=>{const on=!p.b.dead&&!p.b.frame,key=k+i;if(STR.shown.get(key)===on)return;STR.shown.set(key,on);dirty=true;
    if(on){M.makeScale(p.sx,p.sy,p.sz);M.setPosition(p.x,p.y,p.z);im.setMatrixAt(i,M)}else im.setMatrixAt(i,Z0)});
   if(dirty)im.instanceMatrix.needsUpdate=true}}
 /* ---------- P1.4: realistic street-building facades (Poly Haven CC0 wall materials composited with windows at real scale) ---------- */
 // One canvas = 12 m x 12 m of wall (4 bays x 4 floors, 3 m each) at 1024 px -> 85.3 px per metre.
 const PX=1024/12,FAC={};
 const phImg=n=>{const i=new Image();i.src='./assets/ph/'+n+'.webp';return i};
 const PH={};for(const n of['brick','stucco','beige','otile','ofac','granite','cwall'])PH[n]={d:phImg(n+'_d'),n:phImg(n+'_n')};
 const ok=i=>i.complete&&i.naturalWidth>0;
 // real-world tile size of each source (m), from Poly Haven's published dimensions
 const PHM={brick:2,stucco:2,beige:3,otile:2,ofac:2.09,granite:1.8,cwall:1.5};
 function tileImg(g,img,m,W,H){if(!ok(img))return false;const s=m*PX;for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s)g.drawImage(img,x,y,s,s);return true}
 const STY={
  brick:{wall:'brick',tint:null,kind:'res',win:[1.25,1.65,.9],frame:'#ece8df',sill:'#d9d3c6'},
  stucco:{wall:'stucco',tint:'#efe6d6',kind:'res',win:[1.15,1.55,.95],frame:'#3b3a36',sill:'#cfc8ba',shutter:true},
  beige:{wall:'beige',tint:null,kind:'apt',win:[1.8,1.5,.95],frame:'#ddd9cf',sill:'#bdb6a8'},
  otile:{wall:'otile',tint:null,kind:'ribbon',win:[2.7,1.85,.85],frame:'#9aa3a8',sill:'#5e666b'},
  ofac:{wall:'ofac',tint:null,kind:'curtain',win:[2.86,2.45,.35],frame:'#2b3338',sill:'#1c2226'},
 };
 function mkTex(c,srgb){const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
 function makeFacade(name){const st=STY[name],cd=document.createElement('canvas'),cn=document.createElement('canvas');cd.width=cd.height=1024;cn.width=cn.height=512;
  const f={st,cd,cn,map:mkTex(cd,true),nmap:mkTex(cn,false),done:false,clones:[]};FAC[name]=f;drawFacade(f);return f}
 function drawFacade(f){const st=f.st,g=f.cd.getContext('2d'),n=f.cn.getContext('2d'),src=PH[st.wall],r=seed(name2seed(st.wall));
  // wall
  g.fillStyle='#8d8780';g.fillRect(0,0,1024,1024);const wd=tileImg(g,src.d,PHM[st.wall],1024,1024);
  if(st.tint){g.globalCompositeOperation='multiply';g.fillStyle=st.tint;g.fillRect(0,0,1024,1024);g.globalCompositeOperation='source-over'}
  n.fillStyle='#8080ff';n.fillRect(0,0,512,512);const nd=(()=>{if(!ok(src.n))return false;const s=PHM[st.wall]*PX/2;for(let y=0;y<512;y+=s)for(let x=0;x<512;x+=s)n.drawImage(src.n,x,y,s,s);return true})();
  f.done=wd&&nd;
  const[ww,wh,sill]=st.win;
  for(let fl=0;fl<4;fl++)for(let bay=0;bay<4;bay++){
   const fy=(4-fl)*3, // floor bottom in metres from canvas top: canvas top = 12 m
    x0=bay*3,cx=x0+1.5;
   if(st.kind==='curtain'){ // full-height glazing with dark spandrel bands
    const gy=fy-.3-wh;g.fillStyle='#141a1e';g.fillRect(x0*PX,(fy-3)*PX,3*PX,3*PX);
    glass(g,r,(x0+.07)*PX,gy*PX,(3-.14)*PX,wh*PX,true);
    g.fillStyle=st.frame;g.fillRect(x0*PX,(fy-3)*PX,.07*PX,3*PX);g.fillRect((x0+1.5-.03)*PX,gy*PX,.06*PX,wh*PX);g.fillRect(x0*PX,(gy+wh)*PX,3*PX,.05*PX);
    nrect(n,x0,fy-3,.07,3,'frame');continue}
   if(st.kind==='ribbon'){ // horizontal window bands between tiled spandrels
    const gy=fy-sill-wh;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0*PX,(gy-.06)*PX,3*PX,(wh+.12)*PX);
    glass(g,r,x0*PX,gy*PX,3*PX,wh*PX,true);g.fillStyle=st.frame;g.fillRect(x0*PX,gy*PX,.06*PX,wh*PX);g.fillRect((x0+1.5)*PX,gy*PX,.04*PX,wh*PX);
    g.fillRect(x0*PX,(gy-.05)*PX,3*PX,.05*PX);g.fillRect(x0*PX,(gy+wh)*PX,3*PX,.07*PX);
    nrecess(n,x0,gy,3,wh);continue}
   // punched windows (residential / apartment)
   const balc=st.kind==='apt'&&bay%2===1,w=balc?1.2:ww,h=balc?2.3:wh,gx=cx-w/2,gy=fy-(balc?.05:sill)-h;
   g.fillStyle='rgba(20,16,12,.55)';g.fillRect((gx-.06)*PX,(gy-.06)*PX,(w+.12)*PX,(h+.12)*PX); // reveal shadow
   glass(g,r,gx*PX,gy*PX,w*PX,h*PX,false);
   g.fillStyle=st.frame;const fw=.07*PX;g.fillRect(gx*PX,gy*PX,w*PX,fw);g.fillRect(gx*PX,(gy+h)*PX-fw,w*PX,fw);g.fillRect(gx*PX,gy*PX,fw,h*PX);g.fillRect((gx+w)*PX-fw,gy*PX,fw,h*PX);
   g.fillRect((cx-.03)*PX,gy*PX,.06*PX,h*PX);if(!balc)g.fillRect(gx*PX,(gy+h*.38)*PX,w*PX,.05*PX);
   nrecess(n,gx,gy,w,h);
   // stone sill and lintel
   g.fillStyle=st.sill;g.fillRect((gx-.12)*PX,(gy+h)*PX,(w+.24)*PX,.11*PX);g.fillStyle='rgba(0,0,0,.28)';g.fillRect((gx-.12)*PX,(gy+h+.11)*PX,(w+.24)*PX,.07*PX);
   nrect(n,gx-.12,gy+h,w+.24,.11,'ledge');
   if(st.wall==='brick'){g.fillStyle='rgba(70,35,25,.55)';g.fillRect((gx-.1)*PX,(gy-.22)*PX,(w+.2)*PX,.22*PX)}
   if(st.shutter&&r()<.7){g.fillStyle=pickC(r,['#3e5a46','#5a4636','#44515c']);for(const s of[-1,1]){const sx=s<0?gx-.55:gx+w+.03;g.fillRect(sx*PX,gy*PX,.52*PX,h*PX);g.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<12;k++)g.fillRect(sx*PX,(gy+h*k/12)*PX,.52*PX,2);g.fillStyle=pickC(r,['#3e5a46','#5a4636','#44515c'])}}
   if(balc){g.fillStyle='rgba(30,30,30,.85)';g.fillRect((cx-1.1)*PX,(fy-1.05)*PX,2.2*PX,.05*PX);for(let k=0;k<=10;k++)g.fillRect((cx-1.1+k*.22)*PX,(fy-1.05)*PX,.025*PX,1*PX)}
   if(st.kind!=='apt'&&r()<.12){g.fillStyle='#d8d8d4';g.fillRect((gx+w*.15)*PX,(gy+h+.2)*PX,.8*PX,.55*PX);g.fillStyle='#9a9a96';for(let k=0;k<5;k++)g.fillRect((gx+w*.15+.08)*PX,(gy+h+.27+k*.09)*PX,.64*PX,2)} // wall AC unit
  }
  // floor slab lines for apartment/ribbon styles
  if(st.kind==='apt')for(let fl=0;fl<4;fl++){g.fillStyle='rgba(205,200,190,.9)';g.fillRect(0,(fl*3)*PX-6,1024,12);nrect(n,0,fl*3-.07,12,.14,'ledge')}
  // gentle grime: darker toward the bottom of each floor, streaks under sills
  const gr=g.createLinearGradient(0,0,0,3*PX);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.08)');g.fillStyle=gr;for(let fl=0;fl<4;fl++){g.save();g.translate(0,fl*3*PX);g.fillRect(0,0,1024,3*PX);g.restore()}
  f.map.needsUpdate=true;f.nmap.needsUpdate=true;for(const c of f.clones||[])c.needsUpdate=true}
 function name2seed(s){let h=7;for(const c of s)h=h*31+c.charCodeAt(0)>>>0;return h}
 const pickC=(r,a)=>a[Math.floor(r()*a.length)];
 // glass: sky reflection on top, dim interior with blinds/curtains/ceiling lights below
 function glass(g,r,x,y,w,h,office){
  const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,office?'#9fb6c4':'#93a6b2');gr.addColorStop(.35,office?'#5d7684':'#4f5f69');gr.addColorStop(1,office?'#2a3a44':'#1f272c');g.fillStyle=gr;g.fillRect(x,y,w,h);
  const k=r();
  if(office){g.fillStyle='rgba(255,246,220,.22)';g.fillRect(x,y+h*.08,w,h*.05);if(k<.4){g.fillStyle='rgba(220,220,215,.35)';for(let i=0;i<h*.4;i+=5)g.fillRect(x,y+i,w,2)}}
  else if(k<.35){g.fillStyle=pickC(r,['rgba(214,200,170,.75)','rgba(180,60,50,.55)','rgba(240,240,235,.7)','rgba(70,90,120,.6)']);g.fillRect(x+2,y+2,w*.32,h-4);g.fillRect(x+w*.68-2,y+2,w*.32,h-4)}
  else if(k<.6){g.fillStyle='rgba(235,232,222,.72)';g.fillRect(x+2,y+2,w-4,h*(.3+r()*.4))}
  else if(k<.72){g.fillStyle='rgba(255,224,160,.28)';g.fillRect(x+2,y+2,w-4,h-4)}
  // diagonal sky glint
  g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.55,y);g.lineTo(x,y+h*.7);g.fill();
 }
 // normal-map helpers (512 px canvas, so metres x PX/2)
 function nrect(n,x,y,w,h,kind){const s=PX/2;n.fillStyle='#8080ff';n.fillRect(x*s,y*s,w*s,h*s);if(kind==='ledge'){n.fillStyle='#80c8e0';n.fillRect(x*s,y*s,w*s,2);n.fillStyle='#8038e0';n.fillRect(x*s,(y+h)*s-2,w*s,2)}}
 function nrecess(n,x,y,w,h){const s=PX/2,e=Math.max(2,.06*s);n.fillStyle='#8080ff';n.fillRect(x*s,y*s,w*s,h*s);
  n.fillStyle='#d080c0';n.fillRect(x*s,y*s,e,h*s);n.fillStyle='#3080c0';n.fillRect((x+w)*s-e,y*s,e,h*s);n.fillStyle='#8038c0';n.fillRect(x*s,y*s,w*s,e);n.fillStyle='#80c8c0';n.fillRect(x*s,(y+h)*s-e,w*s,e)}
 /* ---------- P1.5: shop-front variety — 16 fronts (8 rows x 2) on a 1024x2048 atlas, each 6 m shop picks its own front ----------
    Row = 256 px = 4.2 m (61 px/m). Fictional names only. Light-box signs glow through a small emissive mask (shopE) that is
    multiplied by the sign's own colour in the shader, so lit boxes read as self-lit without washing out the rest of the front. */
 const SROWS=8,SN=16,FONT='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',LAT='"Arial Black","Helvetica Neue",Arial,sans-serif';
 const SF=[
  {n:'24/7 NOVA MART',zh:'新星便利店',k:'nova',bg:'#f6f5ef',fg:'#16813f',glow:1,in:'mart'},
  {n:'QUICK-STOP 365',zh:'快停超商',k:'box',bg:'#14215a',fg:'#ffd21a',glow:1,in:'mart'},
  {n:'ORBIT COFFEE',zh:'軌道咖啡',k:'orbit',bg:'#0f3b29',fg:'#ffffff',glow:1,in:'cafe'},
  {n:'BEAN & BOLT',zh:'豆子與螺栓咖啡',k:'bolt',bg:'#5b3a22',fg:'#f6dca6',glow:1,in:'cafe'},
  {n:'MEGA BITE BURGER',zh:'巨咬漢堡',k:'burger',bg:'#c3161c',fg:'#ffcf1f',glow:1,in:'food'},
  {n:'APEX TRUST BANK',zh:'頂點信託銀行',k:'bank',bg:'#2a2e33',fg:'#e9edf0',glow:0,in:'bank'},
  {n:'小林麵館',k:'zh',bg:'#6a4222',fg:'#f7ead0',glow:0,in:'food'},
  {n:'晨光早餐',k:'zh',bg:'#f4c20d',fg:'#4a2a0e',glow:1,in:'food'},
  {n:'明亮眼鏡',k:'glass',bg:'#1b1d1f',fg:'#ffffff',glow:0,in:'optic'},
  {n:'青葉花店',k:'zh',bg:'#2f6a3a',fg:'#ffffff',glow:0,in:'flower'},
  {n:'24H 藥局',k:'pharm',bg:'#ffffff',fg:'#0b8a45',glow:1,in:'mart'},
  {n:'金福銀樓',k:'zh',bg:'#141414',fg:'#e0b85c',glow:1,edge:'#8e1b1b',in:'gold'},
  {n:'山海書店',k:'zh',bg:'#1d2f4e',fg:'#f2e6c8',glow:0,in:'books'},
  {n:'快修手機',k:'zh',bg:'#ff7a16',fg:'#161616',glow:1,in:'phone'},
  {n:'大同五金',k:'shutter',bg:'#d8dcdf',fg:'#1d4c9c',glow:0,in:'tools'},
  {n:'星光洗衣',k:'zh',bg:'#4fb0dd',fg:'#ffffff',glow:1,star:1,in:'laundry'}];
 const SHOPS=SF.map(f=>f.zh||f.n); // shop names by front index (front = row*2 + column)
 const shopC=document.createElement('canvas');shopC.width=1024;shopC.height=1024*SROWS/4;const shopMap=mkTex(shopC,true);shopMap.wrapT=T.ClampToEdgeWrapping;
 const shopNC=document.createElement('canvas');shopNC.width=512;shopNC.height=512*SROWS/4;const shopN=mkTex(shopNC,false);shopN.wrapT=T.ClampToEdgeWrapping;
 const shopEC=document.createElement('canvas');shopEC.width=256;shopEC.height=256*SROWS/4;const shopE=mkTex(shopEC,false);shopE.wrapT=T.ClampToEdgeWrapping;
 const rr=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function txt(g,s,x,y,px,c,maxW,font=FONT,al='center'){g.fillStyle=c;g.font=`bold ${Math.round(px)}px ${font}`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y,maxW)}
 // shop interiors seen through the glass
 function interior(g,r,F,x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();interior0(g,r,F,x,y,w,h);g.restore()}
 function interior0(g,r,F,x,y,w,h){const t=F.in,bright=t==='mart'||t==='phone'||t==='laundry'||t==='optic';
  rr(g,x,y,w,h,t==='bank'?'#b9b4aa':t==='cafe'?'#7a5a3e':t==='gold'?'#5a2a22':bright?'#dcdcd4':pickC(r,['#9c8f7c','#8c979b','#a59684']));
  rr(g,x,y,w,h*.07,'rgba(255,255,255,.35)');g.fillStyle=t==='cafe'?'rgba(255,200,120,.95)':'rgba(255,252,240,.95)';
  for(let i=0;i<5;i++)t==='cafe'?(g.beginPath(),g.arc(x+w*(.1+i*.2),y+h*.2,5,0,7),g.fill(),rr(g,x+w*(.1+i*.2)-1,y,2,h*.2,'#222')):g.fillRect(x+w*(.06+i*.19),y+h*.06,w*.12,4);
  const shelves=(cols,rows,y0,y1,x0=.04,x1=.62)=>{for(let k=0;k<rows;k++){const yy=y+h*(y0+(y1-y0)*k/rows);rr(g,x+w*x0,yy+h*(y1-y0)/rows*.85,w*(x1-x0),3,'#5e554c');
   for(let i=0;i<cols;i++){g.globalAlpha=.85;rr(g,x+w*(x0+(x1-x0)*i/cols),yy+h*(y1-y0)/rows*(.25+r()*.25),w*(x1-x0)/cols*.8,h*(y1-y0)/rows*.6,pickC(r,cols>18?['#e84a3c','#2f7fc1','#f2c230','#3aa55a','#f0f0f0','#8a4fb0','#ff8a2a']:['#8a4a40','#4f6f86','#a89255','#5b7a5e','#c9c4b8','#6e5b78']))}g.globalAlpha=1}};
  if(t==='mart')shelves(22,4,.22,.92);
  else if(t==='books')shelves(30,4,.18,.92,.04,.9);
  else if(t==='tools'){shelves(12,3,.2,.9);rr(g,x+w*.05,y+h*.3,w*.55,h*.03,'#333')}
  else if(t==='flower'){for(let i=0;i<60;i++){g.fillStyle=pickC(r,['#e0457a','#f2d23c','#ffffff','#d0342c','#9b59d0','#3d8a3a','#2f6b2a']);g.beginPath();g.arc(x+w*r(),y+h*(.5+r()*.45),4+r()*7,0,7);g.fill()}}
  else if(t==='laundry'){for(let i=0;i<5;i++){rr(g,x+w*(.04+i*.12),y+h*.45,w*.1,h*.5,'#f2f2f0');g.fillStyle='#4a5560';g.beginPath();g.arc(x+w*(.09+i*.12),y+h*.66,w*.033,0,7);g.fill()}}
  else if(t==='optic'||t==='gold'||t==='phone'){shelves(t==='phone'?10:16,3,.25,.75,.04,.6);rr(g,x+w*.05,y+h*.78,w*.55,h*.22,t==='gold'?'#2a1512':'#e8e8e4');rr(g,x+w*.05,y+h*.78,w*.55,4,'rgba(255,255,255,.7)')}
  else if(t==='bank'){rr(g,x,y+h*.62,w,h*.38,'#d6d1c6');rr(g,x+w*.08,y+h*.55,w*.5,h*.2,'#4d4136');rr(g,x+w*.08,y+h*.55,w*.5,3,'#c9b27a');
   for(const px of[.04,.6]){g.fillStyle='#2f5a2c';g.beginPath();g.arc(x+w*px+10,y+h*.6,14,0,7);g.fill()}rr(g,x+w*.86,y+h*.35,w*.09,h*.55,'#34424c');rr(g,x+w*.875,y+h*.42,w*.06,h*.12,'#9fd3ff')}
  else{shelves(12,2,.3,.62);rr(g,x+w*.05,y+h*.66,w*.56,h*.34,t==='cafe'?'#3b2a1e':'#8a7560');rr(g,x+w*.05,y+h*.66,w*.56,4,'#d9cbb0');
   if(t==='food'){rr(g,x+w*.12,y+h*.2,w*.32,h*.14,'#2a2a2a');for(let i=0;i<4;i++)rr(g,x+w*(.14+i*.075),y+h*.23,w*.05,h*.08,'#f1d9a0')}}
  rr(g,x+w*.62,y+h*.62,w*.3,h*.38,'#5a4a3c');rr(g,x,y+h*.9,w,h*.1,'rgba(0,0,0,.18)')}
 function drawShops(){const g=shopC.getContext('2d'),n=shopNC.getContext('2d'),e=shopEC.getContext('2d'),r=seed(99),RH=256,S=RH/4.2,es=.25;
  n.fillStyle='#8080ff';n.fillRect(0,0,shopNC.width,shopNC.height);e.fillStyle='#000';e.fillRect(0,0,shopEC.width,shopEC.height);
  const E=(x,y,w,h,v)=>{e.fillStyle=`rgb(${v},${v},${v})`;e.fillRect(x*es,y*es,w*es,h*es)};
  for(let idx=0;idx<SN;idx++){const row=idx>>1,k=idx&1,x=k*512,y=row*RH,F=SF[idx];
   // granite pilasters and kick plate
   g.fillStyle='#6d6660';g.fillRect(x,y,512,RH);if(ok(PH.granite.d)){g.save();g.beginPath();g.rect(x,y,512,RH);g.clip();const s=1.8*S;for(let yy=y;yy<y+RH;yy+=s)for(let xx=x;xx<x+512;xx+=s)g.drawImage(PH.granite.d,xx,yy,s,s);g.restore()}
   if(F.k==='bank'){g.fillStyle='rgba(30,32,36,.55)';g.fillRect(x,y,512,RH)}
   const sx=x+.35*S,sw=512-.7*S,signY=y+.22*S,signH=.88*S,gy=signY+signH+.15*S,gh=RH-(gy-y)-.45*S,cx=x+256,cy=signY+signH/2;
   // display window: interior, then glass reflection, mullions and the door (door always at 68% of the front)
   interior(g,r,F,sx,gy,sw,gh);E(sx,gy,sw,gh,F.in==='bank'?40:F.in==='mart'||F.in==='laundry'||F.in==='phone'?70:42);
   if(F.k==='shutter'){const sh=gh*.42;rr(g,sx,gy,sw,sh,'#9da3a6');g.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<sh;i+=6)g.fillRect(sx,gy+i,sw,2);rr(g,sx,gy+sh-5,sw,5,'#5d6366');E(sx,gy,sw,sh,0)}
   const rg=g.createLinearGradient(sx,gy,sx+sw*.6,gy+gh);rg.addColorStop(0,'rgba(185,205,220,.5)');rg.addColorStop(.5,'rgba(120,140,155,.25)');rg.addColorStop(1,'rgba(60,72,80,.38)');g.fillStyle=rg;g.fillRect(sx,gy,sw,gh);
   g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(sx+sw*.1,gy);g.lineTo(sx+sw*.35,gy);g.lineTo(sx+sw*.15,gy+gh);g.lineTo(sx-sw*.1,gy+gh);g.fill();
   const mc=F.k==='bank'?'#9aa2a8':'#2b2f31';g.fillStyle=mc;const fw=.07*S;g.fillRect(sx,gy,sw,fw);g.fillRect(sx,gy+gh-fw,sw,fw);g.fillRect(sx,gy,fw,gh);g.fillRect(sx+sw-fw,gy,fw,gh);
   const dw=1.1*S,dx=sx+sw*.68;g.fillRect(dx,gy,fw,gh);g.fillRect(dx+dw,gy,fw,gh);if(F.k!=='bank')g.fillRect(sx+sw*.33,gy,fw,gh);
   g.fillStyle='#c9c4ba';g.fillRect(dx+dw*.45,gy+gh*.45,4,gh*.15);
   // sign
   const lit=F.glow?225:0,box=(c=F.bg)=>{rr(g,sx,signY,sw,signH,c);const lg=g.createLinearGradient(0,signY,0,signY+signH);lg.addColorStop(0,'rgba(255,255,255,.16)');lg.addColorStop(.5,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=lg;g.fillRect(sx,signY,sw,signH);
    g.strokeStyle=F.edge||'rgba(70,74,78,.95)';g.lineWidth=4;g.strokeRect(sx+2,signY+2,sw-4,signH-4);if(lit)E(sx,signY,sw,signH,lit)};
   if(F.k==='nova'){box();rr(g,sx+4,signY+signH*.7,sw-8,signH*.11,'#f28a1e');rr(g,sx+4,signY+signH*.83,sw-8,signH*.11,'#1f9a4b');
    rr(g,sx+12,signY+signH*.12,signH*.95,signH*.5,'#f28a1e');txt(g,'24/7',sx+12+signH*.475,signY+signH*.37,signH*.32,'#fff',signH*.9,LAT);
    txt(g,'NOVA MART',cx+signH*.42,signY+signH*.36,signH*.44,F.fg,sw-signH*1.3,LAT);txt(g,F.zh,sx+sw-12,signY+signH*.6,signH*.13,'#555',200,FONT,'right')}
   else if(F.k==='box'||F.k==='burger'){box();let tx=cx;if(F.k==='burger'){const bx=sx+signH*.62,by=cy;g.fillStyle='#ffb020';g.beginPath();g.arc(bx,by-2,signH*.3,Math.PI,0);g.fill();rr(g,bx-signH*.32,by+1,signH*.64,signH*.1,'#6b2e12');rr(g,bx-signH*.3,by+signH*.11,signH*.6,signH*.08,'#ffb020');tx=cx+signH*.4}
    else{g.fillStyle=F.fg;g.beginPath();g.arc(sx+sw-signH*.62,cy,signH*.38,0,7);g.fill();txt(g,'365',sx+sw-signH*.62,cy+1,signH*.3,F.bg,signH*.7,LAT);tx=cx-signH*.45}
    txt(g,F.k==='box'?'QUICK-STOP':F.n,tx,cy-signH*.08,signH*.42,F.fg,sw-signH*1.5,LAT);txt(g,F.zh,tx,cy+signH*.3,signH*.17,'#fff',sw*.6)}
   else if(F.k==='orbit'){box();const lx=sx+signH*.62;g.fillStyle='#ffffff';g.beginPath();g.arc(lx,cy,signH*.42,0,7);g.fill();g.fillStyle='#146b44';g.beginPath();g.arc(lx,cy,signH*.37,0,7);g.fill();
    g.strokeStyle='#fff';g.lineWidth=3.5;g.beginPath();g.ellipse(lx,cy,signH*.29,signH*.085,-.4,Math.PI,Math.PI*2);g.stroke(); // ring (back half)
    g.fillStyle='#fff';g.beginPath();g.arc(lx,cy,signH*.14,0,7);g.fill();g.strokeStyle='#146b44';g.lineWidth=7;g.beginPath();g.ellipse(lx,cy,signH*.29,signH*.085,-.4,0,Math.PI);g.stroke();
    g.strokeStyle='#fff';g.lineWidth=3.5;g.beginPath();g.ellipse(lx,cy,signH*.29,signH*.085,-.4,0,Math.PI);g.stroke(); // ring (front half)
    txt(g,'ORBIT COFFEE',cx+signH*.45,cy-signH*.08,signH*.38,F.fg,sw-signH*1.5,LAT);txt(g,F.zh,cx+signH*.45,cy+signH*.3,signH*.17,'#cfe8d8',sw*.6)}
   else if(F.k==='bolt'){box();g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++){g.beginPath();g.arc(sx+14+i*(sw-28)/7,signY+10,3,0,7);g.arc(sx+14+i*(sw-28)/7,signY+signH-10,3,0,7);g.fill()}
    const lx=sx+signH*.6;g.fillStyle='#c9a26a';g.beginPath();for(let i=0;i<6;i++){const a=i/6*6.283+.52;g.lineTo(lx+Math.cos(a)*signH*.3,cy+Math.sin(a)*signH*.3)}g.fill();g.fillStyle=F.bg;g.beginPath();g.arc(lx,cy,signH*.13,0,7);g.fill();
    txt(g,'BEAN & BOLT',cx+signH*.35,cy-signH*.1,signH*.42,F.fg,sw-signH*1.4,LAT);txt(g,F.zh,cx+signH*.35,cy+signH*.3,signH*.16,'#e9c98e',sw*.6)}
   else if(F.k==='bank'){rr(g,sx,signY,sw,signH,'#1f2328');const lx=sx+signH*.55;g.fillStyle='#c9a54e';g.beginPath();g.moveTo(lx,signY+signH*.15);g.lineTo(lx+signH*.36,signY+signH*.82);g.lineTo(lx-signH*.36,signY+signH*.82);g.fill();
    g.fillStyle='#1d3a6b';g.beginPath();g.moveTo(lx,signY+signH*.4);g.lineTo(lx+signH*.2,signY+signH*.82);g.lineTo(lx-signH*.2,signY+signH*.82);g.fill();
    txt(g,'APEX TRUST BANK',cx+signH*.35,cy-signH*.1,signH*.34,F.fg,sw-signH*1.3,LAT);txt(g,F.zh,cx+signH*.35,cy+signH*.3,signH*.17,'#c9a54e',sw*.6);
    e.fillStyle='rgb(150,150,150)';e.font=`bold ${Math.round(signH*.34*es)}px ${LAT}`;e.textAlign='center';e.textBaseline='middle';e.fillText('APEX TRUST BANK',(cx+signH*.35)*es,(cy-signH*.1)*es,(sw-signH*1.3)*es)}
   else if(F.k==='glass'){rr(g,sx,signY+signH*.55,sw,signH*.45,F.bg);txt(g,'OPTICAL · 驗光配鏡',cx,signY+signH*.78,signH*.22,'#d8d8d8',sw*.8);
    // gold-leaf lettering on the upper glass
    txt(g,F.n,sx+sw*.34,gy+gh*.2,signH*.5,'#f4e3b0',sw*.62);E(sx+sw*.05,gy+gh*.06,sw*.6,gh*.28,120);g.strokeStyle='#f4e3b0';g.lineWidth=3;g.beginPath();g.ellipse(sx+sw*.34,gy+gh*.42,sw*.08,gh*.05,0,0,7);g.stroke()}
   else if(F.k==='pharm'){box();const lx=sx+signH*.6;rr(g,lx-signH*.11,cy-signH*.33,signH*.22,signH*.66,F.fg);rr(g,lx-signH*.33,cy-signH*.11,signH*.66,signH*.22,F.fg);
    txt(g,F.n,cx+signH*.35,cy+2,signH*.56,F.fg,sw-signH*1.4)}
   else{if(F.k==='shutter'||!F.glow){rr(g,sx,signY,sw,signH,F.bg);g.strokeStyle=F.edge||'rgba(0,0,0,.35)';g.lineWidth=3;g.strokeRect(sx+2,signY+2,sw-4,signH-4)}else box();
    if(F.star){g.fillStyle='#fff6a8';g.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,rad=i%2?signH*.13:signH*.3;g.lineTo(sx+signH*.6+Math.cos(a)*rad,cy+Math.sin(a)*rad)}g.fill()}
    txt(g,F.n,cx+(F.star?signH*.3:0),cy+2,signH*.6,F.fg,sw-(F.star?signH*1.4:30));if(F.k==='shutter')txt(g,'水電・工具・建材',cx,cy+signH*.38,signH*.13,'#333',sw*.5)}
   g.fillStyle='rgba(0,0,0,.35)';g.fillRect(sx,signY+signH,sw,4);
   const s2=.5;n.fillStyle='#80c8e0';n.fillRect(sx*s2,(signY+signH)*s2,sw*s2,3);n.fillStyle='#d080c0';n.fillRect(sx*s2,gy*s2,4,gh*s2);n.fillStyle='#3080c0';n.fillRect((sx+sw)*s2-4,gy*s2,4,gh*s2);
  }
  shopMap.needsUpdate=true;shopN.needsUpdate=true;shopE.needsUpdate=true}
 drawShops();
 const facStyles=[makeFacade('brick'),makeFacade('stucco'),makeFacade('beige'),makeFacade('otile'),makeFacade('ofac')];
 const shopMat=std(0xffffff,.42,.05,{map:shopMap,normalMap:shopN,normalScale:new T.Vector2(.6,.6),emissive:0xffffff,emissiveMap:shopE,emissiveIntensity:.85});
 // P1.5: emissive = mask (shopE, red channel) x the front's own colour -> light boxes and lit interiors glow in their real colours
 shopMat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#ifdef USE_EMISSIVEMAP\n totalEmissiveRadiance*=texture2D(emissiveMap,vUv).r*diffuseColor.rgb;\n#endif')};
 const facMats={};
 for(const[k,f]of Object.entries(FAC)){const office=f.st.kind==='ribbon'||f.st.kind==='curtain';facMats[k]=std(0xffffff,office?.5:.82,office?.12:0,{map:f.map,normalMap:f.nmap,normalScale:new T.Vector2(.9,.9)})}
 let facTry=0;const facTimer=setInterval(()=>{facTry++;const all=Object.values(PH).every(p=>ok(p.d)&&ok(p.n));if(all||facTry>40){for(const f of Object.values(FAC))drawFacade(f);drawShops();clearInterval(facTimer)}},500);
 // shop-front band geometry: 4 open faces around the ground floor, split at every 6 m shop boundary (same grid as before, so
 // awnings still line up); each shop segment picks one of the 16 fronts. `row` now only salts the per-building choice.
 // b.shopFronts lists the result: {face 0-3, t0, t1 (m along the face), front, name}.
 function shopBand(b,row,off){const w=b.w+.1,d=b.d+.1,y0=-b.h/2+.02,y1=y0+4.2,pos=[],uv=[],nor=[],idx=[];let vi=0,prev=-1,fi=0;
  const r=seed(Math.round(b.x*31+b.z*57)+row*7919+11),fronts=b.shopFronts=[];
  const pickF=()=>{let f=Math.floor(r()*SN);if(f===prev)f=(f+1+Math.floor(r()*(SN-1)))%SN;prev=f;return f};
  const quad=(ax,az,bx,bz,nx,nz,u0,u1,fr)=>{const c=fr&1,rw=fr>>1,U0=(c+u0)/2,U1=(c+u1)/2,v0=rw/SROWS+.001,v1=(rw+1)/SROWS-.001;
   pos.push(ax,y0,az,bx,y0,bz,bx,y1,bz,ax,y1,az);uv.push(U0,1-v1,U1,1-v1,U1,1-v0,U0,1-v0);for(let i=0;i<4;i++)nor.push(nx,0,nz);idx.push(vi,vi+1,vi+2,vi,vi+2,vi+3);vi+=4};
  const face=(ax,az,bx,bz,nx,nz,L,o)=>{const tx=(bx-ax)/L,tz=(bz-az)/L;let t=0;
   while(t<L-1e-4){const u=o+t/12,n=Math.floor(u*2+1e-6),f0=Math.max(0,u*2-n),tb=Math.min(L,((n+1)/2-o)*12),fr=pickF();
    quad(ax+tx*t,az+tz*t,ax+tx*tb,az+tz*tb,nx,nz,f0,Math.min(1,f0+(tb-t)/6),fr);fronts.push({face:fi,t0:t,t1:tb,front:fr,name:SHOPS[fr]});t=tb}fi++};
  face(-w/2,d/2,w/2,d/2,0,1,w,off);face(w/2,-d/2,-w/2,-d/2,0,-1,w,off+.25);face(w/2,d/2,w/2,-d/2,1,0,d,off+.5);face(-w/2,-d/2,-w/2,d/2,-1,0,d,off+.75);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  geo.setIndex(idx);return geo}
 const AWN=[];let awnIM=null;const awnGeo=new T.BoxGeometry(1,1,1);awnGeo.translate(0,0,.5);const awnMat=std(0xffffff,.85,0);
 function placeAwnings(){if(awnIM){scene.remove(awnIM);awnIM=null}AWN.length=0;const cols=[0x7a1f1f,0x1f4a2e,0x22384f,0x6b5a2a,0x3a3a3a,0x8a6d2a];
  for(const b of blds){if(!b.shopBand)continue;const st=faceToStreet(b),w=b.w+.1,d=b.d+.1,off=b.shopOff,r=seed(Math.round(b.x*3+b.z*5+77));
   const faces=[[-w/2,d/2,1,0,0,1,w,off],[w/2,-d/2,-1,0,0,-1,w,off+.25],[w/2,d/2,0,-1,1,0,d,off+.5],[-w/2,-d/2,0,1,-1,0,d,off+.75]];
   for(const[ax,az,tx,tz,nx,nz,L,o]of faces){const street=(nx===st[0]&&nz===st[1]);
    for(let k=-2;k<12;k++){const t0=(k*.5-(o%1))*12,tc=t0+3;if(tc<2.6||tc>L-2.6)continue;if(street&&Math.abs(tc-L/2)<6)continue;if(r()<.25)continue;
     AWN.push({b,x:b.x+ax+tx*tc+nx*.02,z:b.z+az+tz*tc+nz*.02,ry:Math.atan2(nx,nz),c:pickC(r,cols)})}}}
  if(!AWN.length)return;awnIM=new T.InstancedMesh(awnGeo,awnMat,AWN.length);awnIM.castShadow=true;awnIM.receiveShadow=true;const o=new T.Object3D(),c=new T.Color();
  AWN.forEach((a,i)=>{o.position.set(a.x,3.02,a.z);o.rotation.set(0,a.ry,0);o.rotateX(.32);o.scale.set(4.4,.06,1.25);o.updateMatrix();awnIM.setMatrixAt(i,o.matrix);awnIM.setColorAt(i,c.setHex(a.c));a.m=o.matrix.clone()});
  awnIM.instanceMatrix.needsUpdate=true;if(awnIM.instanceColor)awnIM.instanceColor.needsUpdate=true;scene.add(awnIM)}
 const Z00=new T.Matrix4().makeScale(0,0,0);
 function updAwnings(){if(!awnIM)return;let dirty=false;AWN.forEach((a,i)=>{const on=!a.b.dead&&!a.b.frame&&!a.b.falling;if(a.on===on)return;a.on=on;dirty=true;awnIM.setMatrixAt(i,on?a.m:Z00)});if(dirty)awnIM.instanceMatrix.needsUpdate=true}
 const prevUS=updStructure;updStructure=function(){prevUS();updAwnings()};
 const prevBC=buildCity;buildCity=function(){prevBC();placeAwnings()};
 /* ---------- P1.5: Taiwanese vertical light-box signs (直立招牌) on upper floors — one InstancedMesh, 16 atlas cells ---------- */
 const VSN=[
  {t:'賽博拉麵',bg:'#07070c',fg:'#ff3fb8',edge:'#39f3ff',neon:1,sub:'CYBER RAMEN'},{t:'阿明牛肉麵',bg:'#b3171c',fg:'#ffffff',edge:'#f2d16b'},{t:'老王水餃',bg:'#fbfaf4',fg:'#c0161b',edge:'#c0161b'},
  {t:'好鄰居超市',bg:'#1f8a4c',fg:'#ffffff',edge:'#e9f5ec'},{t:'城市咖啡',bg:'#4a2e1b',fg:'#f6e2b8',edge:'#c79a5a'},{t:'樂活健身',bg:'#111111',fg:'#b9f227',edge:'#b9f227'},
  {t:'小確幸甜點',bg:'#f6a7c1',fg:'#ffffff',edge:'#ffffff'},{t:'安心診所',bg:'#ffffff',fg:'#1f5fbf',edge:'#1f5fbf'},{t:'日日麵包',bg:'#f3e3c0',fg:'#7a4a1c',edge:'#7a4a1c'},
  {t:'星辰KTV',bg:'#3b1670',fg:'#ffd84a',edge:'#ff7ae0'},{t:'晴天旅店',bg:'#16284a',fg:'#e8c56a',edge:'#e8c56a'},{t:'明日補習班',bg:'#ffd200',fg:'#111111',edge:'#111111'},
  {t:'小剪美髮',bg:'#ffffff',fg:'#7b3fb0',edge:'#7b3fb0'},{t:'大同五金',bg:'#1d4c9c',fg:'#ffffff',edge:'#ffffff'},{t:'金福銀樓',bg:'#8e1414',fg:'#f2cf6b',edge:'#f2cf6b'},{t:'快修手機',bg:'#ff7a16',fg:'#111111',edge:'#111111'}];
 const vsC=document.createElement('canvas');vsC.width=vsC.height=512;const vsMap=mkTex(vsC,true);vsMap.wrapS=vsMap.wrapT=T.ClampToEdgeWrapping;
 (function drawVSigns(){const g=vsC.getContext('2d'),CW=64,CH=256;g.fillStyle='#222';g.fillRect(0,0,512,512);
  VSN.forEach((s,i)=>{const x=(i%8)*CW,y=Math.floor(i/8)*CH,ch=[...s.t],nC=ch.length,top=s.sub?18:12,step=(CH-top-14)/nC,px=Math.min(46,step*.92);
   g.fillStyle=s.bg;g.fillRect(x,y,CW,CH);const lg=g.createLinearGradient(x,0,x+CW,0);lg.addColorStop(0,'rgba(0,0,0,.12)');lg.addColorStop(.5,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=lg;g.fillRect(x,y,CW,CH);
   g.strokeStyle=s.edge;g.lineWidth=s.neon?3:4;if(s.neon){g.shadowColor=s.edge;g.shadowBlur=8}g.strokeRect(x+5,y+5,CW-10,CH-10);g.shadowBlur=0;
   g.fillStyle='#3a3d40';g.fillRect(x,y,4,CH);g.fillRect(x+CW-4,y,4,CH);g.fillRect(x,y,CW,4);g.fillRect(x,y+CH-4,CW,4); // metal case edge (also used by the box sides)
   if(s.sub){g.fillStyle=s.edge;g.font='bold 9px "Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s.sub,x+CW/2,y+13,CW-12)}
   g.fillStyle=s.fg;g.font=`bold ${Math.round(px)}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;g.textAlign='center';g.textBaseline='middle';
   if(s.neon){g.shadowColor=s.fg;g.shadowBlur=10}ch.forEach((c,j)=>g.fillText(c,x+CW/2,y+top+step*(j+.5)+2,CW-12));g.shadowBlur=0});
  vsMap.needsUpdate=true})();
 const vsGeo=new T.BoxGeometry(.14,3,.75);{const uv=vsGeo.attributes.uv;for(let i=0;i<uv.count;i++)if(Math.floor(i/4)>1)uv.setXY(i,.03,.5)} // faces 0/1 = sign faces; edges -> case colour
 const vsMat=std(0xffffff,.45,.05,{map:vsMap,emissive:0xffffff,emissiveMap:vsMap,emissiveIntensity:.6});
 vsMat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aOff;').replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_UV\n vUv=vUv*vec2(.125,.5)+aOff;\n#endif')};
 const VSG={im:null,list:[]};
 function placeVSigns(){if(VSG.im){scene.remove(VSG.im);VSG.im.geometry.dispose();VSG.im=null}VSG.list.length=0;
  for(const b of blds){if(!b.shopBand||b.h<10)continue;const st=faceToStreet(b),w=b.w+.1,d=b.d+.1,off=b.shopOff,r=seed(Math.round(b.x*11+b.z*17+333));
   const faces=[[-w/2,d/2,1,0,0,1,w,off],[w/2,-d/2,-1,0,0,-1,w,off+.25],[w/2,d/2,0,-1,1,0,d,off+.5],[-w/2,-d/2,0,1,-1,0,d,off+.75]];
   for(const[ax,az,tx,tz,nx,nz,L,o]of faces){const street=(nx===st[0]&&nz===st[1]);
    for(let k=-2;k<12;k++){const tb=(k*.5-(o%1))*12+.55;if(tb<1.2||tb>L-1.2)continue;if(street&&Math.abs(tb-L/2)<6.5)continue;if(r()>(street?.55:.3))continue;
     VSG.list.push({b,x:b.x+ax+tx*tb+nx*.53,z:b.z+az+tz*tb+nz*.53,y:6.1+(r()<.25?3:0),ry:Math.atan2(nx,nz),cell:Math.floor(r()*VSN.length)})}}}
  if(!VSG.list.length)return;const geo=vsGeo.clone(),aOff=new Float32Array(VSG.list.length*2);
  VSG.list.forEach((s,i)=>{aOff[i*2]=(s.cell%8)/8;aOff[i*2+1]=s.cell<8?.5:0});geo.setAttribute('aOff',new T.InstancedBufferAttribute(aOff,2));
  const im=new T.InstancedMesh(geo,vsMat,VSG.list.length);im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;const o=new T.Object3D();
  VSG.list.forEach((s,i)=>{o.position.set(s.x,s.y,s.z);o.rotation.set(0,s.ry,0);o.updateMatrix();im.setMatrixAt(i,o.matrix);s.m=o.matrix.clone();s.on=true});
  im.instanceMatrix.needsUpdate=true;scene.add(im);VSG.im=im}
 function updVSigns(){if(!VSG.im)return;let dirty=false;VSG.list.forEach((s,i)=>{const on=!s.b.dead&&!s.b.frame&&!s.b.falling;if(s.on===on)return;s.on=on;dirty=true;VSG.im.setMatrixAt(i,on?s.m:Z00)});if(dirty)VSG.im.instanceMatrix.needsUpdate=true}
 const prevUS5=updStructure;updStructure=function(){prevUS5();updVSigns()};
 const prevBC5=buildCity;buildCity=function(){prevBC5();placeVSigns()};
 const prevBuilding=building;
 building=function(b){prevBuilding(b);
  const home=b.h<13,r=seed(Math.round(b.x*7+b.z*13+1000)),style=home?(r()<.5?'brick':'stucco'):(b.h>30?'ofac':pickC(r,['otile','beige','ofac','otile']));
  const mat=facMats[style].clone();if(style==='stucco')mat.color.set(pickC(r,[0xffffff,0xf3e6d3,0xe9eef2,0xf2dcd0]));
  b.mat=mat;const roof=b.m.material[2];b.m.material=[mat,mat,roof,mat,mat,mat];
  // UVs: 12 m per texture repeat on walls, offset so floors line up with the 3 m storey grid from the ground
  const uv=b.m.geometry.attributes.uv,P=b.m.geometry.attributes.position;
  for(let i=0;i<uv.count;i++){const side=Math.floor(i/4);if(side===2||side===3)continue;const x=P.getX(i),y=P.getY(i)+b.h/2,z=P.getZ(i),s=side<2?z*(side===0?-1:1):x*(side===4?1:-1);uv.setXY(i,(s+50)/12,y/12)}
  uv.needsUpdate=true;
  if(!home){b.shopOff=Math.floor(r()*2)*.5;const band=new T.Mesh(shopBand(b,Math.floor(r()*3),b.shopOff),shopMat);band.receiveShadow=true;b.m.add(band);b.shopBand=band}
 };
 const cityBase=buildCity;
 buildCity=function(){cityBase();buildStructure();carCols();placeCars();placeStreet();plantPalms()};
 /* ---------- P1.3: Atrium 01 core buildings (visual layer from the approved Atrium demo, driven by the game's own core colliders) ---------- */
 const ATR={models:{},ready:false,parts:window.ATRIUM_PARTS||[]};
 const AV=T.Vector3,Api=Math.PI,Arnd=Math.random;
 const Acube=new T.BoxGeometry(1,1,1);
 const Amat=(color,roughness=.65,metalness=0,map=null)=>new T.MeshStandardMaterial({color,roughness,metalness,map});
 const Aart=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=6;return t};
 let AM=null;
 function atrMats(){if(AM)return AM;
  AM={steel:Amat(0x2b373f,.34,.75),gold:Amat(0xb98550,.32,.63),white:Amat(0xecebe4),black:Amat(0x151b21),cement:Amat(0xcac7c2,.84,0,concrete),dark:Amat(0x686d72,.7,0,concrete),
   lit:new T.MeshBasicMaterial({color:0xffefcc,toneMapped:false}),
   wood:Amat(0xffffff,.48,0,Aart(512,512,g=>{for(let i=0;i<512;i++){const l=30+Arnd()*6+4*Math.sin(i*.2);g.fillStyle='hsl(27,40%,'+l+'%)';g.fillRect(i,0,1,512)}})),
   carpet:Amat(0xffffff,.94,0,Aart(256,256,g=>{const im=g.createImageData(256,256);for(let i=0;i<256;i++)for(let j=0;j<256;j++){const c=54+Arnd()*46+((i>>5^j>>5)&1?Math.sin(i*2):Math.sin(j*2))*5,o=(j*256+i)*4;im.data[o]=c;im.data[o+1]=c+5;im.data[o+2]=c+9;im.data[o+3]=255}g.putImageData(im,0,0)})),
   shade:new T.MeshBasicMaterial({map:Aart(128,128,g=>{const a=g.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,'#090706bc');a.addColorStop(.57,'#09070666');a.addColorStop(1,'#09070600');g.fillStyle=a;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false}),
   screen:new T.MeshBasicMaterial({map:Aart(512,288,g=>{g.fillStyle='#122433';g.fillRect(0,0,512,288);g.fillStyle='#bdeaff';g.font='bold 16px Arial';g.fillText('ATRIUM     /     Market overview',20,30);for(let i=0;i<54;i++){g.fillStyle=i%5?'#52c3b8':'#f5b97d';g.fillRect(20+8.7*i,235,5,-Arnd()*90-i*1.8)}for(let i=0;i<6;i++){g.fillStyle='#ffffff35';g.fillRect(20,50+35*i,466,1)}})}),
   glass:new T.ShaderMaterial({uniforms:{sky:{value:null}},transparent:true,side:T.DoubleSide,depthWrite:false,
    vertexShader:'varying vec3 P,N;void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}',
    fragmentShader:'uniform sampler2D sky;varying vec3 P,N;void main(){vec3 v=normalize(P-cameraPosition);vec3 r=reflect(v,normalize(N));vec2 uv=vec2(atan(r.z,r.x)*.159155+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);vec3 c=texture2D(sky,uv).rgb;float fres=pow(1.-abs(dot(v,normalize(N))),3.);float a=gl_FrontFacing?.53:.18;gl_FragColor=vec4(c*vec3(.43,.76,.92)+vec3(.017,.055,.073),a+.44*fres);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}),
   shard:Object.assign(Amat(0x9dcfda,.14,.6),{transparent:true,opacity:.72,side:T.DoubleSide}),
   ebLamp:new T.MeshBasicMaterial({color:0x38ffc0})};
  return AM}
 const Atri=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.48,-.4,0,.6,-.3,0,-.21,.62,0],3));g.computeVertexNormals();return g})();
 for(const n of['desk','chair','plant','sofa','lobby','ruin'])model('atr_'+n,g=>{const o=g.scene,b=new T.Box3().setFromObject(o),s=b.getSize(new AV()),c=b.getCenter(new AV());
   o.position.sub(new AV(c.x,b.min.y,c.z));o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});ATR.models[n]={o,s};
   if(Object.keys(ATR.models).length===6){ATR.ready=true;for(const k of cores)if(!k.atr&&!k.ruined)atrium(k)}});
 function atrium(k){
  const parts=ATR.parts;if(!parts.length||k.cs.length<parts.length)return;
  // 1) verify the one-to-one mapping parts[i] <-> k.cs[i] in world space (single transform: mirror by k.s about the core centre)
  for(let i=0;i<parts.length;i++){const[a,b,l,u,j,t]=parts[i].bounds,c=k.cs[i],X=[k.cx+k.s*a,k.cx+k.s*b].sort((p,q)=>p-q),Z=[k.cz+k.s*j,k.cz+k.s*t].sort((p,q)=>p-q);
   if(c.kind!==parts[i].kind||Math.abs(c.x0-X[0])>.02||Math.abs(c.x1-X[1])>.02||Math.abs(c.z0-Z[0])>.02||Math.abs(c.z1-Z[1])>.02||(c.kind!=='car'&&(Math.abs(c.y0-l)>.02||Math.abs(c.y1-u)>.02))){console.warn('atrium mapping mismatch at',i,parts[i].id);return}}
  const M=atrMats();if(envEq&&!M.glass.uniforms.sky.value)M.glass.uniforms.sky.value=envEq;
  const root=new T.Group();root.position.set(k.cx,0,k.cz);root.rotation.y=k.s<0?Api:0;scene.add(root);
  const base=new T.Group();root.add(base);
  const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();p.add(g);g.position.set(x,y,z);return g};
  const mesh=(p,geo,m,x,y,z)=>{const a=new T.Mesh(geo,m);p.add(a);a.position.set(x,y,z);a.castShadow=a.receiveShadow=!m.transparent&&!m.isMeshBasicMaterial;return a};
  const box=(p,m,x,y,z,w,h,d)=>{const a=mesh(p,Acube,m,x,y,z);a.scale.set(w,h,d);return a};
  const ao=(p,x,y,z,w,d)=>{const a=mesh(p,new T.PlaneGeometry(w,d),M.shade,x,y+.012,z);a.rotation.x=-Api/2};
  const decor=[];
  const mdl=(p,n,x,y,z,h,angle=0,track=true)=>{const{o,s}=ATR.models[n],g=group(p,x,y,z);const cl=o.clone();if(n==='plant')cl.traverse(m=>{if(m.isMesh)m.castShadow=false});g.add(cl);g.scale.setScalar(h/s.y);g.rotation.y=angle;ao(g,0,0,0,s.x*1.7,s.z*1.7);if(track&&p===base)decor.push(g);return g};
  const sign=(p,str,x,y,z,w,h,col='#e7c697',bg=null)=>{const t=Aart(1024,256,g=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,1024,256)}g.fillStyle=col;g.font='bold 154px Arial';g.textAlign='center';g.fillText(str,512,189,975)});return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z)};
  const work=p=>{ao(p,0,-.45,0,3.15,1.65);mdl(p,'desk',0,-.45,0,.78);mdl(p,'chair',0,-.45,.96,1.17,Api+.28);
   for(const s of[-1,1]){const g=group(p,s*.39,.34,-.18);g.rotation.y=-s*.18;box(g,M.steel,0,.19,0,.045,.38,.05);box(g,M.black,0,.016,0,.25,.025,.18);box(g,M.black,0,.37,0,.76,.45,.046);box(g,M.screen,0,.37,.026,.73,.414,.004)}
   box(p,M.black,0,.357,.24,.47,.033,.157);box(p,M.white,.68,.36,.22,.25,.05,.32);mesh(p,new T.CylinderGeometry(.05,.044,.123,20),M.white,-.57,.408,.23)};
  const vis=[];
  parts.forEach((c,i)=>{
   const[x,y,z]=c.pos,[w,h,d]=c.size,kd=c.kind,g=group(root,x,y,z);g.rotation.set(...c.rot);g.userData.id=c.id;vis.push(g);
   if(kd==='glass'){const horiz=w>d,L=Math.max(w,d);if(!horiz)g.rotation.y=Api/2;mesh(g,new T.PlaneGeometry(L,8.98),M.glass,0,0,0);
    for(const a of[-.5,0,.5])box(g,M.steel,a*L,0,0,.083,9,.16);for(const a of[-4.42,-1.5,1.49,4.4])box(g,M.steel,0,a,0,L,.102,.17)}
   else if(kd==='wall'){const ext=h>=17&&(w>20||d>20);
    if(!ext)box(g,M.dark,0,0,0,w,h,d);
    else{ // solid north / west outer walls: same office facade as the street towers instead of a blank slab
     const L=w>d?w:d,fm=facMats.otile.clone(),tx=FAC.otile.map.clone();tx.repeat.set(L/12,h/12);tx.offset.set(0,0);tx.needsUpdate=true;FAC.otile.clones.push(tx);
     const tn=FAC.otile.nmap.clone();tn.repeat.copy(tx.repeat);tn.needsUpdate=true;FAC.otile.clones.push(tn);fm.map=tx;fm.normalMap=tn;
     const mats=[M.dark,M.dark,M.dark,M.dark,M.dark,M.dark];mats[w>d?5:1]=fm;const a=new T.Mesh(Acube,mats);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;g.add(a)}}
   else if(kd==='pillar'){box(g,M.cement,0,0,0,w,h,d);for(const t of[-1,1]){box(g,M.steel,0,t*4.1,0,1.48,.4,1.48);box(g,M.gold,0,t*3.86,0,1.48,.065,1.48)}ao(g,0,-4.3,0,3.5,3.5)}
   else if(kd==='slab'){if((c.bounds[3]===9||c.bounds[3]===18)&&c.bounds[4]===-8&&c.bounds[5]===-4&&c.bounds[0]>=-4&&c.bounds[1]<=4){g.scale.z=.75;g.position.z+=.5}box(g,y<10?M.carpet:M.dark,0,0,0,w,h,d);if(w===4&&d===4){box(g,M.white,0,-.215,0,3.96,.034,3.96);for(const s of[-1.3,1.3])box(g,M.lit,s,-.24,0,.11,.03,3.22)}}
   else if(kd==='desk'){if(y>8)work(g);else{mdl(g,'lobby',0,-.55,0,1.18,0,false).scale.x*=2.24;box(g,M.wood,0,-.06,.72,5.35,.96,.59);box(g,M.steel,0,-.44,.75,5.37,.2,.59);box(g,M.lit,0,.38,1.021,5.24,.018,.015);sign(g,'A T R I U M',0,.08,1.04,2.35,.65,'#ffe3ac','#20282e')}}
   else if(kd==='rail'){if(d>w)g.rotation.y=Api/2;for(const s of[-1.94,0,1.94])box(g,M.steel,s,0,0,.095,1.2,.095);for(const s of[-.38,.03,.55])box(g,M.steel,0,s,0,4,.08,.105)}
   else if(kd==='ebox'){box(g,M.steel,0,0,0,w,h,d);box(g,M.gold,0,0,.418,.69,.89,.04);box(g,M.ebLamp,0,.26,.45,.52,.12,.04);sign(g,'LIFT',0,-.09,.46,.61,.29,'white')}
   else if(kd==='car'){box(g,M.steel,0,0,0,w,h,d);for(const s of[-2.35,2.35])box(g,M.steel,s,1.6,0,.1,3,4);box(g,M.steel,0,1.6,-2,4.8,3,.1);box(g,M.lit,0,3.09,0,4.8,.1,4);sign(g,'01   /   RF',0,1.85,-1.93,2.5,.56)}
   else if(kd==='ramp'){
    // real stair flight: the walk surface stays the game's ramp collider; treads sit on it (tops within ±9 cm of the walk line)
    const[a,b,l,u,j,t]=c.bounds,ax=c.rot[2]!==0,n=Math.round((u-l)/.18),run=(ax?b-a:t-j)/n,wid=ax?d:w,up=ax?c.rot[2]>0:c.rot[0]<0,st=new T.Group();
    box(g,M.dark,0,-.34,0,w,h,d);                                   // concrete stringer / soffit under the treads
    for(let s=0;s<n;s++){const q=up?s:n-1-s,Y=l+(u-l)*(q+.5)/n,P=(ax?a:j)+run*(s+.5),X=ax?P:x,Z=ax?z:P;
     box(st,M.cement,X,Y-.17,Z,ax?run:wid,.34,ax?wid:run);         // tread + riser block
     const nx=ax?X+(up?run/2:-run/2):X,nz=ax?Z:Z+(up?run/2:-run/2);   // steel nosing on the leading edge
     box(st,M.steel,nx,Y+.005,nz,ax?.05:wid,.03,ax?wid:.05);
     if(s%4===0||s===n-1)for(const e of[-1,1]){const px=ax?X:X+e*(wid/2-.06),pz=ax?Z+e*(wid/2-.06):Z;box(st,M.steel,px,Y+.48,pz,.045,.96,.045)}}
    for(const e of[-1,1]){const r=new T.Mesh(Acube,M.steel);r.scale.set(ax?w:.06,.06,ax?.06:d);r.position.set(0,.15+.95*Math.cos(c.rot[0]||c.rot[2]),e*(ax?wid/2-.06:0));if(!ax)r.position.x=e*(wid/2-.06);g.add(r)}
    batch(st);base.add(st)}
   else box(g,M.cement,0,0,0,w,h,d);
  });
  // interior and facade dressing (static, merged per material)
  for(const j of[0,9]){for(const x of[-9.3,9.3]){box(base,M.wood,x,j+4.3,-11.53,12.4,8.6,.1);for(let s=-6;s<=6;s+=.22)box(base,M.wood,x+s,j+4.3,-11.42,.12,8.6,.13);box(base,M.lit,x,j+6.1,-11.3,12.4,.05,.08)}
   box(base,M.wood,-15.47,j+4.26,-3.8,.18,8.5,15.3);for(let s=0;s<12;s++)box(base,M.steel,-15.36,j+4.25,-11.3+s*1.32,.04,8.5,.04);
   for(const x of[-12,-6,0,6,12]){if(x===0)box(base,M.steel,x,j+8.23,.25,.19,.36,14.5);else box(base,M.steel,x,j+8.23,-2,.19,.36,19)}}  // the x=0 beam stops at the lift shaft
  sign(base,'A T R I U M',9,3.7,-11.27,9,1.9);sign(base,'02    /    WORKSPACE',-9.32,12.5,-11.27,8,1.37,'#fff0ce');
  for(const x of[-11,-6])for(const z of[-7,-2]){for(const a of[-.93,.93])box(base,M.steel,x+a,15.88,z,.021,3.45,.021);box(base,M.black,x,14.15,z,2.66,.125,.18);box(base,M.lit,x,14.074,z,2.57,.03,.15)}
  for(const[x,y,z,h]of[[-14,9,-9,2.4],[-3.8,9,-10,2],[-14,9,.5,2.5],[4,9,6,2.6],[7,0,9,2.8],[12,0,-9,3],[4.65,0,-9,2.55],[-4,0,-9,2.5],[-12,0,-8,3],[1,9,8,2.32],[12,9,-8,2.75]])mdl(base,'plant',x,y,z,h);
  for(const y of[0,9])for(const s of[-1,1]){const x=y?1:10,z=y?3:-3;mdl(base,'sofa',x+1.63*s,y,z,1.04,-s*Api/2);
   if(s===1){const tb=group(base,x,y,z);mesh(tb,new T.CylinderGeometry(.8,.8,.08,40),M.wood,0,.49,0);mesh(tb,new T.CylinderGeometry(.29,.43,.46,30),M.steel,0,.23,0);ao(tb,0,0,0,2.6,2.6);decor.push(tb)}}
  for(const y of[9,18])for(let x=-14;x<16;x+=4){box(base,M.steel,x,y-.23,12.04,4,.58,.33);box(base,M.gold,x,y-.45,12.22,4,.035,.03)}
  for(const y of[9,18]){box(base,M.steel,16.04,y-.23,0,.33,.58,24);box(base,M.gold,16.22,y-.45,0,.03,.035,24)}
  box(base,M.steel,10,4.18,12.9,6,.3,2.62);sign(base,'A T R I U M',10,4.22,14.23,5,.85,'#fff0c9','#182630');for(const x of[8.1,11.9])box(base,M.steel,x,2,12,.15,4,.17);
  const hel=group(root,4,18.022,2);mesh(hel,new T.RingGeometry(3,3.34,80),M.lit,0,0,0).rotation.x=-Api/2;for(const x of[-1,1])box(hel,M.lit,x,0,0,.44,.012,3.6);box(hel,M.lit,0,0,0,2,.012,.4);
  box(base,M.steel,10,6.44,11.88,4,4.44,.25);for(let s=0;s<20;s++)box(base,M.wood,8.1+s*.2,6.42,12.065,.085,4.13,.18);
  for(const s of[-1,1]){box(base,M.steel,10+s*2.35,2.1,12.11,.22,4.2,.45);box(base,M.lit,10+s*2.35,2.1,12.345,.027,4,.03)}
  for(const x of[-11,-6]){const g=group(base,x,9,-10.87);box(g,M.black,0,1.41,0,3.78,2.82,.53);
   for(let s=0;s<5;s++){box(g,M.wood,0,.86+s*.49,.017,3.8,.052,.61);box(g,M.lit,0,.812+s*.49,.29,3.7,.01,.012)}
   for(let s=0;s<6;s++){box(g,M.wood,-1.57+s*.626,.43,.294,.613,.8,.052);box(g,M.gold,-1.57+s*.626,.69,.335,.17,.018,.032)}
   const books=[M.steel,M.white,M.dark,M.wood,M.gold],r=seed(x<-8?31:47);
   for(let j=0;j<4;j++)for(let s=0;s<37;s++){if(Math.cos(s*.37+j*4)>.52)continue;const hh=.25+r()*.18;box(g,books[Math.floor(r()*5)],-1.75+s*.095,.89+j*.49+hh/2,.17,.088,hh,.28)}
   batch(g);decor.push(g)}
  function batch(p){const sets=new Map();
   for(const a of[...p.children])if(a.geometry===Acube){const m=a.material;if(!sets.has(m))sets.set(m,[]);sets.get(m).push(a)}
   for(const[m,v]of sets)if(v.length>1){const gs=v.map(o=>{o.updateMatrix();p.remove(o);return Acube.clone().applyMatrix4(o.matrix)});mesh(p,T.BufferGeometryUtils.mergeBufferGeometries(gs),m,0,0,0);gs.forEach(x=>x.dispose())}}
  batch(base);vis.forEach((g,i)=>{if(parts[i].kind!=='ebox')batch(g)});
  // lift cabin: closed roof, and no sun shadows inside (floors sliding past the shaft must not sweep shadows across the cabin)
  vis.forEach((g,i)=>{if(parts[i].kind!=='car')return;box(g,M.steel,0,3.2,0,4.8,.12,4.2);g.traverse(m=>{if(m.isMesh)m.receiveShadow=false})});
  // hide the game's placeholder meshes (they stay for collision bookkeeping and camera rays)
  for(const c of k.cs){c.m.visible=false;c.m.castShadow=false}
  for(const m of k.ms)if(!k.cs.some(c=>c.m===m)&&!m.userData.keep)m.visible=false;
  k.ms.push(root);
  // solid furniture and wall cladding: what you can see you can bump into
  root.updateMatrixWorld(true);
  const pcol=(x0,x1,y0,y1,z0,z1)=>{const c=addCol({x0,x1,y0,y1,z0,z1,kind:'prop',core:k,m:null});k.cs.push(c);return c};
  const lcol=(a,b,y0,y1,j,t)=>{const X=[k.cx+k.s*a,k.cx+k.s*b].sort((p,q)=>p-q),Z=[k.cz+k.s*j,k.cz+k.s*t].sort((p,q)=>p-q);return pcol(X[0],X[1],y0,y1,Z[0],Z[1])};
  for(const j of[0,9]){lcol(-15.5,-3.1,j,j+8.6,-11.6,-11.35);lcol(3.1,15.5,j,j+8.6,-11.6,-11.35);lcol(-15.6,-15.38,j,j+8.5,-11.45,3.85)}
  for(const x of[8.1,11.9])lcol(x-.1,x+.1,0,4,11.9,12.1);
  for(const d of decor){const b=new T.Box3();d.traverse(m=>{if(m.isMesh&&m.material!==M.shade){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld))}});if(b.isEmpty())continue;
    const plant=d.children.some(c=>c.isGroup||c.type==='Group')&&b.max.y-b.min.y>1.6&&b.max.x-b.min.x<2,sh=plant?.42:.9,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,hx=(b.max.x-b.min.x)*sh/2,hz=(b.max.z-b.min.z)*sh/2;
    d.userData.col=pcol(cx-hx,cx+hx,b.min.y,plant?Math.min(b.max.y,b.min.y+.8):b.max.y,cz-hz,cz+hz)}
  k.atr={root,base,vis,hel,decor,off:k.cs.map(c=>!!c.off),hp:k.cs.map(c=>c.hp),cracks:k.cs.map(()=>0),falling:[]};
  atrSync(k,true);
 }
 const Afx=[];
 function atrBurst(k,i,dir){const c=k.cs[i],kind=c.kind,n=kind==='glass'?70:kind==='pillar'?40:16;
  for(let s=0;s<n;s++){const o=new T.Mesh(kind==='glass'?Atri:Acube,kind==='glass'?AM.shard:AM.cement);o.position.set(rnd(c.x0,c.x1),rnd(c.y0,c.y1),rnd(c.z0,c.z1));const sc=kind==='glass'?.1+Arnd()*.5:.12+Arnd()*.4;o.scale.set(sc,sc*(.45+Arnd()),sc*.68);scene.add(o);
   Afx.push({o,v:new AV(rnd(-3,3),rnd(0,5),rnd(-3,3)),t:1.4+Arnd(),spin:Arnd()*9})}}
 function atrSync(k,first){const A=k.atr;if(!A)return;
  if(AM&&envEq&&!AM.glass.uniforms.sky.value)AM.glass.uniforms.sky.value=envEq;
  k.cs.forEach((c,i)=>{const g=A.vis[i];if(!g)return;const off=!!c.off;
   if(off!==A.off[i]){A.off[i]=off;if(off&&!first&&['glass','pillar','rail','ebox'].includes(c.kind))atrBurst(k,i);
    // a 2F floor tile gave way: furniture standing on it falls to the lobby (the desk collider goes with it)
    if(off&&c.kind==='slab'&&c.tile===9){for(let j=0;j<k.cs.length;j++){const d=k.cs[j];if(d.kind==='desk'&&d.y0>=8.9&&!d.off){const mx=(d.x0+d.x1)/2,mz=(d.z0+d.z1)/2;if(mx>c.x0&&mx<c.x1&&mz>c.z0&&mz<c.z1){d.off=true;A.off[j]=true;A.falling.push({g:A.vis[j],to:A.vis[j].position.y-9})}}}
     for(const g of A.decor){if(g.userData.fell||g.position.y<8)continue;const w=g.getWorldPosition(new AV());if(w.x>c.x0&&w.x<c.x1&&w.z>c.z0&&w.z<c.z1){g.userData.fell=true;A.falling.push({g,to:g.position.y-9});const pc=g.userData.col;if(pc){pc.y0-=9;pc.y1-=9}}}}
    if(off&&c.kind==='slab'&&c.tile===18){const h=A.hel.getWorldPosition(new AV());if(Math.hypot(Math.max(c.x0-h.x,0,h.x-c.x1),Math.max(c.z0-h.z,0,h.z-c.z1))<3.3)A.hel.visible=false}}
   g.visible=!off||A.falling.some(f=>f.g===g);
   if(c.kind==='car')g.position.y=k.carY-.15;
   if(c.kind==='pillar'&&c.hp<A.hp[i]&&c.hp>0&&A.cracks[i]<4){A.cracks[i]++;const r=seed(i*7+A.cracks[i]);for(let q=0;q<4;q++){const cg=new T.Group();g.add(cg);cg.rotation.y=q*Api/2;let x=r()-.5,y=r()*4-3;for(let s=0;s<9;s++){const tt=r()*1.7-.85,m=new T.Mesh(Acube,AM.black);m.scale.set(.028,.28,.014);m.position.set(x,y,.707);m.rotation.z=tt;cg.add(m);x-=.22*Math.sin(tt);y+=.22*Math.cos(tt)}}}
   A.hp[i]=c.hp});
 }
 function atrUpdate(dt){
  for(const k of cores){if(!k.atr||k.ruined)continue;atrSync(k,false);const A=k.atr;
   for(const f of[...A.falling]){f.v=(f.v||0)+30*dt;f.g.position.y=Math.max(f.to,f.g.position.y-f.v*dt);if(f.g.position.y<=f.to){A.falling=A.falling.filter(x=>x!==f)}}}
  for(let i=Afx.length-1;i>=0;i--){const f=Afx[i];f.t-=dt;if(f.t<0){scene.remove(f.o);Afx.splice(i,1);continue}f.v.y-=30*dt;f.o.position.addScaledVector(f.v,dt);f.o.rotation.x+=dt*f.spin;if(f.o.position.y<.03){f.o.position.y=.03;f.v.multiplyScalar(.4);f.v.y=0}}
 }
 // ruin at round start: hide the building, show the approved ruin model on the game's rubble collider
 const prevRuin=ruinCore;ruinCore=function(k){prevRuin(k);if(!k.atr||!ATR.models.ruin)return;const rub=k.ms[k.ms.length-1];if(rub)rub.visible=false;
  const{o,s}=ATR.models.ruin,g=new T.Group(),M=atrMats();g.position.set(k.cx,0,k.cz);g.rotation.y=k.s<0?Api:0;
  // debris pile sized to the game's 2 m rubble collider, tinted to dusty concrete instead of bright white
  const pile=o.clone();pile.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.setHex(0x8f8a83);m.castShadow=m.receiveShadow=true}});
  const pg=new T.Group();pg.add(pile);pg.scale.setScalar(2.4/s.y);pg.scale.x*=6.7*5/2.4;pg.scale.z*=4.8*5/2.4;g.add(pg);
  // what is left standing: pillar stumps, bent beams and a few frame pieces from the Atrium kit
  const r=seed(k.s>0?71:93),bx=(m,x,y,z,w,h,d,rx=0,rz=0)=>{const a=new T.Mesh(Acube,m);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,r()*Api,rz);a.castShadow=a.receiveShadow=true;g.add(a)};
  for(const c of ATR.parts)if(c.kind==='pillar'){const h=1.6+r()*2.4;bx(M.cement,c.pos[0],h/2,c.pos[2],1.4,h,1.4);bx(M.steel,c.pos[0],h,c.pos[2],1.48,.3,1.48)}
  for(let i=0;i<14;i++)bx(M.steel,rnd(-14,14),1.5+r()*1.2,rnd(-10,10),.18,.3,3+r()*5,r()-.5,r()-.5);
  for(let i=0;i<30;i++){const w=.6+r()*1.8;bx(r()<.5?M.cement:M.dark,rnd(-15,15),1.6+r()*.8,rnd(-11,11),w,.25+r()*.5,w*(.5+r()),r()-.5,r()-.5)}
  scene.add(g);k.ms.push(g);k.atr=null};
 const cityBase2=buildCity;
 buildCity=function(){cityBase2();if(ATR.ready)for(const k of cores)atrium(k)};
 /* ---------- P1.5 STREETS: real street proportions, raised kerbs, road markings, street lamps, street-name signs, rooftop brand signs ----------
    Layout is unchanged (cells, buildings, cores). Measured street corridors (cell edges +-42 m around each cell centre, ROADS at +-50):
      main roads: 16 m between cell edges, >= 22 m between building faces (office facades at 38..39 m from their cell centre);
      perimeter street: 8 m (cell edge 142 -> ground edge 150); office alleys: 6..8 m between buildings.
    Fitted: 14 m carriageway (4 x 3.5 m lanes, kerb 7 m from the road centre), 4 m sidewalks raised 0.18 m (walkable 'curb' colliders),
      perimeter: 3.5 m sidewalk + 7.5 m one-way street with a 2.2 m parking strip; alleys and front yards stay at road level.
    Everything here is rebuilt only by buildCity (match start); per-frame work is the lamp LOD + small y fix-ups. */
 const STREETS=(()=>{
  const KH=.18,KERB=7,IN=39,CW=.3,PER=142.5,MAIN=ROADS;           // kerb height, half carriageway, sidewalk inner edge (cell-local), kerb stone width, perimeter kerb
  const FONT='"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  const tl=(n,rx=1,ry=1,srgb=true)=>{const t=texLoader.load('./assets/ph/'+n+'.webp',()=>{loaded++},undefined,()=>failed.push(n));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
  const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const S5=seed(515);
  // world-space varying for shaders (instancing aware)
  const VW='#include <project_vertex>\n{vec4 w5=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw5=instanceMatrix*w5;\n#endif\nvGW=(modelMatrix*w5).xz;}';
  /* ---- asphalt: Poly Haven CC0 clean_asphalt (2.1 m tile) + world-space wear/grime map (lane oil, gutters, patches, cracks) ---- */
  const AR=300/2.1,asD=tl('asph_d',AR,AR),asN=tl('asph_n',AR,AR,false);
  const grime=cv(1024,1024),grimeT=new T.CanvasTexture(grime);grimeT.flipY=false;grimeT.wrapS=grimeT.wrapT=T.ClampToEdgeWrapping;
  {const g=grime.getContext('2d'),P=v=>(v+150)/300*1024,M=1024/300,r=seed(77);g.fillStyle='#808080';g.fillRect(0,0,1024,1024);
   for(let i=0;i<420;i++){const x=r()*1024,y=r()*1024,rr=(6+r()*40)*M,l=r()<.5?0:255,gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(${l},${l},${l},${.05+r()*.06})`);gr.addColorStop(1,`rgba(${l},${l},${l},0)`);g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2)}
   const along=(R,f)=>{for(const ax of[0,1])f(ax,R)};
   for(const R of MAIN)along(R,(ax,R)=>{const L=(d,t0,t1,w,col)=>{g.fillStyle=col;if(ax)g.fillRect(P(t0),P(R+d)-w*M/2,(t1-t0)*M,w*M);else g.fillRect(P(R+d)-w*M/2,P(t0),w*M,(t1-t0)*M)};
    for(const d of[-5.25,-1.75,1.75,5.25])L(d,-150,150,.9,'rgba(0,0,0,.10)');                // oil drip line between the wheel tracks
    for(const d of[-6.1,-4.4,-2.6,-.9,.9,2.6,4.4,6.1])L(d,-150,150,.5,'rgba(255,255,255,.035)'); // polished wheel tracks
    for(const s of[-1,1])L(s*6.75,-150,150,.5,'rgba(0,0,0,.20)');                            // gutter grime along the kerb
    for(const X of MAIN)for(const s of[-1,1]){const t0=X+s*13,t1=X+s*40;L(s>0?-3.5:3.5,Math.min(t0,t1),Math.max(t0,t1),6,'rgba(0,0,0,.05)')}}); // braking zones
   for(let i=0;i<70;i++){const R=MAIN[i%2],ax=i%4<2,t=-140+r()*280,d=(r()-.5)*12,w=(1.5+r()*4)*M,h=(1+r()*3)*M,x=ax?P(t):P(R+d),y=ax?P(R+d):P(t); // repair patches
    g.fillStyle=r()<.6?'rgba(40,40,40,.22)':'rgba(170,170,170,.12)';g.fillRect(x-w/2,y-h/2,w,h);g.strokeStyle='rgba(20,20,20,.35)';g.lineWidth=1;g.strokeRect(x-w/2,y-h/2,w,h)}
   g.strokeStyle='rgba(15,15,15,.5)';g.lineWidth=1;for(let i=0;i<160;i++){let x=r()*1024,y=r()*1024;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(r()-.5)*9;y+=(r()-.5)*9;g.lineTo(x,y)}g.stroke()} // cracks
   for(const s of[-1,1])for(const ax of[0,1]){g.fillStyle='rgba(0,0,0,.16)';if(ax)g.fillRect(0,P(s*(PER+.25))-.25*M,1024,.5*M);else g.fillRect(P(s*(PER+.25))-.25*M,0,.5*M,1024)}
   grimeT.needsUpdate=true}
  const roadMat=road.material;Object.assign(roadMat,{map:asD,normalMap:asN,roughness:.9});roadMat.normalScale=new T.Vector2(.8,.8);roadMat.color.set(0xb4b4b2);
  roadMat.onBeforeCompile=sh=>{sh.uniforms.grime5={value:grimeT};sh.vertexShader='varying vec2 vGW;\n'+sh.vertexShader.replace('#include <project_vertex>',VW);
   sh.fragmentShader='uniform sampler2D grime5;varying vec2 vGW;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float gm=texture2D(grime5,(vGW+150.)/300.).r;diffuseColor.rgb*=gm*2.;}')};
  roadMat.needsUpdate=true;
  /* ---- road paint: worn thermoplastic, sampled in world space so long lines don't stretch the wear pattern ---- */
  const wear=cv(256,256);{const g=wear.getContext('2d'),r=seed(31);g.fillStyle='#fff';g.fillRect(0,0,256,256);
   for(let i=0;i<2600;i++){g.fillStyle=`rgba(70,70,70,${.25+r()*.5})`;g.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}
   for(let i=0;i<40;i++){const x=r()*256,y=r()*256,rr=6+r()*22,gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(90,90,90,.35)');gr.addColorStop(1,'rgba(90,90,90,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2)}}
  const wearT=new T.CanvasTexture(wear);wearT.wrapS=wearT.wrapT=T.RepeatWrapping;wearT.encoding=T.sRGBEncoding;
  const paint=(c)=>{const m=std(c,.62,0,{map:wearT,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
   m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 vGW;\n'+sh.vertexShader.replace('#include <project_vertex>',VW);
    sh.fragmentShader='varying vec2 vGW;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec4 texelColor=mapTexelToLinear(texture2D(map,vGW*.55));diffuseColor*=texelColor;')};return m};
  const white=paint(0xe9e8e1),yellowP=paint(0xe3a92b);
  // the v0.4 markings (15 m road, 0.55 m bars) are replaced by the new set
  for(const o of[...groundArt.children])if(o.isInstancedMesh&&(o.material===painted||o.material===yellow))groundArt.remove(o);
  const Wm=[],Ym=[],ARW=[];
  const put=(a,ax,R,d,t0,t1,w)=>a.push(ax==='z'?[R+d,(t0+t1)/2,w,t1-t0]:[(t0+t1)/2,R+d,t1-t0,w]);   // ax 'z': N-S road at x=R; 'x': E-W road at z=R
  const ZB=(ax,R,t0,t1)=>{for(let i=0;i<13;i++)put(Wm,ax,R,-6.3+i*1.05,t0,t1,.45)};               // zebra: 13 bars 0.45 m / 0.60 m gaps, 4.0 m long
  for(const ax of['z','x'])for(const R of MAIN){
   const J=[...MAIN].sort((a,b)=>a-b),cuts=[[-138,null]];for(const X of J)cuts.push([X-12.4,X],[X+12.4,X]);cuts.push([138,null]);
   for(let i=0;i<cuts.length;i+=2){const[a,ja]=cuts[i],[b,jb]=cuts[i+1];
    for(const s of[-1,1])put(Ym,ax,R,s*.15,a,b,.15);                                            // double yellow centre line (0.15 m lines, 0.15 m apart)
    for(const s of[-1,1]){const dir=ax==='z'?-s:s,jEnd=dir>0?jb:ja;                               // right-hand traffic: +d half drives -z (N-S) / +x (E-W)
     let s0=a,s1=b;if(jEnd!==null){if(dir>0){put(Wm,ax,R,s*3.5,b-15,b,.15);s1=b-15;put(Wm,ax,R,s*3.65,b-.4,b,6.7);for(const d of[1.75,5.25])ARW.push([ax,R,s*d,b-9,dir])}
      else{put(Wm,ax,R,s*3.5,a,a+15,.15);s0=a+15;put(Wm,ax,R,s*3.65,a,a+.4,6.7);for(const d of[1.75,5.25])ARW.push([ax,R,s*d,a+9,dir])}}
     for(let t=s0+1;t+3<=s1;t+=8)put(Wm,ax,R,s*3.5,t,t+3,.15)}}                                   // lane dashes 3 m / 5 m gaps
   for(const X of J){ZB(ax,R,X-11.3,X-7.3);ZB(ax,R,X+7.3,X+11.3)}                                 // crossings on all four sides of every junction
   ZB(ax,R,-PER,-PER+4);ZB(ax,R,PER-4,PER)}                                                         // crossings where the avenues meet the perimeter street
  for(const s of[-1,1])for(const ax of['z','x']){const R=s*(PER+2.2);                               // perimeter street: parking strip line and bay ticks
   const free=t=>Math.abs(t)<PER-1&&!MAIN.some(m=>Math.abs(t-m)<KERB+1.5);
   for(let t=-PER;t<PER;t+=6){if(!free(t)||!free(t+6))continue;put(Wm,ax,R,0,t,t+6,.15);put(Wm,ax,s*(PER+1.1),0,t-.075,t+.075,2.2)}}
  flatInstances(Wm,white);flatInstances(Ym,yellowP);
  {const sh=new T.Shape();sh.moveTo(-.08,-2.4);sh.lineTo(.08,-2.4);sh.lineTo(.08,0);sh.lineTo(.32,0);sh.lineTo(0,1.2);sh.lineTo(-.32,0);sh.lineTo(-.08,0);sh.lineTo(-.08,-2.4); // straight-ahead lane arrow (5 m class, scaled 0.72)
   const geo=new T.ShapeGeometry(sh);geo.rotateX(-Math.PI/2);const im=new T.InstancedMesh(geo,white,ARW.length),o=new T.Object3D();
   ARW.forEach(([ax,R,d,t,dir],i)=>{o.position.set(ax==='z'?R+d:t,.034,ax==='z'?t:R+d);o.rotation.set(0,ax==='z'?(dir>0?Math.PI:0):(dir>0?-Math.PI/2:Math.PI/2),0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});
   im.receiveShadow=true;im.frustumCulled=false;groundArt.add(im)}
  /* ---- raised sidewalks (Poly Haven CC0 concrete_pavement, 1.8 m tile) with 0.30 m concrete kerb stones ---- */
  const wD=tl('walk_d'),wN=tl('walk_n',1,1,false);
  const walkM=std(0xf2efe9,.86,0,{map:wD,normalMap:wN,normalScale:new T.Vector2(.8,.8)}),kerbM=std(0xd5d2cb,.8,0,{map:concrete});
  const ext=(c,s)=>Math.abs(c+s*42)>140?s*PER:c+s*(50-KERB);   // outer kerb line of a cell side (perimeter street or main road)
  function staticRects(){const R=[];
   for(const k of CELLS){const x0=ext(k.cx,-1),x1=ext(k.cx,1),z0=ext(k.cz,-1),z1=ext(k.cz,1);
    if(k.type==='plaza'){const C=16,a=8,b=32;
     R.push({x0,x1:-C,z0,z1,k:{x0:1,z0:1,z1:1}},{x0:C,x1,z0,z1,k:{x1:1,z0:1,z1:1}},{x0:-C,x1:C,z0,z1:-b,k:{z0:1}},{x0:-C,x1:C,z0:-a,z1:a,k:{}},{x0:-C,x1:C,z0:b,z1,k:{z1:1}});continue}
    R.push({x0,x1,z0,z1:k.cz-IN,k:{z0:1,x0:1,x1:1}},{x0,x1,z0:k.cz+IN,z1,k:{z1:1,x0:1,x1:1}},{x0,x1:k.cx-IN,z0:k.cz-IN,z1:k.cz+IN,k:{x0:1}},{x0:k.cx+IN,x1,z0:k.cz-IN,z1:k.cz+IN,k:{x1:1}})}
   return R}
  const STATIC=staticRects();let rects=STATIC.slice(),walkMesh=null;
  // aprons: fill the 0..1 m gap between an office facade and the sidewalk's inner edge so no facade stands in a trench
  function aprons(){const A=[];for(const b of blds){if(b.h<13)continue;const k=CELLS.find(c=>Math.abs(b.x-c.cx)<43&&Math.abs(b.z-c.cz)<43);if(!k||k.type==='plaza')continue;
    const bx0=b.x-b.w/2,bx1=b.x+b.w/2,bz0=b.z-b.d/2,bz1=b.z+b.d/2,cl=(v,c)=>clamp(v,c-IN,c+IN);
    if(k.cx+IN-bx1>.02&&k.cx+IN-bx1<2)A.push({x0:bx1,x1:k.cx+IN,z0:cl(bz0,k.cz),z1:cl(bz1,k.cz),k:{}});
    if(bx0-(k.cx-IN)>.02&&bx0-(k.cx-IN)<2)A.push({x0:k.cx-IN,x1:bx0,z0:cl(bz0,k.cz),z1:cl(bz1,k.cz),k:{}});
    if(k.cz+IN-bz1>.02&&k.cz+IN-bz1<2)A.push({x0:cl(bx0,k.cx),x1:cl(bx1,k.cx),z0:bz1,z1:k.cz+IN,k:{}});
    if(bz0-(k.cz-IN)>.02&&bz0-(k.cz-IN)<2)A.push({x0:cl(bx0,k.cx),x1:cl(bx1,k.cx),z0:k.cz-IN,z1:bz0,k:{}})}
   return A.filter(a=>a.x1-a.x0>.05&&a.z1-a.z0>.05)}
  function slabGeo(list){const P=[[],[]],N=[[],[]],U=[[],[]];
   const tri=(g,vs,n,uv)=>{for(const i of[0,1,2,0,2,3]){P[g].push(...vs[i]);N[g].push(...n);U[g].push(...uv[i])}};
   const top=(g,x0,x1,z0,z1,s,rot)=>{const u=(x,z)=>rot?[-z/s,x/s]:[x/s,-z/s];tri(g,[[x0,KH,z1],[x1,KH,z1],[x1,KH,z0],[x0,KH,z0]],[0,1,0],[u(x0,z1),u(x1,z1),u(x1,z0),u(x0,z0)])};
   const side=(ax,az,bx,bz,n)=>{const L=Math.hypot(bx-ax,bz-az);tri(1,[[ax,0,az],[bx,0,bz],[bx,KH,bz],[ax,KH,az]],n,[[0,0],[L/1.5,0],[L/1.5,KH/1.5],[0,KH/1.5]])};
   for(const r of list){const{x0,x1,z0,z1,k}=r,rot=(z1-z0)>(x1-x0);
    const ix0=x0+(k.x0?CW:0),ix1=x1-(k.x1?CW:0),iz0=z0+(k.z0?CW:0),iz1=z1-(k.z1?CW:0);
    top(0,ix0,ix1,iz0,iz1,1.8,rot);
    if(k.x0)top(1,x0,x0+CW,z0,z1,1.5,0);if(k.x1)top(1,x1-CW,x1,z0,z1,1.5,0);if(k.z0)top(1,x0,x1,z0,z0+CW,1.5,0);if(k.z1)top(1,x0,x1,z1-CW,z1,1.5,0);
    side(x1,z0,x0,z0,[0,0,-1]);side(x0,z1,x1,z1,[0,0,1]);side(x1,z1,x1,z0,[1,0,0]);side(x0,z0,x0,z1,[-1,0,0])}
   const geo=new T.BufferGeometry(),pos=[...P[0],...P[1]],nor=[...N[0],...N[1]],uv=[...U[0],...U[1]];
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   geo.addGroup(0,P[0].length/3,0);geo.addGroup(P[0].length/3,P[1].length/3,1);return geo}
  const surfH=(x,z)=>{for(const r of rects)if(x>r.x0-.05&&x<r.x1+.05&&z>r.z0-.05&&z<r.z1+.05)return KH;return 0};
  function buildWalks(){rects=STATIC.concat(aprons());
   if(walkMesh){scene.remove(walkMesh);walkMesh.geometry.dispose()}
   walkMesh=new T.Mesh(slabGeo(rects),[walkM,kerbM]);walkMesh.receiveShadow=true;walkMesh.frustumCulled=false;scene.add(walkMesh);
   for(const r of rects)addCol({x0:r.x0,x1:r.x1,z0:r.z0,z1:r.z1,y0:0,y1:KH,kind:'slab',curb:true})}      // walkable ground: fighters step up (<=0.6 m), civilians/flow field ignore it (y1<=0.6)
  /* ---- street lamps: 8.5 m LED lamps every 25 m on both sides (staggered), 0.5 m from the kerb; knock-down logic is the original one ---- */
  const LH=8.5,LP=[];
  for(const R of MAIN)for(const s of[1,-1])for(let t=s>0?-125:-112.5;t<=136;t+=25){if(MAIN.some(X=>Math.abs(t-X)<12))continue;
   LP.push([R+s*(KERB+.5),t,-s*Math.PI/2],[t,R+s*(KERB+.5),s>0?Math.PI:0])}
  for(const s of[1,-1])for(let t=-137.5;t<=137.5;t+=25){if(MAIN.some(X=>Math.abs(t-X)<12))continue;const e=s*(PER-.5);
   LP.push([e,t,s*Math.PI/2],[t,e,s>0?0:Math.PI])}
  for(const l of lamps)scene.remove(l.g);lamps.length=0;
  for(const[x,z,ry]of LP){const g=new T.Group();g.position.set(x,KH,z);lamps.push({g,down:false,st5:{ry,key:null,near:null,far:null}})}
  const baseMount=mountLamp;mountLamp=function(l){if(l.st5)return;baseMount(l)};                 // new lamps are drawn instanced below, not as per-lamp clones
  let lampNear=null,lampFar=null,lampA=null,lampK=LH/6.5;
  const lampMetal=std(0x3a4045,.45,.6);
  function lampSetup(){if(lampNear||!lampTemplate)return;lampTemplate.updateMatrixWorld(true);let m=null;lampTemplate.traverse(o=>{if(o.isMesh&&!m)m=o});if(!m)return;
   const p=m.geometry.attributes.position,v=new T.Vector3();let sx=0,sz=0,n=0,hz=-1e9;
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);if(v.y<1){sx+=v.x;sz+=v.z;n++}}
   const px=sx/n,pz=sz/n;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);if(v.y>5.6)hz=Math.max(hz,v.z-pz)}
   lampA=new T.Matrix4().makeScale(lampK,lampK,lampK).multiply(new T.Matrix4().makeTranslation(-px,0,-pz)).multiply(m.matrixWorld);
   lampNear=new T.InstancedMesh(m.geometry,m.material,24);lampNear.count=0;lampNear.frustumCulled=false;lampNear.receiveShadow=true;scene.add(lampNear);
   // far LOD: pole + arm + luminaire (~60 tris), same silhouette as the model
   const reach=Math.max(1.2,hz*lampK),parts=[];const cyl=new T.CylinderGeometry(.07,.12,LH-.2,6);cyl.translate(0,(LH-.2)/2,0);parts.push(cyl);
   const arm=new T.BoxGeometry(.08,.08,reach);arm.translate(0,LH-.25,reach/2);parts.push(arm);const head=new T.BoxGeometry(.32,.12,.75);head.translate(0,LH-.3,reach-.2);parts.push(head);
   lampFar=new T.InstancedMesh(T.BufferGeometryUtils.mergeBufferGeometries(parts),lampMetal,lamps.length);lampFar.frustumCulled=false;scene.add(lampFar);stats.streetLamps=lamps.length}
  const Z0m=new T.Matrix4().makeScale(0,0,0),tmpM=new T.Matrix4(),Ry=new T.Matrix4();
  function lampTick(){lampSetup();if(!lampFar)return;let ni=0;const near=q!=='low',cp=cam.position,list=[],NR=q==='high'?48:32,NM=q==='high'?24:12;   // same LOD radius as the v1 lamp art
   lamps.forEach((l,i)=>{const s=l.st5;if(!s)return;const g=l.g,key=g.rotation.x+','+g.rotation.y+','+g.rotation.z;
    if(s.key!==key){s.key=key;g.updateMatrix();Ry.makeRotationY(s.ry);s.far=g.matrix.clone().multiply(Ry);s.near=s.far.clone().multiply(lampA)}
    const d=g.position.distanceToSquared(cp);if(near&&d<NR*NR)list.push([d,i]);lampFar.setMatrixAt(i,g.visible?s.far:Z0m)});
   list.sort((a,b)=>a[0]-b[0]);for(const[,i]of list.slice(0,NM)){const l=lamps[i];lampFar.setMatrixAt(i,Z0m);if(l.g.visible)lampNear.setMatrixAt(ni++,l.st5.near)}
   lampNear.count=ni;lampNear.instanceMatrix.needsUpdate=true;lampFar.instanceMatrix.needsUpdate=true}
  /* ---- street-name signs: green blades with white bilingual text, two crossed blades per pole ---- */
  const NAMES=[['北環銀翼大道','North Wing Ave'],['奇點中央大道','Singularity Central Ave'],['海港工業大道','Harbor Industrial Ave'],['第一商業街','1st Commerce St'],['守護者大道','Guardian Blvd'],['舊城區工匠街','Old Artisan St']];
  const EW={'-50':0,'0':1,'50':2},NS={'-50':3,'0':4,'50':5};          // E-W axes north->south, N-S axes west->east (0 = the plaza's central axes)
  const atlas=cv(512,1024),RH=1024/6;{const g=atlas.getContext('2d');
   NAMES.forEach(([zh,en],i)=>{const y=i*RH;g.fillStyle='#0b6a3c';g.fillRect(0,y,512,RH);g.strokeStyle='#f4f6f2';g.lineWidth=5;g.beginPath();g.roundRect?g.roundRect(9,y+9,494,RH-18,10):g.rect(9,y+9,494,RH-18);g.stroke();
    g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`bold 74px ${FONT}`;g.fillText(zh,256,y+RH*.40,470);g.font=`600 31px Arial,${FONT}`;g.fillText(en,256,y+RH*.76,460)})}
  const atlasT=new T.CanvasTexture(atlas);atlasT.encoding=T.sRGBEncoding;atlasT.anisotropy=8;
  const signM=std(0xffffff,.42,.05,{map:atlasT,emissive:0xffffff,emissiveMap:atlasT,emissiveIntensity:.18}),poleM=std(0x4c5359,.5,.55);
  {const SP=[];for(const X of MAIN)for(const Z of MAIN){SP.push([X+7.75,Z-7.75,EW[Z],NS[X]],[X-7.75,Z+7.75,EW[Z],NS[X]])}
   for(const X of MAIN)SP.push([X-Math.sign(X)*7.75,9.3,EW[0],NS[X]]);for(const Z of MAIN)SP.push([-Math.sign(Z)*9.3,Z-Math.sign(Z)*7.75,EW[Z],NS[0]]);   // beside, not in front of, the Atrium doors (x=+10 south core, x=-10 north core)
   const P=[],N=[],U=[],poles=[];const v0=i=>1-(i+1)*RH/1024,v1=i=>1-i*RH/1024,BL=1.5,BH=.5,BT=.035;
   const q4=(a,b,c,d,n,uv)=>{for(const k of[0,1,2,0,2,3]){P.push(...[a,b,c,d][k]);N.push(...n);U.push(...uv[k])}};
   const blade=(x,y,z,alongX,row)=>{const e=alongX?[BL/2,0,0]:[0,0,BL/2],t=alongX?[0,0,BT/2]:[BT/2,0,0],n=alongX?[0,0,1]:[1,0,0],h=BH/2;
    const p=(se,st,sy)=>[x+e[0]*se+t[0]*st,y+sy*h,z+e[2]*se+t[2]*st],a=v0(row),b=v1(row),g0=[.004,a+.004];
    const f=alongX?1:-1;  // front faces +z (E-W blade) / +x (N-S blade); text reads left->right on both faces
    q4(p(-f,1,-1),p(f,1,-1),p(f,1,1),p(-f,1,1),n,[[0,a],[1,a],[1,b],[0,b]]);
    q4(p(f,-1,-1),p(-f,-1,-1),p(-f,-1,1),p(f,-1,1),n.map(c=>-c),[[0,a],[1,a],[1,b],[0,b]]);
    for(const sy of[-1,1])q4(p(-1,-1,sy),p(1,-1,sy),p(1,1,sy),p(-1,1,sy),[0,sy,0],[g0,g0,g0,g0])};
   for(const[x,z,ew,ns]of SP){blade(x,KH+3.05,z,true,ew);blade(x,KH+3.6,z,false,ns);const c=new T.CylinderGeometry(.055,.065,3.95,8);c.translate(x,KH+1.975,z);poles.push(c);
    const cap=new T.SphereGeometry(.075,8,4);cap.translate(x,KH+3.96,z);poles.push(cap)}
   const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(P,3));sg.setAttribute('normal',new T.Float32BufferAttribute(N,3));sg.setAttribute('uv',new T.Float32BufferAttribute(U,2));
   const sm=new T.Mesh(sg,signM),pm=new T.Mesh(T.BufferGeometryUtils.mergeBufferGeometries(poles),poleM);pm.castShadow=true;scene.add(sm,pm);
   stats.streetSigns=SP.length}
  /* ---- sidewalk furniture: transformer boxes 1.2 x 0.8 x 1.5 m, hydrants 0.75 m, bus shelters (instanced) ---- */
  for(const p of PROPS)if(p[0]==='hydrant')p[4].h=.75;
  const doorFree=(t)=>[-100,0,100].every(c=>[-28,0,28].every(o=>Math.abs(t-(c+o))>5.2));
  const clearOf=(x,z,r=2)=>lamps.every(l=>Math.hypot(l.g.position.x-x,l.g.position.z-z)>r)&&PROPS.every(p=>Math.hypot(p[1]-x,p[2]-z)>r+.6);
  const onSide=(ax,R,d,t)=>ax==='z'?[R+d,t]:[t,R+d];
  const TB=[],HY=[],BS=[];
  for(const[ax,R,s,t]of[['z',50,1,-135],['z',50,-1,-65],['z',-50,-1,35],['z',-50,1,135],['x',-50,1,-135],['x',-50,-1,65],['x',50,1,-35],['x',50,-1,120],['z',50,1,80],['x',-50,-1,-80]]){
   let tt=t;for(let k=0;k<6&&!(doorFree(tt)&&clearOf(...onSide(ax,R,s*10.25,tt)));k++)tt+=2;const[x,z]=onSide(ax,R,s*10.25,tt);TB.push([x,z,ax==='z'?Math.PI/2:0])}
  for(const X of MAIN)for(const Z of MAIN){for(const[x,z]of[[X-7.75,Z-15.2],[X+7.75,Z+13.6]])if(clearOf(x,z,1.2))HY.push([x,z])}
  for(const[ax,R,s,t]of[['x',50,-1,-100],['z',-50,-1,100],['x',-50,1,100]]){let tt=t;for(let k=0;k<6&&!(clearOf(...onSide(ax,R,s*9.6,tt),2.6));k++)tt+=2.5;const[x,z]=onSide(ax,R,s*9.6,tt);
   BS.push([x,z,Math.atan2(ax==='z'?s:0,ax==='z'?0:s),ax==='z'?[1.6,4]:[4,1.6]])}      // shelter faces the kerb
  const tbC=cv(256,128);{const g=tbC.getContext('2d');g.fillStyle='#6f7f74';g.fillRect(0,0,256,128);
   g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,192,3);g.fillRect(0,125,192,3);g.fillRect(95,4,3,120);for(const x of[6,186])g.fillRect(x,4,2,120);
   g.fillStyle='#1d1d1b';g.fillRect(80,52,6,16);g.fillRect(105,52,6,16);
   g.fillStyle='#f2c230';g.beginPath();g.moveTo(147,20);g.lineTo(167,54);g.lineTo(127,54);g.closePath();g.fill();g.fillStyle='#111';g.font='bold 24px Arial';g.textAlign='center';g.fillText('!',147,50);
   g.fillStyle='#e9e6dc';g.fillRect(124,62,46,26);g.fillStyle='#b3261e';g.font=`bold 11px ${FONT}`;g.fillText('高壓危險',147,80);
   g.fillStyle='#7c8b80';g.fillRect(192,0,64,128);g.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<30;i++)g.fillRect(192+Math.random()*64,Math.random()*128,2,2)}
  const tbT=new T.CanvasTexture(tbC);tbT.encoding=T.sRGBEncoding;
  {const geo=new T.BoxGeometry(1.2,1.5,.8);geo.translate(0,.75+.1+KH,0);const uv=geo.attributes.uv;     // faces: +x,-x,+y,-y,+z,-z (4 verts each); sides use the door art, top/bottom the plain strip
   for(let i=0;i<uv.count;i++){const f=Math.floor(i/4),u=uv.getX(i),v=uv.getY(i);uv.setXY(i,f===2||f===3?.76+u*.22:(f<2?.76+u*.22:u*.75),v)}
   const base=new T.BoxGeometry(1.3,.1,.9);base.translate(0,.05+KH,0);const bu=base.attributes.uv;for(let i=0;i<bu.count;i++)bu.setXY(i,.8,.5);
   const im=new T.InstancedMesh(T.BufferGeometryUtils.mergeBufferGeometries([geo,base]),std(0xffffff,.55,.35,{map:tbT}),TB.length),o=new T.Object3D();
   TB.forEach(([x,z,r],i)=>{o.position.set(x,0,z);o.rotation.set(0,r,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;scene.add(im)}
  let furnDone=false;
  function furniture(){if(furnDone||!tpl.hydrant||!tpl.busstop)return;furnDone=true;
   const inst=(src,list,y,cast)=>{const grp=src;grp.updateMatrixWorld(true);const o=new T.Object3D();grp.traverse(m=>{if(!m.isMesh)return;const loc=m.matrixWorld.clone();
     const im=new T.InstancedMesh(m.geometry,m.material,list.length);list.forEach(([x,z,r],i)=>{o.position.set(x,y,z);o.rotation.set(0,r||0,0);o.updateMatrix();im.setMatrixAt(i,o.matrix.clone().multiply(loc))});
     im.castShadow=cast;im.receiveShadow=true;im.frustumCulled=false;scene.add(im)})};
   const hy=tpl.hydrant.clone(true);hy.children.slice().forEach(part=>{if(part.name.endsWith('_aged'))hy.remove(part);else part.position.x=0});inst(fit(hy,{h:.75}),HY.map(([x,z])=>[x,z,S5()*6.28]),KH,false);
   inst(fit(tpl.busstop.clone(true),{h:2.6}),BS,KH,true)}
  /* ---- rooftop / facade brand signs (fictional brands), unlit light boxes; visual only, no colliders ---- */
  const brandTex=(w,h,f)=>{const c=cv(w,h),g=c.getContext('2d');f(g,w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
  const hexLogo=(g,x,y,r,c1,c2)=>{g.strokeStyle=c1;g.lineWidth=r*.16;g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;g[i?'lineTo':'moveTo'](x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath();g.stroke();
   g.fillStyle=c2;g.beginPath();g.moveTo(x,y-r*.52);g.lineTo(x+r*.46,y+r*.32);g.lineTo(x-r*.46,y+r*.32);g.closePath();g.fill()};
  const BR={
   aether:brandTex(2048,358,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a2a78');gr.addColorStop(1,'#061848');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='#3fd8ff';g.fillRect(0,h-18,w,18);hexLogo(g,210,h/2-6,128,'#3fd8ff','#ffffff');
    g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.font=`900 200px ${FONT}`;g.fillText('乙太重工',390,h/2-8,820);g.font='800 140px Arial';g.fillText('AETHER CORP',1250,h/2-4,760)}),
   horizon:brandTex(320,1800,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#00b3b0');gr.addColorStop(1,'#00616e');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='#ffb02e';g.beginPath();g.arc(w/2,230,110,Math.PI,0);g.fill();g.fillStyle='#fff';for(let i=0;i<3;i++)g.fillRect(40+i*18,250+i*34,w-80-i*36,16);
    g.textAlign='center';g.textBaseline='middle';g.font=`900 200px ${FONT}`;'地平線電信'.split('').forEach((ch,i)=>g.fillText(ch,w/2,520+i*215));
    g.save();g.translate(w/2,1640);g.font='800 64px Arial';g.fillText('HORIZON',0,-38,w-30);g.font='700 44px Arial';g.fillText('TELECOM',0,30,w-30);g.restore()}),
   apex:brandTex(2048,470,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#ff6a00');gr.addColorStop(1,'#ff9d1c');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='#fff';g.beginPath();g.moveTo(90,h-80);g.lineTo(230,90);g.lineTo(300,190);g.lineTo(345,130);g.lineTo(450,h-80);g.closePath();g.fill();g.fillStyle='#0d2350';g.fillRect(90,h-70,360,22);
    g.textBaseline='middle';g.textAlign='left';g.fillStyle='#fff';g.font=`900 200px ${FONT}`;g.fillText('頂點信託銀行',510,h*.40,1460);g.fillStyle='#0d2350';g.font='800 104px Arial';g.fillText('APEX TRUST BANK',520,h*.80,1420)}),
   orbit:brandTex(1024,512,(g,w,h)=>{g.fillStyle='#0f5c63';g.fillRect(0,0,w,h);g.fillStyle='#ff8a1e';g.fillRect(0,0,w,24);g.fillRect(0,h-24,w,24);
    g.save();g.translate(230,256);g.rotate(-.35);g.strokeStyle='#ff8a1e';g.lineWidth=18;g.beginPath();g.ellipse(0,0,175,70,0,0,Math.PI*2);g.stroke();g.restore();
    g.fillStyle='#fff';g.beginPath();g.moveTo(170,190);g.lineTo(290,190);g.lineTo(272,330);g.lineTo(188,330);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(296,240,28,-1.2,1.2);g.stroke();
    g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.font='900 112px Arial';g.fillText('ORBIT',440,160,560);g.font='800 70px Arial';g.fillText('COFFEE',444,262,560);
    g.fillStyle='#ffc27a';g.font=`900 74px ${FONT}`;g.fillText('軌道咖啡',444,370,560)}),
   nova:brandTex(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1636a8');gr.addColorStop(1,'#0b1d66');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='#ffd21f';g.beginPath();const sx=210,sy=256;for(let i=0;i<8;i++){const r=i%2?55:175,a=i*Math.PI/4-Math.PI/2;g.lineTo(sx+r*Math.cos(a),sy+r*Math.sin(a))}g.closePath();g.fill();
    g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.font='900 128px Arial';g.fillText('NOVA',420,150,560);g.font='800 92px Arial';g.fillText('MART',424,262,560);
    g.fillStyle='#ffd21f';g.font=`900 70px ${FONT}`;g.fillText('新星超市 24H',424,378,570)})};
  const faceM={};for(const k in BR)faceM[k]=new T.MeshBasicMaterial({map:BR[k],toneMapped:false});
  const steel=std(0x30363b,.5,.6);
  // sign group: lit face on +z at z=0, box/frame behind it; legs from y=-legH (stand) — returns group whose origin is the base centre of the legs
  function signBox(key,w,h,legH,depth=.45,lattice=false){const g=new T.Group(),parts=[];const B=(sx,sy,sz,x,y,z)=>{const b=new T.BoxGeometry(sx,sy,sz);b.translate(x,y,z);parts.push(b)};
   B(w+.16,h+.16,depth,0,legH+h/2,-depth/2-.01);                                                  // light-box casing
   const n=Math.max(2,Math.round(w/5)+1);for(let i=0;i<n;i++){const x=-w/2+.4+i*(w-.8)/(n-1);if(legH>0){B(.14,legH,.14,x,legH/2,-depth/2);if(lattice){B(.1,Math.hypot(legH,1.2),.1,x,legH/2,-depth-.55)}}}
   if(!lattice){for(const y of[.22,.78])B(w,.1,.1,0,legH+h*y,-depth-.06);for(let i=0;i<n;i++){const x=-w/2+.4+i*(w-.8)/(n-1);B(.1,h,.1,x,legH+h/2,-depth-.06)}}   // back bracing
   if(lattice&&legH>0){B(w,.12,.12,0,legH*.5,-depth/2);B(w+.4,.06,.9,0,legH-.05,.45);B(w+.4,.05,.05,0,legH+.45,.88);for(let i=0;i<n;i++)B(.04,.5,.04,-w/2-.2+i*(w+.4)/(n-1),legH+.22,.88)}   // cross beam, catwalk, rail
   const face=new T.Mesh(new T.PlaneGeometry(w,h),faceM[key]);face.position.set(0,legH+h/2,.005);g.add(face);
   const fr=new T.Mesh(T.BufferGeometryUtils.mergeBufferGeometries(parts),steel);g.add(fr);return g}
  const SB={},sign=(key,...a)=>SB[key]||(SB[key]=signBox(key,...a));
  const aether=sign('aether',16,2.8,1.4,.5);aether.userData.keep=true;
  let brands=[];
  function placeBrands(){for(const s of brands)if(s.g.parent&&s.g!==aether)s.g.parent.remove(s.g);brands=[];
   const k=cores.find(c=>c.s===1);if(k){aether.position.set(k.cx+3,18,k.cz+12.18);aether.rotation.set(0,0,0);aether.visible=true;scene.add(aether);k.ms.push(aether)}  // south roof edge, clear of helipad (4,2) and stairwell (x<-8)
   const toC=b=>{const c=[[1,0],[-1,0],[0,1],[0,-1]];let best=c[0],bd=-9;for(const n of c){const d=(-b.x*n[0]-b.z*n[1])/Math.hypot(b.x,b.z);if(d>bd){bd=d;best=n}}return best};
   const attach=(b,g,x,y,z,ry)=>{g.position.set(x,y-b.h/2,z);g.rotation.y=ry;b.m.add(g);brands.push({b,g})};
   const tall=blds.filter(b=>b.h>30).sort((a,c)=>c.h-a.h);
   if(tall[0]){const b=tall[0],[nx,nz]=toC(b),hw=nx?b.w/2:b.d/2,tw=nx?b.d/2:b.w/2,g=sign('horizon',3.2,18,0,.5);
    attach(b,g,nx*(hw+.55)+(nz?tw-2.8:0),b.h-20.5,nz*(hw+.55)+(nx?tw-2.8:0),Math.atan2(nx,nz))}   // vertical LED board on the upper facade, near a corner
   const ap=tall[1]||null;if(ap){const b=ap,[nx,nz]=toC(b),hw=nx?b.w/2:b.d/2;attach(b,sign('apex',14,3.2,1.25,.5),nx*(hw-.45),b.h,nz*(hw-.45),Math.atan2(nx,nz))}
   const mids=blds.filter(b=>b.h>=13&&b.h<=30);const used=new Set();
   for(const[key,cx,cz]of[['orbit',50,-50],['nova',-50,50]]){let best=null,bd=1e9;for(const b of mids){if(used.has(b))continue;const d=Math.hypot(b.x-cx,b.z-cz);if(d<bd){bd=d;best=b}}if(!best)continue;used.add(best);
    const b=best,dx=Math.sign(cx-b.x),dz=Math.sign(cz-b.z);attach(b,sign(key,9,4.5,2.1,.4,true),dx*(b.w/2-3.4),b.h,dz*(b.d/2-3.4),Math.atan2(dx,dz))}  // corner billboard facing the junction
   stats.brandSigns=brands.length+(k?1:0)}
  /* ---- per-frame fix-ups: things placed at y=0 by the original code are lifted onto the sidewalk where they stand ---- */
  function lift(o,flag='kh5'){if(!o||o.userData[flag])return;o.userData[flag]=1;o.position.y+=surfH(o.position.x,o.position.z)}
  let benchLifted=false,tick=0;
  function frame(){lampTick();furniture();
   for(const c of civs){const p=c.g.position;if(p.y<1.5)p.y=surfH(p.x,p.z)}   // [LIFE] upstairs (Atrium 2F) civilians keep their floor
   for(const d of decals)if(d.position.y<KH)lift(d);
   for(const f of fx)if(f.kind==='ring'&&f.m&&f.m.position.y<KH+.05)lift(f.m);
   for(const ev of events)if(!ev.kh5){ev.kh5=1;const h=surfH(ev.x,ev.z);if(h&&ev.type==='crash')for(const m of ev.ms||[])m.position.y+=h}
   for(const f of falls)if(f.wm&&f.wm.position.y<KH+.02)f.wm.position.y=KH+.02;   // red collapse warning must stay visible over raised sidewalks
   for(const s of brands)s.g.visible=!s.b.frame&&!s.b.dead;   // hidden with the building (steel frame / collapsed); tilts with b.m while falling
   if(!benchLifted&&stats.benches){benchLifted=true;for(const o of groundArt.children)if(o.isGroup&&o.position.y<.05)lift(o)}
   if((++tick&31)===0)for(const o of placed)if(o.userData.street)lift(o)}
  const baseUpd=update;update=function(now){baseUpd(now);frame()};
  const basePS=placeStreet;placeStreet=function(){basePS();for(const o of placed)if(o.userData.street)lift(o)};
  const baseCols=carCols;carCols=function(){baseCols();buildWalks();
   for(const[x,z,r]of TB)propCol(x,z,r?.8:1.2,r?1.2:.8,1.5+.1+KH);for(const[x,z,,wd]of BS)propCol(x,z,wd[0],wd[1],2.6+KH)};
  const prevBC5=buildCity;buildCity=function(){prevBC5();placeBrands()};
  return {surfH,rects:()=>rects,KH,signs:()=>brands.map(s=>s.g).concat(aether.parent?[aether]:[])};
 })();
 window.urbanStreets=STREETS;
 /* ---------- P1.5: enterable ground-floor shops (real small interiors) ----------
    One shop per office building (shop band), on its street face (faceToStreet), beside - never in front of - the main entrance,
    on one of the band's own 6 m shop cells (b.shopOff grid; shopBand()/b.shopOff/awnings are not changed).
    Collision: the building's single solid 'bld' block is split into 'bld' blocks around a hollow room: two side blocks
    (one of them stays b.col, so the main loop keeps driving its y1/off), a back block, a ceiling slab (y 3.8..h) and a
    storefront header (y 3.0..h). Floor = no collider (groundAt 0), ceiling stops jumps (ceilAt 3.8). Storefront = 'glass'
    panes (break like the core glass; the camera ignores them) with a 1.4 m door gap, low 'prop' sills and 'prop' fixtures.
    When the building falls / is razed / becomes a steel frame, b.col gets the whole footprint back and every other shop
    collider turns off (flowDirty). Inner walls are 'bld' with ref:b, so hits from inside damage the building as usual.
    Visuals: all shops are merged into one mesh per material (room shell, floor, lights, metal frame; the heavier fixtures/goods
    mesh once per city block, drawn only near that block) + one instanced mesh for the glass = at most +9 draw calls; a dead shop's vertices are collapsed and its glass instances zeroed.
    The building box face and the shop band get a hole over the shop opening (the sign above stays) by an override that runs
    after the whole city is built; the original geometries are swapped back in when the shop is hidden. Gameplay values are unchanged. */
 const SHP={list:[],meshes:[],glass:null,gl:[]};
 const shopFloorTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=seed(4242);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=222+((i+j)%2?-7:3);g.fillStyle=`rgb(${v},${v-4},${v-11})`;g.fillRect(i*128,j*128,128,128);
   for(let k=0;k<70;k++){const a=r()*.06;g.fillStyle=`rgba(${110+r()*70|0},${100+r()*60|0},${90+r()*50|0},${a})`;g.fillRect(i*128+r()*118,j*128+r()*118,3+r()*12,2+r()*8)}
   const sh=g.createLinearGradient(i*128,j*128,i*128+128,j*128+128);sh.addColorStop(0,'rgba(255,255,255,.10)');sh.addColorStop(1,'rgba(0,0,0,.05)');g.fillStyle=sh;g.fillRect(i*128,j*128,128,128)}
  g.fillStyle='#8b857c';for(let k=0;k<2;k++){g.fillRect(k*128,0,3,256);g.fillRect(0,k*128,256,3)}
  return mkTex(c,true)})();
 const SMAT={int:new T.MeshBasicMaterial({vertexColors:true}),floor:new T.MeshBasicMaterial({vertexColors:true,map:shopFloorTex}),
  light:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),frame:SM.frame};
 // baked indoor light (interiors use unlit materials: no sun leaking in, no extra lights): ceilings a bit darker, walls brighter near the light panels
 const inShade=(nx,ny,nz,y)=>ny>0?.86:ny<0?.64:(.56+.3*Math.min(1,Math.max(0,y/3.8)))*(nx?.9:1)*(y<.2?.82:1);
 const GBk=()=>({p:[],n:[],c:[],u:[]});
 const _sc=new T.Color();
 // world-space axis-aligned box into a bucket; skip: bitmask of faces to leave out (1 +x,2 -x,4 +y,8 -y,16 +z,32 -z); lit=false -> flat colour
 function gbox(B,x0,x1,y0,y1,z0,z1,hex,skip=8,lit=true,uvs=1.2){_sc.set(hex).convertSRGBToLinear();
  const F=[[1,0,0,[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]]],[-1,0,0,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]],
   [0,1,0,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]]],[0,-1,0,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]],
   [0,0,1,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]],[0,0,-1,[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]]]];
  F.forEach(([nx,ny,nz,v],fi)=>{if(skip&(1<<fi))return;for(const k of[0,1,2,0,2,3]){const q=v[k];B.p.push(q[0],q[1],q[2]);B.n.push(nx,ny,nz);
   const s=lit?inShade(nx,ny,nz,q[1]):1;B.c.push(_sc.r*s,_sc.g*s,_sc.b*s);if(ny)B.u.push(q[0]/uvs,q[2]/uvs);else if(nx)B.u.push(q[2]/uvs,q[1]/uvs);else B.u.push(q[0]/uvs,q[1]/uvs)}})}
 function gGeo(B,color=true){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));if(color)g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));g.computeBoundingSphere();return g}
 // copy of geometry g with rectangular holes [a0,a1,y0,y1] (local along-axis coordinate, local y) cut out of every triangle that lies in
 // its face with outward normal (nx,0,nz). Works per triangle (Sutherland-Hodgman clipping, uv interpolated inside each triangle), so it
 // does not care how that face is split up (box face, or a shop band made of separate per-shop segments); groups are kept.
 function holedGeo(g,nx,nz,holes){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,cnt=I?I.count:P.count,vx=k=>I?I.getX(k):k;
  const ax=nx?2:0,pa=nx?0:2,gc=(i,k)=>k===0?P.getX(i):k===1?P.getY(i):P.getZ(i);
  const isF=i=>Math.abs(N.getX(i)-nx)<1e-3&&Math.abs(N.getZ(i)-nz)<1e-3&&Math.abs(N.getY(i))<1e-3;
  const K=['a','y','c','u','v'],clip=(poly,key,val,keepHi)=>{const o=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],ia=keepHi?A[key]>=val:A[key]<=val,ib=keepHi?B[key]>=val:B[key]<=val;
    if(ia)o.push(A);if(ia!==ib){const t=(val-A[key])/(B[key]-A[key]),X={};for(const k of K)X[k]=A[k]+(B[k]-A[k])*t;o.push(X)}}return o};
  const area=q=>{let s=0;for(let i=0;i<q.length;i++){const A=q[i],B=q[(i+1)%q.length];s+=A.a*B.y-B.a*A.y}return Math.abs(s)/2};
  const minus=(poly,[a0,a1,y0,y1])=>{const out=[],rest=clip(poly,'a',a0,true),mid=clip(rest,'a',a1,false);
   for(const q of[clip(poly,'a',a0,false),clip(rest,'a',a1,true),clip(mid,'y',y0,false),clip(mid,'y',y1,true)])if(q.length>2&&area(q)>1e-7)out.push(q);return out};
  const pos=[],nor=[],uv=[],groups=[],cut=[0];
  const put=(q)=>{const v=[0,q.y,0];v[ax]=q.a;v[pa]=q.c;pos.push(...v);nor.push(nx,0,nz);uv.push(q.u,q.v)};
  const GR=g.groups.length?g.groups:[{start:0,count:cnt,materialIndex:0}];
  for(const G of GR){const st=pos.length/3;
   for(let k=G.start;k<Math.min(cnt,G.start+G.count);k+=3){const ids=[vx(k),vx(k+1),vx(k+2)];
    if(ids.every(isF)){let polys=[ids.map(i=>({a:gc(i,ax),y:P.getY(i),c:gc(i,pa),u:U.getX(i),v:U.getY(i)}))];
     for(const h of holes){const nx2=[];for(const q of polys)nx2.push(...minus(q,h));polys=nx2}
     if(polys.length!==1||polys[0].length!==3)cut[0]++;
     for(const q of polys)for(let j=1;j<q.length-1;j++){put(q[0]);put(q[j]);put(q[j+1])}continue}
    for(const i of ids){pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));uv.push(U.getX(i),U.getY(i))}}
   groups.push([st,pos.length/3-st,G.materialIndex])}
  if(!cut[0])return null;
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pos,3));o.setAttribute('normal',new T.Float32BufferAttribute(nor,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  if(g.groups.length)for(const[a,c,m]of groups)o.addGroup(a,c,m);
  o.computeBoundingBox();o.computeBoundingSphere();if(g.parameters)o.parameters=g.parameters;return o}
 // street face of b in shop-band coordinates: t along the band face (as shopBand/placeAwnings), q depth inward from the wall plane
 function shopFace(b){const[nx,nz]=faceToStreet(b),w=b.w+.1,d=b.d+.1;
  const[ax,az,tx,tz,fo]=nz===1?[-w/2,d/2,1,0,0]:nz===-1?[w/2,-d/2,-1,0,.25]:nx===1?[w/2,d/2,0,-1,.5]:[-w/2,-d/2,0,1,.75];
  const X=(t,q)=>b.x+ax+tx*t-nx*(q+.05),Z=(t,q)=>b.z+az+tz*t-nz*(q+.05);
  const R=(t0,t1,q0,q1)=>{const a=X(t0,q0),c=X(t1,q1),e=Z(t0,q0),f=Z(t1,q1);return[Math.min(a,c),Math.max(a,c),Math.min(e,f),Math.max(e,f)]};
  return{nx,nz,tx,tz,fo,L:nx?d:w,Dp:nx?b.w:b.d,X,Z,R,dir:nx?tz:tx,along:t=>nx?Z(t,0):X(t,0)}}
 const GOODS=[0x8a4a40,0x4f6f86,0xa89255,0x5b7a5e,0xc9c4b8,0x6e5b78,0x9a6a45,0x7c8a8f,0xb7aa8f,0x3f5866,0x8c7a5c];
 const WALLC=[0xe9e4da,0xdfe5df,0xe6ddd0,0xd9e0e6,0xe8e0d8],ACCENT=[0x9a6a55,0x5d7480,0x6f7d5c,0xb39a6a,0x7a5a6a];
 function makeShop(b,BK){
  const f=shopFace(b),r=seed(Math.round(b.x*11+b.z*17+505)),L=f.L;
  // pick a painted shop cell on the band's own 6 m grid (same formula as placeAwnings: cell k starts at t=(k*.5-(o%1))*12,
  // o=b.shopOff+face offset); the room must keep clear of the main entrance frame (+-4.25 m around the face centre) and the corner
  const o=b.shopOff+f.fo;let best=null;
  for(let k=-2;k<12;k++){const cs=(k*.5-(o%1))*12,right=cs+3>L/2,a=Math.max(cs+.35,right?L/2+4.35:.35),e=Math.min(cs+5.65,right?L-.35:L/2-4.35);
   if(e-a>=3.5&&(!best||e-a>best[1]-best[0]))best=[a,e,right?1:-1]}
  if(!best)return null;
  const[i0,i1,sg]=best,W=i1-i0,qb=4.75,H=3.8,h=b.h,TOP=3.0,DW=1.4,fr=x=>x-Math.floor(x);
  // door near the outer end, centred on a 1 m flow-field cell (cell centres at n+.5) so civilians can path through it
  let dc;if(sg>0){const t0=i1-.2-DW/2;dc=t0-(f.dir>0?fr(f.along(t0)-.5):fr(.5-f.along(t0)))}else{const t0=i0+.2+DW/2;dc=t0+(f.dir>0?fr(.5-f.along(t0)):fr(f.along(t0)-.5))}
  const d0=dc-DW/2,d1=dc+DW/2,U=u=>sg>0?i1-u:i0+u,UR=(u0,u1)=>{const a=U(u0),c=U(u1);return[Math.min(a,c),Math.max(a,c)]};
  const s={b,f,cols:[],gi:[],rng:{},plinth:[],sg,i0,i1,d0,d1,qb,live:true,vis:true};
  const ik='int'+Math.round(b.x/100)+'_'+Math.round(b.z/100);BK[ik]=BK[ik]||GBk(); // interiors merged per city block (frustum culling)
  const start={};for(const k in BK)start[k]=BK[k].p.length/3;
  // ---- colliders ----
  const C=(t0,t1,q0,q1,y0,y1,kind,extra={})=>{const[x0,x1,z0,z1]=f.R(t0,t1,q0,q1);const c=addCol({x0,x1,z0,z1,y0,y1,kind,...extra});s.cols.push(c);return c};
  s.full={x0:b.col.x0,x1:b.col.x1,z0:b.col.z0,z1:b.col.z1};
  const sideA=[.05,i0],sideB=[i1,L-.05],big=sideA[1]-sideA[0]>=sideB[1]-sideB[0]?sideA:sideB,small=big===sideA?sideB:sideA;
  {const[x0,x1,z0,z1]=f.R(big[0],big[1],0,f.Dp);Object.assign(b.col,{x0,x1,z0,z1})}
  C(small[0],small[1],0,f.Dp,0,h,'bld',{ref:b});
  C(i0,i1,qb,f.Dp,0,h,'bld',{ref:b});                // back wall + rest of the building
  C(i0,i1,.25,qb,H,h,'bld',{ref:b});                 // ceiling slab
  C(i0,i1,0,.25,TOP,h,'bld',{ref:b});                // storefront header (door head is 3.0 for collision)
  // storefront spans: main glass on the far side of the door, a sidelight (or solid filler if too narrow) on the near side
  const main=sg>0?[i0,d0]:[d1,i1],side=sg>0?[d1,i1]:[i0,d0],panes=[];
  if(main[1]-main[0]>2.4){const m=(main[0]+main[1])/2;panes.push([main[0],m],[m,main[1]])}else panes.push(main);
  const sideGlass=side[1]-side[0]>=.35;if(sideGlass)panes.push(side);else if(side[1]-side[0]>.01)C(side[0],side[1],0,.25,0,TOP,'bld',{ref:b});
  const GL=SHP.gl,glassOf=[];
  const gI=(t0,t1,q0,q1,y0,y1)=>{const[x0,x1,z0,z1]=f.R(t0,t1,q0,q1);GL.push({m:new T.Matrix4().makeScale(x1-x0,y1-y0,z1-z0).setPosition((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)});s.gi.push(GL.length-1);return GL.length-1};
  panes.forEach(([p0,p1],k)=>{const idx=[gI(p0,p1,.09,.11,.66,TOP-.06)];glassOf.push(idx);
   // camera-only blocker in the pane's upper part (fighters/civilians at floor level pass under y 1.8; camSeg ignores 'glass'), so the
   // follow camera stays inside the shop instead of swinging out through the window; it goes when the pane breaks
   const cb=C(p0,p1,.04,.16,1.8,TOP,'wall');
   const proxy={_v:true,get visible(){return this._v},set visible(v){this._v=v;if(!v){cb.off=true;for(const i of idx)shopGlassOff(i)}}}; // breakCol() hides c.m
   C(p0,p1,.04,.16,0,TOP,'glass',{m:proxy,shop:s});C(p0,p1,-.08,.27,0,.6,'prop')});           // low sill: step over it once the glass is gone
  // ---- storefront: metal frame (exterior lit material) ----
  const FB=BK.frame,fb=(t0,t1,q0,q1,y0,y1)=>{const[x0,x1,z0,z1]=f.R(t0,t1,q0,q1);gbox(FB,x0,x1,y0,y1,z0,z1,0xffffff,y0>.001?0:8,false)};
  fb(i0,i0+.08,-.06,.2,0,TOP+.06);fb(i1-.08,i1,-.06,.2,0,TOP+.06);fb(i0,i1,-.06,.2,TOP-.06,TOP+.06);
  for(const[p0,p1]of panes){fb(p0,p1,.02,.18,.58,.66);fb(p0-.03,p0+.03,0,.18,.6,TOP);fb(p1-.03,p1+.03,0,.18,.6,TOP)}
  if(!sideGlass&&side[1]-side[0]>.01)fb(side[0],side[1],-.06,.2,0,TOP);
  fb(d0-.08,d0,-.06,.2,0,TOP);fb(d1,d1+.08,-.06,.2,0,TOP);fb(d0-.08,d1+.08,-.04,.2,2.56,2.64);fb(d0,d1,-.1,.27,0,.05);
  gI(d0,d1,.09,.11,2.64,TOP-.06);                                      // transom over the door
  // automatic sliding door, parked open behind the main glass next to the door
  const lf=sg>0?[d0-1.42,d0+.02]:[d1-.02,d1+1.42],li=gI(lf[0]+.05,lf[1]-.05,.3,.32,.1,2.5);
  if(glassOf.length){const near=sg>0?glassOf[glassOf.length-(sideGlass?2:1)]:glassOf[0];near.push(li)}
  fb(lf[0],lf[0]+.05,.29,.33,.05,2.55);fb(lf[1]-.05,lf[1],.29,.33,.05,2.55);fb(lf[0],lf[1],.29,.33,.05,.1);fb(lf[0],lf[1],.29,.33,2.5,2.55);
  // ---- interior shell (unlit, baked shading) ----
  let IB=BK.shell;const ib=(t0,t1,q0,q1,y0,y1,c,skip=8)=>{const[x0,x1,z0,z1]=f.R(t0,t1,q0,q1);gbox(IB,x0,x1,y0,y1,z0,z1,c,skip)};
  const iu=(u0,u1,q0,q1,y0,y1,c,skip=8)=>{const[a,e]=UR(u0,u1);ib(a,e,q0,q1,y0,y1,c,skip)};
  const wc=pickC(r,WALLC),ac=r()<.6?pickC(r,ACCENT):wc,ceil=0xeeece6,base=0x3b3632;
  ib(i0-.25,i0,.005,qb+.25,0,H+.05,wc);ib(i1,i1+.25,.005,qb+.25,0,H+.05,wc);ib(i0,i1,qb,qb+.25,0,H+.05,ac);
  ib(i0,i1,.2,.25,TOP+.06,H,wc);ib(i0,i1,.2,qb,H,H+.05,ceil,0);
  ib(i0,i0+.015,.27,qb,.045,.14,base);ib(i1-.015,i1,.27,qb,.045,.14,base);ib(i0,i1,qb-.015,qb,.045,.14,base);
  {const[x0,x1,z0,z1]=f.R(i0,i1,0,qb);gbox(BK.floor,x0,x1,-.02,.045,z0,z1,0xffffff,8+1+2+16+32)}
  IB=BK[ik]; // everything below: fixtures and goods, merged per city block and distance-culled (the shell above is always drawn)
  // ceiling light panels + a lit drinks cooler (flat bright colours)
  const LB=BK.light,lb=(u0,u1,q0,q1,y0,y1,c,skip=0)=>{const[a,e]=UR(u0,u1),[x0,x1,z0,z1]=f.R(a,e,q0,q1);gbox(LB,x0,x1,y0,y1,z0,z1,c,skip,false)};
  for(const u of W>4.6?[1.3,W-1.4]:[W/2])for(const q of[1.3,3.2])lb(u-.15,u+.15,q-.6,q+.6,H-.025,H,0xfff1d8,55);
  // fixtures: back shelf + counter (door side), cooler, middle gondola, wall shelf on the far wall, plant, bin, mat
  // goods boxes leave out their bottom and the face against the shelf back (world-axis face bits)
  const bit=(wx,wz)=>wx>.5?1:wx<-.5?2:wz>.5?16:wz<-.5?32:0,uD=[f.tx*(sg>0?-1:1),f.tz*(sg>0?-1:1)],backQ=8|bit(-f.nx,-f.nz);
  const shelfC=r()<.5?0xc4c0b6:0x6a5442,goods=(u0,u1,q0,q1,y,hmax)=>{ // a row of goods boxes on one shelf level, backed at q1
   let u=u0+.02;while(u<u1-.1){const w=.16+r()*.3,e=Math.min(u+w,u1-.02),hh=.1+r()*(hmax-.1),dq=(q1-q0)*(.6+r()*.35);
    iu(u,e,q1-dq,q1,y,y+hh,pickC(r,GOODS),backQ);u=e+.015+r()*.03}};
  const goodsU=(u0,u1,q0,q1,y,hmax,back)=>{ // goods row on a shelf running along q (wall shelf / gondola side); back=+1: backed at u1, -1: at u0
   const sk=8|bit(uD[0]*back,uD[1]*back);let q=q0+.02;while(q<q1-.1){const w=.16+r()*.3,e=Math.min(q+w,q1-.02),hh=.1+r()*(hmax-.1),du=(u1-u0)*(.6+r()*.35);
    if(back>0)iu(u1-du,u1,q,e,y,y+hh,pickC(r,GOODS),sk);else iu(u0,u0+du,q,e,y,y+hh,pickC(r,GOODS),sk);q=e+.015+r()*.03}};
  // back shelf behind the counter
  {const u0=.05,u1=2.3,q0=qb-.42,q1=qb;iu(u0,u1,q1-.03,q1,0,2.2,shelfC);iu(u0,u0+.03,q0,q1,0,2.2,shelfC);iu(u1-.03,u1,q0,q1,0,2.2,shelfC);iu(u0,u1,q0,q1,.045,.14,base);
   for(const y of[.14,.65,1.15,1.65,2.17]){iu(u0+.03,u1-.03,q0,q1-.03,y,y+.03,shelfC);if(y<2)goods(u0+.03,u1-.03,q1-.36,q1-.04,y+.03,.42)}
   C(...UR(u0,u1),q0,q1,0,2.2,'prop')}
  {const u0=.1,u1=2.2,q0=qb-1.55,q1=qb-.95,wood=r()<.5?0x5c4434:0x7b6a58;iu(u0,u1,q0,q1,0,.95,wood);iu(u0-.03,u1+.03,q0-.03,q1+.02,.95,1.0,0xcfc8bc,0);
   iu(u0+.4,u0+.8,q0+.15,q0+.5,1.0,1.18,0x2b2e30);iu(u0+.45,u0+.75,q0+.2,q0+.3,1.18,1.36,0x1e2224);iu(u1-.6,u1-.2,q0+.1,q0+.4,1.0,1.06,0x8c3b33);
   C(...UR(u0,u1),q0,q1,0,1.0,'prop')}
  if(W>=3.95){const u0=2.6,u1=3.5,q0=qb-.75,q1=qb;iu(u0,u1,q0,q1,0,2.05,0xd8dcdf);lb(u0+.06,u1-.06,q0-.005,q0,.12,1.95,0xdff3ff);
   for(const y of[.5,.95,1.4])for(let u=u0+.1;u<u1-.12;u+=.13)iu(u,u+.08,q0-.012,q0-.006,y,y+.22,pickC(r,GOODS),8);
   C(...UR(u0,u1),q0,q1,0,2.05,'prop')}
  if(W>=4.9){const u0=2.5,u1=3.4,q0=1.4,q1=2.8,m=(u0+u1)/2;iu(m-.02,m+.02,q0,q1,0,1.45,shelfC);iu(u0,u1,q0,q0+.03,0,1.45,shelfC);iu(u0,u1,q1-.03,q1,0,1.45,shelfC);iu(u0,u1,q0,q1,.045,.14,base);
   for(const y of[.14,.6,1.05,1.45]){iu(u0,u1,q0+.03,q1-.03,y,y+.03,shelfC);if(y<1.4){goodsU(u0+.02,m-.02,q0+.03,q1-.03,y+.03,.38,1);goodsU(m+.02,u1-.02,q0+.03,q1-.03,y+.03,.38,-1)}}
   C(...UR(u0,u1),q0,q1,0,1.48,'prop')}
  {const u1=W,u0=W-.45,q0=.9,q1=qb-.15;iu(u1-.03,u1,q0,q1,0,2.1,shelfC);iu(u0,u1,q0,q0+.03,0,2.1,shelfC);iu(u0,u1,q1-.03,q1,0,2.1,shelfC);iu(u0,u1,q0,q1,.045,.14,base);
   for(const y of[.14,.62,1.1,1.58,2.07]){iu(u0,u1-.03,q0+.03,q1-.03,y,y+.03,shelfC);if(y<2)goodsU(u0+.02,u1-.03,q0+.03,q1-.03,y+.03,.4,1)}
   C(...UR(u0,u1),q0,q1,0,2.1,'prop')}
  {const u0=W-.55,u1=W-.12,q0=.36,q1=.78;iu(u0,u1,q0,q1,0,.42,0x5d564f);iu(u0+.04,u1-.04,q0+.04,q1-.04,.42,.44,0x3a2e24);
   iu(u0+.02,u1-.02,q0+.02,q1-.02,.44,1.05,0x4d6b45);iu(u0+.1,u1-.1,q0+.1,q1-.1,1.05,1.3,0x5b7a4f)}
  iu(2.25,2.5,qb-1.4,qb-1.15,0,.6,0x4a5054);
  {const[a,e]=UR(.2,1.8);ib(Math.max(a,d0),Math.min(e,d1),.3,1.2,.045,.055,0x35302c,0)}
  for(const k in BK)s.rng[k]=[start[k],BK[k].p.length/3];
  // ---- plinth strips (the original plinth was one box through the whole footprint; it would show inside the shop) ----
  const ps=(t0,t1,q0,q1)=>{const[x0,x1,z0,z1]=f.R(t0,t1,q0,q1);s.plinth.push({b,x:(x0+x1)/2,y:.3,z:(z0+z1)/2,sx:x1-x0,sy:.6,sz:z1-z0})};
  ps(-.03,d0,-.08,.27);ps(d1,L+.03,-.08,.27);ps(-.03,L+.03,f.Dp-.27,f.Dp+.08);ps(-.03,.32,.27,f.Dp-.27);ps(L-.32,L+.03,.27,f.Dp-.27);
  // ---- holes in the building box face and in the shop band over the opening (sign above stays) ----
  const la=t=>f.along(t)-(f.nx?b.z:b.x),hole=[Math.min(la(i0),la(i1)),Math.max(la(i0),la(i1)),-h/2-1,-h/2+TOP];
  s.fullGeo=b.m.geometry;s.cutGeo=holedGeo(b.m.geometry,f.nx,f.nz,[hole])||b.m.geometry;
  // shop band: override after building() - the band geometry made by shopBand() is kept untouched as the 'full' copy
  if(b.shopBand){s.fullBand=b.shopBand.geometry;s.cutBand=holedGeo(s.fullBand,f.nx,f.nz,[hole])||s.fullBand;b.shopBand.geometry=s.cutBand}
  b.m.geometry=s.cutGeo;
  // detail-district storey trims are full boxes; the one at 3 m would show as a ceiling inside the shop -> perimeter ring only
  if(b.artTrim)for(const m of b.artTrim.children){if(!m.geometry?.parameters||Math.abs(m.position.y-(-h/2+3))>.01)continue;const p=m.geometry.parameters,RB=GBk(),X=p.width/2,Zz=p.depth/2,Y=p.height/2,t=.15;
   gbox(RB,-X,X,-Y,Y,Zz-t,Zz,0,0,false);gbox(RB,-X,X,-Y,Y,-Zz,-Zz+t,0,0,false);gbox(RB,-X,-X+t,-Y,Y,-Zz+t,Zz-t,0,0,false);gbox(RB,X-t,X,-Y,Y,-Zz+t,Zz-t,0,0,false);
   m.geometry=gGeo(RB,false)}
  b.shopRoom=s;return s}
 function shopGlassOff(i){const im=SHP.glass;if(!im)return;im.setMatrixAt(i,Z0);im.instanceMatrix.needsUpdate=true}
 function shopPlinths(){if(!STR||!STR.parts.plinth)return;const out=[];for(const p of STR.parts.plinth){const s=p.b.shopRoom;if(s)out.push(...s.plinth);else out.push(p)}
  STR.parts.plinth=out;if(STR.ims.plinth)scene.remove(STR.ims.plinth);
  const im=new T.InstancedMesh(UB,SM.plinth,out.length),M=new T.Matrix4();im.castShadow=true;im.receiveShadow=true;
  out.forEach((p,i)=>{M.makeScale(p.sx,p.sy,p.sz);M.setPosition(p.x,p.y,p.z);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;scene.add(im);STR.ims.plinth=im;
  for(const k of[...STR.shown.keys()])if(k.startsWith('plinth'))STR.shown.delete(k)}
 function buildShops(){
  for(const m of SHP.meshes){scene.remove(m);m.geometry.dispose()}SHP.meshes=[];if(SHP.glass){scene.remove(SHP.glass);SHP.glass=null}SHP.list=[];SHP.gl=[];
  const BK={shell:GBk(),floor:GBk(),light:GBk(),frame:GBk()};
  for(const b of blds){b.shopRoom=null;if(b.shopBand&&!b.dead&&!b.frame){const s=makeShop(b,BK);if(s)SHP.list.push(s)}}
  for(const k in BK){if(!BK[k].p.length)continue;const m=new T.Mesh(gGeo(BK[k],k!=='frame'),SMAT[k.startsWith('int')||k==='shell'?'int':k]);m.matrixAutoUpdate=false;m.updateMatrix();
   m.castShadow=false;m.receiveShadow=k==='frame';m.userData.shopKey=k;scene.add(m);SHP.meshes.push(m);
   if(k.startsWith('int')){const[a,c]=k.slice(3).split('_').map(Number);m.userData.blk=[a*100,c*100]}}
  if(SHP.gl.length){const im=new T.InstancedMesh(UB,coreWindow,SHP.gl.length);SHP.gl.forEach((g,i)=>im.setMatrixAt(i,g.m));im.instanceMatrix.needsUpdate=true;im.renderOrder=2;scene.add(im);SHP.glass=im}
  shopPlinths();flowDirty=true}
 function hideShop(s){for(const m of SHP.meshes){const r=s.rng[m.userData.shopKey];if(!r||r[1]<=r[0])continue;const P=m.geometry.attributes.position;
   for(let i=r[0];i<r[1];i++)P.setXYZ(i,0,-60,0);P.needsUpdate=true}
  for(const i of s.gi)shopGlassOff(i)}
 function updShops(){
  for(const s of SHP.list){const b=s.b,live=!b.dead&&!b.frame,vis=live&&!b.falling;
   if(s.live&&!live){s.live=false;for(const c of s.cols)c.off=true;Object.assign(b.col,s.full);flowDirty=true}
   if(s.vis&&!vis){s.vis=false;hideShop(s);b.m.geometry=s.fullGeo;if(b.shopBand&&s.fullBand)b.shopBand.geometry=s.fullBand}}
  // interiors of a city block are only drawn when the camera is within ~60 m of that block (you cannot see into a shop from further away)
  for(const m of SHP.meshes){const k=m.userData.blk;if(k)m.visible=Math.max(Math.abs(cam.position.x-k[0]),Math.abs(cam.position.z-k[1]))<102}}
 const cityBase3=buildCity;buildCity=function(){cityBase3();buildShops()};
 // AI steering line test: a straight line that enters a shop building only through the shop door (and stays in the room)
 // counts as clear, so an AI fighter can follow its opponent into a shop; everything else is answered by the original test
 const baseClear=clearLine;
 clearLine=function(ax,az,bx,bz,y){if(baseClear(ax,az,bx,bz,y))return true;if(y>1)return false;
  const tq=(s,x,z)=>{const f=s.f,X0=f.X(0,0),Z0=f.Z(0,0);return[(x-X0)*f.tx+(z-Z0)*f.tz,-((x-X0)*f.nx+(z-Z0)*f.nz)]};
  for(const s of SHP.list){if(!s.live)continue;const[ta,qa]=tq(s,ax,az),[tb,qb]=tq(s,bx,bz);
   if((qa<0)!==(qb<0)){const tc=ta+(tb-ta)*(-qa)/(qb-qa);if(tc>s.d0+.2&&tc<s.d1-.2)continue;if(tc>0&&tc<s.f.L)return false}}
  const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/2);
  for(let k=1;k<n;k++){const u=k/n,x=ax+(bx-ax)*u,z=az+(bz-az)*u;
   for(const b of blds){if(!solid(b)||top(b)<=y+.5||Math.abs(x-b.x)>=b.w/2+.6||Math.abs(z-b.z)>=b.d/2+.6)continue;
    const s=b.shopRoom;if(!s||!s.live)return false;const[t,q]=tq(s,x,z);
    if(!(t>s.d0+.2&&t<s.d1-.2&&q<.6)&&!(t>s.i0+.4&&t<s.i1-.4&&q>.3&&q<s.qb-.4))return false}}
  return true};
 const prevUS2=updStructure;updStructure=function(){prevUS2();updShops()};
 window.urbanShops=SHP;
 /* ---------- P1.6 TPE: Taipei east-district streetscape (Da'an / Xinyi) — BEGIN ----------
    1. Unique fictional shop names: every 3D sign board, vertical light box and billboard carries its own name (one chain may
       appear twice). Names are generated from seed() (never Math.random) and drawn into one sign atlas (384 cells) and one
       vertical-sign atlas (64 cells); the painted shop-front atlas (SF) is redrawn without any names.
    2. Real facade geometry instead of painted windows: piers, spandrels and floor bands stand 0.22 m proud of the box face, so
       every window is recessed with a reveal, aluminium frame and sill; 住商混合 apartments add iron window cages, AC units,
       rain canopies, balconies, rooftop sheds and water tanks; offices get ribbon windows, towers deep mullion fins.
       Street faces of the residential corners have 3.2 m arcades (騎樓) with columns. 3D sign boards over every shop.
    3. Performance: all of it is merged per city cell and material (<= 6 meshes per cell, cells beyond the LOD radius hidden,
       low quality = only the nearest cells). A building that starts to fall gets its own copy attached to b.m (tilts with it);
       dead / steel-frame buildings are cut out of the merged meshes.
    Gameplay: the only new colliders are the arcade overhang (y 4..h) and its columns (kind 'bld', ref:b -> hits damage the
    building as before), switched off with the building; scooter rows on the corner-block sidewalks are low 'prop' boxes. */
 const TPE=(()=>{
  const A=TPE_ARC,D=.22,UP=4,SCAP=384,VCAP=64,OFF=new T.Vector3();
  /* ---- 1. names ---- */
  const CAT={
   noodle:{s:['牛肉麵','麵館','切仔麵','乾麵','擔仔麵','麵線','餛飩麵','刀削麵'],e:'NOODLES',c:[['#7a1f14','#fff1d6'],['#f4e7c8','#8a1c12'],['#1d1d1d','#f2c14e']]},
   breakfast:{s:['早餐店','早午餐','美式早餐','蛋餅屋','飯糰'],e:'BREAKFAST',c:[['#f4c20d','#4a2a0e'],['#ffffff','#e2561b'],['#ff8a1f','#ffffff']]},
   hotpot:{s:['小火鍋','涮涮鍋','鍋物','麻辣鍋','石頭火鍋','壽喜燒'],e:'HOT POT',c:[['#a3171c','#ffd76a'],['#2b2b2b','#ff6a2a'],['#f6efe2','#a3171c']]},
   buffet:{s:['自助餐','便當','快餐','燒臘','家常菜'],e:'',c:[['#2f6b2a','#ffffff'],['#fff6d8','#2f6b2a'],['#c43a1a','#ffffff']]},
   snack:{s:['滷味','鹽酥雞','水煎包','鍋貼','豆花','臭豆腐','雞排','蔥油餅'],e:'',c:[['#e9b21c','#2a1a0a'],['#c2161b','#ffffff'],['#1d4a2a','#ffe9a8']]},
   cvs:{s:['便利商店','超商','24H便利站','生鮮超市','日用百貨'],e:'MART',c:[['#ffffff','#1b7a3d'],['#14215a','#ffd21a'],['#e8f3ea','#c0392b']]},
   pharm:{s:['藥局','藥師藥局','健保藥局','藥妝'],e:'PHARMACY',c:[['#ffffff','#0b8a45'],['#0b8a45','#ffffff'],['#e9f6ff','#1f5fbf']]},
   tea:{s:['茶飲','紅茶','手搖飲','鮮奶茶','冬瓜茶','果汁吧'],e:'TEA',c:[['#1d3b2a','#e9d7a5'],['#f7e9d0','#6b3a1e'],['#2a4f8a','#ffffff'],['#e75b8c','#ffffff']]},
   coffee:{s:['咖啡','咖啡館','烘焙咖啡','咖啡工作室'],e:'COFFEE',c:[['#3b2a1e','#f1dcb0'],['#f2efe8','#3b2a1e'],['#0f3b29','#ffffff']]},
   dessert:{s:['甜點','麵包坊','烘焙坊','蛋糕'],e:'BAKERY',c:[['#f6a7c1','#ffffff'],['#f3e3c0','#7a4a1c']]},
   optic:{s:['眼鏡','眼鏡行','光學眼鏡','隱形眼鏡'],e:'OPTICAL',c:[['#1b1d1f','#ffffff'],['#ffffff','#1b1d1f'],['#0c3d6b','#ffffff']]},
   bank:{s:['信用合作社'],e:'BANK',c:[['#1f2328','#e0c27a'],['#0d2350','#ffffff'],['#7a1420','#ffffff']]},
   realty:{s:['房屋','不動產','租售中心','地產'],e:'REAL ESTATE',c:[['#c8102e','#ffffff'],['#ffd200','#1a1a1a'],['#0f5c3a','#ffffff']]},
   cram:{s:['補習班','文理補習班','美語','數學教室','升學中心','安親班'],e:'',c:[['#ffd200','#111111'],['#1f5fbf','#ffffff'],['#ffffff','#d0021b']]},
   dental:{s:['牙醫診所','牙醫','齒顎矯正'],e:'DENTAL',c:[['#ffffff','#1aa0c8'],['#1aa0c8','#ffffff']]},
   clinic:{s:['診所','家醫科','小兒科','耳鼻喉科','皮膚科','中醫診所','復健科'],e:'CLINIC',c:[['#ffffff','#1f5fbf'],['#ffffff','#0b8a45'],['#e9f2ff','#c0392b']]},
   fashion:{s:['服飾','精品','古著','鞋店','童裝','帽子店'],e:'FASHION',c:[['#111111','#ffffff'],['#f2ece2','#222222'],['#8a1d52','#ffffff']]},
   phone:{s:['通訊行','手機館','3C維修','通訊'],e:'MOBILE',c:[['#ff7a16','#161616'],['#1d1d1d','#2fd0ff'],['#ffffff','#e0006b']]},
   lottery:{s:['彩券行','運彩','彩券'],e:'LOTTERY',c:[['#d0021b','#ffd200'],['#ffd200','#d0021b']]},
   scooter:{s:['機車行','車業','機車精品','輪胎行'],e:'',c:[['#1d4c9c','#ffffff'],['#f2f2f2','#d0021b'],['#2b2b2b','#ffd200']]},
   books:{s:['書局','書店','文具','書房'],e:'BOOKS',c:[['#1d2f4e','#f2e6c8'],['#f4efe4','#5a3a1a']]},
   hair:{s:['美髮','髮廊','髮藝','髮型沙龍','理髮廳'],e:'HAIR',c:[['#ffffff','#7b3fb0'],['#111111','#e9c46a'],['#f6d2e2','#5a1a3a']]},
   hardware:{s:['五金行','水電行','鎖店','油漆行'],e:'',c:[['#d8dcdf','#1d4c9c'],['#ffd200','#222222']]},
   laundry:{s:['洗衣店','自助洗衣','洗衣坊'],e:'LAUNDRY',c:[['#4fb0dd','#ffffff'],['#ffffff','#2a7ab0']]},
   flower:{s:['花店','花藝','園藝'],e:'FLOWERS',c:[['#2f6a3a','#ffffff'],['#f7f1e3','#2f6a3a']]},
   fruit:{s:['水果行','果菜行','雜貨店'],e:'',c:[['#f28a1e','#ffffff'],['#2f8a3a','#fff2a8']]},
   gold:{s:['銀樓','珠寶','鐘錶'],e:'JEWELRY',c:[['#141414','#e0b85c'],['#8e1414','#f2cf6b']]},
   ktv:{s:['KTV','卡拉OK','網咖','桌遊'],e:'',c:[['#3b1670','#ffd84a'],['#07070c','#ff3fb8']]},
   gym:{s:['健身','瑜珈','舞蹈教室','拳擊館'],e:'FITNESS',c:[['#111111','#b9f227'],['#ffffff','#e2561b']]},
   hotel:{s:['旅店','商旅','民宿'],e:'HOTEL',c:[['#16284a','#e8c56a'],['#3a1a12','#f2d6a2']]},
   pet:{s:['寵物美容','動物醫院','水族館'],e:'PET',c:[['#ffffff','#e2561b'],['#2f6a8a','#ffffff']]}};
  // fictional / generic words only (well-known chains and banks deliberately left out)
  const PRE=['永安','福來','長興','明德','金華','光明','和平','新生','吉祥','如意','興隆','順發','鴻福','嘉禾','青田','松竹','華山','東門','南昌','安康',
   '錦和','美好','心悅','晴空','星辰','日光','月光','森林','阿福','阿美','阿財','阿娥','老陳','林記','王記','張家','黃家','李記','吳記','蔡記','許記',
   '鄭家','謝記','周記','蘇記','洪記','葉記','曾記','呂記','好日子','小日子','慢慢','樂活','悠然','好味','巷口','街角','轉角','老街','大安','延吉',
   '光復','敦南','仁和','康寧','惠民','承德','富錦','永吉','虎林','吳興','莊敬','信安','日日','初心','微光','暖暖','小巷','雙城','三好','四季','五福',
   '六合','七星','八德','九如','百合','千禧','一品','天天','禾豐','青禾','山海','海口','米倉','麥田','紅磚','白鷺','藍天','綠洲','黑熊','金鶯','銀杏',
   '玉蘭','桂花','茉莉','梅花','蓮花','竹林','楓葉','雲朵','晨曦','夕陽','小樹','大地','中興','復興','民權','安和','通化','臨江','瑞安','建安','龍門'];
  const BYIN={mart:['cvs','pharm','pharm','fruit','cvs'],cafe:['tea','coffee','tea','dessert'],food:['noodle','breakfast','hotpot','buffet','snack'],
   bank:['bank','realty','clinic','dental','cram'],optic:['optic','hair','clinic','dental'],flower:['flower','fruit'],gold:['gold','lottery','fashion'],
   books:['books','cram'],phone:['phone','lottery','phone'],tools:['hardware','scooter'],laundry:['laundry','fashion']};
  const VCATS=['cram','dental','clinic','ktv','gym','hotel','hair','realty','pet','tea','hotpot','noodle','clinic','cram'];
  let used,preN,fixed;
  function resetNames(){used=new Set(['乙太重工','地平線電信','頂點信託銀行','軌道咖啡','新星超市']);preN={};
   fixed={coffee:[['軌道咖啡','ORBIT COFFEE'],['軌道咖啡','ORBIT COFFEE']],cvs:[['新星超市','NOVA MART']],phone:[['地平線電信','HORIZON TELECOM']],
    bank:[['頂點信託銀行','APEX TRUST BANK'],['北辰商業銀行','BEICHEN BANK'],['星河商業銀行','GALAXY BANK'],['立安銀行','LI-AN BANK'],['東津商業銀行','DONGJIN BANK'],
     ['青峰銀行','QINGFENG BANK'],['雲港商業銀行','CLOUD HARBOR BANK'],['晨曦信用合作社','']]}}
  function nameFor(cat,r){const C=CAT[cat],fx=fixed[cat];if(fx&&fx.length){const[t,e]=fx.shift();return{t,e,cat,pi:Math.floor(r()*9)}}
   if(cat==='bank')return nameFor('realty',r);
   for(let i=0;i<80;i++){const p=PRE[Math.floor(r()*PRE.length)],s=C.s[Math.floor(r()*C.s.length)],t=p+s,u=preN[p]||(preN[p]=[]);if(used.has(t)||u.length>=4||u.includes(cat)||t.length>8)continue;  // a word is reused by at most 4 shops of different trades
    used.add(t);u.push(cat);return{t,e:r()<.55?C.e:'',cat,pi:Math.floor(r()*9)}}return null}
  /* ---- 2. textures ---- */
  const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
  // 二丁掛 wall tiles, 1 m x 1 m (227 x 60 mm tiles, staggered), near white so the vertex colour gives the tint
  const tileC=cv(256,256);{const g=tileC.getContext('2d'),r=seed(611);g.fillStyle='#a8a49d';g.fillRect(0,0,256,256);
   for(let y=0;y<16;y++)for(let x=-1;x<5;x++){const v=226+Math.floor(r()*22);g.fillStyle=`rgb(${v},${v-2},${v-6})`;g.fillRect(x*58+(y%2?29:0)+1,y*16+1,56,14)}}
  const tileT=tex(tileC);tileT.wrapS=tileT.wrapT=T.RepeatWrapping;
  const granT=texLoader.load('./assets/ph/granite_d.webp');granT.wrapS=granT.wrapT=T.RepeatWrapping;granT.encoding=T.sRGBEncoding;granT.anisotropy=4;
  // window interiors: 4 x 4 cells (0-11 homes, 12-15 offices); emissive mask marks the lit ones
  const glC=cv(1024,1024),glE=cv(64,64);
  {const g=glC.getContext('2d'),e=glE.getContext('2d'),r=seed(612),S=256;e.fillStyle='#000';e.fillRect(0,0,64,64);
   for(let i=0;i<16;i++){const x=(i%4)*S,y=Math.floor(i/4)*S,k=i%6,off=i>=12;
    const gr=g.createLinearGradient(x,y,x,y+S);gr.addColorStop(0,off?'#a9bcc8':'#9fb1bd');gr.addColorStop(.42,off?'#5d7684':'#55687a');gr.addColorStop(1,off?'#24323c':'#25303a');g.fillStyle=gr;g.fillRect(x,y,S,S);
    if(off){g.fillStyle='rgba(255,246,220,.28)';for(let j=0;j<3;j++)g.fillRect(x+12+j*82,y+16,58,6);if(i%2){g.fillStyle='rgba(225,225,220,.4)';for(let j=0;j<S*.45;j+=8)g.fillRect(x,y+j,S,3)}
     g.fillStyle='rgba(40,48,54,.6)';g.fillRect(x+20,y+S*.62,S*.5,S*.2);if(i===14){e.fillStyle='#fff';e.fillRect(x/16,y/16,16,16)}}
    else if(k===0){g.fillStyle=pickC(r,['rgba(214,200,170,.85)','rgba(180,60,50,.7)','rgba(70,90,120,.75)','rgba(120,150,110,.75)']);g.fillRect(x+6,y+6,S*.3,S-12);g.fillRect(x+S*.7-6,y+6,S*.3,S-12)}
    else if(k===1){g.fillStyle='rgba(232,230,222,.8)';for(let j=6;j<S*(.4+r()*.4);j+=9)g.fillRect(x+4,y+j,S-8,5)}
    else if(k===2){const lg=g.createRadialGradient(x+S/2,y+S*.25,10,x+S/2,y+S*.4,S*.7);lg.addColorStop(0,'rgba(255,226,160,.95)');lg.addColorStop(1,'rgba(190,140,80,.75)');g.fillStyle=lg;g.fillRect(x+4,y+4,S-8,S-8);
     g.fillStyle='rgba(90,60,40,.6)';g.fillRect(x+S*.15,y+S*.7,S*.4,S*.3);e.fillStyle='#fff';e.fillRect(x/16,y/16,16,16)}
    else if(k===3){g.fillStyle='rgba(240,240,235,.78)';g.fillRect(x+4,y+4,S-8,S-8);g.fillStyle='rgba(200,200,195,.5)';for(let j=0;j<10;j++)g.fillRect(x+10+j*24,y+4,3,S-8)}
    else if(k===4){g.fillStyle='rgba(30,32,36,.55)';g.fillRect(x+S*.1,y+S*.55,S*.3,S*.45);g.fillRect(x+S*.55,y+S*.35,S*.25,S*.65)}
    else{g.fillStyle='rgba(214,200,170,.8)';g.fillRect(x+6,y+6,S-12,S*.35);g.fillStyle='#3d7a3a';for(let j=0;j<5;j++){g.beginPath();g.arc(x+30+j*48,y+S-30,18+r()*10,0,7);g.fill()}}
    g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(x,y);g.lineTo(x+S*.55,y);g.lineTo(x,y+S*.7);g.fill()}}
  const glT=tex(glC),glET=tex(glE,false);
  // props: 4 x 4 cells of 128 px — 0 AC front, 1 iron grille (alpha), 2 corrugated sheet, 3 balcony bars (alpha), 4 plain, 5 dark
  const prC=cv(512,512);{const g=prC.getContext('2d');g.clearRect(0,0,512,512);const C=(i)=>[(i%4)*128,Math.floor(i/4)*128];
   {const[x,y]=C(0);g.fillStyle='#f1efe9';g.fillRect(x,y,128,128);g.fillStyle='#c9c6be';for(let k=0;k<9;k++)g.fillRect(x+8,y+18+k*10,34,4);
    g.fillStyle='#3a3d40';g.beginPath();g.arc(x+84,y+64,38,0,7);g.fill();g.strokeStyle='#8e9194';g.lineWidth=3;for(let k=0;k<6;k++){g.beginPath();g.arc(x+84,y+64,8+k*6,0,7);g.stroke()}
    g.fillStyle='#9a9a96';g.fillRect(x,y+120,128,8)}
   {const[x,y]=C(1);g.fillStyle='#ffffff';for(let k=0;k<12;k++)g.fillRect(x+2+k*10.6,y,3,128);for(const yy of[0,40,84,124])g.fillRect(x,y+yy,128,4);
    g.lineWidth=2.5;g.strokeStyle='#ffffff';for(let k=0;k<6;k++){g.beginPath();g.arc(x+10+k*21.5,y+104,8,0,7);g.stroke()}}
   {const[x,y]=C(2);for(let k=0;k<32;k++){const gr=g.createLinearGradient(x+k*4,0,x+k*4+4,0);gr.addColorStop(0,'#c9c9c9');gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,'#9d9d9d');g.fillStyle=gr;g.fillRect(x+k*4,y,4,128)}
    g.fillStyle='rgba(120,70,40,.18)';for(let k=0;k<12;k++)g.fillRect(x+((k*37)%120),y+90+(k*13)%30,6,20)}
   {const[x,y]=C(3);g.fillStyle='#ffffff';g.fillRect(x,y,128,10);g.fillRect(x,y+118,128,10);for(let k=0;k<11;k++)g.fillRect(x+4+k*12,y,3,128)}
   {const[x,y]=C(4);g.fillStyle='#ffffff';g.fillRect(x,y,128,128)}
   {const[x,y]=C(5);g.fillStyle='#38393b';g.fillRect(x,y,128,128)}
   {const[x,y]=C(6);g.fillStyle='#ffffff';g.fillRect(x,y,128,9);g.fillRect(x,y+119,128,9);g.fillRect(x,y,7,128);g.fillRect(x+121,y,7,128);g.fillRect(x+62,y,4,128);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+7,y+9,114,2);g.fillRect(x+66,y+9,2,110)}}
  const prT=tex(prC);
  const PR=i=>{const c=i%4,r=Math.floor(i/4);return[(c*128+3)/512,1-((r+1)*128-3)/512,((c+1)*128-3)/512,1-(r*128+3)/512]};
  const GL=i=>{const c=i%4,r=Math.floor(i/4);return[(c*256+2)/1024,1-((r+1)*256-2)/1024,((c+1)*256-2)/1024,1-(r*256+2)/1024]};
  // sign atlas: 8 x 48 cells of 256 x 42 px; the strip below row 48 is the dark case colour
  const SW=256,SH=42,sgC=cv(2048,2048),sgT=tex(sgC);sgT.anisotropy=8;
  const SG=i=>{const c=i%8,r=Math.floor(i/8);return[(c*SW+1)/2048,1-((r+1)*SH-1)/2048,((c+1)*SW-1)/2048,1-(r*SH+1)/2048]},DARK=[.2,.3/2048,.8,8/2048];
  const ICON={
   pharm:(g,x,y,s,c)=>{g.fillStyle=c;g.fillRect(x-s*.28,y-s,s*.56,s*2);g.fillRect(x-s,y-s*.28,s*2,s*.56)},
   clinic:(g,x,y,s,c)=>{g.fillStyle='#d0021b';g.fillRect(x-s*.28,y-s,s*.56,s*2);g.fillRect(x-s,y-s*.28,s*2,s*.56)},
   dental:(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-s*.8,y-s*.5);g.quadraticCurveTo(x,y-s*1.2,x+s*.8,y-s*.5);g.lineTo(x+s*.5,y+s);g.lineTo(x,y+s*.2);g.lineTo(x-s*.5,y+s);g.closePath();g.fill()},
   optic:(g,x,y,s,c)=>{g.strokeStyle=c;g.lineWidth=s*.22;for(const d of[-1,1]){g.beginPath();g.arc(x+d*s*.55,y,s*.45,0,7);g.stroke()}},
   lottery:(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,rr=i%2?s*.42:s;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()},
   coffee:(g,x,y,s,c)=>{g.fillStyle=c;g.fillRect(x-s*.6,y-s*.4,s*1.1,s*1.1);g.strokeStyle=c;g.lineWidth=s*.2;g.beginPath();g.arc(x+s*.55,y+s*.1,s*.3,-1.4,1.4);g.stroke()},
   noodle:(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y-s*.1,s*.9,0,Math.PI);g.fill();g.fillRect(x-s*.9,y-s*.25,s*1.8,s*.16);g.fillRect(x-s*.2,y-s*1.05,s*.1,s*.8);g.fillRect(x+s*.1,y-s*1.05,s*.1,s*.8)},
   bank:(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s,y-s*.3);g.lineTo(x-s,y-s*.3);g.fill();for(let i=-1;i<=1;i++)g.fillRect(x+i*s*.6-s*.12,y-s*.2,s*.24,s);g.fillRect(x-s,y+s*.75,s*2,s*.2)},
   tea:(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-s*.6,y-s*.7);g.lineTo(x+s*.6,y-s*.7);g.lineTo(x+s*.4,y+s);g.lineTo(x-s*.4,y+s);g.fill();g.fillRect(x+s*.1,y-s*1.2,s*.12,s*.6)}};
  function drawSign(g,x,y,w,h,n){const C=CAT[n.cat],[bg,fg]=C.c[n.pi%C.c.length];
   g.fillStyle=bg;g.fillRect(x,y,w,h);const lg=g.createLinearGradient(0,y,0,y+h);lg.addColorStop(0,'rgba(255,255,255,.2)');lg.addColorStop(.5,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=lg;g.fillRect(x,y,w,h);
   g.strokeStyle=fg;g.globalAlpha=.5;g.lineWidth=2;g.strokeRect(x+3,y+3,w-6,h-6);g.globalAlpha=1;
   let tx=x+w/2,tw=w-18;const ic=ICON[n.cat];if(ic){ic(g,x+h*.6,y+h/2,h*.3,fg,bg);tx+=h*.45;tw-=h*1.1}
   g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${Math.round(n.e?h*.52:h*.64)}px ${FONT}`;g.fillText(n.t,tx,y+(n.e?h*.4:h*.54),tw);
   if(n.e){g.font=`700 ${Math.round(h*.21)}px Arial,sans-serif`;g.globalAlpha=.85;g.fillText(n.e,tx,y+h*.83,tw);g.globalAlpha=1}}
  // vertical light boxes: 16 x 4 cells of 64 x 256 px (same layout rules as the original 直立招牌)
  const vC=cv(1024,1024),vT=tex(vC);vT.wrapS=vT.wrapT=T.ClampToEdgeWrapping;
  function drawV(g,i,n){const x=(i%16)*64,y=Math.floor(i/16)*256,C=CAT[n.cat],[bg,fg]=C.c[n.pi%C.c.length],ch=[...n.t],top=12,step=(256-top-14)/ch.length,px=Math.min(46,step*.92);
   g.fillStyle=bg;g.fillRect(x,y,64,256);const lg=g.createLinearGradient(x,0,x+64,0);lg.addColorStop(0,'rgba(0,0,0,.12)');lg.addColorStop(.5,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=lg;g.fillRect(x,y,64,256);
   g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(x+6,y+6,52,244);g.fillStyle='#3a3d40';g.fillRect(x,y,4,256);g.fillRect(x+60,y,4,256);g.fillRect(x,y,64,4);g.fillRect(x,y+252,64,4);
   g.fillStyle=fg;g.font=`900 ${Math.round(px)}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';ch.forEach((c,j)=>g.fillText(c,x+32,y+top+step*(j+.5)+2,52))}
  /* ---- 3. materials ---- */
  const M={wall:std(0xffffff,.84,0,{map:tileT,vertexColors:true}),stone:std(0xffffff,.58,.06,{map:granT,vertexColors:true}),
   glass:std(0xffffff,.16,.3,{map:glT,emissive:0xffd9a0,emissiveMap:glET,emissiveIntensity:.55}),metal:std(0xffffff,.4,.55,{vertexColors:true}),
   prop:std(0xffffff,.66,.12,{map:prT,vertexColors:true,alphaTest:.45,side:T.DoubleSide}),
   sign:std(0xffffff,.45,.05,{map:sgT,emissive:0xffffff,emissiveMap:sgT,emissiveIntensity:.5})};
  const US={wall:1,stone:1.8,metal:1,prop:1,glass:1,sign:1};   // planar uv: metres per texture repeat
  const vMat=std(0xffffff,.45,.05,{map:vT,emissive:0xffffff,emissiveMap:vT,emissiveIntensity:.6});
  vMat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aOff;').replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_UV\n vUv=vUv*vec2(.0625,.25)+aOff;\n#endif')};
  /* ---- 4. geometry helpers (world space, non-indexed; OFF is subtracted for per-building copies) ---- */
  const mkK=()=>{const K={};for(const k in M)K[k]={p:[],n:[],u:[],c:[],s:US[k]};return K};
  const _c=new T.Color();
  function quadW(B,v,nx,ny,nz,uv,hex){_c.set(hex).convertSRGBToLinear();for(const k of[0,1,2,0,2,3]){const p=v[k];B.p.push(p[0]-OFF.x,p[1]-OFF.y,p[2]-OFF.z);B.n.push(nx,ny,nz);B.u.push(uv[k][0],uv[k][1]);B.c.push(_c.r,_c.g,_c.b)}}
  const RU=r=>[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];
  // faces: bit 0 +x, 1 -x, 2 +y, 3 -y, 4 +z, 5 -z; uv: rect for face `fi` (rf), rect for the others (ro), else planar metres
  function wbox(B,x0,x1,y0,y1,z0,z1,hex,mask,fi,rf,ro){
   const F=[[1,0,0,[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]]],[-1,0,0,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]],
    [0,1,0,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]]],[0,-1,0,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]],
    [0,0,1,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]],[0,0,-1,[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]]]];
   for(let i=0;i<6;i++){if(!(mask&(1<<i)))continue;const[nx,ny,nz,v]=F[i];let uv;
    if(rf){uv=RU(i===fi?rf:(ro||rf))}else{const s=B.s;uv=v.map(p=>i===0?[-p[2]/s,p[1]/s]:i===1?[p[2]/s,p[1]/s]:i===4?[p[0]/s,p[1]/s]:i===5?[-p[0]/s,p[1]/s]:[p[0]/s,(i===2?-p[2]:p[2])/s])}
    quadW(B,v,nx,ny,nz,uv,hex)}}
  const bitOf=(x,z)=>x>.5?0:x<-.5?1:z>.5?4:5;
  // local box on face frame f: a along (viewer's right), y up, q outward; faces 'f'ront 'b'ack 'l'eft 'r'ight 't'op 'd'own
  function lb(B,f,a0,a1,y0,y1,q0,q1,hex,faces,rf,ro){if(a1-a0<1e-4||y1-y0<1e-4)return;
   const xa=f.ox+f.tx*a0+f.nx*q0,xb=f.ox+f.tx*a1+f.nx*q1,za=f.oz+f.tz*a0+f.nz*q0,zb=f.oz+f.tz*a1+f.nz*q1;let m=0;
   const fi=bitOf(f.nx,f.nz);for(const ch of faces)m|=1<<(ch==='f'?fi:ch==='b'?bitOf(-f.nx,-f.nz):ch==='r'?bitOf(f.tx,f.tz):ch==='l'?bitOf(-f.tx,-f.tz):ch==='t'?2:3);
   wbox(B,Math.min(xa,xb),Math.max(xa,xb),y0,y1,Math.min(za,zb),Math.max(za,zb),hex,m,fi,rf,ro)}
  const LW=(f,a,y,q)=>[f.ox+f.tx*a+f.nx*q,y,f.oz+f.tz*a+f.nz*q];
  function lq(B,f,pts,na,ny,nq,rf,hex){const l=Math.hypot(na,ny,nq)||1;quadW(B,pts.map(p=>LW(f,p[0],p[1],p[2])),(f.tx*na+f.nx*nq)/l,ny/l,(f.tz*na+f.nz*nq)/l,RU(rf),hex)}
  function cyl(B,cx,y0,y1,cz,rad,seg,hex){const P=PR(4);for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283,c0=Math.cos(a),s0=Math.sin(a),c1=Math.cos(b),s1=Math.sin(b),m=(a+b)/2;
    quadW(B,[[cx+c0*rad,y0,cz+s0*rad],[cx+c1*rad,y0,cz+s1*rad],[cx+c1*rad,y1,cz+s1*rad],[cx+c0*rad,y1,cz+s0*rad]].reverse(),Math.cos(m),0,Math.sin(m),RU(P),hex);
    quadW(B,[[cx,y1,cz],[cx,y1,cz],[cx+c1*rad,y1,cz+s1*rad],[cx+c0*rad,y1,cz+s0*rad]],0,1,0,RU(P),hex)}}
  function geoOf(B){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));g.computeBoundingSphere();return g}
  /* ---- 5. building facades ---- */
  const PREV=[3,2,0,1],NEXT=[2,3,1,0];
  function frames(b){const X0=b.x-b.w/2,X1=b.x+b.w/2,Z0=b.z-b.d/2,Z1=b.z+b.d/2;
   return[{ox:X0,oz:Z1,tx:1,tz:0,nx:0,nz:1,L:b.w},{ox:X1,oz:Z0,tx:-1,tz:0,nx:0,nz:-1,L:b.w},{ox:X1,oz:Z1,tx:0,tz:-1,nx:1,nz:0,L:b.d},{ox:X0,oz:Z0,tx:0,tz:1,nx:-1,nz:0,L:b.d}]}
  const faceIdx=(nx,nz)=>nz>.5?0:nz<-.5?1:nx>.5?2:3;
  const APT_C=[0xe8dcc4,0xd9c6a5,0xcfcfc8,0xf1efe8,0xe3cbc0,0xb8705a,0xcbd6c6,0xc3ccd4,0xd8b98e,0xa9b2b5,0xe9e1cf,0x9c6b56];
  function style(kind,r){
   if(kind==='tower')return{kind,bay:1.6,pier:.16,ww:1.44,sill:.4,wh:2.3,pd:.36,sd:.1,wb:'metal',sb:'stone',wc:pickC(r,[0x9aa4aa,0x6f7a80,0xb7bec2]),sc:pickC(r,[0x2c3a44,0x39444c]),fc:0x2b3338,gl:[12,16],par:1.2,band:0x8a949a};
   if(kind==='office')return{kind,bay:3,pier:.5,ww:2.5,sill:.85,wh:1.8,pd:D,sd:D,wb:'stone',sb:'stone',wc:pickC(r,[0xd8d4cc,0xbcb6ac,0xe6e2da,0xa9aca9]),sc:null,fc:pickC(r,[0x2b3338,0x6b6f70,0x3c4a52]),gl:[12,16],par:.9,band:null};
   const wc=pickC(r,APT_C);return{kind,bay:2.9+r()*.5,pier:.75+r()*.35,ww:2.2,sill:.95,wh:1.45+r()*.2,pd:D,sd:D,wb:'wall',sb:'wall',wc,sc:null,
    fc:pickC(r,[0xd9dcdc,0xb9bcbc,0x8c7a5c,0x55585a]),band:pickC(r,[0xf2f0ea,0xb9b2a6,0x8a5a48,wc]),gl:[0,12],par:1,deco:true}}
  function faceShell(K,f,S,r,o,aS,aE,h){
   const len=aE-aS,m=.45,nb=Math.max(1,Math.round((len-2*m)/S.bay)),bw=(len-2*m)/nb,ww=Math.max(.6,Math.min(bw-S.pier,S.ww)),pw=bw-ww,nf=Math.max(1,Math.round((h-UP)/3));
   const q0=o,q1=o+S.pd,W=K[S.wb],SB=K[S.sb],sc=S.sc??S.wc,arc=o>0;
   for(let k=0;k<=nb;k++){const c=aS+m+k*bw;lb(W,f,k===0?aS:c-pw/2,k===nb?aE+S.pd:c+pw/2,UP,h,q0,q1,S.wc,(k===0?'fr':'flr')+'d')}   // piers / fins (end one wraps the corner)
   const bal=S.deco&&nb>=3&&r()<.45?1+Math.floor(r()*(nb-2)):-1;
   for(let j=0;j<nf;j++){const y=UP+3*j,ys=y+S.sill,ye=Math.min(y+2.75,ys+S.wh);
    if(S.band!==null)lb(W,f,aS-S.pd,aE+S.pd+.06,y,y+.16,q1,q1+.06,S.band,'ftd');                   // floor line
    for(let k=0;k<nb;k++){const a0=aS+m+k*bw+pw/2,a1=a0+ww,ysN=j<nf-1?UP+3*(j+1)+S.sill:h;
     if(j===0)lb(SB,f,a0,a1,y,ys,q0,q0+S.sd,sc,'ftd');lb(SB,f,a0,a1,ye,ysN,q0,q0+S.sd,sc,j<nf-1?'ftd':'fd');  // spandrels: lintel + next sill in one block
     lb(K.glass,f,a0,a1,ys,ye,q0+.005,q0+.015,0xffffff,'f',GL(S.gl[0]+Math.floor(r()*(S.gl[1]-S.gl[0]))));
     if(S.kind!=='tower'){lb(K.prop,f,a0,a1,ys,ye,q0+.05,q0+.06,S.fc,'f',PR(6));                     // aluminium frame + sash (alpha-cut ring, 5 cm in front of the glass)
      lb(SB,f,a0-.07,a1+.07,ys-.06,ys,q0+S.sd,q0+S.sd+.08,S.band??sc,'ft')}                          // sill
     if(S.deco)deco(K,f,S,r,a0,a1,y,ys,ye,q0+S.sd,k===bal);
     else if(S.kind==='office'&&r()<.05){const ax=a0+.2;lb(K.prop,f,ax,ax+.8,y+.1,y+.64,q0+S.sd,q0+S.sd+.32,0xeeece6,'ftdlr',PR(0),PR(4))}}}
   lb(S.kind==='tower'?SB:W,f,aS,aE+S.pd,h,h+S.par,q0,q1,S.kind==='tower'?sc:S.wc,'ft'+(arc?'b':'')+'r')}   // parapet on the shell
  function deco(K,f,S,r,a0,a1,y,ys,ye,qf,bal){const P=K.prop,cx=(a0+a1)/2;
   if(bal){const b0=a0-.25,b1=a1+.25,qd=qf+1.05,wc=S.wc;                                             // balcony
    lb(K.wall,f,b0,b1,y-.04,y+.12,qf,qd,S.band??wc,'ftdlr');lb(K.wall,f,b0,b1,y+.12,y+.95,qd-.1,qd,wc,'ftblr');
    lb(K.wall,f,b0,b0+.1,y+.12,y+.95,qf,qd-.1,wc,'tlr');lb(K.wall,f,b1-.1,b1,y+.12,y+.95,qf,qd-.1,wc,'tlr');
    lb(P,f,b0,b1,y+.95,y+1.22,qd-.06,qd-.05,0x3a3d40,'f',PR(3));
    if(r()<.5)lb(P,f,cx-.4,cx+.4,y+.12,y+.66,qf+.05,qf+.37,0xf1efe9,'ftlr',PR(0),PR(4));
    else if(r()<.7)lb(P,f,a1-.55,a1-.15,y+.12,y+.58,qd-.5,qd-.14,0x4d7a3f,'ftlr',PR(4));
    return}
   const g=r()<.42;
   if(g)lb(P,f,a0-.05,a1+.05,ys-.07,ye+.06,qf,qf+.38,pickC(r,[0xf2f2ee,0x2f4f3f,0x6b4a35,0xb8bcc0,0x3a3d40,0xf2f2ee]),'ftdlr',PR(1));   // 鐵窗 iron cage
   if(r()<(g?.5:.22)){const q2=qf+(g?.38:0)+.55,yy=ye+(g?.09:.18),c=pickC(r,[0x5f8fb3,0x6aa38a,0xd8d6cc,0x9fc4d8,0xb36a4a]); // 雨遮 rain canopy
    lq(P,f,[[a0-.15,yy-.26,q2],[a1+.15,yy-.26,q2],[a1+.15,yy,qf],[a0-.15,yy,qf]],0,q2-qf,.26,PR(2),c)}
   if(r()<(g?.25:.32)){const ax=r()<.5?a0+.12:a1-.92;lb(P,f,ax,ax+.8,y+.12,y+.66,qf,qf+.32,0xf1efe9,'ftdlr',PR(0),PR(4));lb(K.metal,f,ax+.06,ax+.74,y+.07,y+.12,qf,qf+.3,0x55585a,'fd')}}
  function arcade(K,f,S,op,on,h,cc){const L2=f.L+on,P=K.prop,wc=S.band??S.wc;
   lb(P,f,0,L2,UP-.03,UP,0,A,0xe6e2da,'d',PR(4));                       // soffit
   lb(K.stone,f,0,L2,h-.03,h,0,A,0x8d8984,'t');                         // roof over the overhang
   lb(K.stone,f,0,L2,0,.024,0,A,0xc9c1b4,'t');                          // arcade floor (road level, like the front yards)
   const xs=[];if(!op)xs.push(.28);const n=Math.max(1,Math.round(L2/5));for(let i=1;i<n;i++)xs.push(L2*i/n);xs.push(L2-.28);
   for(const c of xs){lb(K.wall,f,c-.28,c+.28,0,UP-.03,A-.48,A+.08,wc,'flrb');cc.push(wAABB(f,c-.28,c+.28,A-.48,A+.08,0,UP-.03))}
   cc.push(wAABB(f,0,L2,0,A+D,UP,h))}
  function wAABB(f,a0,a1,q0,q1,y0,y1){const[xa,,za]=LW(f,a0,0,q0),[xb,,zb]=LW(f,a1,0,q1);return{x0:Math.min(xa,xb),x1:Math.max(xa,xb),z0:Math.min(za,zb),z1:Math.max(za,zb),y0,y1}}
  function roof(K,b,S,r){if(S.kind!=='apt')return;const X0=b.x-b.w/2,X1=b.x+b.w/2,Z0=b.z-b.d/2,Z1=b.z+b.d/2,h=b.h,P=K.prop,left=r()<.5;
   if(r()<.62){const w=Math.min(b.w-2,Math.max(4,b.w*(.42+r()*.25))),x0=left?X0+.7:X1-.7-w,x1=x0+w,z0=Z0+.7,z1=Z1-.7,hh=2.5,rh=.7,c=pickC(r,[0x5f8fb3,0x6aa38a,0xc9c9c2,0x9b6a4a,0x7d8c96]);
    const cr=PR(2);wbox(P,x0,x1,h,h+hh,z0,z1,c,1|2|16|32,4,cr,cr);                                   // 頂樓加蓋 sheet-metal room
    quadW(P,[[x0-.2,h+hh,z1+.2],[x1+.2,h+hh,z1+.2],[x1+.2,h+hh+rh,z0-.2],[x0-.2,h+hh+rh,z0-.2]],0,.98,.2,RU(cr),c);
    for(const[x,s]of[[x0,-1],[x1,1]])quadW(P,s<0?[[x,h+hh,z1],[x,h+hh,z1],[x,h+hh+rh*.95,z0],[x,h+hh,z0]]:[[x,h+hh,z0],[x,h+hh+rh*.95,z0],[x,h+hh,z1],[x,h+hh,z1]],s,0,0,RU(cr),c)}
   if(r()<.7){const tx=left?X1-1.6:X0+1.6,tz=r()<.5?Z0+1.6:Z1-1.6;wbox(K.metal,tx-.5,tx+.5,h,h+.55,tz-.5,tz+.5,0x6b6f72,1|2|4|16|32);cyl(K.metal,tx,h+.55,h+1.85,tz,.62,8,0xc9cdd0)}} // water tank
  function signBoards(K,b,F){for(const s of b.tpe.signs)lb(K.sign,F[s.face],s.a0,s.a1,3.08,4.02,.05,.27,0xffffff,'ftdlr',SG(s.cell),DARK)}
  function genBuilding(b,K,cc){const t=b.tpe,r=seed(Math.round(b.x*31+b.z*17)+t.salt),S=style(t.kind,r),F=frames(b),o=[0,1,2,3].map(i=>t.arc.includes(i)?A:0);
   for(let i=0;i<4;i++)faceShell(K,F[i],S,r,o[i],-o[PREV[i]],F[i].L+o[NEXT[i]],b.h);
   for(let i=0;i<4;i++)if(o[i])arcade(K,F[i],S,o[PREV[i]],o[NEXT[i]],b.h,cc);
   roof(K,b,S,r);signBoards(K,b,F)}
  /* ---- 6. names on the ground-floor shop fronts / vertical signs ---- */
  for(const F of SF){F.k='zh';F.n='';F.zh='';F.star=0;F.glow=0;F.bg='#8c8780';F.edge='rgba(60,60,60,.6)'}   // painted atlas: fronts only, no names
  drawShops();
  const cellOf=b=>CELLS.find(k=>Math.abs(b.x-k.cx)<43&&Math.abs(b.z-k.cz)<43);
  function prio(b,fi){const k=cellOf(b);if(!k)return 3;const F=frames(b)[fi],px=F.nx?F.ox:0,pz=F.nz?F.oz:0,d=F.nx?42-(px-k.cx)*F.nx:42-(pz-k.cz)*F.nz;return d<10?0:k.type==='home'?1:2}
  const stat={signs:0,vsigns:0,names:[]};
  function assignSigns(){resetNames();const sg=sgC.getContext('2d');sg.fillStyle='#2a2b2d';sg.fillRect(0,0,2048,2048);const list=[];
   for(const b of blds){b.tpe.signs=[];if(!b.shopFronts||!b.shopBand)continue;const st=faceToStreet(b),mf=faceIdx(st[0],st[1]);
    for(const fr of b.shopFronts){const len=fr.t1-fr.t0;fr.name='';if(len<2.4)continue;const Lb=(fr.face<2?b.w:b.d)+.1;
     if(fr.face===mf){const ew=Math.min(8,(Lb-.1)*.4)+2.2;if(fr.t0<Lb/2+ew/2&&fr.t1>Lb/2-ew/2)continue}            // main entrance stays clear
     list.push({b,fr,p:prio(b,fr.face)})}}
   list.sort((x,y)=>x.p-y.p);let ci=0;
   for(const e of list){if(ci>=SCAP)break;const r=seed(Math.round(e.b.x*7+e.b.z*11)+e.fr.face*131+Math.round(e.fr.t0*10)),F=SF[e.fr.front],n=nameFor(pickC(r,BYIN[F.in]||['fashion']),r);if(!n)continue;
    drawSign(sg,(ci%8)*SW,Math.floor(ci/8)*SH,SW,SH,n);e.b.tpe.signs.push({face:e.fr.face,a0:e.fr.t0+.25,a1:e.fr.t1-.35,cell:ci});e.fr.name=n.t;stat.names.push(n.t);ci++}
   sgT.needsUpdate=true;stat.signs=ci}
  function vsigns(){if(!VSG.im)return;const g=vC.getContext('2d');g.fillStyle='#222';g.fillRect(0,0,1024,1024);
   const L=VSG.list.map((s,i)=>{const nx=Math.round(Math.sin(s.ry)),nz=Math.round(Math.cos(s.ry)),fi=faceIdx(nx,nz);return{s,i,nx,nz,fi,p:prio(s.b,fi)}}).sort((a,b)=>a.p-b.p||a.i-b.i);
   stat.vsIn=L.length;const keep=[];for(const e of L){if(keep.length>=VCAP)break;const r=seed(Math.round(e.s.x*13+e.s.z*7+e.s.y*3)),n=nameFor(pickC(r,VCATS),r);if(!n)continue;
    const sh=(e.s.b.tpe.arc.includes(e.fi)?A:0)+.12;e.s.x+=e.nx*sh;e.s.z+=e.nz*sh;e.s.cell=keep.length;drawV(g,keep.length,n);stat.names.push(n.t);keep.push(e.s)}
   vT.needsUpdate=true;scene.remove(VSG.im);VSG.im.geometry.dispose();VSG.im=null;VSG.list.length=0;VSG.list.push(...keep);stat.vsigns=keep.length;if(!keep.length)return;
   const geo=vsGeo.clone(),aOff=new Float32Array(keep.length*2);keep.forEach((s,i)=>{aOff[i*2]=(s.cell%16)/16;aOff[i*2+1]=1-(Math.floor(s.cell/16)+1)/4});geo.setAttribute('aOff',new T.InstancedBufferAttribute(aOff,2));
   const im=new T.InstancedMesh(geo,vMat,keep.length);im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;const o=new T.Object3D();
   keep.forEach((s,i)=>{o.position.set(s.x,s.y,s.z);o.rotation.set(0,s.ry,0);o.updateMatrix();im.setMatrixAt(i,o.matrix);s.m=o.matrix.clone();s.on=true});im.instanceMatrix.needsUpdate=true;scene.add(im);VSG.im=im}
  function awnings(){if(!awnIM)return;const keep=AWN.filter(a=>{const t=a.b.tpe;if(!t||!t.arc.length)return true;return!t.arc.includes(faceIdx(Math.round(Math.sin(a.ry)),Math.round(Math.cos(a.ry))))});
   if(keep.length===AWN.length)return;AWN.length=0;AWN.push(...keep);scene.remove(awnIM);awnIM=null;if(!AWN.length)return;
   const im=new T.InstancedMesh(awnGeo,awnMat,AWN.length),c=new T.Color();im.castShadow=true;im.receiveShadow=true;
   AWN.forEach((a,i)=>{im.setMatrixAt(i,a.m);im.setColorAt(i,c.setHex(a.c));a.on=true});im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;scene.add(im);awnIM=im}
  /* ---- 7. scooter rows (機車停車格) on the corner-block sidewalks, one instanced mesh + painted bays ---- */
  const scoGeo=(()=>{const parts=[],P=(w,h,d,x,y,z,c)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);const n=g.attributes.position.count,a=new Float32Array(n*3);_c.set(c).convertSRGBToLinear();for(let i=0;i<n;i++){a[i*3]=_c.r;a[i*3+1]=_c.g;a[i*3+2]=_c.b}g.setAttribute('color',new T.BufferAttribute(a,3));parts.push(g)};
   P(.3,.1,.95,0,.3,0,0xffffff);P(.34,.42,.62,0,.55,-.28,0xffffff);P(.36,.55,.14,0,.62,.46,0xffffff);P(.3,.1,.62,0,.81,-.28,0x1c1c1e);P(.62,.05,.05,0,1.02,.5,0x2a2a2c);P(.08,.4,.08,0,.84,.5,0x2a2a2c);
   for(const z of[-.55,.58]){const w=new T.CylinderGeometry(.2,.2,.1,6,1,true);w.rotateZ(Math.PI/2);w.translate(0,.2,z);const n=w.attributes.position.count,a=new Float32Array(n*3).fill(.02);w.setAttribute('color',new T.BufferAttribute(a,3));parts.push(w)}
   return T.BufferGeometryUtils.mergeBufferGeometries(parts.map(g=>g.toNonIndexed()))})();
  const scoMat=std(0xffffff,.45,.2,{vertexColors:true}),bayMat=std(0xe9e8e1,.7,0,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  let scoIM=null,bayIM=null;const SCO=[];
  function scooters(){for(const m of[scoIM,bayIM])if(m){scene.remove(m);m.geometry.dispose()}scoIM=bayIM=null;SCO.length=0;const bays=[];
   const busy=(x,z)=>lamps.some(l=>Math.hypot(l.g.position.x-x,l.g.position.z-z)<1.6)||cols.some(c=>c.kind==='prop'&&!c.curb&&x>c.x0-1.2&&x<c.x1+1.2&&z>c.z0-1.2&&z<c.z1+1.2);
   const pal=[0xf2f2ee,0x2a2c30,0xb3261e,0x3f6fb0,0x8fb8a8,0xe8d9b0,0x9aa0a6];
   for(const k of CELLS){if(k.type!=='home')continue;const r=seed(Math.round(k.cx*3+k.cz*7+919));
    for(const[nx,nz]of[[1,0],[-1,0],[0,1],[0,-1]]){let run=0;
     for(let t=-31;t<=31;t+=.85){if(r()<.3){run=0;t+=1.7;continue}const q=41.3,x=k.cx+(nx?nx*q:t),z=k.cz+(nz?nz*q:t);
      if(busy(x,z)||r()<.05){run=0;continue}if(run===0&&r()<.35){t+=2.5;continue}
      run++;if(run>9){run=0;t+=1.6;continue}
      if(r()<.6)SCO.push({x:x+(r()-.5)*.1,z:z+(r()-.5)*.1,ry:Math.atan2(-nx,-nz)+(r()-.5)*.18+(r()<.5?Math.PI:0),c:pickC(r,pal)});
      bays.push([x,z,nx])}}}
   if(!SCO.length)return;
   const o=new T.Object3D(),c=new T.Color();scoIM=new T.InstancedMesh(scoGeo,scoMat,SCO.length);scoIM.castShadow=true;scoIM.receiveShadow=true;
   SCO.forEach((s,i)=>{o.position.set(s.x,STREETS.KH,s.z);o.rotation.set(0,s.ry,0);o.updateMatrix();scoIM.setMatrixAt(i,o.matrix);scoIM.setColorAt(i,c.setHex(s.c))});
   scoIM.instanceMatrix.needsUpdate=true;scoIM.instanceColor.needsUpdate=true;scene.add(scoIM);
   const pg=new T.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);bayIM=new T.InstancedMesh(pg,bayMat,bays.length*2);bayIM.receiveShadow=true;let bi=0;
   for(const[x,z,nx]of bays){for(const s of[-.425,.425]){o.position.set(x+(nx?0:s),STREETS.KH+.006,z+(nx?s:0));o.rotation.set(0,0,0);o.scale.set(nx?1.9:.07,1,nx?.07:1.9);o.updateMatrix();bayIM.setMatrixAt(bi++,o.matrix)}}
   bayIM.instanceMatrix.needsUpdate=true;scene.add(bayIM);
   // colliders: one low box per run of neighbouring scooters
   const runs=[];for(const s of SCO){const R=runs.find(R=>Math.abs(R.x1-s.x)<1.1&&Math.abs(R.z1-s.z)<1.1&&R.ax===(Math.abs(Math.sin(s.ry))>.5));if(R){R.x1=s.x;R.z1=s.z;R.n++}else runs.push({x0:s.x,z0:s.z,x1:s.x,z1:s.z,n:1,ax:Math.abs(Math.sin(s.ry))>.5})}
   for(const R of runs){const hx=R.ax?.95:.25,hz=R.ax?.25:.95;addCol({x0:Math.min(R.x0,R.x1)-hx,x1:Math.max(R.x0,R.x1)+hx,z0:Math.min(R.z0,R.z1)-hz,z1:Math.max(R.z0,R.z1)+hz,y0:0,y1:1.05+STREETS.KH,kind:'prop'})}}
  /* ---- 8. build / LOD / building state ---- */
  const MATS=M;let CL=[],shQ=null;
  const kindOf=b=>{if(b.tpe&&b.tpe.kind)return b.tpe.kind;const r=seed(Math.round(b.x*13+b.z*29+606));return b.h>30?'tower':(r()<.42?'apt':'office')};
  function meshes(K,shadow=true){const out=[];for(const k in K){if(!K[k].p.length)continue;const m=new T.Mesh(geoOf(K[k]),MATS[k]);m.castShadow=shadow&&(k==='wall'||k==='prop');m.receiveShadow=k!=='glass';m.userData.tpeK=k;out.push(m)}return out}
  function build(){for(const C of CL)for(const m of C.ms){scene.remove(m);m.geometry.dispose()}CL=[];stat.names=[];
   for(const b of blds){const t=b.tpe=b.tpe||{};t.kind=kindOf(b);t.arc=t.arc||[];t.salt=t.salt||7;t.own=null;t.hid=false;t.on=undefined;t.cols=[]}
   assignSigns();vsigns();awnings();
   const byC=new Map();
   for(const b of blds){const key=Math.round(b.x/100)+'_'+Math.round(b.z/100);let C=byC.get(key);if(!C){C={key,cx:Math.round(b.x/100)*100,cz:Math.round(b.z/100)*100,K:mkK(),ms:[],vis:true};byC.set(key,C)}
    const st={};for(const k in C.K)st[k]=C.K[k].p.length/3;const cc=[];genBuilding(b,C.K,cc);
    b.tpe.rng={};for(const k in C.K)b.tpe.rng[k]=[st[k],C.K[k].p.length/3];b.tpe.cell=C;b.tpe.cols=cc.map(c=>addCol({...c,kind:'bld',ref:b}))}
   let tris=0;for(const C of byC.values()){C.ms=meshes(C.K);for(const m of C.ms){m.matrixAutoUpdate=false;m.updateMatrix();scene.add(m);tris+=m.geometry.attributes.position.count/3}C.K=null;CL.push(C)}
   stat.byK={};for(const C of CL)for(const m of C.ms){const k=m.userData.tpeK;stat.byK[k]=(stat.byK[k]||0)+Math.round(m.geometry.attributes.position.count/3)}
   shQ=null;scooters();stat.tris=Math.round(tris);stat.cells=CL.length;stat.meshes=CL.reduce((s,C)=>s+C.ms.length,0);stat.scooters=SCO.length;flowDirty=true}
  function hideB(b){const t=b.tpe;for(const m of t.cell.ms){const r=t.rng[m.userData.tpeK];if(!r||r[1]<=r[0])continue;const P=m.geometry.attributes.position;for(let i=r[0];i<r[1];i++)P.setXYZ(i,0,-60,0);P.needsUpdate=true}}
  function ownCopy(b){const K=mkK();OFF.set(b.x,b.h/2,b.z);try{genBuilding(b,K,[])}finally{OFF.set(0,0,0)}const g=new T.Group();for(const m of meshes(K,true))g.add(m);b.m.add(g);b.tpe.own=g}
  function tick(){const cp=cam.position,RR=q==='high'?105:q==='low'?32:66;
   for(const C of CL){const v=Math.max(Math.abs(cp.x-C.cx),Math.abs(cp.z-C.cz))-42<RR;if(v!==C.vis){C.vis=v;for(const m of C.ms)m.visible=v}}
   if(shQ!==q){shQ=q;for(const C of CL)for(const m of C.ms)m.castShadow=q==='high'&&(m.userData.tpeK==='wall'||m.userData.tpeK==='prop')}   // facade relief casts shadows on high only
   let dirty=false;
   for(const b of blds){const t=b.tpe;if(!t||!t.rng)continue;const gone=b.dead||b.frame;
    if(b.falling&&!t.hid){hideB(b);t.hid=true;ownCopy(b)}
    if(gone&&!t.hid){hideB(b);t.hid=true}
    if(gone&&t.own&&b.frame){b.m.remove(t.own);t.own.traverse(o=>{if(o.geometry)o.geometry.dispose()});t.own=null}
    if(t.on!==!gone){t.on=!gone;for(const c of t.cols)c.off=gone;dirty=true}
    if(b.artTrim&&t.cell.vis)b.artTrim.visible=false}
   if(dirty)flowDirty=true}
  const prevBC=buildCity;buildCity=function(){prevBC();build()};
  const prevUpd=update;update=function(now){prevUpd(now);tick()};
  // facade front plane (metres outside the box face) for other layers that put decals / damage on a face 0..3 (+z,-z,+x,-x)
  const frontOf=(b,face)=>((b.tpe&&b.tpe.arc&&b.tpe.arc.includes(face))?A:0)+(b.tpe&&b.tpe.kind==='tower'?.36:D);
  return{stat,frontOf,cells:()=>CL,names:()=>stat.names.slice(),dbg:()=>({vsg:!!VSG.im,vl:VSG.list.length,awn:AWN.length})};
 })();
 window.urbanTPE=TPE;
 /* ---------- P1.6 TPE — END ---------- */
 /* ---------- ambient activities, part 2 (art): procedural poses, small props, scenario points from the built city ---------- */
 const ambMat=std(0xffffff,.72,0,{vertexColors:true});
 const vcol=(geo,hex)=>{const c=new T.Color(hex),n=geo.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}geo.setAttribute('color',new T.BufferAttribute(a,3));return geo};
 const vpart=(geo,hex,x,y,z,rx=0)=>{if(rx)geo.rotateX(rx);geo.translate(x,y,z);return vcol(geo,hex)};
 const vmerge=a=>T.BufferGeometryUtils.mergeBufferGeometries(a);
 // props attached to people are in the person's local units (people are scaled 1.35)
 const AG={phone:vmerge([vpart(new T.BoxGeometry(.05,.1,.008),0x1b1e22,0,-.05,0),vpart(new T.BoxGeometry(.043,.085,.002),0x7fa6c8,0,-.05,.005)]),
  bags:[0xc9a46a,0xe9e5dc,0x9a3434].map(c=>vmerge([vpart(new T.BoxGeometry(.17,.21,.075),c,0,-.16,0),vpart(new T.BoxGeometry(.11,.05,.01),0x3a3028,0,-.035,0)])),
  broom:vmerge([vpart(new T.CylinderGeometry(.012,.012,.95,5),0x8a6a42,0,-.475,0),vpart(new T.BoxGeometry(.24,.05,.07),0x3b3b3b,0,-.96,0),vpart(new T.BoxGeometry(.26,.08,.05),0xb39652,0,-1.02,0)]),
  // vendor cart, world metres (one merged mesh)
  cart:vmerge([vpart(new T.BoxGeometry(1.4,.72,.72),0x9a3a2a,0,.62,0),vpart(new T.BoxGeometry(1.5,.05,.82),0xd8d2c6,0,1.0,0),vpart(new T.BoxGeometry(1.0,.32,.5),0xb9d3dc,.1,1.18,0),
   vpart(new T.BoxGeometry(.6,.12,.36),0xe0a040,.1,1.08,0),...[-1,1].flatMap(s=>[vpart(new T.CylinderGeometry(.21,.21,.07,10),0x2a2a2a,-.35,.21,s*.37,Math.PI/2),vpart(new T.CylinderGeometry(.21,.21,.07,10),0x2a2a2a,.42,.21,s*.37,Math.PI/2)]),
   vpart(new T.BoxGeometry(.05,.05,.8),0x555555,-.82,.98,0),vpart(new T.CylinderGeometry(.022,.022,1.55,6),0x666666,.55,1.78,0),vpart(new T.ConeGeometry(1.05,.38,8),0xe8b33a,.55,2.6,0),vpart(new T.ConeGeometry(.6,.25,8),0xf4efe2,.55,2.73,0)])};
 /* pose targets: 0 root y,1 root z,2-4 spine x/y/z,5-6 neck x/y,7-8 hips L/R,9-10 knees,11-12 shoulders x,13-14 shoulders z,15-16 elbows,17 root roll */
 const PT=new Float32Array(18);
 function civPose(c,a,dt){const P=PT,st=c.st,mv=c.mv||0,R1=a.joints[1].e;a.tt+=dt;const t=a.tt,sd=a.seed;
  let pose=st==='walk'?c.pose:st==='call'?'call':null;
  P.fill(0);P[13]=-.06;P[14]=.06;P[15]=P[16]=-.12;P[9]=P[10]=.04;P[17]=Math.sin(t*.6+sd)*.022;P[6]=.32*Math.sin(t*.27+sd)+.18*Math.sin(t*.71+sd*2);
  const moving=mv>.25&&pose!=='sweep'&&(st==='walk'||st==='panic'||st==='rescued'||st==='coerced');
  if(moving){const run=st!=='walk',jog=c.role==='jog'&&st==='walk'&&!c.act,bags=c.role==='bags'&&st==='walk';
   const A=run?.83:jog?.7:bags?.38:.45,rate=run?12:jog?11*mv/3.2:6*mv/1.4;a.phase+=dt*rate;const sw=Math.sin(a.phase),cw=Math.cos(a.phase);
   P[7]=sw*A;P[8]=-sw*A;P[11]=-sw*A*(bags?.25:1);P[12]=sw*A*(bags?.25:1);
   P[9]=.05+A*1.25*Math.max(0,-cw);P[10]=.05+A*1.25*Math.max(0,cw);
   const el=run||jog?-1.3:bags?-.08:-.18;P[15]=el-(run||jog?0:.12*Math.max(0,-sw));P[16]=el-(run||jog?0:.12*Math.max(0,sw));
   P[2]=run?.16:jog?.1:.03;P[6]*=.4;P[17]=0;}
  else switch(pose){
   case 'sit':case 'sitphone':case 'type':P[0]=-.3;P[7]=P[8]=-1.45;P[9]=P[10]=1.45;P[2]=-.04;P[11]=P[12]=-.25;P[15]=P[16]=-.95;P[13]=.02;P[14]=-.02;P[17]=0;
    if(pose==='sitphone'){P[12]=-.6;P[16]=-1.45;P[14]=-.1;P[11]=-.35;P[15]=-1.2;P[13]=.2;P[5]=.45;P[6]*=.2}
    if(pose==='type'){P[2]=.16;P[11]=P[12]=-.72;P[15]=-.85+.07*Math.sin(t*13);P[16]=-.85+.07*Math.sin(t*14+1.7);P[5]=.16;P[6]=.25*Math.sin(t*.35+sd)}break;
   case 'sitground':case 'sitphone_g':P[0]=-.56;P[7]=P[8]=-1.5;P[9]=.15;P[10]=.5;P[2]=-.3;P[11]=P[12]=.55;P[15]=P[16]=-.1;P[13]=-.15;P[14]=.15;P[17]=0;P[5]=-.05;
    if(pose==='sitphone_g'){P[2]=.05;P[11]=-.3;P[12]=-.6;P[15]=-1.2;P[16]=-1.45;P[13]=.2;P[14]=-.1;P[5]=.45}break;
   case 'phone':P[12]=-.5;P[14]=-.12;P[16]=-1.5;P[11]=-.3;P[13]=.25;P[15]=-1.3;P[5]=.45;P[6]*=.25;break;
   case 'call':P[12]=-.25;P[14]=.35;P[16]=-2.4;P[5]=.05;P[6]*=.5;P[17]=0;break;
   case 'chat':{const talk=Math.sin(t*.45+sd*3)>.15;
    if(talk){P[12]=-.45-.25*(1+Math.sin(t*3.1));P[16]=-1-.35*Math.sin(t*4.3);P[11]=-.3-.2*Math.sin(t*2.3+1);P[15]=-.8;P[5]=.07*Math.sin(t*2.6)}
    else{P[11]=P[12]=-.18;P[13]=.22;P[14]=-.22;P[15]=P[16]=-.7;P[5]=.06+.05*Math.sin(t*1.9)}
    const ac=c.act;if(ac&&ac.g){if(t>ac.mT){ac.mT=t+rnd(2,4);ac.mY=0;const sp=ac.g.spots,o=sp[(Math.random()*sp.length)|0].occ;
      if(o&&o!==c){const q=o.g.position,p=c.g.position;let d=Math.atan2(q.x-p.x,q.z-p.z)-c.g.rotation.y;d=((d%6.2832)+9.4248)%6.2832-3.1416;ac.mY=clamp(d,-.8,.8)}}P[6]=ac.mY+.06*Math.sin(t*.9)}
    break}
   case 'browse':if(sd>3.5){P[12]=-.4;P[14]=-.25;P[16]=-2.1;P[11]=.3;P[13]=.12;P[15]=-.5}else{P[11]=P[12]=.35;P[13]=.15;P[14]=-.15;P[15]=P[16]=-.5}P[5]=.12;P[6]=.3*Math.sin(t*.4+sd);break;
   case 'wait':{P[11]=P[12]=-.45;P[13]=.5;P[14]=-.5;P[15]=P[16]=-1.65;const s=c.act&&c.act.s,look=s?s.look:1,ph=(t+sd*3)%7;P[6]=ph<2.2?look*Math.min(1,ph*2,(2.2-ph)*2):.15*Math.sin(t*.5);P[17]=Math.sin(t*.4+sd)*.04;break}
   case 'kerb':P[6]=1*Math.sin(t*.9+sd);P[5]=.04;break;
   case 'lift':P[11]=P[12]=-.2;P[13]=.3;P[14]=-.3;P[15]=P[16]=-.75;P[5]=-.28;P[6]*=.25;break;
   case 'standtype':case 'recept':P[2]=.08;P[11]=P[12]=-.55;P[15]=-.95+.06*Math.sin(t*12);P[16]=-.95+.06*Math.sin(t*13+1);P[5]=Math.sin(t*.3+sd)>.7?-.05:.3;P[6]*=.4;break;
   case 'vendor':P[2]=.08;P[11]=P[12]=-.55;P[15]=P[16]=-.6;if((t+sd)%9<1.6){P[12]=-2.6;P[14]=.35;P[16]=-.4+.3*Math.sin(t*9)}P[6]=.4*Math.sin(t*.5+sd);break;
   case 'sweep':P[2]=.22;P[3]=.35*Math.sin(t*2.4);P[12]=-.55;P[14]=-.2;P[16]=-.5;P[11]=-.85;P[13]=.3;P[15]=-.7;P[5]=.15;P[6]=0;
    if(mv>.1){a.phase+=dt*2.2;const sw=Math.sin(a.phase);P[7]=sw*.2;P[8]=-sw*.2;P[9]=.05+.25*Math.max(0,-Math.cos(a.phase));P[10]=.05+.25*Math.max(0,Math.cos(a.phase))}break;
   case 'stretch':{const q=Math.floor((t+sd)/4)%3;
    if(q===0){P[11]=P[12]=-2.95;P[13]=-.15;P[14]=.15;P[15]=P[16]=-.1;P[2]=-.08+.05*Math.sin(t*2)}
    else if(q===1){P[4]=.28*Math.sin(t*.8);P[12]=-2.9;P[14]=.2;P[11]=-.1}
    else{P[9]=2.0;P[7]=.25;P[11]=.45;P[15]=-.3;P[13]=-.1;P[17]=.03}P[6]=0;break}
  }
  const k=Math.min(1,dt*(moving||st!=='walk'?30:7)),C=a.cur;for(let i=0;i<18;i++)C[i]+=(P[i]-C[i])*k;
  a.v.position.y=C[0];a.v.position.z=C[1];a.v.rotation.z=C[17];a.sp.rotation.set(C[2],C[3],C[4]);a.nk.rotation.set(C[5],C[6],0);
  const L=a.joints[0],R=a.joints[1];L.l.rotation.x=C[7];R.l.rotation.x=C[8];L.k.rotation.x=C[9];R.k.rotation.x=C[10];
  L.a.rotation.x=C[11];R.a.rotation.x=C[12];L.a.rotation.z=C[13];R.a.rotation.z=C[14];L.e.rotation.x=C[15];R.e.rotation.x=C[16];
  // props (created on first use; hidden in any alarm state and with the far body)
  const calm=st==='walk',phone=(calm&&(pose==='phone'||pose==='sitphone'||pose==='sitphone_g'))||st==='call';
  if(phone&&!a.ph){a.ph=new T.Mesh(AG.phone,ambMat);a.ph.position.set(0,-.13,.035);a.ph.rotation.x=-.5;R1.add(a.ph)}
  if(a.ph)a.ph.visible=phone;
  if(c.role==='bags'&&!a.bags){a.bags=[0,1].map(j=>{const g=new T.Group();g.position.y=-.14;a.joints[j].e.add(g);g.add(new T.Mesh(AG.bags[(j+(a.seed|0))%3],ambMat));return g})}
  if(a.bags)for(let j=0;j<2;j++){const g=a.bags[j];g.visible=calm;g.rotation.x=-(C[11+j]+C[15+j])}
  if(c.role==='sweep'&&!a.broom){a.broom=new T.Mesh(AG.broom,ambMat);a.broom.position.set(.05,.08,.3);a.broom.rotation.x=-.5;a.sp.add(a.broom)}
  if(a.broom)a.broom.visible=calm;
 }
 /* scenario points, rebuilt at round start (and when late models arrive); everything is derived from objects that exist */
 const fm=o=>{if(o.isMesh)return o;for(const ch of o.children){const r=fm(ch);if(r)return r}return null};
 const V3=new T.Vector3(),V4=new T.Vector3();
 let benchInfo=null;
 function measureBench(){if(benchInfo||!benchTemplate)return benchInfo;benchTemplate.updateMatrixWorld(true);
  const B=new T.Box3().setFromObject(benchTemplate),sz=B.getSize(new T.Vector3()),ce=B.getCenter(new T.Vector3()),longX=sz.x>=sz.z;let sum=0,n=0;
  benchTemplate.traverse(m=>{if(!m.isMesh)return;const P=m.geometry.attributes.position;for(let i=0;i<P.count;i+=2){V3.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld);if(V3.y>B.min.y+sz.y*.78){sum+=longX?V3.z-ce.z:V3.x-ce.x;n++}}});
  benchInfo={longX,back:Math.sign(sum)||1,depth:longX?sz.z:sz.x,len:longX?sz.x:sz.z,cx:ce.x,cz:ce.z};return benchInfo}
 function ambFree(x,z,r){for(const c of cols){if(c.off||c.ramp||c.y1<=.6||c.y0>=1.5)continue;if(x>c.x0-r&&x<c.x1+r&&z>c.z0-r&&z<c.z1+r)return false}
  for(const k of cores)if(inFoot(k,x,z,r))return false;return Math.abs(x)<145&&Math.abs(z)<145}
 const yawOf=(x,z)=>Math.atan2(x,z);
 AMB.sigf=()=>groundArt.children.length+'|'+placed.length+'|'+blds.length+'|'+(benchTemplate?1:0)+'|'+(tpl.busstop?1:0)+'|'+cores.map(k=>k.atr?1:0).join('');
 AMB.build=function(){
  const R=seed(4242);
  // benches (any clone of the bench model, wherever it was placed) -> 2 seats
  const bi=measureBench(),bkey=benchTemplate&&fm(benchTemplate)?.geometry;
  if(bi&&bkey){const seen=new Set();for(const root of[groundArt,scene])for(const o of root.children){if(seen.has(o)||o===groundArt||o.isMesh)continue;const m=fm(o);if(!m||m.geometry!==bkey)continue;seen.add(o);o.updateMatrixWorld(true);
    const back=bi.back,sh=back*(bi.depth/2-.24),fx=bi.longX?0:-back,fz=bi.longX?-back:0;V4.set(fx,0,fz).transformDirection(o.matrixWorld);const f=yawOf(V4.x,V4.z);
    V3.set(bi.cx+(bi.longX?0:sh),0,bi.cz+(bi.longX?sh:0)).applyMatrix4(o.matrixWorld);const g=ambGrp('bench',V3.x,V3.z);
    for(const u of[-1,1]){const al=u*Math.min(.42,bi.len*.24);V3.set(bi.cx+(bi.longX?al:sh),0,bi.cz+(bi.longX?sh:al)).applyMatrix4(o.matrixWorld);
     ambSpot(g,V3.x,V3.z,f,'sit',{ax:V3.x+V4.x*.8,az:V3.z+V4.z*.8})}}}
  // bus stops: wait in front of the shelter (road side), one seat inside
  const bk=tpl.busstop&&fm(tpl.busstop)?.geometry;
  if(bk)for(const o of placed){if(!o.parent||!o.userData.street||fm(o)?.geometry!==bk)continue;const B=new T.Box3().setFromObject(o),cx=(B.min.x+B.max.x)/2,cz=(B.min.z+B.max.z)/2;
   let nx=0,nz=0,bd=1e9;for(const r of ROADS){if(Math.abs(cx-r)<bd){bd=Math.abs(cx-r);nx=Math.sign(r-cx);nz=0}if(Math.abs(cz-r)<bd){bd=Math.abs(cz-r);nz=Math.sign(r-cz);nx=0}}
   const fr=nx?(nx>0?B.max.x:B.min.x)+nx*.5:cx,fz=nz?(nz>0?B.max.z:B.min.z)+nz*.5:cz,len=nx?B.max.z-B.min.z:B.max.x-B.min.x,f=yawOf(nx,nz),g=ambGrp('bus',fr,fz);
   for(const u of[-.32,.05,.36]){const x=nx?fr:cx+u*len,z=nx?cz+u*len:fz;ambSpot(g,x,z,f+rnd(-.25,.25),'wait',{look:(u<0?1:-1)*1.25})}
   const dep=nx?B.max.x-B.min.x:B.max.z-B.min.z;ambSpot(g,cx-nx*dep*.12,cz-nz*dep*.12,f,'sit',{ax:fr,az:fz})}
  // shop fronts (street faces of office buildings): window-shopping, chats by the entrance, two vendor carts
  const carts=[];
  for(const b of blds){if(!b.shopBand||b.dead||b.frame)continue;const st=faceToStreet(b),w=b.w+.1,d=b.d+.1,o=b.shopOff||0;
   const faces=[[-w/2,d/2,1,0,0,1,w,o],[w/2,-d/2,-1,0,0,-1,w,o+.25],[w/2,d/2,0,-1,1,0,d,o+.5],[-w/2,-d/2,0,1,-1,0,d,o+.75]];
   for(const[ax,az,tx,tz,nx,nz,L,u0]of faces){const street=nx===st[0]&&nz===st[1];
    for(let k=-2;k<12;k++){const t0=(k*.5-(u0%1))*12,tc=t0+3;if(tc<2.6||tc>L-2.6)continue;if(street&&Math.abs(tc-L/2)<6)continue;
     const tw=t0+2.1,x=b.x+ax+tx*tw+nx*.8,z=b.z+az+tz*tw+nz*.8;if(!ambFree(x,z,.35))continue;
     const g=ambGrp('shop',x,z,{b});ambSpot(g,x,z,yawOf(-nx,-nz),'browse',{tx,tz});
     if(street&&!(Math.abs(b.x)<45&&Math.abs(b.z)<45)){const cx=b.x+ax+tx*tc+nx*1.75,cz=b.z+az+tz*tc+nz*1.75;if(ambFree(cx,cz,.95)&&ambFree(cx+nx*1,cz+nz*1,.4))carts.push({b,cx,cz,nx,nz,tx,tz,h:R()})}}
    if(street&&R()<.6)for(const sd of[-1,1]){const tc=L/2+sd*7.2;if(tc<1.5||tc>L-1.5)continue;const x=b.x+ax+tx*tc+nx*2,z=b.z+az+tz*tc+nz*2;if(!ambFree(x,z,1.1))continue;
     const g=ambGrp('chat',x,z,{b});const n=R()<.5?2:3;for(let i=0;i<n;i++){const an=i/n*6.283+R();ambSpot(g,x+Math.sin(an)*.72,z+Math.cos(an)*.72,an+Math.PI,'chat')}break}}}
  carts.sort((p,q)=>p.h-q.h);
  for(const ct of carts.slice(0,2)){const m=new T.Mesh(AG.cart,ambMat);m.position.set(ct.cx,0,ct.cz);m.rotation.y=Math.atan2(-ct.tz,ct.tx);m.castShadow=m.receiveShadow=true;m.userData.b=ct.b;scene.add(m);AMB.carts.push(m);
   const gv=ambGrp('vendor',ct.cx-ct.nx*.95,ct.cz-ct.nz*.95,{b:ct.b});ambSpot(gv,gv.x,gv.z,yawOf(ct.nx,ct.nz),'vendor');
   const gc=ambGrp('cart',ct.cx+ct.nx*1,ct.cz+ct.nz*1,{b:ct.b});for(const u of[-.5,.55])ambSpot(gc,gc.x+ct.tx*u,gc.z+ct.tz*u,yawOf(-ct.nx,-ct.nz),u<0?'browse':'phone')}
  // zebra crossings at every junction: wait at the kerb, look both ways, cross
  const KB=8.6,ZO=10;
  for(const X of ROADS)for(const Z of ROADS)for(const s of[-1,1]){
   for(const[ax,az,bx,bz]of[[X-KB,Z+s*ZO,X+KB,Z+s*ZO],[X+s*ZO,Z-KB,X+s*ZO,Z+KB]])for(const e of[0,1]){const x=e?bx:ax,z=e?bz:az,tx=e?ax:bx,tz=e?az:bz;if(!ambFree(x,z,.4))continue;
    const g=ambGrp('cross',x,z),f=yawOf(tx-x,tz-z),px=(tz-z)?1:0,pz=px?0:1;for(const u of[-.7,.7])ambSpot(g,x+px*u,z+pz*u,f,'kerb',{to:{x:tx+px*u,z:tz+pz*u}})}}
  // sidewalks along the main roads + the central plaza: chatting groups, phone users; and segments for the street sweeper
  const SW=9.8,side=[];
  for(const r of ROADS)for(const sg of[-1,1])for(let t=-135;t<=135;t+=15){if(ROADS.some(q=>Math.abs(t-q)<14))continue;side.push([r+sg*SW,t],[t,r+sg*SW])}
  for(let x=-36;x<=36;x+=12)for(const z of[-3,3,-38,38])side.push([x,z]);for(const x of[-26,26,-36,36])for(let z=-30;z<=30;z+=12)side.push([x,z]);
  for(const[x,z]of side){const q=R();if(!ambFree(x,z,1.2))continue;
   if(q<.45){const g=ambGrp('chat',x,z),n=R()<.6?2:3;for(let i=0;i<n;i++){const an=i/n*6.283+R();ambSpot(g,x+Math.sin(an)*.72,z+Math.cos(an)*.72,an+Math.PI,'chat')}}
   else if(q<.8){const g=ambGrp('phone',x,z);ambSpot(g,x,z,R()*6.283,'phone')}}
  for(const r of ROADS)for(const sg of[-1,1])for(const t of[-118,-82,82,118]){for(const v of[0,1]){const x0=v?t:r+sg*SW,z0=v?r+sg*SW:t,x1=v?t+9:x0,z1=v?z0:t+9;
   if(ambFree(x0,z0,.6)&&ambFree(x1,z1,.6)&&ambFree((x0+x1)/2,(z0+z1)/2,.6)){const g=ambGrp('sweep',x0,z0,{x0,z0,x1,z1});ambSpot(g,x0,z0,yawOf(x1-x0,z1-z0),'sweep')}}}
  // parks: sit on the grass under the trees, phone, stretch, chat
  const lots=new Map();for(const t of parks){const k=CELLS.find(q=>Math.abs(t.position.x-q.cx)<43&&Math.abs(t.position.z-q.cz)<43);if(!k)continue;
   const lx=k.cx+Math.round((t.position.x-k.cx)/28)*28,lz=k.cz+Math.round((t.position.z-k.cz)/28)*28,key=lx+','+lz;if(!lots.has(key))lots.set(key,{x:lx,z:lz,trees:[]});lots.get(key).trees.push(t.position)}
  for(const L of lots.values()){L.trees.forEach((tp,i)=>{let dx=tp.x-L.x,dz=tp.z-L.z,l=Math.hypot(dx,dz);if(l<.5){dx=1;dz=0;l=1}dx/=l;dz/=l;const x=tp.x+dx*1.5,z=tp.z+dz*1.5;if(!ambFree(x,z,.6))return;
    const g=ambGrp('park',x,z),f=yawOf(dx,dz),m=i%4;
    if(m===0)for(const u of[-.45,.45])ambSpot(g,x-dz*u,z+dx*u,f+u*.4,'sitground');
    else if(m===1)ambSpot(g,x,z,f,'sitground');else if(m===2)ambSpot(g,x,z,f,'stretch');else ambSpot(g,x,z,f+1.5,'phone')});
   const x=L.x+6,z=L.z-5;if(ambFree(x,z,1)){const g=ambGrp('chat',x,z);for(let i=0;i<2;i++){const an=i*3.1416+.7;ambSpot(g,x+Math.sin(an)*.72,z+Math.cos(an)*.72,an+Math.PI,'chat')}}}
  // Atrium cores: 2F desks (office workers), bookshelves, 2F sofas; lobby desk, waiting at the lift, lobby sofas, a chat and a phone call
  for(const k of cores){if(k.ruined)continue;const W=(lx,lz)=>k.W(lx,lz),F=(fx,fz)=>yawOf(k.s*fx,k.s*fz);
   const floor2=(x,z)=>()=>groundAt(x,z,9.3)[0]>8.8;
   for(const d of k.cs){if(d.kind!=='desk'||d.y0<8.9)continue;const lx=((d.x0+d.x1)/2-k.cx)*k.s,lz=((d.z0+d.z1)/2-k.cz)*k.s,q=W(lx,lz+1.15),a=W(lx,lz+1.75);
    const g=ambGrp('desk',q.x,q.z,{core:k,y:9,ok:()=>!d.off&&groundAt(q.x,q.z,9.3)[0]>8.8});ambSpot(g,q.x,q.z,F(0,-1),'type',{ax:a.x,az:a.z})}
   for(const lx of[-11,-6]){const q=W(lx,-9.9);const g=ambGrp('shelf',q.x,q.z,{core:k,y:9,ok:floor2(q.x,q.z)});ambSpot(g,q.x,q.z,F(0,-1),'browse',{tx:k.s,tz:0})}
   const sofa=(y,type)=>{const x0=y?1:10,z0=y?3:-3;for(const sd of[-1,1]){const sx=x0+1.63*sd,q=W(sx-sd*.05,z0),g=ambGrp(type,q.x,q.z,{core:k,y,ok:()=>!!k.atr&&(!y||groundAt(q.x,q.z,9.3)[0]>8.8)});
     for(const u of[-.45,.45]){const p=W(sx-sd*.05,z0+u),a=W(sx-sd*.85,z0+u*2.4);ambSpot(g,p.x,p.z,F(-sd,0),'sit',{ax:a.x,az:a.z})}}};
   sofa(9,'sofa2');sofa(0,'sofa');
   {const q=W(0,-.55),g=ambGrp('recept',q.x,q.z,{core:k});ambSpot(g,q.x,q.z,F(0,1),'recept')}
   {const q=W(.2,-5),g=ambGrp('lift',q.x,q.z,{core:k,ok:()=>!!k.lift});for(const[lx,lz]of[[-1.8,-5.3],[1.9,-5.05],[.3,-4.55]]){const p=W(lx,lz);ambSpot(g,p.x,p.z,F(0,-1)+rnd(-.2,.2),'lift')}}
   for(const[lx,lz]of[[-1,7],[-9,-1]]){const q=W(lx,lz),g=ambGrp('lchat',q.x,q.z,{core:k});for(let i=0;i<3;i++){const an=i/3*6.283+.4;ambSpot(g,q.x+Math.sin(an)*.72,q.z+Math.cos(an)*.72,an+Math.PI,'chat')}}
   {const q=W(12,6),g=ambGrp('lphone',q.x,q.z,{core:k});ambSpot(g,q.x,q.z,F(-1,0),'phone')}}
 };
 /* ===== [LIFE-V] 生活場所 VENUES：可進入的餐廳／銀行／咖啡店／便利商店（資料驅動）+ 核心大樓 2F 辦公螢幕 =====
    VEN.plan() picks the buildings from whatever city exists (CELLS / blds / faceToStreet): per office block the 2 buildings whose street
    face is nearest a main road, per home block 1 house -> about 12 venues. VEN.kinds holds the room recipe of each kind (size, furniture,
    scenario spots). To match a new street layout only VEN.plan (and, if wanted, the kind rotation VEN.rot) has to change.
    Construction reuses the P1.5 shop machinery: shopFace() coordinates, split 'bld' colliders around a hollow room, 'glass' panes with
    camera-only 'wall' blockers, 'prop' furniture, holed building / shop-band geometry, merged unlit interior meshes (furniture merged per
    city block and drawn only near it) and the shop glass InstancedMesh. Each venue is pushed into SHP.list with the same fields as a shop,
    so updShops (collapse / frame / hide), hideShop and the AI clearLine wrapper treat it exactly like a shop. The office building's small
    shop is skipped (makeShop wrapper) and its entrance frame / glass / door instances are hidden (the canopy and step stay).
    Civilians: one AMB group per venue role (dine / cafe / bwait / bankc / store; staff: serve / teller / clerk). Routes into and out of a
    room go door-out -> door-in -> aisle points -> approach point (ambPath / roadNext / flowDir wrappers); panic and every alarm rule are
    untouched (activities stay a sub-mode of 'walk'). */
 const VEN={list:[],byKey:new Map(),rot:{office:[['rest','bank'],['cafe','rest'],['bank','rest'],['rest','cafe']],home:['cafe','store','store','cafe']},
  signTex:null,signMesh:null,num:[],mon:null,monList:[],trays:[]};
 const vYaw=(f,dt,dq)=>Math.atan2(f.tx*dt-f.nx*dq,f.tz*dt-f.nz*dq);   // yaw of a direction given in (t,q) face coordinates
 VEN.plan=function(){const out=[];let oi=0,hi=0;
  const roadD=b=>{const[nx,,fv]=faceToStreet(b);return Math.min(...ROADS.map(r=>Math.abs(fv-r)))+(nx?0:.01)};
  for(const k of CELLS){if(k.type==='plaza')continue;
   const bs=blds.filter(b=>!b.dead&&!b.frame&&Math.abs(b.x-k.cx)<43&&Math.abs(b.z-k.cz)<43);
   if(k.type==='office'){const c=bs.filter(b=>b.h>=13&&b.shopBand).sort((p,q)=>roadD(p)-roadD(q)||p.x-q.x||p.z-q.z).slice(0,2),r=VEN.rot.office[oi++%VEN.rot.office.length];
    c.forEach((b,i)=>out.push({b,kind:r[i%r.length]}))}
   else{const c=bs.filter(b=>b.h<13&&Math.min(b.w,b.d)>=10.5).sort((p,q)=>roadD(p)-roadD(q)||p.x-q.x||p.z-q.z)[0];if(c)out.push({b:c,kind:VEN.rot.home[hi++%VEN.rot.home.length]})}}
  return out};
 // room recipes: W max width along the face, D depth (both clamped to the building), wall/floor colours, sign
 VEN.kinds={
  rest:{W:11.4,D:7,wall:0xeadcc8,accent:0x8a4b32,floor:0xc49a6c,name:'食堂 小館',en:'BISTRO · 餐廳',sc:'#f4d9a8',sb:'#5a2a1a'},
  bank:{W:11.4,D:7,wall:0xe4e6e8,accent:0x2f4f6f,floor:0xdcd8d0,name:'信和銀行',en:'XINHE BANK',sc:'#ffffff',sb:'#1f3d63'},
  cafe:{W:10.4,D:6.6,wall:0xe9e1d4,accent:0x4a3a2c,floor:0xa98263,name:'晨光咖啡',en:'MORNING CAFÉ',sc:'#f6efe2',sb:'#3a2a20'},
  store:{W:10.4,D:6.6,wall:0xf1f1ec,accent:0x2f7f4f,floor:0xf2f0ea,name:'全日便利店',en:'24H MART',sc:'#ffffff',sb:'#1f7a46'}};
 function makeVenue(b,kind,BK,vi){
  const K=VEN.kinds[kind],f=shopFace(b),L=f.L,home=b.h<13,h=b.h,r=seed(Math.round(b.x*13+b.z*7+919));
  const W=Math.min(K.W,L-1.1),i0=(L-W)/2,i1=i0+W,H=home?3.4:3.8,TOP=home?2.7:3.0,qb=Math.min(K.D,f.Dp-(home?1.3:2.5)),DW=1.4,fr=x=>x-Math.floor(x);
  if(W<8.5||qb<5.6)return null;
  const t0=L/2-.5,dc=t0+(f.dir>0?fr(.5-f.along(t0)):fr(f.along(t0)-.5)),d0=dc-DW/2,d1=dc+DW/2;
  const s={b,f,cols:[],gi:[],rng:{},plinth:[],sg:1,i0,i1,d0,d1,qb,live:true,vis:true,venue:true,kind,dc,H,spots:[],route:[],K,vi};
  const ik='vint'+Math.round(b.x/100)+'_'+Math.round(b.z/100);BK[ik]=BK[ik]||GBk();
  const start={};for(const k in BK)start[k]=BK[k].p.length/3;
  const P=(t,q)=>({x:f.X(t,q),z:f.Z(t,q)});
  // ---- colliders (same scheme as makeShop) ----
  const C=(ta,tb,q0,q1,y0,y1,k,extra={})=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);const c=addCol({x0,x1,z0,z1,y0,y1,kind:k,...extra});s.cols.push(c);return c};
  s.full={x0:b.col.x0,x1:b.col.x1,z0:b.col.z0,z1:b.col.z1};
  const sideA=[.05,i0],sideB=[i1,L-.05],big=sideA[1]-sideA[0]>=sideB[1]-sideB[0]?sideA:sideB,small=big===sideA?sideB:sideA;
  {const[x0,x1,z0,z1]=f.R(big[0],big[1],0,f.Dp);Object.assign(b.col,{x0,x1,z0,z1})}
  C(small[0],small[1],0,f.Dp,0,h,'bld',{ref:b});C(i0,i1,qb,f.Dp,0,h,'bld',{ref:b});C(i0,i1,.25,qb,H,h,'bld',{ref:b});C(i0,i1,0,.25,TOP,h,'bld',{ref:b});
  const panes=[];for(const[a,e]of[[i0,d0],[d1,i1]]){const n=Math.max(1,Math.round((e-a)/2.6));for(let k=0;k<n;k++)panes.push([a+(e-a)*k/n,a+(e-a)*(k+1)/n])}
  const GL=SHP.gl,gI=(ta,tb,q0,q1,y0,y1)=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);GL.push({m:new T.Matrix4().makeScale(x1-x0,y1-y0,z1-z0).setPosition((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)});s.gi.push(GL.length-1);return GL.length-1};
  for(const[p0,p1]of panes){const idx=[gI(p0,p1,.09,.11,.66,TOP-.06)];const cb=C(p0,p1,.04,.16,1.8,TOP,'wall');
   const proxy={_v:true,get visible(){return this._v},set visible(v){this._v=v;if(!v){cb.off=true;for(const i of idx)shopGlassOff(i)}}};
   C(p0,p1,.04,.16,0,TOP,'glass',{m:proxy,shop:s});C(p0,p1,-.08,.27,0,.6,'prop')}
  // ---- storefront frame ----
  const FB=BK.frame,fb=(ta,tb,q0,q1,y0,y1)=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);gbox(FB,x0,x1,y0,y1,z0,z1,0xffffff,y0>.001?0:8,false)};
  fb(i0,i0+.08,-.06,.2,0,TOP+.06);fb(i1-.08,i1,-.06,.2,0,TOP+.06);fb(i0,i1,-.06,.2,TOP-.06,TOP+.06);
  for(const[p0,p1]of panes){fb(p0,p1,.02,.18,.58,.66);fb(p0-.03,p0+.03,0,.18,.6,TOP);fb(p1-.03,p1+.03,0,.18,.6,TOP)}
  fb(d0-.08,d0,-.06,.2,0,TOP);fb(d1,d1+.08,-.06,.2,0,TOP);fb(d0-.08,d1+.08,-.04,.2,2.56,2.64);fb(d0,d1,-.1,.27,0,.05);gI(d0,d1,.09,.11,2.64,TOP-.06);
  // ---- shell ----
  const IB0=BK.shell,ib=(ta,tb,q0,q1,y0,y1,c,skip=8,B=IB0)=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);gbox(B,x0,x1,y0,y1,z0,z1,c,skip)};
  ib(i0-.25,i0,.005,qb+.25,0,H+.05,K.wall);ib(i1,i1+.25,.005,qb+.25,0,H+.05,K.wall);ib(i0,i1,qb,qb+.25,0,H+.05,K.accent);
  ib(i0,i1,.2,.25,TOP+.06,H,K.wall);ib(i0,i1,.2,qb,H,H+.05,0xeeece6,0);
  ib(i0,i0+.015,.27,qb,.045,.14,0x3b3632);ib(i1-.015,i1,.27,qb,.045,.14,0x3b3632);ib(i0,i1,qb-.015,qb,.045,.14,0x3b3632);
  {const[x0,x1,z0,z1]=f.R(i0,i1,0,qb);gbox(BK.floor,x0,x1,-.02,.045,z0,z1,K.floor,8+1+2+16+32)}
  // ---- furniture: u = metres from the room centre line (t = dc+u), q = depth ----
  const IB=BK[ik],LB=BK.light;
  const fu=(u0,u1,q0,q1,y0,y1,c,skip=8)=>ib(dc+Math.min(u0,u1),dc+Math.max(u0,u1),q0,q1,y0,y1,c,skip,IB);
  const lu=(u0,u1,q0,q1,y0,y1,c,skip=0)=>{const[x0,x1,z0,z1]=f.R(dc+Math.min(u0,u1),dc+Math.max(u0,u1),q0,q1);gbox(LB,x0,x1,y0,y1,z0,z1,c,skip,false)};
  const prop=(u0,u1,q0,q1,y1)=>C(dc+Math.min(u0,u1),dc+Math.max(u0,u1),q0,q1,0,y1,'prop');
  const hw=W/2,hub=q=>({u:0,q});
  const SEAT=.46,wood=pickC(r,[0x6b4a33,0x7a5a3e,0x5a3d2a]),seatC=pickC(r,[0x8a2f2f,0x2f4a6a,0x3f5f3f,0x6a5a4a]);
  // chair whose occupant faces (du,dq) (unit, along u or q); origin (hips) at (u,q)
  const chair=(u,q,du,dq,c=seatC)=>{const cu=u+du*.1,cq=q+dq*.1,a=.22;
   fu(cu-a,cu+a,cq-a,cq+a,SEAT-.05,SEAT,c,0);for(const[x,z]of[[-1,-1],[-1,1],[1,-1],[1,1]])fu(cu+x*a-(x>0?.04:0),cu+x*a+(x<0?.04:0),cq+z*a-(z>0?.04:0),cq+z*a+(z<0?.04:0),0,SEAT-.05,0x2a2624);
   const bu=cu-du*.2,bq=cq-dq*.2;if(du)fu(bu-.02,bu+.02,cq-a,cq+a,SEAT,SEAT+.48,c);else fu(cu-a,cu+a,bq-.02,bq+.02,SEAT,SEAT+.48,c)};
  const table=(u,q,su,sq,y=.74,c=wood)=>{fu(u-su/2,u+su/2,q-sq/2,q+sq/2,y-.04,y,c,0);fu(u-.05,u+.05,q-.05,q+.05,0,y-.04,0x2a2624);fu(u-.25,u+.25,q-.25,q+.25,0,.03,0x2a2624);prop(u-su/2,u+su/2,q-sq/2,q+sq/2,y)};
  const plate=(u,q)=>{fu(u-.12,u+.12,q-.12,q+.12,.74,.755,0xf4f2ee,0);fu(u-.06,u+.06,q-.06,q+.06,.755,.79,pickC(r,[0xc0703a,0x8a9a4a,0xd8b060,0xa04030]),0)};
  const cup=(u,q)=>fu(u-.04,u+.04,q-.04,q+.04,.74,.84,0xf2efe8,0);
  const screen=(u,q,du,dq,y,w=.5,hh=.32)=>{ // monitor facing (du,dq): dark back + bright screen in the light bucket
   const a=w/2;if(dq){fu(u-a,u+a,q-.03,q+.03,y+.12,y+.12+hh,0x1c1f22);lu(u-a+.03,u+a-.03,dq>0?q+.03:q-.035,dq>0?q+.035:q-.03,y+.15,y+.09+hh,0x9fd4ff)}
   else{fu(u-.03,u+.03,q-a,q+a,y+.12,y+.12+hh,0x1c1f22);lu(du>0?u+.03:u-.035,du>0?u+.035:u-.03,q-a+.03,q+a-.03,y+.15,y+.09+hh,0x9fd4ff)}
   fu(u-.04,u+.04,q-.04,q+.04,y,y+.13,0x2a2d30)};
  const sp=(type,pose,u,q,du,dq,o={})=>{s.spots.push({type,pose,u,q,f:vYaw(f,du,dq),a:o.a||{u,q},path:o.path||[hub(o.a?o.a.q:q)],sh:o.sh,seat:o.seat})};
  // ceiling light panels
  for(let u=-hw+1.6;u<hw-1;u+=2.6)for(const q of[1.8,qb-2])lu(u-.3,u+.3,q-.5,q+.5,H-.025,H,0xfff1d8,55);
  if(kind==='rest'||kind==='cafe'){
   const small=kind==='cafe',tq=small?[2.0,3.9]:[2.0,4.2],cols=[1.9];if(hw>=5.2)cols.push(4.1);const xq=small?2.95:3.1;
   const poses=small?['sitphone','sittalk','laptop','sittalk']:['eat','sittalk','eat','eat'];let pi=0;
   for(const sg of[-1,1])for(const cu of cols)for(const q of tq){const u=sg*cu;table(u,q,small?.7:.8,small?.7:.75);
    for(const side of[-1,1]){const ou=u+side*(small?.63:.68);chair(ou,q,-side,0);const pose=poses[pi++%poses.length];
     if(pose==='eat')plate(u+side*.2,q);else if(pose==='laptop'){fu(u+side*.12-.15,u+side*.12+.15,q-.18,q+.18,.74,.76,0x4a4e52,0);fu(u+side*.02-.01,u+side*.02+.01,q-.18,q+.18,.76,.98,0x2a2e32)}else cup(u+side*.2,q+.1);
     sp(small?'cafe':'dine',pose,ou,q,-side,0,{a:{u:ou,q:xq},path:[hub(xq)],seat:1,sh:SEAT})}}
   // back counter (cashier / kitchen pass) + clerk behind it
   const cq0=qb-1.25,cq1=qb-.65;fu(-2.6,2.6,cq0,cq1,0,1.0,small?0x5a4434:0x6a3e2c);fu(-2.65,2.65,cq0-.03,cq1+.02,1.0,1.05,0xd8d0c4,0);prop(-2.6,2.6,cq0,cq1,1.05);
   if(small){fu(-1.2,-.6,cq0+.1,cq1-.05,1.05,1.45,0x8a8f94);fu(.4,1.6,cq0+.05,cq0+.3,1.05,1.3,0xe8dcc0);lu(.45,1.55,cq0+.04,cq0+.05,1.08,1.27,0xffe7b0)}
   else{fu(-2.6,2.6,qb-.35,qb,1.2,1.22,0x8a8580);for(let u=-2.4;u<2.5;u+=.8)fu(u,u+.5,qb-.32,qb-.02,1.22,1.5,pickC(r,[0x9a5a3a,0x5a7a8a,0xc8b890]))}
   lu(-1.6,1.6,qb-.02,qb,2.1,2.75,small?0x3a2e28:0x2a2420);                 // menu board
   for(const u of small?[-1.4,1.4]:[-1.8,0,1.8])sp('clerk','counter',u,qb-.38,0,-1,{a:{u:u>0?2.95:-2.95,q:qb-.38},path:[hub(cq0-.45),{u:u>0?2.95:-2.95,q:cq0-.45}]});
   // pendant lamps over the tables
   for(const sg of[-1,1])for(const cu of cols)for(const q of tq){const u=sg*cu;fu(u-.01,u+.01,q-.01,q+.01,2.25,H,0x222222,0);lu(u-.14,u+.14,q-.14,q+.14,2.1,2.25,0xffd9a0,0)}
   // waiter route (restaurant only): counter front -> aisle hub -> tables -> front -> ...
   if(!small){const H0={u:0,q:xq},Cf={u:0,q:cq0-.45,w:1,fq:1},stops=[];for(const sg of[-1,1])for(const cu of cols)stops.push({u:sg*cu,q:xq,w:1,fq:sg*0});
    const R=[Cf,H0];stops.forEach((p,i)=>{R.push(p,H0);if(i===1)R.push({u:0,q:1.4,w:1},H0)});s.route=R.map(p=>({...P(dc+p.u,p.q),w:p.w?1:0,f:vYaw(f,0,p.q>3.5?1:-1)}));
    sp('serve','serve',0,cq0-.45,0,-1,{a:{u:0,q:cq0-.45},path:[hub(cq0-.45)]})}
   // plants by the glass
   for(const u of[-hw+.45,hw-.45]){fu(u-.22,u+.22,.5,.94,0,.4,0x5d564f);fu(u-.2,u+.2,.52,.92,.4,1.15,0x4d6b45);fu(u-.12,u+.12,.6,.84,1.15,1.45,0x5b7a4f)}}
  else if(kind==='bank'){
   // two-level teller counter across the back (gap at the +u end for the staff), desks with monitors, tellers behind
   const fq0=qb-2.1,fq1=fq0+.25,dq1=fq1+.5;
   fu(-hw,hw-1.1,fq0,fq1,0,1.08,0x6a7a88);fu(-hw,hw-1.1,fq0-.03,fq1,1.08,1.12,0xd9dde0,0);fu(-hw,hw-1.1,fq1,dq1,0,.74,0x8a9298);fu(-hw,hw-1.1,fq1,dq1,.74,.76,0xe0e2e4,0);
   prop(-hw,hw-1.1,fq0,dq1,1.12);
   for(let u=-hw+.05;u<hw-1.1;u+=2)fu(u,u+.04,fq0,fq0+.06,1.12,1.9,0x9aa4aa);               // partition posts
   const win=[-3,0,3].filter(u=>u>-hw+.8&&u<hw-1.7);
   for(const u of win){screen(u+.25,fq1+.2,0,1,.76,.42,.28);fu(u-.3,u+.1,fq1+.25,fq1+.4,.76,.78,0x2a2a2a,0);chair(u,dq1+.28,0,-1,0x2f3f5f);
    sp('teller','teller',u,dq1+.28,0,-1,{a:{u,q:qb-.38},path:[hub(fq0-.5),{u:hw-.55,q:fq0-.5},{u:hw-.55,q:qb-.38}],seat:1,sh:SEAT});
    sp('bankc','counter',u,fq0-.42,0,1,{a:{u,q:fq0-.42},path:[hub(fq0-.42)]});lu(u-.25,u+.25,fq0-.01,fq0,1.35,1.55,0x7fd0ff)}
   // queue number display + ticket machine
   {const[x0,x1,z0,z1]=f.R(dc-.8,dc+.8,qb-.06,qb-.02);VEN.num.push({s,box:[x0,x1,z0,z1],y0:2.25,y1:2.85,nx:f.nx,nz:f.nz,n:(vi*37)%90+10})}
   fu(-hw+.4,-hw+.9,.9,1.3,0,1.25,0xc9ced2);lu(-hw+.45,-hw+.85,1.3,1.305,.9,1.15,0x9fe0ff);prop(-hw+.4,-hw+.9,.9,1.3,1.25);
   // waiting chairs: two rows facing the counter, both sides of the aisle
   const rows=[2.1,3.3];for(const q of rows)for(const sg of[-1,1])for(let k=0;k<4;k++){const u=sg*(1.3+k*.75);if(Math.abs(u)>hw-.5)continue;chair(u,q,0,1,0x3a5a7a);
    sp('bwait','bwait',u,q,0,1,{a:{u,q:q+.62},path:[hub(q+.62)],seat:1,sh:SEAT})}
   // ATMs on the side wall
   for(const q of[1.2,2.1]){fu(hw-.6,hw,q-.35,q+.35,0,1.7,0x4a5258);lu(hw-.605,hw-.6,q-.2,q+.2,1.15,1.45,0x8fd8ff);prop(hw-.6,hw,q-.35,q+.35,1.7)}
   for(const u of[-hw+.45]){fu(u-.22,u+.22,qb-2.9,qb-2.46,0,.4,0x5d564f);fu(u-.2,u+.2,qb-2.88,qb-2.48,.4,1.2,0x4d6b45)}}
  else if(kind==='store'){
   const gu=1.9,gq0=1.7,gq1=qb-2.1;
   const shelfRow=(u0,u1,q0,q1,hh)=>{fu(u0+.12,u1-.12,q0,q1,0,hh,0xd4d2cc);fu(u0,u1,q0,q1,0,.1,0x3b3632);
    for(const y of[.1,.55,1.0,1.45,1.9].filter(y=>y<hh-.1)){fu(u0,u1,q0,q1,y,y+.025,0xe2e0da);
     for(const[a,e]of[[u0+.02,u0+.12],[u1-.12,u1-.02]])for(let q=q0+.04;q<q1-.1;q+=.13+r()*.06)fu(a,e,q,Math.min(q1-.04,q+.09+r()*.05),y+.025,y+.12+r()*.16,pickC(r,GOODS))}
    prop(u0,u1,q0,q1,hh)};
   for(const sg of[-1,1]){shelfRow(sg*gu-.35,sg*gu+.35,gq0,gq1,1.45);shelfRow(sg*(hw-.45),sg*hw,1.5,qb-.4,2.0)}
   // fridge on the back wall (lit), cashier counter at the back-left with the clerk
   fu(.7,hw-.6,qb-.7,qb,0,2.05,0xd8dcdf);lu(.75,hw-.65,qb-.705,qb-.7,.12,1.95,0xdff3ff);prop(.7,hw-.6,qb-.7,qb,2.05);
   fu(-2.6,-.4,qb-1.5,qb-.95,0,1.0,0x2f7f4f);fu(-2.65,-.35,qb-1.53,qb-.93,1.0,1.04,0xe8e8e8,0);screen(-1.9,qb-1.2,0,-1,1.04,.3,.2);prop(-2.6,-.4,qb-1.5,qb-.95,1.04);
   sp('clerk','counter',-1.5,qb-.6,0,-1,{a:{u:-.1,q:qb-.6},path:[hub(qb-1.75),{u:-.1,q:qb-1.75}]});
   for(const q of[2.4,3.6])for(const sg of[-1,1]){sp('store','browse',sg*.75,q,sg,0);sp('store','browse',sg*(hw-1.05),q,sg,0,{a:{u:sg*(hw-1.05),q},path:[hub(1.15),{u:sg*3,q:1.15}]})}}
  for(const k in BK)s.rng[k]=[start[k],BK[k].p.length/3];
  // ---- plinth strips, holes in the building box face / shop band, trims (as makeShop) ----
  const ps=(ta,tb,q0,q1)=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);s.plinth.push({b,x:(x0+x1)/2,y:.3,z:(z0+z1)/2,sx:x1-x0,sy:.6,sz:z1-z0,vs:1})};
  ps(-.03,d0,-.08,.27);ps(d1,L+.03,-.08,.27);ps(-.03,L+.03,f.Dp-.27,f.Dp+.08);ps(-.03,.32,.27,f.Dp-.27);ps(L-.32,L+.03,.27,f.Dp-.27);
  const la=t=>f.along(t)-(f.nx?b.z:b.x),hole=[Math.min(la(i0),la(i1)),Math.max(la(i0),la(i1)),-h/2-1,-h/2+TOP];
  s.fullGeo=b.m.geometry;s.cutGeo=holedGeo(b.m.geometry,f.nx,f.nz,[hole])||b.m.geometry;
  if(b.shopBand){s.fullBand=b.shopBand.geometry;s.cutBand=holedGeo(s.fullBand,f.nx,f.nz,[hole])||s.fullBand;b.shopBand.geometry=s.cutBand}
  b.m.geometry=s.cutGeo;
  if(b.artTrim)for(const m of b.artTrim.children){if(!m.geometry?.parameters||Math.abs(m.position.y-(-h/2+3))>.01)continue;const p=m.geometry.parameters,RB=GBk(),X=p.width/2,Zz=p.depth/2,Y=p.height/2,t=.15;
   gbox(RB,-X,X,-Y,Y,Zz-t,Zz,0,0,false);gbox(RB,-X,X,-Y,Y,-Zz,-Zz+t,0,0,false);gbox(RB,-X,-X+t,-Y,Y,-Zz+t,Zz-t,0,0,false);gbox(RB,X-t,X,-Y,Y,-Zz+t,Zz-t,0,0,false);m.geometry=gGeo(RB,false)}
  // ---- door points, room box, aisle helpers (world) ----
  s.W=(u,q)=>P(dc+u,q);s.doorIn=P(dc,.9);s.doorOut=P(dc,-1.3);s.hubW=q=>P(dc,q);
  {const[x0,x1,z0,z1]=f.R(i0,i1,.2,qb);s.box=[x0,x1,z0,z1]}
  s.sign={t:dc,q:-.14,y0:TOP+(home?.12:.95),w:Math.min(6.4,W-1.4)};
  b.shopRoom=s;b._venue=s;return s}
 // hide the regular entrance (frame, door glass, wooden door) of a venue building; canopy + step stay
 function venueEntrance(b){if(!STR)return;for(const k of['frame','glass','wood']){const L=STR.parts[k],im=STR.ims[k];if(!L||!im)continue;
   L.forEach((p,i)=>{if(p.b!==b)return;p.sx=p.sy=p.sz=0;im.setMatrixAt(i,Z0)});im.instanceMatrix.needsUpdate=true}}
 function venuePlinths(){if(!STR||!STR.parts.plinth)return;const out=[],done=new Set();
  for(const p of STR.parts.plinth){const v=p.b._venue;if(v&&!p.vs){if(!done.has(v)){done.add(v);out.push(...v.plinth)}}else out.push(p)}
  STR.parts.plinth=out;if(STR.ims.plinth)scene.remove(STR.ims.plinth);
  const im=new T.InstancedMesh(UB,SM.plinth,out.length),M=new T.Matrix4();im.castShadow=true;im.receiveShadow=true;
  out.forEach((p,i)=>{M.makeScale(p.sx,p.sy,p.sz);M.setPosition(p.x,p.y,p.z);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;scene.add(im);STR.ims.plinth=im;
  for(const k of[...STR.shown.keys()])if(k.startsWith('plinth'))STR.shown.delete(k)}
 // one canvas atlas for every venue sign (one draw call) and a small canvas per bank for the queue number
 function venueSigns(){if(VEN.signMesh){scene.remove(VEN.signMesh);VEN.signMesh.geometry.dispose();VEN.signMesh=null}
  const L=VEN.list;if(!L.length)return;const RH=128,c=document.createElement('canvas');c.width=1024;c.height=RH*Math.min(16,L.length);const g=c.getContext('2d');
  const pos=[],uv=[],idx=[];
  L.slice(0,16).forEach((s,i)=>{const K=s.K,y=i*RH;g.fillStyle=K.sb;g.fillRect(0,y,1024,RH);g.fillStyle=K.sc;g.fillRect(0,y+RH-8,1024,4);
   g.textAlign='center';g.textBaseline='middle';g.font=`bold 66px ${FONT}`;g.fillText(K.name,512,y+50,980);g.font=`600 30px Arial,${FONT}`;g.fillText(K.en,512,y+100,980);
   const f=s.f,sg=s.sign,hw=sg.w/2,hh=sg.w/16,v0=1-(i+1)*RH/c.height,v1=1-i*RH/c.height,b0=pos.length/3;
   for(const[dt,dy,u,v]of[[-hw,0,0,v0],[hw,0,1,v0],[hw,2*hh,1,v1],[-hw,2*hh,0,v1]]){pos.push(f.X(sg.t+dt*SGN(f),sg.q),sg.y0+dy,f.Z(sg.t+dt*SGN(f),sg.q));uv.push(u,v)}
   idx.push(b0,b0+1,b0+2,b0,b0+2,b0+3)});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeBoundingSphere();
  if(VEN.signTex)VEN.signTex.dispose();VEN.signTex=mkTex(c,true);
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:VEN.signTex,side:T.DoubleSide,toneMapped:false}));m.userData.venueSign=1;scene.add(m);VEN.signMesh=m}
 // sign text reads left-to-right for someone in the street looking at the face: +t runs to the viewer's left on +x/+z... decide by the face normal
 const SGN=f=>{const ux=f.tx,uz=f.tz,rx=f.nz,rz=-f.nx;return Math.sign(ux*rx+uz*rz)||1}; // viewer's right = (nz,-nx) when looking along -n
 function venueNumbers(){for(const n of VEN.num){if(n.m){scene.remove(n.m)}}
  for(const n of VEN.num){const c=document.createElement('canvas');c.width=256;c.height=96;n.c=c;n.tex=mkTex(c,true);
   const w=Math.hypot(n.box[1]-n.box[0],n.box[3]-n.box[2]),m=new T.Mesh(new T.PlaneGeometry(1.6,n.y1-n.y0),new T.MeshBasicMaterial({map:n.tex,toneMapped:false}));
   m.position.set((n.box[0]+n.box[1])/2-n.nx*0,(n.y0+n.y1)/2,(n.box[2]+n.box[3])/2);m.rotation.y=Math.atan2(n.nx,n.nz);n.m=m;scene.add(m);venueNumDraw(n)}}
 function venueNumDraw(n){const g=n.c.getContext('2d');g.fillStyle='#101418';g.fillRect(0,0,256,96);g.fillStyle='#ff4d3a';g.font='bold 60px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';
  g.fillText(String(n.n).padStart(4,'0'),150,52);g.fillStyle='#9fd3ff';g.font=`bold 26px ${FONT}`;g.fillText('號',40,52);n.tex.needsUpdate=true}
 // 2F office in the Atrium cores: a monitor (+ keyboard) on every upstairs desk; one instanced mesh, hidden per desk when it falls
 const monGeo=(()=>{const gs=[vpart(new T.BoxGeometry(.56,.34,.03),0x1b1e21,0,.32,0),vpart(new T.BoxGeometry(.52,.3,.005),0x8fd0ff,0,.32,.017),vpart(new T.BoxGeometry(.05,.15,.04),0x2a2d30,0,.075,-.01),
  vpart(new T.BoxGeometry(.2,.015,.14),0x2a2d30,0,.008,-.01),vpart(new T.BoxGeometry(.42,.02,.14),0x34383c,0,.01,.24)];return vmerge(gs)})();
 function venueMonitors(){if(VEN.mon){scene.remove(VEN.mon);VEN.mon=null}VEN.monList=[];
  for(const k of cores){if(k.ruined)continue;for(const d of k.cs){if(d.kind!=='desk'||d.y0<8.9)continue;
   const lx=((d.x0+d.x1)/2-k.cx)*k.s,lz=((d.z0+d.z1)/2-k.cz)*k.s;for(const ox of[-.29,.29])VEN.monList.push({k,d,lx:lx+ox,lz})}}
  if(!VEN.monList.length)return;const im=new T.InstancedMesh(monGeo,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),VEN.monList.length);im.frustumCulled=false;
  VEN.mon=im;scene.add(im);venueMonUpd(true)}
 const _mm=new T.Matrix4(),_mq=new T.Quaternion(),_mv=new T.Vector3(),_ms=new T.Vector3(1,1,1),_my=new T.Vector3(0,1,0);
 function venueMonUpd(force){const im=VEN.mon;if(!im)return;let dirty=force;
  VEN.monList.forEach((o,i)=>{const on=!o.d.off&&!o.k.ruined;if(!force&&o.on===on)return;o.on=on;dirty=true;
   if(!on){im.setMatrixAt(i,Z0);return}const w=o.k.W(o.lx,o.lz-.12),y=o.k.atr?9+.78:o.d.y1;_mv.set(w.x,y,w.z);_mq.setFromAxisAngle(_my,Math.atan2(0,o.k.s));_mm.compose(_mv,_mq,_ms);im.setMatrixAt(i,_mm)});
  if(dirty)im.instanceMatrix.needsUpdate=true}
 // ---- build hooks ----
 const baseMakeShop=makeShop;makeShop=function(b,BK){if(b._vplan)return null;return baseMakeShop(b,BK)};
 const baseBuildShops=buildShops;buildShops=function(){
  for(const b of blds){b._vplan=null;b._venue=null}VEN.list=[];VEN.num=[];
  let plan=[];try{plan=VEN.plan()}catch(e){console.warn('venue plan',e)}for(const p of plan)p.b._vplan=p.kind;
  baseBuildShops();
  const BK={shell:GBk(),floor:GBk(),light:GBk(),frame:GBk()},MKEY=k=>k.startsWith('vint')?k:'v'+k;
  plan.forEach((p,i)=>{if(p.b.dead||p.b.frame)return;const s=makeVenue(p.b,p.kind,BK,i);if(!s){p.b._vplan=null;return}
   const rr={};for(const k in s.rng)rr[MKEY(k)]=s.rng[k];s.rng=rr;            // bucket ranges under the mesh keys used below
   SHP.list.push(s);VEN.list.push(s);venueEntrance(p.b)});
  for(const k in BK){if(!BK[k].p.length)continue;const m=new T.Mesh(gGeo(BK[k],k!=='frame'),SMAT[k.startsWith('vint')||k==='shell'?'int':k]);m.matrixAutoUpdate=false;m.updateMatrix();
   m.castShadow=false;m.receiveShadow=k==='frame';m.userData.shopKey=MKEY(k);scene.add(m);SHP.meshes.push(m);
   if(k.startsWith('vint')){const[a,c]=k.slice(4).split('_').map(Number);m.userData.blk=[a*100,c*100]}}
  if(VEN.list.length){if(SHP.glass)scene.remove(SHP.glass);const im=new T.InstancedMesh(UB,coreWindow,SHP.gl.length);SHP.gl.forEach((g,i)=>im.setMatrixAt(i,g.m));im.instanceMatrix.needsUpdate=true;im.renderOrder=2;scene.add(im);SHP.glass=im}
  venuePlinths();venueSigns();venueNumbers();venueMonitors();flowDirty=true};
 const baseUpdShops=updShops;updShops=function(){baseUpdShops();
  if(VEN.signMesh){const P=VEN.signMesh.geometry.attributes.position;let d=false;VEN.list.forEach((s,i)=>{if(i>=16||s.vis||s.signOff)return;s.signOff=1;for(let j=0;j<4;j++)P.setXYZ(i*4+j,0,-60,0);d=true});if(d)P.needsUpdate=true}
  for(const n of VEN.num)if(n.m)n.m.visible=n.s.vis&&Math.abs(cam.position.x-n.m.position.x)+Math.abs(cam.position.z-n.m.position.z)<90;
  VEN.tk=(VEN.tk||0)+1;if(VEN.tk%30===0)venueMonUpd(false);
  if(VEN.tk%420===0)for(const n of VEN.num)if(n.m&&n.m.visible){n.n=n.n%9999+1;venueNumDraw(n)}};
 window.urbanVenues=VEN;
 /* ---- civilians in the venues ---- */
 Object.assign(AMT,{dine:{dur:[60,150],w:1.5},cafe:{dur:[40,120],w:1.3},bwait:{dur:[30,80],w:1.1},bankc:{dur:[12,30],w:.8,stand:1},store:{dur:[10,25],w:1.1,stand:1},
  serve:{dur:[150,320],only:'waiter'},teller:{dur:[150,320],only:'teller'},clerk:{dur:[150,320],only:'clerk'}});
 const venueAt=(x,z)=>{for(const s of VEN.list){if(!s.live)continue;const B=s.box;if(x>B[0]&&x<B[1]&&z>B[2]&&z<B[3])return s}return null};
 VEN.at=venueAt;
 const baseAB=AMB.build;AMB.build=function(){baseAB();VEN.byKey=new Map();
  for(const g of AMB.grps)if(g.type==='desk')for(const s of g.spots)s.sh=.5;                         // Atrium office chairs
  for(const v of VEN.list){if(!v.live||!v.vis)continue;const grp={};
   for(const o of v.spots){const w=v.W(o.u,o.q),a=v.W(o.a.u,o.a.q);
    const g=grp[o.type]||(grp[o.type]=ambGrp(o.type,w.x,w.z,{b:v.b,venue:v,ok:()=>v.live&&v.vis}));
    const s=ambSpot(g,w.x,w.z,o.f,o.pose,{ax:a.x,az:a.z,sh:o.sh,vseat:o.seat,venue:v,via:o.path.map(p=>v.W(p.u,p.q))});
    VEN.byKey.set(a.x.toFixed(2)+','+a.z.toFixed(2),s);if(o.type==='serve')g.route=v.route}}};
 // routes: door-out -> door-in -> aisle -> approach (and the reverse when leaving a room)
 const exitPts=(v,s)=>{const r=[];if(s&&s.venue===v){r.push({x:s.ax,z:s.az});for(let i=s.via.length-1;i>=0;i--)r.push(s.via[i])}r.push(v.doorIn,v.doorOut);return r};
 const baseAmbPath=ambPath;ambPath=function(sx,sz,gx,gz){const vs=venueAt(sx,sz),vg=venueAt(gx,gz);if(!vs&&!vg)return baseAmbPath(sx,sz,gx,gz);
  const s=vg&&VEN.byKey.get(gx.toFixed(2)+','+gz.toFixed(2));if(vs&&vs===vg)return[...(s?s.via:[]),{x:gx,z:gz}];
  let r=[],x=sx,z=sz;if(vs){const c=civs.find(c=>c.g.position.x===sx&&c.g.position.z===sz);r=exitPts(vs,c&&c._ls);x=vs.doorOut.x;z=vs.doorOut.z;
   r=r.filter((p,i)=>i>0||Math.hypot(p.x-sx,p.z-sz)>.5)}
  if(vg){const m=baseAmbPath(x,z,vg.doorOut.x,vg.doorOut.z);if(!m)return null;r.push(...m,vg.doorIn,...(s?s.via:[]),{x:gx,z:gz})}
  else{const m=baseAmbPath(x,z,gx,gz);if(!m)return null;r.push(...m)}return r};
 // plain walking out of a room (after an activity, a stuck reset or a lost route): one exit point at a time
 const baseRoadNext=roadNext;roadNext=function(c){const p=c.g.position,v=p.y<1&&venueAt(p.x,p.z);
  if(!v){c._exit=null;return baseRoadNext(c)}
  if(!c._exit||c._exit.v!==v)c._exit={v,pts:exitPts(v,c._ls)};const E=c._exit.pts;while(E.length>1&&Math.hypot(E[0].x-p.x,E[0].z-p.z)<1.1)E.shift();
  const q=E[0];return E.length===1?{x:q.x+(v.doorOut.x-v.doorIn.x)*.8,z:q.z+(v.doorOut.z-v.doorIn.z)*.8}:{x:q.x,z:q.z}};
 // panic inside a room: aisle -> door, then the normal escape flow field
 const baseFlowDir=flowDir;flowDir=function(p){const v=p.y<1&&venueAt(p.x,p.z);if(!v)return baseFlowDir(p);
  const c=civs.find(c=>c.g.position===p);if(!c)return baseFlowDir(p);
  if(!c._pex||c._pex.v!==v)c._pex={v,pts:exitPts(v,c._ls)};const E=c._pex.pts;while(E.length>1&&Math.hypot(E[0].x-p.x,E[0].z-p.z)<.8)E.shift();
  const dx=E[0].x-p.x,dz=E[0].z-p.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l]};
 // (+ upstairs desks picked from the lobby: walk the core stairs up instead of a straight line under the desk)
 const AMB_UP=AMB_DOWN.slice().reverse();
 const baseAmbPick=ambPick;ambPick=function(c,sd){const ok=baseAmbPick(c,sd);if(ok&&c.act&&c.act.s){c._ls=c.act.s;c._exit=null;c._pex=null;
   const a=c.act,s=a.s,k=c.core;if(!sd&&k&&s.y>4&&c.g.position.y<1&&a.wp){a.wp=[...AMB_UP.map(w=>k.W(w[0],w[1])),{x:s.ax,z:s.az}];a.i=0;a.up=1}}return ok};
 // waiter: walk the aisle loop with the tray, pause at the tables; seated spots: stand until the chair is reached
 const baseAmbStep=ambStep;ambStep=function(c,dt){const a=c.act;
  if(a&&a.up&&a.ph==='go'){const p=c.g.position,g=groundAt(p.x,p.z,p.y)[0];if(g>p.y&&g-p.y<.7)p.y=g}
  if(a&&a.ph==='do'&&a.g&&a.g.type==='serve'&&a.g.route&&a.g.route.length){const p=c.g.position,g=a.g,R=g.route;AMV[0]=AMV[1]=AMV[2]=0;
   if(!ambOK(g)){ambStop(c);c.legs=1;c.tgt=roadNext(c);return false}
   if(a.wi==null){a.wi=0;a.wt=0}const w=R[a.wi],dx=w.x-p.x,dz=w.z-p.z,l=Math.hypot(dx,dz);c.pose='serve';
   if(l<.25||c.stuck>.8){c.stuck=0;if(w.w&&a.wt<=0&&!a.held){a.wt=rnd(2,5);a.held=1}
    if(a.wt>0){a.wt-=dt;let d=((w.f-c.g.rotation.y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;c.g.rotation.y+=d*Math.min(1,dt*4);return true}
    a.held=0;a.wi=(a.wi+1)%R.length;return true}
   AMV[0]=dx/l;AMV[1]=dz/l;AMV[2]=1.05;return true}
  const r=baseAmbStep(c,dt);
  if(a&&c.act===a&&a.ph==='do'&&a.s&&a.s.vseat){const p=c.g.position;if(Math.hypot(a.s.x-p.x,a.s.z-p.z)>.15)c.pose=null}
  return r};
 // staff + a first wave of customers (only Math.random, inside the seeded round start)
 const baseAmbSpawn=ambSpawn;ambSpawn=function(n){baseAmbSpawn(n);VEN.n=n;if(!VEN.list.length)return;
  const free=civs.filter(c=>!c.core&&!c.role&&c.st==='walk');for(let i=free.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[free[i],free[j]]=[free[j],free[i]]}
  const has=t=>AMB.grps.some(g=>g.type===t);
  const staff=[['waiter','serve',n>=40?2:1],['teller','teller',n>=40?2:n>=20?1:0],['clerk','clerk',n>=40?2:n>=20?1:0]];
  for(const[role,type,k]of staff){if(!has(type))continue;for(let i=0;i<k&&free.length;i++){const c=free.pop();ambStop(c);c.role=role;if(!ambPick(c,true))c.role=null}}
  // customers: about one per venue at the start (45 people), fewer in the small modes
  const want=Math.min(VEN.list.length,Math.round(n*.27));
  for(const v of VEN.list){if(free.length<=n*.25||VEN.list.indexOf(v)>=want)break;const gs=AMB.grps.filter(g=>g.venue===v&&VCUST.includes(g.type));if(!gs.length)continue;venueSeat(free.pop(),gs[(Math.random()*gs.length)|0])}
  // the Atrium office gets one more desk worker per core
  const byCore=new Map();for(const c of civs)if(c.core&&!c.role){if(!byCore.has(c.core))byCore.set(c.core,c)}
  for(const c of byCore.values()){c.role='office';ambStop(c);if(!ambPick(c,true))c.role=null}};
 // put a calm civilian straight into a free spot of group g (round start, or an off-screen hand-over below)
 const VCUST=['dine','cafe','bwait','store','bankc'];
 function venueSeat(c,g,role){const s=g&&g.spots.find(s=>!s.occ&&(!s.res||s.res===c));if(!c||!s)return false;ambStop(c);if(role!==undefined)c.role=role;c.legs=0;c.core=null;c.route=null;
  c.g.position.set(s.x,0,s.z);c.last.copy(c.g.position);c.g.rotation.y=s.f;c.stuck=0;
  const T=AMT[g.type];c.act={g,s,ph:'do',t:rnd(0,T.dur[1]*.4),dur:rnd(T.dur[0],T.dur[1]),wp:null,i:0,ox:0,ot:rnd(2,5),v:Math.random()<.45,mY:0,mT:0};s.occ=c;c.lastG=g;c._ls=s;c._exit=c._pex=null;return true}
 /* lived-in rooms near the player: every 2 s, a venue within 32 m of the camera that is short of people takes one calm civilian who is
    out of sight (> 75 m from the camera, at street level, calm; may come from a far room; not staff of a near venue) and seats them there. The head count,
    roles and every alarm rule stay as they are; a venue inside a danger zone (AMB_DZ) is never filled. Host-side only logic (Math.random). */
 const VFILL={rest:4,cafe:3,bank:3,store:2},VSTAFF={rest:['waiter','serve'],bank:['teller','teller'],cafe:['clerk','clerk'],store:['clerk','clerk']};
 let vfT=0;
 const baseAmbTick=ambTick;ambTick=function(dt){baseAmbTick(dt);vfT-=dt;if(vfT>0||!VEN.list.length||(typeof state!=='undefined'&&state!=='play'&&state!=='intro'))return;vfT=2;
  const cp=cam.position,far=c=>{const p=c.g.position;return Math.hypot(p.x-cp.x,p.z-cp.z)>75&&p.y<1&&c.st==='walk'};
  const nearV=VEN.list.filter(v=>v.live&&v.vis&&Math.hypot(v.doorOut.x-cp.x,v.doorOut.z-cp.z)<32&&!ambBad(v.doorOut.x,v.doorOut.z));if(!nearV.length)return;
  for(const v of nearV){const gs=AMB.grps.filter(g=>g.venue===v);
   const [role,type]=VSTAFF[v.kind]||[],sg=gs.find(g=>g.type===type);
   if(sg&&!sg.spots.some(s=>s.occ)){const c=civs.find(c=>c.role===role&&far(c)&&!(c.act&&c.act.g&&nearV.includes(c.act.g.venue)));if(c&&venueSeat(c,sg))return}
   const occ=civs.filter(c=>c.st==='walk'&&c.act&&c.act.g&&c.act.g.venue===v&&!c.role).length;if(occ>=Math.max(1,Math.round((VFILL[v.kind]||2)*(VEN.n||45)/45)))continue;
   const cg=gs.filter(g=>VCUST.includes(g.type)&&g.spots.some(s=>!s.occ));if(!cg.length)continue;
   const c=civs.find(c=>!c.role&&!c.core&&far(c)&&!(c.act&&c.act.ph==='do'&&c.act.g&&(c.act.g.type==='chat'||c.act.g.type==='lchat')));if(c&&venueSeat(c,cg[(Math.random()*cg.length)|0]))return}};
 // simple far figures: map the new pose names onto existing civPose cases
 const SIMPLE={eat:'sit',sittalk:'sit',bwait:'sitphone',teller:'type',laptop:'type',counter:'standtype',serve:null};
 const baseCivPose=civPose;civPose=function(c,a,dt){const p=c.pose;if(p in SIMPLE){c.pose=SIMPLE[p];baseCivPose(c,a,dt);c.pose=p}else baseCivPose(c,a,dt)};
 /* ---- realistic citizens: life clips by pose / role, seat height, props (tray, phone); replaces updRealCivs ---- */
 const REAL_POSE={sit:'Sit',sitphone:'SitPhone',bwait:'SitPhone',type:'SitType',teller:'SitType',laptop:'SitType',eat:'SitEat',sittalk:'SitTalk',
  standtype:'Counter',recept:'Counter',counter:'Counter',vendor:'Counter',phone:'Phone',chat:'Talk',sitground:'SitGround',sitphone_g:'SitGround'};
 const SEATED=new Set(['Sit','SitPhone','SitType','SitEat','SitTalk','SitGround']);
 const trayGeo=vmerge([vpart(new T.CylinderGeometry(.2,.2,.015,14),0x8a8f94,0,0,0),vpart(new T.CylinderGeometry(.09,.09,.012,10),0xf4f2ee,.05,.013,.02),vpart(new T.CylinderGeometry(.03,.026,.1,8),0xd8e8f0,-.08,.058,-.04),vpart(new T.CylinderGeometry(.03,.026,.1,8),0xc07040,-.02,.058,-.1)]);
 const phoneGeo=vmerge([vpart(new T.BoxGeometry(.075,.15,.012),0x1b1e22,0,0,0),vpart(new T.BoxGeometry(.065,.13,.002),0x7fa6c8,0,0,.007)]);
 const _rv=new T.Vector3(),_rq=new T.Quaternion();
 function lifeReal(c,r){if(r.life)return r.life;r.holder.scale.setScalar(1/1.35);   // true height (1.62-1.82 m) inside the 1.35-scaled civilian group
  const bn={};r.holder.traverse(o=>{if(o.isBone){const n=o.name.replace(/^mixamorig\d*[:_]?/,'');if(!bn[n])bn[n]=o}});r.life={up:bn.LeftUpLeg,hL:bn.LeftHand,hR:bn.RightHand,tray:null,ph:null};return r.life}
 updRealCivs=function(dt){if(!civTpl.length)return;realT-=dt;
  if(realT<=0){realT=.35;const cp=cam.position;const cand=[];for(const c of civs){if(c.st==='gone')continue;const d=c.g.position.distanceToSquared(cp);if(d<REAL_R*REAL_R&&c.g.visible!==false)cand.push([d,c])}
   cand.sort((x,y)=>x[0]-y[0]);const next=new Set(cand.slice(0,REAL_MAX).map(x=>x[1]));
   for(const c of realSet)if(!next.has(c)&&c.real){c.real.holder.visible=false;const L=c.real.life;if(L){if(L.tray)L.tray.visible=false;if(L.ph)L.ph.visible=false}}
   realSet=next}
  for(const c of realSet){const r=realFor(c);if(!r)continue;r.holder.visible=true;const L=lifeReal(c,r);
   for(const ch of c.bod.children)if(ch!==r.holder)ch.visible=false;
   const st=c.st,mv=c.mv||0,pose=st==='walk'?c.pose:null;let k='Stand',ts=1;
   if(st==='hurt'||st==='dead')k=st==='hurt'&&c.t<7.5&&r.acts.Crawl&&r.acts.Crawl._clip.userData.mocap?'Crawl':'Down';/*[ANIM-MOCAP]*/
   else if(st==='danger'&&c.trap&&r.acts.WaveHelp)k='WaveHelp';/*[ANIM-MOCAP]*/
   else if(st==='held'||st==='danger'||st==='coerced'&&mv<.25)k='Cower';
   else if(pose==='serve')k=mv>.25?'Serve':'ServeIdle';
   else if(mv>.25){if(st==='walk'){k=mv>2.4?'Run':'Walk';ts=k==='Walk'?Math.max(.6,Math.min(1.6,mv/1.35)):Math.max(.7,mv/4.5)}else{k='Panic';ts=Math.max(.8,mv/4.2)}}
   else if(st==='panic')k='Cower';
   else if(st==='call')k='Phone';
   else if(pose&&REAL_POSE[pose])k=REAL_POSE[pose];
   if(!r.acts[k])k=SEATED.has(k)?'Sit':'Stand';
   const a=r.acts[k];if(a&&a!==r.cur){if(r.cur)r.cur.fadeOut(.25);a.reset().fadeIn(.25).play();r.cur=a;r.k=k}if(a)a.timeScale=ts;r.mixer.update(dt);
   // seat height: move the body so the hip joints sit LIFE_SEAT-ish above the actual seat (chairs .46, benches/sofas ~.45, ground)
   const seated=SEATED.has(r.k)&&st==='walk';let ty=0;
   if(seated&&L.up){const sh=r.k==='SitGround'?0:(c.act&&c.act.s&&c.act.s.sh)||.45;L.up.getWorldPosition(_rv);const want=c.g.position.y+sh+(r.k==='SitGround'?.1:.1);
    ty=clamp(r.holder.position.y+(want-_rv.y)/1.35,-.12,.12)}
   r.holder.position.y+=(ty-r.holder.position.y)*Math.min(1,dt*(seated?12:6));
   // props follow the hand bones in world space (no bone-axis guessing): tray on the left hand, phone in the right
   const tray=r.k==='Serve'||r.k==='ServeIdle',phone=r.k==='Phone'||r.k==='SitPhone';
   if(tray&&!L.tray){L.tray=new T.Mesh(trayGeo,ambMat);scene.add(L.tray);VEN.trays.push(L.tray)}
   if(L.tray){L.tray.visible=tray;if(tray){L.hL.getWorldPosition(_rv);L.tray.position.set(_rv.x+Math.sin(c.g.rotation.y)*.06,_rv.y+.07,_rv.z+Math.cos(c.g.rotation.y)*.06);L.tray.rotation.set(0,c.g.rotation.y,0)}}
   if(phone&&!L.ph){L.ph=new T.Mesh(phoneGeo,ambMat);scene.add(L.ph);VEN.trays.push(L.ph)}
   if(L.ph){L.ph.visible=phone;if(phone){L.hR.getWorldPosition(_rv);L.ph.position.copy(_rv);L.hR.getWorldQuaternion(_rq);L.ph.quaternion.copy(_rq)}}}
 };
 const baseSpawnCivs=spawnCivs;spawnCivs=function(n){for(const m of VEN.trays)scene.remove(m);VEN.trays=[];for(const c of civs)if(c.real&&c.real.life){c.real.life.tray=null;c.real.life.ph=null}return baseSpawnCivs(n)};
 /* ===== [LIFE-V] end ===== */
 /* ===== [TRAF] 交通載具 + 台灣街景 (Traffic_Drive / TW_Street, CC0 — see CREDITS_traffic.txt) =====
    Self-contained block; only wraps existing functions (buildCity, placeCars, buildFlow, update) and adds
    window.__traf (net snapshot field `tf`) and window.urbanTraffic (debug). Math.random is never used here (own seeded RNG),
    so the city / round random sequence of the main game is unchanged.
    - vehicles: GLBs from traffic_bin.js -> "kits": body meshes merged per material class, wheel / steer(fork) / door pivots kept as an
      Object3D rig per vehicle, drawn with InstancedMesh per kit+class (parked and moving vehicles of one kit share the batches).
      Wheels spin with speed, front wheels steer (rig: steer_FL/FR or fork -> wheel_*); door pivots are kept for later boarding.
    - parked: the PARK curb cars (old colliders kept) and the TPE 機車停車格 rows (old box scooters stay as the far LOD, colliders kept).
    - moving demo: 5 vehicles loop the plaza block on the inner lanes (right-hand traffic, right turns), stop for people, cars, crash
      sites, fighters nearby and red lights; never hurt anyone. Host-authoritative: host sends [s,v] per car (snapshot `tf`), guests follow.
    - street: mast-arm signals, walk signals + countdown boards (countdown.js digit masks, driven by server time), bus-stop signs, MRT
      entrance, food stalls, dual bins, power boxes, arcade roller shutters. Small 'prop' colliders, flow field rebuilt after placing. */
 const TRAF=(()=>{
  const st={loaded:[],failed:[],wheels:{},steer:{},doors:{},parked:0,moving:0,scooters:0,scoNear:0,props:{},shutters:0};
  stats.traffic=st;
  const BIN=window.URBAN_TRAF_BIN||{},KH=STREETS.KH,surf=(x,z)=>STREETS.surfH(x,z);
  const raw=n=>{const s=BIN[n];if(!s)return null;const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
  const hash=(x,z,k=0)=>seed(Math.round(x*73.1+z*191.7+k*977)+12345)();
  const V3=T.Vector3,M4=T.Matrix4,Q4=T.Quaternion,_q=new Q4(),_v=new V3(),_s=new V3(1,1,1),_m=new M4(),_m2=new M4(),Y=new V3(0,1,0),XA=new V3(1,0,0);
  const ZERO=new M4().makeScale(0,0,0);
  const matAt=(x,y,z,yaw,sx=1,sy=1,sz=1,out=new M4())=>out.compose(_v.set(x,y,z),_q.setFromAxisAngle(Y,yaw),_s.set(sx,sy,sz));
  /* ---- materials (cached; vertex colours carry the baked glTF factors) ---- */
  const MC={plain:std(0xffffff,.5,.22,{vertexColors:true}),glass:std(0x34424a,.08,.55,{transparent:true,opacity:.5,depthWrite:false})};
  const texMat=map=>MC['t'+map.uuid]||(MC['t'+map.uuid]=std(0xffffff,.56,.12,{map,vertexColors:true}));
  function maskMat(map,off){const m=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,map:map||null,toneMapped:false});
   m.onBeforeCompile=sh=>{sh.vertexShader='attribute float seg;\nattribute float imask;\nvarying float vOn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOn=mod(floor((imask+.5)/exp2(seg)),2.);');
    sh.fragmentShader='varying float vOn;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb*=mix('+off.toFixed(3)+',1.25,vOn);')};
   m.customProgramCacheKey=()=>'trafmask'+off+(map?'m':'');return m}
  /* ---- kits: GLB scene -> merged class geometries + pivot rig ---- */
  const RX={wheel:/^wheel_(FL|FR|RL|RR|ML|MR|F|R)$/,steer:/^(steer_FL|steer_FR|fork)$/,door:/^door_(FL|FR|RL|RR|L|R|rear_L|rear_R|front_a|front_b|mid|rear|cab)$/};
  const flat=a=>{if(!a.isInterleavedBufferAttribute)return a;const n=a.count,k=a.itemSize,r=new Float32Array(n*k),G=['getX','getY','getZ','getW'];for(let i=0;i<n;i++)for(let j=0;j<k;j++)r[i*k+j]=a[G[j]](i);return new T.BufferAttribute(r,k,a.normalized)};
  function prep(o,m,keepUV,seg){const g=new T.BufferGeometry();for(const k in o.geometry.attributes)g.setAttribute(k,flat(o.geometry.attributes[k]).clone());if(o.geometry.index)g.setIndex(o.geometry.index.clone());g.applyMatrix4(m);
   for(const k of Object.keys(g.attributes))if(!['position','normal','color','uv'].includes(k))g.deleteAttribute(k);
   if(!g.attributes.normal)g.computeVertexNormals();
   if(!g.attributes.color){const n=g.attributes.position.count;g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3))}
   if(keepUV&&!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
   if(!keepUV&&g.attributes.uv)g.deleteAttribute('uv');
   if(seg!==undefined)g.setAttribute('seg',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(seg),1));
   if(!g.index){const a=[];for(let i=0;i<g.attributes.position.count;i++)a.push(i);g.setIndex(a)}
   if(m.determinant()<0){const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}}
   return g}
  function guessWheels(root){   // fallback when a model has no wheel_* nodes: round, ground-touching meshes at the four corners
   const out=[];root.traverse(o=>{if(!o.isMesh)return;const b=new T.Box3().setFromObject(o),s=b.getSize(new V3());
    if(s.y>.25&&s.y<1.3&&b.min.y<.08&&Math.abs(s.y-s.z)<s.y*.25&&s.x<s.y){const p=new T.Object3D();p.name='wheel_auto'+out.length;b.getCenter(p.position);o.parent.add(p);out.push(p)}});
   return out.length>=2?out:[]}
  function makeKit(name,root,opt){if(opt.pre)opt.pre(root);root.updateMatrixWorld(true);const inv=new M4().copy(root.matrixWorld).invert();
   let wheels=[],steers=[],doors=[];root.traverse(o=>{if(o.isMesh)return;if(RX.wheel.test(o.name))wheels.push(o);else if(RX.steer.test(o.name))steers.push(o);else if(RX.door.test(o.name))doors.push(o)});
   let how='name';if(!wheels.length){wheels=guessWheels(root);root.updateMatrixWorld(true);how=wheels.length?'geometry':'none'}
   const under=o=>{for(let p=o;p&&p!==root;p=p.parent)if(wheels.includes(p))return p;return null};
   const grp=w=>/^wheel_(F|R)$/.test(w.name)?w.name:'W',proto={},wt=w=>{let n=0;w.traverse(o=>{if(o.isMesh)n+=o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count});return n};
   for(const w of wheels){const g=grp(w);if(!proto[g]||wt(w)<wt(proto[g]))proto[g]=w}   // lightest wheel of each group is drawn for all of them
   const body={},wheel={},masked={},boxes={},maps={};
   const put=(D,k,g)=>{(D[k]=D[k]||[]).push(g)};
   root.traverse(o=>{if(!o.isMesh||!o.visible)return;let cls=o.material.name||'plain';if(opt.drop&&opt.drop.test(o.name))return;
    const tex=cls.startsWith('tex_'),sg=opt.seg?opt.seg(o,cls):undefined;if(tex)maps[cls]=o.material.map;
    if(cls.startsWith('k_')&&sg===undefined)cls='plain';
    const w=opt.mergeWheels?null:under(o);
    if(w){if(proto[grp(w)]!==w)return;const m=new M4().copy(w.matrixWorld).invert().multiply(o.matrixWorld);put(wheel[grp(w)]=wheel[grp(w)]||{},cls,prep(o,m,tex));return}
    const m=new M4().copy(inv).multiply(o.matrixWorld),g=prep(o,m,tex||(sg!==undefined&&opt.segUV),sg);
    if(sg!==undefined){if(opt.segUV)opt.segUV(o,g);put(masked,'m',g);return}
    put(body,cls,g);g.computeBoundingBox();for(const n of[o.name,o.parent&&o.parent.name])if(n){(boxes[n]=boxes[n]||new T.Box3()).union(g.boundingBox)}});
   const merge=L=>{const g=L.length>1?T.BufferGeometryUtils.mergeBufferGeometries(L):L[0];g.computeBoundingSphere();g.computeBoundingBox();return g};
   const parts=D=>Object.keys(D).map(cls=>({cls,geo:merge(D[cls]),mat:cls==='glass'?MC.glass:cls.startsWith('tex_')?texMat(maps[cls]):MC.plain}));
   const K={name,parts:parts(body),wheelParts:{},how,rest:[],boxes,clsBox:{}};for(const p of K.parts)K.clsBox[p.cls]=p.geo.boundingBox;
   for(const g in wheel)K.wheelParts[g]=parts(wheel[g]);
   if(Object.keys(masked).length)K.masked={geo:merge(masked.m)};
   const bb=new T.Box3();for(const p of K.parts)bb.union(p.geo.boundingBox);K.bb=bb;K.len=bb.max.z-bb.min.z;K.wid=bb.max.x-bb.min.x;K.h=bb.max.y;
   // rig: the node tree without meshes (pivots only)
   const strip=o=>{const n=new T.Object3D();n.name=o.name;n.position.copy(o.position);n.quaternion.copy(o.quaternion);n.scale.copy(o.scale);for(const c of o.children)if(!c.isMesh||c.children.length)n.add(strip(c));return n};
   K.skel=strip(root);K.skel.position.set(0,0,0);K.skel.quaternion.identity();K.skel.scale.set(1,1,1);
   const wz=wheels.map(w=>w.getWorldPosition(new V3()));K.wheelR=wheels.length?Math.max(.2,Math.min(...wz.map(p=>p.y))):.33;
   K.wb=wheels.length>1?Math.max(...wz.map(p=>p.z))-Math.min(...wz.map(p=>p.z)):2.6;
   K.wheelNames=wheels.map(w=>w.name);K.steerNames=steers.map(s=>s.name);K.doorNames=doors.map(d=>d.name);
   st.wheels[name]=how+':'+K.wheelNames.join(',');st.steer[name]=K.steerNames.join(',')||'-';st.doors[name]=K.doorNames.join(',')||'（無獨立車門節點）';
   return K}
  /* ---- instanced batches ---- */
  class Batch{constructor(parts,cap,o={}){this.cap=cap;this.n=0;this.tint=!!o.tint;this.attr=o.attr||null;
    this.ims=parts.map(p=>{const geo=o.attr?p.geo.clone():p.geo;const im=new T.InstancedMesh(geo,p.mat,cap);im.count=0;im.frustumCulled=false;im.castShadow=!!(o.cast&&o.cast(p));im.receiveShadow=!o.noRecv;
     im.userData.traf=1;if(o.attr)geo.setAttribute(o.attr,new T.InstancedBufferAttribute(new Float32Array(cap),1));scene.add(im);return im})}
   begin(){this.n=0}
   push(m,a,c){if(this.n>=this.cap)return;for(const im of this.ims){im.setMatrixAt(this.n,m);if(this.attr)im.geometry.attributes[this.attr].array[this.n]=a;if(c&&this.tint&&im.material!==MC.plain&&im.material!==MC.glass)im.setColorAt(this.n,c)}this.n++}
   end(){for(const im of this.ims){im.count=this.n;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;if(this.attr)im.geometry.attributes[this.attr].needsUpdate=true}}}
  const kits={},wait={},B={};
  function need(n,opt,cb){if(kits[n]){cb(kits[n]);return}if(wait[n]){wait[n].push(cb);return}wait[n]=[cb];const buf=raw(n);
   const bad=e=>{if(e)console.warn('TRAF',n,e);st.failed.push(n);failed.push('traf:'+n)};if(!buf){bad();return}
   try{loader.parse(buf,'',g=>{try{kits[n]=makeKit(n,g.scene,opt||{});st.loaded.push(n);loaded++}catch(e){bad(e);return}for(const f of wait[n])f(kits[n]);dirtyProps=true},bad)}catch(e){bad(e)}}
  /* ---- vehicles ---- */
  const CAR_KITS=['family-sedan','city-taxi','non-step-city-bus','cargo-hauler-van'],SCO_KITS=['motor-scooter','delivery-scooter','touring-scooter'];
  const VB={},SB={};   // vehicle kit -> {body:Batch, wheels:{group:Batch}}; scooter kit -> Batch
  function vehBatches(K,cap){if(VB[K.name])return VB[K.name];const b={body:new Batch(K.parts,cap,{cast:p=>p.cls!=='glass'}),wheels:{}};
   for(const g in K.wheelParts)b.wheels[g]=new Batch(K.wheelParts[g],cap*(g==='W'?4:1),{cast:()=>false});return VB[K.name]=b}
  let VEH=[];   // {K,name,x,z,yaw,park,rig,wn,sn,spin,steer,v,s,col,hold}
  function makeVeh(name,x,z,yaw,park){const v={name,K:null,x,z,yaw,park,spin:0,steer:0,v:0,s:0,hold:0,col:null};VEH.push(v);return v}
  function bindVeh(v){const K=kits[v.name];if(!K||v.K)return;v.K=K;v.rig=K.skel.clone(true);v.wn=[];v.sn=[];
   v.rig.traverse(o=>{if(K.wheelNames.includes(o.name))v.wn.push({o,q:o.quaternion.clone(),g:/^wheel_(F|R)$/.test(o.name)?o.name:'W'});if(K.steerNames.includes(o.name))v.sn.push({o,q:o.quaternion.clone()})});
   v.doors=[];v.rig.traverse(o=>{if(K.doorNames.includes(o.name))v.doors.push(o)});v.mat=new M4();v.wm=v.wn.map(()=>new M4());v.dirty=true}
  function poseVeh(v){if(!v.K)return;for(const w of v.wn)w.o.quaternion.copy(w.q).premultiply(_q.setFromAxisAngle(XA,v.spin));
   for(const s of v.sn)s.o.quaternion.copy(s.q).multiply(_q.setFromAxisAngle(Y,v.steer));
   v.rig.position.set(v.x,v.y||0,v.z);v.rig.quaternion.setFromAxisAngle(Y,v.yaw);v.rig.updateMatrixWorld(true);v.mat.copy(v.rig.matrixWorld);
   v.wn.forEach((w,i)=>v.wm[i].copy(w.o.matrixWorld));v.dirty=false}
  /* moving demo: rounded square around the plaza block on the inner lanes (x/z = +-48.25), right turns (right-hand traffic) */
  const LH=ROADS[1]-1.75,RT=7,SL=2*(LH-RT),AL=Math.PI*RT/2,PL=4*(SL+AL),STOPF=LH-RT+(ROADS[1]-12.4-.25);
  const SEG=[[[LH,-LH+RT],[0,1],[LH-RT,LH-RT]],[[LH-RT,LH],[-1,0],[-LH+RT,LH-RT]],[[-LH,LH-RT],[0,-1],[-LH+RT,-LH+RT]],[[-LH+RT,-LH],[1,0],[LH-RT,-LH+RT]]];
  function pathAt(s,o){s=((s%PL)+PL)%PL;const k=Math.floor(s/(SL+AL)),u=s-k*(SL+AL),[p0,h,c]=SEG[k];
   if(u<SL){o.x=p0[0]+h[0]*u;o.z=p0[1]+h[1]*u;o.hx=h[0];o.hz=h[1];o.arc=false;o.u=u}
   else{const a=k*Math.PI/2+(u-SL)/RT;o.x=c[0]+RT*Math.cos(a);o.z=c[1]+RT*Math.sin(a);o.hx=-Math.sin(a);o.hz=Math.cos(a);o.arc=true;o.u=u}
   o.k=k;o.axis=k%2?'x':'z';o.yaw=Math.atan2(o.hx,o.hz);return o}
  const P1={},P2={};
  const FLEET=['non-step-city-bus','family-sedan','city-taxi','cargo-hauler-van','family-sedan'];
  let MOV=[];
  /* signal timing (shared by lamps, countdowns and the demo cars): server time on a friend-room match, wall clock otherwise */
  const CYC=48;
  const tNow=()=>{const N=window.URBAN_NET;return((N&&N.mode&&N.tr&&N.tr.serverNow)?N.tr.serverNow():Date.now())/1000};
  function phase(t){const u=((t%CYC)+CYC)%CYC;return{u,z:u<19?'G':u<22?'A':'R',x:u>=24&&u<43?'G':u>=43&&u<46?'A':'R',
   pz:u<15?15-u:-1,px:u>=24&&u<39?39-u:-1}}   // pz: pedestrians walking along z (parallel to the N-S traffic), seconds of walk left
  const net=()=>{const N=window.URBAN_NET;return N&&N.mode||null};
  let netIn=null;
  function simMove(dt){const ph=phase(tNow()),mode=net();if(!MOV.length)return;
   if(mode==='guest'||mode==='spect'){if(netIn&&netIn.length===MOV.length)MOV.forEach((v,i)=>{const[s,sp]=netIn[i];let d=((s-v.s+PL*1.5)%PL)-PL/2;if(Math.abs(d)>25){v.s=s;d=0}
     const ds=Math.max(0,sp*dt+d*Math.min(1,dt*4));v.s=(v.s+ds)%PL;v.v=ds/Math.max(dt,1e-3)});
    for(const v of MOV)placeMover(v,dt);return}
   const ord=MOV.slice().sort((a,b)=>a.s-b.s);
   for(let i=0;i<ord.length;i++){const v=ord[i],nx=ord[(i+1)%ord.length],K=v.K;if(!K){continue}
    pathAt(v.s,P1);const hl=K.len/2;let lim=1e9;
    if(nx!==v&&nx.K){const gap=((nx.s-v.s+PL)%PL)-hl-nx.K.len/2-2.2;lim=Math.min(lim,gap)}
    // people, fighters, crash sites: sample the path ahead of the bumper
    const look=3+v.v*v.v/9+2,pts=obst();
    for(let d=0;d<=look;d+=1.2){pathAt(v.s+hl+d,P2);for(const p of pts){if(Math.abs(p.x-P2.x)>4.5||Math.abs(p.z-P2.z)>4.5)continue;
      if(Math.hypot(p.x-P2.x,p.z-P2.z)<K.wid/2+p.r){lim=Math.min(lim,d-.6);break}}if(lim<d)break}
    for(const f of[F.h,F.v]){const p=f.g.position;if(f.hp>0&&p.y<3&&Math.hypot(p.x-P1.x,p.z-P1.z)<hl+1.6){const dx=p.x-P1.x,dz=p.z-P1.z,fw=dx*P1.hx+dz*P1.hz,lt=-dx*P1.hz+dz*P1.hx;if(Math.abs(fw)<hl+1.2&&Math.abs(lt)<K.wid/2+1.4)v.hold=1.5}}
    // red / amber light at the stop line of the junction ahead (straights only)
    if(!P1.arc){const lt=ph[P1.axis],dl=STOPF-(P1.u+hl);if(lt!=='G'&&dl>-.3&&(lt==='R'||dl>v.v*v.v/9-.5))lim=Math.min(lim,Math.max(0,dl))}
    if(v.hold>0){v.hold-=dt;lim=0}
    let vmax=P1.arc?4.2:7.2;if(!P1.arc){const toArc=SL-P1.u;vmax=Math.min(vmax,Math.sqrt(4.2*4.2+2*2.2*Math.max(0,toArc-hl*.3)))}
    const vt=lim<=.05?0:Math.min(vmax,Math.sqrt(2*4.5*Math.max(0,lim)));
    v.v=vt>v.v?Math.min(vt,v.v+2.2*dt):Math.max(vt,v.v-(lim<1?40:7.5)*dt);
    v.s=(v.s+v.v*dt)%PL}
   for(const v of MOV)placeMover(v,dt)}
  function obst(){if(obst.t===frameN)return obst.L;const L=obst.L||(obst.L=[]);L.length=0;
   for(const f of[F.h,F.v]){const p=f.g.position;if(p.y<3)L.push({x:p.x,z:p.z,r:.9})}
   for(const c of civs){if(c.st==='gone')continue;const p=c.g.position;if(p.y<2.5)L.push({x:p.x,z:p.z,r:.75})}
   for(const e of events){if(e.type==='crash')L.push({x:e.x,z:e.z,r:4.2});
    // INC responders (fire engine / ambulance) park on the nearest main road within ~30 m of an incident: keep that stretch clear
    for(const R of ROADS){const ax=Math.abs(e.x-R)<20?'z':Math.abs(e.z-R)<20?'x':null;if(!ax)continue;const t=ax==='z'?e.z:e.x;for(let d=-30;d<=30;d+=3)L.push(ax==='z'?{x:R,z:t+d,r:3.6}:{x:t+d,z:R,r:3.6})}}
   const iv=window.__inc&&typeof window.__inc.vehPts==='function'?window.__inc.vehPts():null;if(Array.isArray(iv))for(const q of iv)L.push({x:q[0],z:q[1],r:q[2]||3});   // optional INC hook [[x,z,r],...]
   obst.t=frameN;return L}
  function placeMover(v,dt){const K=v.K;if(!K)return;pathAt(v.s,P1);v.x=P1.x;v.z=P1.z;v.yaw=P1.yaw;
   pathAt(v.s+K.wb*.5,P2);const tgt=P2.arc?-Math.atan(K.wb/RT)*.92:0;v.steer+=(tgt-v.steer)*Math.min(1,dt*5);
   v.spin=(v.spin+v.v*dt/K.wheelR)%(Math.PI*2);v.dirty=true;
   if(v.col){const c=Math.abs(Math.cos(v.yaw)),s=Math.abs(Math.sin(v.yaw)),hl=K.len/2-.15,hw=K.wid/2-.05;let ex=c*hw+s*hl,ez=c*hl+s*hw;
    if(c>.3&&s>.3){const m=(hl+hw)*.62;ex=Math.min(ex,m);ez=Math.min(ez,m)}
    Object.assign(v.col,{x0:v.x-ex,x1:v.x+ex,z0:v.z-ez,z1:v.z+ez,y0:0,y1:K.h})}}
  /* ---- parked cars (PARK curb spots) and TPE scooters ---- */
  const PARK_KIT=['family-sedan','city-taxi','family-sedan','city-taxi','city-taxi','family-sedan','city-taxi','family-sedan'];
  let SCO=null;   // {im, src:[Matrix4], list:[{i,x,z,m,c,kit}]}
  function grabScooters(){SCO=null;const n=(window.urbanTPE&&urbanTPE.stat.scooters)||0;if(!n)return;
   const im=scene.children.find(o=>o.isInstancedMesh&&!o.userData.traf&&o.count===n&&o.instanceColor&&o.material&&o.material.vertexColors&&o.material.roughness===.45&&o.material.metalness===.2);
   if(!im)return;const src=[],list=[],c=new T.Color(),p=new V3(),q=new Q4(),s=new V3();
   for(let i=0;i<n;i++){const m=new M4();im.getMatrixAt(i,m);src.push(m);m.decompose(p,q,s);im.getColorAt(i,c);const r=hash(p.x,p.z,3);
    list.push({i,x:p.x,z:p.z,m:m.clone(),c:new T.Color(1,1,1).lerp(c,.32),kit:r<.5?SCO_KITS[0]:r<.75?SCO_KITS[1]:SCO_KITS[2]})}
   SCO={im,src,list};st.scooters=n}
  /* ---- street props ---- */
  const PROP={};   // kind -> [{x,y,z,yaw,sx,sy,sz,...}]
  const J=[];for(const X of ROADS)for(const Z of ROADS)J.push([X,Z]);
  function placeProps(){for(const k in PROP)delete PROP[k];const add=(k,o)=>{(PROP[k]=PROP[k]||[]).push(o);return o};
   const pc=(x,z,w,d,h,yaw=0)=>{const sw=Math.abs(Math.sin(yaw))>.7;addCol({x0:x-(sw?d:w)/2,x1:x+(sw?d:w)/2,z0:z-(sw?w:d)/2,z1:z+(sw?w:d)/2,y0:0,y1:h,kind:'prop',traf:1})};
   for(const[X,Z]of J){
    for(const[hx,hz]of[[0,1],[0,-1],[1,0],[-1,0]]){const rx=-hz,rz=hx,x=X+hx*13.5+rx*7.7,z=Z+hz*13.5+rz*7.7;   // far-right corner of each approach, arm over the lanes
     add('mast',{x,z,y:surf(x,z),yaw:Math.atan2(-hx,-hz),axis:hz?'z':'x'});pc(x,z,.4,.4,6.4)}
    for(const sx of[-1,1])for(const sz of[-1,1]){
     const ax=X+sx*7.6,az=Z+sz*11.8;add('walk',{x:ax,z:az,y:surf(ax,az),yaw:Math.atan2(-sx,0),ped:'px'});pc(ax,az,.3,.3,3.4);    // crosswalk across the N-S road
     const bx=X+sx*11.8,bz=Z+sz*7.6;add('walk',{x:bx,z:bz,y:surf(bx,bz),yaw:Math.atan2(0,-sz),ped:'pz'});pc(bx,bz,.3,.3,3.4);    // crosswalk across the E-W road
     if(hash(X,Z,sx*3+sz)<.5){const w=PROP.walk[PROP.walk.length-2];add('power',{x:w.x,z:w.z,y:w.y,yaw:w.yaw,pole:1})}}   // 配電箱 strapped to the back of the walk-signal pole
    {const bx=X-Math.sign(X)*8.3,bz=Z+Math.sign(Z)*15.5;add('bin',{x:bx,z:bz,y:surf(bx,bz),yaw:Math.sign(X)>0?Math.PI/2:-Math.PI/2});pc(bx,bz,1.1,.56,1.05,Math.PI/2)}}
   // bus-stop signs + a bin beside each shelter (shelter spots recomputed exactly like STREETS)
   const clearOf=(x,z,r=2)=>lamps.every(l=>Math.hypot(l.g.position.x-x,l.g.position.z-z)>r)&&PROPS.every(p=>Math.hypot(p[1]-x,p[2]-z)>r+.6);
   const onSide=(ax,R,d,t)=>ax==='z'?[R+d,t]:[t,R+d];
   for(const[ax,R,s,t]of[['x',50,-1,-100],['z',-50,-1,100],['x',-50,1,100]]){let tt=t;for(let k=0;k<6&&!(clearOf(...onSide(ax,R,s*9.6,tt),2.6));k++)tt+=2.5;
    const[x,z]=onSide(ax,R,s*7.75,tt+3.1),yaw=ax==='z'?0:Math.PI/2;add('busstop',{x,z,y:surf(x,z),yaw,label:true});pc(x,z,.3,.3,3);
    const[bx,bz]=onSide(ax,R,s*10.45,tt-3.2);add('bin',{x:bx,z:bz,y:surf(bx,bz),yaw:Math.atan2(ax==='z'?-s:0,ax==='z'?0:-s)});pc(bx,bz,1.1,.56,1.05,ax==='z'?Math.PI/2:0)}
   // plaza: MRT entrance + two food stalls + bins (first candidate spot that is clear of every collider and ambient spot)
   const free=(x,z,w,d,m=1.2)=>!cols.some(c=>!c.off&&c.y1>.3&&x+w/2+m>c.x0&&x-w/2-m<c.x1&&z+d/2+m>c.z0&&z-d/2-m<c.z1);
   const putFirst=(k,cand,w,d,h,o)=>{for(const[x,z,yaw]of cand){const sw=Math.abs(Math.sin(yaw))>.7;if(!free(x,z,sw?d:w,sw?w:d))continue;add(k,Object.assign({x,z,y:surf(x,z),yaw},o));pc(x,z,w,d,h,yaw);return true}return false};
   putFirst('subway',[[33,-3,Math.PI/2],[-33,3,-Math.PI/2],[33,6,Math.PI/2],[-33,-6,-Math.PI/2],[0,36.5,Math.PI],[0,-36.5,0],[30,30,Math.PI/2]],2.5,6.6,5.9,{label:true});
   putFirst('stall',[[-31,-8,Math.PI/2],[-31,9,Math.PI/2],[31,12,-Math.PI/2],[-12,37,Math.PI],[12,-37,0],[-36,-26,Math.PI/2]],3.2,1.8,2.4,{label:0});
   putFirst('stall',[[31,-14,-Math.PI/2],[-31,16,Math.PI/2],[14,37,Math.PI],[-14,-37,0],[36,26,-Math.PI/2],[-36,26,Math.PI/2]],3.2,1.8,2.4,{label:1});
   putFirst('bin',[[27,-3,0],[-27,3,0],[27,8,0],[-27,-8,0]],1.1,.56,1.05);putFirst('bin',[[-27,-12,0],[27,14,0],[-20,30,0],[20,-30,0]],1.1,.56,1.05);
   // arcade roller shutters: ~22% of the shop fronts under a 騎樓 are closed (flat on the shop front, no collider)
   let n=0;for(const b of blds){const t=b.tpe;if(!t||!t.arc||!t.arc.length||!b.shopFronts)continue;const w=b.w+.1,d=b.d+.1;
    const F=[[-w/2,d/2,1,0,0,1],[w/2,-d/2,-1,0,0,-1],[w/2,d/2,0,-1,1,0],[-w/2,-d/2,0,1,-1,0]];
    for(const fr of b.shopFronts){if(!t.arc.includes(fr.face)||fr.t1-fr.t0<3.2||hash(b.x+fr.t0,b.z,fr.face)>.22)continue;const[ax,az,tx,tz,nx,nz]=F[fr.face],tm=(fr.t0+fr.t1)/2,L=fr.t1-fr.t0-.5;
     const x=b.x+ax+tx*tm+nx*.2,z=b.z+az+tz*tm+nz*.2;add('shutter',{x,z,y:surf(x,z),yaw:Math.atan2(nx,nz),sx:Math.min(1.7,L/3.78),sy:.93,b});n++}}
   st.shutters=n;for(const k in PROP)st.props[k]=PROP[k].length;dirtyProps=true}
  /* ---- prop kits (loaded once) ---- */
  const PK={mast:'horizontal-traffic-signal',walk:'walk-signal',count:'walk-countdown',busstop:'bus-stop',subway:'subway-entrance',stall:'street-food-stall-cart',bin:'dual-bin',power:'power_box_01',shutter:'arcade-shutter'};
  const SIGC={k_lamp_red:[0,[1,.1,.06]],k_lamp_amber:[1,[1,.55,.06]],k_lamp_green:[2,[.15,1,.55]],k_ped_red:[3,[1,.12,.08]],k_ped_green:[4,[.2,1,.5]]};
  let walkAtlas=null;
  const OPT={
   'horizontal-traffic-signal':{seg:(o,c)=>SIGC[c]?SIGC[c][0]:undefined,mirror:true},
   'walk-signal':{seg:(o,c)=>c==='k_lamp_hand'?0:c==='k_lamp_walk'?1:undefined,segUV:(o,g)=>{const uv=g.attributes.uv,h=o.material.name==='k_lamp_hand';
     if(!walkAtlas){const cv=document.createElement('canvas');cv.width=512;cv.height=256;walkAtlas={cv,t:new T.CanvasTexture(cv)};walkAtlas.t.flipY=false;walkAtlas.t.encoding=T.sRGBEncoding}
     const img=(o.material.emissiveMap||o.material.map||{}).image;if(img)try{walkAtlas.cv.getContext('2d').drawImage(img,h?0:256,0,256,256);walkAtlas.t.needsUpdate=true}catch(e){}
     for(let i=0;i<uv.count;i++)uv.setX(i,(h?0:.5)+uv.getX(i)*.5)}},
   'walk-countdown':{seg:o=>{const m=/^digit_(\d)_(\d)$/.exec(o.name);return m?(+m[1])*7+(+m[2]):undefined}},
   'power_box_01':{pre:r=>{const d=r.getObjectByName('power_box_01_door');if(d)d.quaternion.identity()}},   // door closed
   'street-food-stall-cart':{mergeWheels:true},'motor-scooter':{mergeWheels:true},'delivery-scooter':{mergeWheels:true},'touring-scooter':{mergeWheels:true}};
  const PB={};   // kind -> {body:Batch, mask:Batch}
  function dropBatch(b){for(const x of[b.body,b.mask])if(x)for(const im of x.ims){scene.remove(im);if(x.attr)im.geometry.dispose()}}
  function propBatch(kind){const n=(PROP[kind]||[]).length;if(PB[kind]&&PB[kind].body.cap>=n)return PB[kind];if(PB[kind]){dropBatch(PB[kind]);delete PB[kind]}
   const K=kits[PK[kind]];if(!K)return null;const cap=Math.max(8,Math.ceil(n*1.3)+6);
   if(kind==='mast'&&!K.mirrored){K.mirrored=1;for(const p of K.parts.concat(K.masked?[K.masked]:[]))mirrorGeo(p.geo)}   // arm towards the driver's left (right-hand traffic)
   if(kind==='mast'&&K.masked){const c=K.masked.geo.attributes.color,sg=K.masked.geo.attributes.seg;for(let i=0;i<c.count;i++){const e=Object.values(SIGC).find(v=>v[0]===sg.getX(i));if(e)c.setXYZ(i,...e[1])}}
   const b={body:new Batch(K.parts,cap,{cast:p=>kind==='mast'||kind==='subway'||kind==='walk'||kind==='busstop'||kind==='stall'})};
   if(K.masked)b.mask=new Batch([{geo:K.masked.geo,mat:maskMat(kind==='walk'&&walkAtlas?walkAtlas.t:null,kind==='count'?.06:.13)}],cap,{attr:'imask',noRecv:true});
   return PB[kind]=b}
  function countBatch(n){const C=kits[PK.count];if(!C||!C.masked)return null;if(PB.count&&PB.count.body.cap>=n)return PB.count;if(PB.count)dropBatch(PB.count);const cap=Math.ceil(n*1.3)+6;
   return PB.count={body:new Batch(C.parts,cap,{}),mask:new Batch([{geo:C.masked.geo,mat:maskMat(null,.06)}],cap,{attr:'imask',noRecv:true})}}
  function mirrorGeo(g){g.scale(-1,1,1);const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}g.index.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()}
  const DIG=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'].map(s=>[...s].reduce((a,c,j)=>a|(c==='1'?1<<j:0),0));
  const digits=t=>{const s=String(Math.max(0,Math.min(99,Math.floor(t)))).padStart(2,'0');return DIG[+s[0]]|(DIG[+s[1]]<<7)};
  /* ---- labels (本地化標示): one canvas atlas, one merged mesh ---- */
  const FONT='"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  const LBC=document.createElement('canvas');LBC.width=1024;LBC.height=512;const LBT=new T.CanvasTexture(LBC);LBT.encoding=T.sRGBEncoding;LBT.anisotropy=4;
  {const g=LBC.getContext('2d'),cell=(i,f)=>{const x=(i%4)*256,y=Math.floor(i/4)*128;g.save();g.translate(x,y);f(g);g.restore()},T2=(g,t,x,y,px,c,w=240)=>{g.fillStyle=c;g.font=`900 ${px}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y,w)};
   cell(0,g=>{g.fillStyle='#f2c230';g.fillRect(0,0,256,128);g.fillStyle='#1f6e43';g.fillRect(0,0,256,30);T2(g,'公車站',128,15,24,'#fff');T2(g,'新生路口',128,58,34,'#1a1a1a');T2(g,'18 · 236 · 復興幹線',128,100,22,'#1a1a1a')});
   cell(1,g=>{g.fillStyle='#174a9c';g.fillRect(0,0,256,128);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(8,8,240,112);T2(g,'捷運',78,64,46,'#fff',120);g.fillStyle='#fff';g.fillRect(140,26,2,76);T2(g,'MRT',198,46,30,'#fff',96);T2(g,'2 號出口',198,88,22,'#ffe27a',100)});
   cell(2,g=>{g.fillStyle='#c4161c';g.fillRect(0,0,256,128);T2(g,'鹽酥雞',128,52,58,'#ffe14a');T2(g,'甜不辣 · 米血 · 四季豆',128,104,20,'#fff')});
   cell(3,g=>{g.fillStyle='#f4e3b5';g.fillRect(0,0,256,128);g.fillStyle='#7a1f14';g.fillRect(0,96,256,32);T2(g,'臭豆腐',128,50,58,'#7a1f14');T2(g,'麻辣 · 清蒸 · 酥炸',128,112,20,'#fff')});
   cell(4,g=>{g.fillStyle='#3b4a52';g.fillRect(0,0,256,128);T2(g,'一般垃圾',128,64,44,'#fff')});
   cell(5,g=>{g.fillStyle='#1f7a4a';g.fillRect(0,0,256,128);T2(g,'資源回收',128,64,44,'#fff')});
   cell(6,g=>{const gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#6d6a66');gr.addColorStop(1,'#0c0c0d');g.fillStyle=gr;g.fillRect(0,0,256,128);g.fillStyle='rgba(0,0,0,.38)';for(let i=0;i<16;i++)g.fillRect(i*16,0,3,128)})}
  const LBM=std(0xffffff,.6,0,{map:LBT,emissive:0xffffff,emissiveMap:LBT,emissiveIntensity:.32,polygonOffset:true,polygonOffsetFactor:-2});
  const UVC=i=>{const c=i%4,r=Math.floor(i/4);return[c/4,1-(r+1)/4,(c+1)/4,1-r/4]};
  let LBMesh=null;
  function labels(){if(LBMesh){scene.remove(LBMesh);LBMesh.geometry.dispose();LBMesh=null}const L=[];
   const quad=(M,cx,cy,cz,w,h,cellI,back)=>{const g=new T.PlaneGeometry(w,h),[u0,v0,u1,v1]=UVC(cellI),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)?u1:u0,uv.getY(i)?v1:v0);
    if(back)g.rotateY(Math.PI);g.translate(cx,cy,cz);g.applyMatrix4(M);L.push(g)};
   const box=(k,n)=>kits[PK[k]]&&kits[PK[k]].boxes[n];
   for(const p of PROP.busstop||[]){const K=kits[PK.busstop],b=K&&K.clsBox.tex_bus_sign_face_color;if(!b)continue;const M=matAt(p.x,p.y-K.bb.min.y,p.z,p.yaw),c=b.getCenter(new V3()),sz=b.getSize(new V3());
    for(const s of[1,-1])quad(M,c.x,c.y,s>0?b.max.z+.006:b.min.z-.006,sz.x*.9,Math.min(sz.y*.9,sz.x*.45),0,s<0)}
   for(const p of PROP.subway||[]){const b=box('subway','sign_plate');if(!b)continue;const M=matAt(p.x,p.y,p.z,p.yaw),c=b.getCenter(new V3()),sz=b.getSize(new V3());
    for(const s of[1,-1])quad(M,c.x,c.y,c.z+s*(sz.z/2+.02),Math.max(sz.x,.9)*.92,Math.max(sz.x,.9)*.46,1,s<0)
    {const K=kits[PK.subway],bb=K.bb,g=new T.PlaneGeometry(bb.max.z-bb.min.z-.5,bb.max.x-bb.min.x-.45),[u0,v0,u1,v1]=UVC(6),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)?u1:u0,uv.getY(i)?v1:v0);
     g.rotateX(-Math.PI/2);g.rotateY(Math.PI/2);g.translate((bb.min.x+bb.max.x)/2,.025,(bb.min.z+bb.max.z)/2);g.applyMatrix4(M);L.push(g)}}
   for(const p of PROP.stall||[]){const K=kits[PK.stall];if(!K)continue;const b=K.bb,M=matAt(p.x,p.y,p.z,p.yaw);
    for(const s of[1,-1])quad(M,(b.min.x+b.max.x)/2,b.max.y+.32,(b.min.z+b.max.z)/2+s*.02,1.5,.75,2+(p.label||0),s<0)}
   for(const p of PROP.bin||[]){const b0=box('bin','label0'),b1=box('bin','label1');if(!b0||!b1)continue;const M=matAt(p.x,p.y,p.z,p.yaw);
    for(const[b,i]of[[b0,4],[b1,5]]){const c=b.getCenter(new V3());quad(M,c.x,c.y,b.max.z+.006,.31,.155,i,false)}}
   if(!L.length)return;const geo=T.BufferGeometryUtils.mergeBufferGeometries(L);LBMesh=new T.Mesh(geo,LBM);LBMesh.receiveShadow=true;LBMesh.userData.traf=1;scene.add(LBMesh)}
  /* ---- draw ---- */
  let dirtyProps=true,propT=0,scoT=0,frameN=0,lastPh=null;
  const R={low:[60,30,45,14],balanced:[95,48,70,24],high:[130,70,95,36]};   // vehicle body / wheels / prop radius / near-scooter count
  const tmpC=new T.Color();
  function drawVehicles(){const cp=cam.position,[RV,RW]=R[q]||R.balanced;
   for(const n in VB){VB[n].body.begin();for(const g in VB[n].wheels)VB[n].wheels[g].begin()}
   for(const v of VEH){if(!v.K)bindVeh(v);if(!v.K)continue;const b=vehBatches(v.K,16);if(v.dirty)poseVeh(v);const d2=(v.x-cp.x)**2+(v.z-cp.z)**2;if(d2>RV*RV)continue;b.body.push(v.mat);
    if(d2<RW*RW)v.wn.forEach((w,i)=>{const wb=b.wheels[w.g];if(wb)wb.push(v.wm[i])})}
   for(const n in VB){VB[n].body.end();for(const g in VB[n].wheels)VB[n].wheels[g].end()}}
  function drawScooters(){if(!SCO)return;const cp=cam.position,[, ,RP,NM]=R[q]||R.balanced,near=[];
   for(const s of SCO.list){const d2=(s.x-cp.x)**2+(s.z-cp.z)**2;if(d2<(RP*.42)**2&&kits[s.kit])near.push([d2,s])}
   near.sort((a,b)=>a[0]-b[0]);const pick=new Set(near.slice(0,NM).map(a=>a[1]));
   for(const k of SCO_KITS)if(kits[k]){const b=SB[k]||(SB[k]=new Batch(kits[k].parts,40,{cast:p=>p.cls.startsWith('tex_'),tint:true}));b.begin()}
   for(const s of SCO.list){const on=pick.has(s);if(on!==s.on){s.on=on;SCO.im.setMatrixAt(s.i,on?ZERO:SCO.src[s.i]);SCO.dirty=true}if(on)SB[s.kit].push(s.m,0,s.c)}
   for(const k of SCO_KITS)if(SB[k])SB[k].end();if(SCO.dirty){SCO.im.instanceMatrix.needsUpdate=true;SCO.dirty=false}st.scoNear=pick.size}
  function drawProps(force){const cp=cam.position,[, ,RP]=R[q]||R.balanced,ph=phase(tNow()),blink=(tNow()*2|0)%2===0;
   for(const kind in PROP){const b=propBatch(kind);if(!b)continue;const list=PROP[kind],rad=kind==='mast'?RP*1.25:kind==='shutter'?RP*.7:RP;
    b.body.begin();if(b.mask)b.mask.begin();const cb=kind==='walk'&&countBatch(list.length);if(cb){cb.body.begin();cb.mask.begin()}
    for(const p of list){if((p.x-cp.x)**2+(p.z-cp.z)**2>rad*rad)continue;if(p.b&&(p.b.dead||p.b.frame||p.b.falling))continue;
     const M=p.M||(p.M=p.pole?matAt(p.x,p.y,p.z,p.yaw).multiply(poleOff()):matAt(p.x,p.y+(kind==='busstop'?-kits[PK.busstop].bb.min.y:0),p.z,p.yaw,p.sx||1,p.sy||1,1));b.body.push(M);
     if(kind==='mast'){const a=ph[p.axis],pd=p.axis==='z'?ph.pz:ph.px;b.mask.push(M,(a==='R'?1:a==='A'?2:4)|(pd>=0?(pd>4||blink?16:0):8))}
     if(kind==='walk'){const left=ph[p.ped];b.mask.push(M,left>=0?(left>4||blink?2:0):1);
      if(cb){const C=kits[PK.count],off=walkCountOff();const CM=p.CM||(p.CM=M.clone().multiply(off));cb.body.push(CM);cb.mask.push(CM,left>=0?digits(Math.ceil(left)):0)}}}
    b.body.end();if(b.mask)b.mask.end();if(cb){cb.body.end();cb.mask.end()}}}
  let wco=null,pbo=null;
  function poleOff(){if(pbo)return pbo;const K=kits[PK.power],W=kits[PK.walk],c=K.bb.getCenter(new V3()),wb=W.bb;   // pole at the walk signal's origin; box behind it, door facing away from the lamps
   return pbo=new M4().makeTranslation(0,1.15,wb.min.z-.02-(K.bb.max.z-K.bb.min.z)/2).multiply(new M4().makeRotationY(Math.PI)).multiply(new M4().makeTranslation(-c.x,-c.y,-c.z))}
  function walkCountOff(){if(wco)return wco;const K=kits[PK.walk],k2=kits[PK.count];const lb=K.masked?K.masked.geo.boundingBox:K.bb,cb=k2.bb;
   // below the lamp heads, flush with their front: the board is positioned on its own (countdown.js drives only the digits)
   return wco=new M4().makeTranslation((lb.min.x+lb.max.x)/2,lb.min.y-(cb.max.y-cb.min.y)-.06,lb.max.z-cb.max.z+.02)}
  /* ---- city build hook ---- */
  function onBuild(){VEH=[];MOV=[];netIn=null;for(const n in VB){for(const im of VB[n].body.ims)im.count=0;for(const g in VB[n].wheels)for(const im of VB[n].wheels[g].ims)im.count=0}
   // parked curb cars: same spots / colliders as before, new models; the old clones are hidden once the kits are in
   PARK.forEach(([x,z,r],i)=>{const v=makeVeh(PARK_KIT[i%PARK_KIT.length],x,z,r,true);v.y=0});st.parked=PARK.length;
   FLEET.forEach((n,i)=>{const v=makeVeh(n,0,0,0,false);v.s=i*PL/FLEET.length+3;v.col=addCol({x0:0,x1:0,z0:0,z1:0,y0:-6,y1:-5,kind:'prop',traf:'car'});MOV.push(v)});
   st.moving=MOV.length;for(const v of MOV){if(!v.K)bindVeh(v);placeMover(v,0)}
   grabScooters();placeProps();flowDirty=true}
  function hideOldCars(){if(!CAR_KITS.every(n=>kits[n]))return;for(const o of placed)if(o.userData.car)o.visible=false}
  function tick(dt){frameN++;
   if(dirtyProps){dirtyProps=false;hideOldCars();labels();propT=0;scoT=0}
   simMove(dt);drawVehicles();
   scoT-=dt;if(scoT<=0){scoT=.3;drawScooters()}
   propT-=dt;if(propT<=0){propT=.25;drawProps()}}
  // kick off loading (parse is async; batches appear when each kit is in)
  for(const n of CAR_KITS)need(n,OPT[n],()=>{});
  for(const n of SCO_KITS)need(n,OPT[n],()=>{});
  for(const k in PK)need(PK[k],OPT[PK[k]],()=>{});
  /* ---- net: host sends [s,v] per moving vehicle; guests / spectators follow (see net.js tf) ---- */
  window.__traf={out:()=>MOV.length?MOV.map(v=>[Math.round(v.s*100)/100,Math.round(v.v*10)/10]):null,inp:a=>{if(Array.isArray(a))netIn=a}};
  window.urbanTraffic={st,kits,VEH:()=>VEH,MOV:()=>MOV,PROP,phase:()=>phase(tNow()),path:s=>pathAt(s,{}),PL,
   doors:v=>v&&v.doors?v.doors.map(d=>d.name):[],sco:()=>SCO,PB,VB,SB};
  return{onBuild,tick,hideOldCars}
 })();
 {const bcTRAF=buildCity;buildCity=function(){bcTRAF.apply(this,arguments);TRAF.onBuild()};
  const pcTRAF=placeCars;placeCars=function(){pcTRAF.apply(this,arguments);TRAF.hideOldCars()};
  // moving-car colliders are dynamic: keep them out of the (static) escape flow field
  const bfTRAF=buildFlow;buildFlow=function(){const L=cols.filter(c=>c.traf==='car'&&!c.off);for(const c of L)c.off=true;try{return bfTRAF.apply(this,arguments)}finally{for(const c of L)c.off=false}};
  let lastTRAF=performance.now();const upTRAF=update;update=function(now){upTRAF(now);const dt=Math.min(.05,Math.max(0,(now-lastTRAF)/1000));lastTRAF=now;try{TRAF.tick(dt)}catch(e){if(!TRAF.err){TRAF.err=1;console.error('TRAF',e)}}}}
 /* ===== [TRAF] end ===== */
 /* ===================== [SHOPKIT] 店面組件系統（寫實化店面：青葉花店／QUICK-STOP 便利商店／24H 藥局） BEGIN =====================
    可重用：SHOPKIT.build(type, lot) 在一個 lot（店面框架 = 原點、沿街切線 t、外法線 n、寬 w、深 D）上組出一間店：
      立面（有厚度牆、承重柱、內退 0.8 m 的入口、獨立金屬窗框/玻璃/門把/門檻、燈箱招牌＋立體字、遮雨棚、空調外機、管線、店外廣告牌、髒污貼花）
      室內（地坪、天花、燈具、陳列、櫃台）＋互動（可碎玻璃、招牌脫落、遮雨棚變形掉落、花盆擊碎、貨架傾倒、商品散落、冰櫃玻璃、桌椅推倒、牆破洞）
      三級 LOD（近：全部＋物理；中：立面/玻璃/主要陳列；遠：立面＋烘焙室內貼圖，物理停用）與 shop.fireAnchors（事故子工作接入點）。
    SHOPKIT.mountRow(b, face, types) 把一列店面嵌進一棟既有建築的一樓臨街面（MAP01：西側主街 x=-50 旁的辦公街廓），
      既有 'bld' 碰撞拆成店面周圍的實心塊（ref:b → 受擊照原規則算建築傷害，倒塌時機完全不變）、玻璃 'glass'（照原規則破）、
      牆破洞為 ref:b 的 'bld' 塊（命中照原規則傷建築，額外累計破洞門檻 → c.off）。整棟倒塌時店面隨 b.m 傾倒、倒塌後隱藏，b.col 恢復原狀。
    不改角色、技能、戰鬥數值；投擲/抓取未加入（只做被打飛/推倒）。GLB 來源：tevy CC0（離線轉檔：無 meshopt/KTX2/量化，貼圖 ≤512，降面）。 */
 const SHOPKIT=(()=>{
  const KH=STREETS.KH,V3=T.Vector3,QT=T.Quaternion,M4=T.Matrix4,PI=Math.PI;
  const S=seed(9071),rr=(a,b)=>a+S()*(b-a),pk=a=>a[Math.floor(S()*a.length)];
  const KIT={rows:[],shops:[],brk:[],bodies:[],on:true,err:null,glb:{},glbReady:false,baked:false,stats:{}};
  const _v=new V3(),_v2=new V3(),_q=new QT(),_q2=new QT(),_m=new M4(),_m2=new M4(),_s=new V3(1,1,1),_e=new T.Euler(),_c=new T.Color(),Y=new V3(0,1,0);
  const safe=(f,tag)=>{try{return f()}catch(e){if(!KIT.err)console.warn('SHOPKIT '+tag,e);KIT.err=KIT.err||String(e&&e.message||e)}};
  /* ---------- 1. procedural PBR textures (canvas, ≤512) ---------- */
  const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const tx=(c,srgb=true,rep=true)=>{const t=new T.CanvasTexture(c);t.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
  function nrm(h,str){const w=h.width,H=h.height,src=h.getContext('2d').getImageData(0,0,w,H).data,c=cv(w,H),g=c.getContext('2d'),o=g.createImageData(w,H),d=o.data;
   const L=(x,y)=>src[((((y+H)%H)*w)+((x+w)%w))*4]/255;
   for(let y=0;y<H;y++)for(let x=0;x<w;x++){const dx=(L(x+1,y)-L(x-1,y))*str,dy=(L(x,y+1)-L(x,y-1))*str,l=Math.sqrt(dx*dx+dy*dy+1),i=(y*w+x)*4;d[i]=(-dx/l*.5+.5)*255;d[i+1]=(dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255}
   g.putImageData(o,0,0);return c}
  // pbr(size, draw(gColor,gHeight,gRough,size)) -> {map,normalMap,roughnessMap}
  function pbr(n,draw,ns=2.2,nsz=256){const c=cv(n,n),h=cv(nsz,nsz),r=cv(n,n),gc=c.getContext('2d'),gh=h.getContext('2d'),gr=r.getContext('2d');
   gh.save();gh.scale(nsz/n,nsz/n);draw(gc,gh,gr,n);gh.restore();return{map:tx(c),normalMap:tx(nrm(h,ns),false),roughnessMap:tx(r,false)}}
  const noise=(g,n,k,a,col)=>{for(let i=0;i<k;i++){g.fillStyle=col?col(S()):`rgba(0,0,0,${S()*a})`;const s=1+S()*2.5;g.fillRect(S()*n,S()*n,s,s)}};
  const TX={};
  function makeTextures(){
   // 二丁掛 wall tiles (1 m per repeat): 4 tile rows per 0.25 m, staggered; glazed (low roughness), rough grout
   TX.tile=pbr(512,(g,h,r,n)=>{g.fillStyle='#8f8b84';g.fillRect(0,0,n,n);h.fillStyle='#303030';h.fillRect(0,0,n,n);r.fillStyle='#e6e6e6';r.fillRect(0,0,n,n);
    const th=n/16,tw=n/4.4;for(let y=0;y<16;y++)for(let x=-1;x<6;x++){const X=x*tw+(y%2?tw/2:0),v=214+S()*30|0;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(X+2,y*th+2,tw-4,th-4);
     h.fillStyle=`rgb(${190+S()*30|0},0,0)`;h.fillStyle='#d0d0d0';h.fillRect(X+2,y*th+2,tw-4,th-4);r.fillStyle=`rgb(${90+S()*40|0},${90+S()*40|0},${90+S()*40|0})`;r.fillRect(X+2,y*th+2,tw-4,th-4)}
    noise(g,n,1500,.12)},1.6);
   // granite (pier cladding, 1.2 m panels with 6 mm joints), polished
   TX.granite=pbr(512,(g,h,r,n)=>{g.fillStyle='#8a8580';g.fillRect(0,0,n,n);noise(g,n,9000,0,v=>v<.33?`rgba(40,38,36,${.5+S()*.4})`:v<.66?`rgba(230,226,220,${.4+S()*.5})`:`rgba(120,96,86,${.4})`);
    h.fillStyle='#c8c8c8';h.fillRect(0,0,n,n);r.fillStyle='#5a5a5a';r.fillRect(0,0,n,n);noise(r,n,3000,0,()=> 'rgba(140,140,140,.5)');
    for(const k of[0,n/2]){g.fillStyle='#4a4743';g.fillRect(0,k,n,3);h.fillStyle='#202020';h.fillRect(0,k,n,4);g.fillRect(k,0,3,n);h.fillRect(k,0,4,n);r.fillStyle='#d0d0d0';r.fillRect(0,k,n,4);r.fillRect(k,0,4,n)}},2.5);
   // brushed aluminium (frames): vertical streaks, rough variation
   TX.metal=pbr(256,(g,h,r,n)=>{g.fillStyle='#b9bec2';g.fillRect(0,0,n,n);for(let i=0;i<500;i++){const v=150+S()*90|0;g.fillStyle=`rgba(${v},${v+2},${v+5},.25)`;g.fillRect(S()*n,0,1,n)}
    h.fillStyle='#808080';h.fillRect(0,0,n,n);r.fillStyle='#6e6e6e';r.fillRect(0,0,n,n);for(let i=0;i<300;i++){r.fillStyle=`rgba(${S()<.5?40:200},0,0,.2)`;r.fillStyle=S()<.5?'rgba(40,40,40,.18)':'rgba(220,220,220,.18)';r.fillRect(S()*n,0,1+S()*2,n)}
    for(let i=0;i<40;i++){r.fillStyle='rgba(255,255,255,.4)';r.fillRect(S()*n,S()*n,S()*30,1)}},.8);
   // floors
   TX.fMart=pbr(512,(g,h,r,n)=>{const s=n/4;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=(i+j)%2?236:226;g.fillStyle=`rgb(${v},${v},${v-4})`;g.fillRect(i*s,j*s,s,s)}
    noise(g,n,2500,.06);for(let i=0;i<30;i++){g.strokeStyle='rgba(60,60,60,.12)';g.lineWidth=1+S()*2;g.beginPath();const x=S()*n,y=S()*n;g.moveTo(x,y);g.lineTo(x+rr(-30,30),y+rr(-8,8));g.stroke()}
    h.fillStyle='#c0c0c0';h.fillRect(0,0,n,n);h.fillStyle='#707070';for(let i=0;i<=4;i++){h.fillRect(i*s-1,0,2,n);h.fillRect(0,i*s-1,n,2)}r.fillStyle='#707070';r.fillRect(0,0,n,n);noise(r,n,2000,0,()=>'rgba(200,200,200,.3)')},1.2);
   TX.fPharm=pbr(512,(g,h,r,n)=>{const s=n/2;g.fillStyle='#e9e7e2';g.fillRect(0,0,n,n);for(let i=0;i<14;i++){g.strokeStyle='rgba(150,145,140,.18)';g.lineWidth=1;g.beginPath();let x=S()*n,y=S()*n;g.moveTo(x,y);for(let k=0;k<8;k++){x+=rr(-40,40);y+=rr(-20,20);g.lineTo(x,y)}g.stroke()}
    noise(g,n,1500,.05);g.fillStyle='#b9b5ae';for(let i=0;i<=2;i++){g.fillRect(i*s-1,0,2,n);g.fillRect(0,i*s-1,n,2)}h.fillStyle='#c8c8c8';h.fillRect(0,0,n,n);h.fillStyle='#606060';for(let i=0;i<=2;i++){h.fillRect(i*s-2,0,4,n);h.fillRect(0,i*s-2,n,4)}
    r.fillStyle='#3c3c3c';r.fillRect(0,0,n,n)},1.2);
   TX.fFlower=pbr(512,(g,h,r,n)=>{const s=n/4;g.fillStyle='#6d5a4c';g.fillRect(0,0,n,n);h.fillStyle='#505050';h.fillRect(0,0,n,n);r.fillStyle='#e0e0e0';r.fillRect(0,0,n,n);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const R=150+S()*40|0,G=82+S()*24|0,B=56+S()*16|0;g.fillStyle=`rgb(${R},${G},${B})`;g.fillRect(i*s+3,j*s+3,s-6,s-6);h.fillStyle='#c8c8c8';h.fillRect(i*s+3,j*s+3,s-6,s-6);r.fillStyle='#a8a8a8';r.fillRect(i*s+3,j*s+3,s-6,s-6)}
    noise(g,n,4000,.15)},1.6);
   // wood planks (12 cm), grain
   TX.wood=pbr(512,(g,h,r,n)=>{const pw=n/8;for(let i=0;i<8;i++){const R=128+S()*40|0,G=82+S()*22|0,B=50+S()*14|0;g.fillStyle=`rgb(${R},${G},${B})`;g.fillRect(0,i*pw,n,pw);
     for(let k=0;k<26;k++){g.strokeStyle=`rgba(60,34,18,${.08+S()*.15})`;g.lineWidth=1;g.beginPath();const y=i*pw+S()*pw;g.moveTo(0,y);for(let x=0;x<=n;x+=32)g.lineTo(x,y+Math.sin(x*.02+k)*2);g.stroke()}
     g.fillStyle='rgba(30,18,10,.6)';g.fillRect(0,i*pw,n,2)}h.fillStyle='#b0b0b0';h.fillRect(0,0,n,n);h.fillStyle='#303030';for(let i=0;i<8;i++)h.fillRect(0,i*pw,n,3);r.fillStyle='#b4b4b4';r.fillRect(0,0,n,n)},1.4);
   TX.ceil=pbr(256,(g,h,r,n)=>{g.fillStyle='#f1f0ec';g.fillRect(0,0,n,n);noise(g,n,1800,0,()=>'rgba(150,150,150,.35)');g.fillStyle='#c9c9c4';for(const k of[0,n/2]){g.fillRect(k,0,3,n);g.fillRect(0,k,n,3)}
    h.fillStyle='#c0c0c0';h.fillRect(0,0,n,n);h.fillStyle='#ffffff';for(const k of[0,n/2]){h.fillRect(k,0,4,n);h.fillRect(0,k,n,4)}r.fillStyle='#f0f0f0';r.fillRect(0,0,n,n)},1);
   TX.plaster=pbr(256,(g,h,r,n)=>{g.fillStyle='#e8e6e1';g.fillRect(0,0,n,n);noise(g,n,3000,.06);h.fillStyle='#808080';h.fillRect(0,0,n,n);noise(h,n,4000,0,()=>`rgba(${S()<.5?0:255},${S()<.5?0:255},${S()<.5?0:255},.15)`);r.fillStyle='#e0e0e0';r.fillRect(0,0,n,n)},.6);
   // awning fabric: 25 cm stripes (green / cream), weave
   TX.awn=pbr(256,(g,h,r,n)=>{for(let i=0;i<2;i++){g.fillStyle=i?'#ece3c4':'#21503d';g.fillRect(i*n/2,0,n/2,n)}for(let y=0;y<n;y+=2){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,n,1)}
    h.fillStyle='#808080';h.fillRect(0,0,n,n);for(let y=0;y<n;y+=3){h.fillStyle='#a0a0a0';h.fillRect(0,y,n,1)}for(let x=0;x<n;x+=3){h.fillStyle='rgba(60,60,60,.5)';h.fillRect(x,0,1,n)}r.fillStyle='#e8e8e8';r.fillRect(0,0,n,n)},1.2);
   // dirt decal atlas 2x2: 0 rain streaks, 1 ground splash, 2 rust streak, 3 blotches
   {const n=256,c=cv(n,n),g=c.getContext('2d');g.clearRect(0,0,n,n);const h=n/2;
    for(let i=0;i<26;i++){const x=S()*h,w=2+S()*6,l=h*(.3+S()*.7),gr=g.createLinearGradient(0,0,0,l);gr.addColorStop(0,'rgba(40,36,30,.5)');gr.addColorStop(1,'rgba(40,36,30,0)');g.fillStyle=gr;g.fillRect(x,0,w,l)}
    {const gr=g.createLinearGradient(0,n,0,h);gr.addColorStop(0,'rgba(50,44,36,.75)');gr.addColorStop(1,'rgba(50,44,36,0)');g.fillStyle=gr;g.fillRect(h,h,h,h);for(let i=0;i<300;i++){g.fillStyle='rgba(40,34,28,.25)';g.fillRect(h+S()*h,n-S()*S()*h,2,2)}}
    for(let i=0;i<10;i++){const x=S()*h*.6+h*.2,w=2+S()*5,l=h*(.4+S()*.6),gr=g.createLinearGradient(0,0,0,l);gr.addColorStop(0,'rgba(120,60,20,.8)');gr.addColorStop(1,'rgba(120,60,20,0)');g.fillStyle=gr;g.fillRect(h+x,0,w,l)}
    for(let i=0;i<40;i++){const x=S()*h,y=h+S()*h,rad=4+S()*18,gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,'rgba(45,40,34,.35)');gr.addColorStop(1,'rgba(45,40,34,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
    TX.dirt=tx(c,true,false)}
   // AC outdoor unit front (grille + fan)
   {const c=cv(256,192),g=c.getContext('2d');g.fillStyle='#e9e8e3';g.fillRect(0,0,256,192);g.fillStyle='#c9c8c2';for(let k=0;k<12;k++)g.fillRect(12,18+k*13,80,6);
    g.fillStyle='#34373a';g.beginPath();g.arc(170,96,70,0,7);g.fill();g.strokeStyle='#9da0a3';g.lineWidth=3;for(let k=0;k<7;k++){g.beginPath();g.arc(170,96,10+k*9.5,0,7);g.stroke()}
    g.strokeStyle='#9da0a3';g.beginPath();g.moveTo(100,96);g.lineTo(240,96);g.moveTo(170,26);g.lineTo(170,166);g.stroke();g.fillStyle='rgba(110,70,30,.35)';g.fillRect(0,170,256,22);TX.ac=tx(c,true,false)}
   // pharmacy dispensing drawers wall
   {const c=cv(256,256),g=c.getContext('2d');g.fillStyle='#d9dde0';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<10;j++){g.fillStyle=j%3?'#f4f6f7':'#e6efe9';g.fillRect(i*32+2,j*25.6+2,28,21.6);g.fillStyle='#8c9499';g.fillRect(i*32+12,j*25.6+15,8,3);
     g.fillStyle='#ffffff';g.fillRect(i*32+6,j*25.6+5,20,6);g.fillStyle='#3d6e58';g.font='bold 5px sans-serif';g.fillText('A'+(i*10+j),i*32+8,j*25.6+10)}TX.drawers=tx(c,true,false)}
   TX.labels=labelAtlas();TX.ok=true}
  /* product label atlas: 8 x 8 cells of 128 px; rows 0-3 pharmacy (fictional names, dosage, barcode), rows 4-7 convenience goods */
  const PH_N=[['安舒錠','ANSHU 500mg','#1f6fb2'],['清喉潤糖','THROAT','#c0392b'],['維生素C','VIT-C 1000','#f39c12'],['胃舒顆粒','GASTRO','#16a085'],['感冒熱飲','COLD HOT','#d35400'],['葉黃素','LUTEIN','#c9a227'],['綜合維他命','MULTI','#8e44ad'],['鈣+D3','CALCIUM','#2980b9'],
   ['益生菌','PROBIO','#27ae60'],['退熱貼','COOL GEL','#3498db'],['眼藥水','EYE DROP','#0097e6'],['優碘','IODINE','#a0522d'],['OK繃','BANDAGE','#e67e22'],['醫用口罩','MASK 50','#5f7a9a'],['酸痛貼布','RELIEF','#c23616'],['止咳糖漿','COUGH','#6d214f'],
   ['魚油','OMEGA-3','#e58e26'],['B群','B-COMPLEX','#c44569'],['鐵劑','IRON','#574b90'],['電解質','ION','#0fb9b1'],['酒精75%','ALCOHOL','#1e3799'],['護唇膏','LIP CARE','#e84393'],['防蚊液','MOSQUITO','#20bf6b'],['保濕乳','LOTION','#7f8c8d'],
   ['抗敏牙膏','DENTAL','#0984e3'],['洗手乳','HAND WASH','#00b894'],['兒童退燒','KIDS','#fd79a8'],['過敏錠','ALLERGY','#6c5ce7'],['整腸丸','DIGEST','#2d3436'],['痠痛軟膏','BALM','#d63031'],['燙傷膏','BURN','#e17055'],['葡萄糖胺','JOINT','#00a8a8']];
  const MT_N=[['洋芋片','CHIPS','#e1b12c','#c0392b'],['海苔','SEAWEED','#1e3d2f','#7bed9f'],['巧克力','CHOCO','#5d3a1a','#f5cd79'],['蘇打餅','CRACKER','#f6e58d','#2f3542'],['軟糖','GUMMY','#ff6b81','#fff'],['泡麵','NOODLE','#c0392b','#f1c40f'],['米果','RICE','#f8efba','#c44569'],['堅果','NUTS','#8d6e63','#fff3e0'],
   ['綠茶','GREEN TEA','#2ecc71','#fff'],['紅茶','BLACK TEA','#8e3a1f','#ffeaa7'],['鮮乳','MILK','#ffffff','#1e90ff'],['優格','YOGURT','#fdfdfd','#e84393'],['咖啡','COFFEE','#3b2a1e','#f1dcb0'],['汽水','SODA','#d63031','#fff'],['礦泉水','WATER','#dff9fb','#0652dd'],['柳橙汁','ORANGE','#ff9f1a','#fff'],
   ['豆漿','SOY','#f7f1e3','#218c74'],['運動飲料','SPORT','#1289a7','#fff'],['奶茶','MILK TEA','#d1a46c','#fff'],['乳酸飲','LACTO','#fab1a0','#e17055'],['牙刷','BRUSH','#74b9ff','#fff'],['面紙','TISSUE','#fff','#00b894'],['電池','BATTERY','#2d3436','#fdcb6e'],['口香糖','GUM','#55efc4','#2d3436'],
   ['布丁','PUDDING','#fdcb6e','#6c3483'],['麥片','CEREAL','#e58e26','#fff'],['餅乾','COOKIE','#b33939','#ffda79'],['魷魚絲','SQUID','#cc8e35','#fff'],['麵包','BREAD','#f3d9a4','#8a5a2b'],['飯糰','ONIGIRI','#fff','#2c3e50'],['三明治','SANDWICH','#ffeaa7','#e17055'],['啤酒','BEER','#f9ca24','#130f40']];
  function labelAtlas(){const n=1024,c=cv(n,n),g=c.getContext('2d'),C=128,F='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
   const bars=(x,y,w,h)=>{g.fillStyle='#fff';g.fillRect(x,y,w,h);let p=x+2;while(p<x+w-3){const bw=S()<.6?1:S()<.7?2:3;if(S()<.6){g.fillStyle='#111';g.fillRect(p,y+1,bw,h-5)}p+=bw}g.fillStyle='#111';g.font='5px monospace';g.fillText('4710'+(S()*1e8|0),x+2,y+h-.5)};
   for(let i=0;i<64;i++){const x=(i%8)*C,y=Math.floor(i/8)*C;g.save();g.beginPath();g.rect(x,y,C,C);g.clip();
    if(i<32){const[t,e,col]=PH_N[i];g.fillStyle='#fbfbf8';g.fillRect(x,y,C,C);g.fillStyle=col;g.fillRect(x,y,C,18);g.fillRect(x,y+C-26,C,4);
     g.beginPath();g.arc(x+C-20,y+44,13,0,7);g.globalAlpha=.85;g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.font='bold 12px Arial';g.textAlign='center';g.fillText('+',x+C-20,y+48);
     g.fillStyle='#fff';g.font='bold 10px Arial';g.textAlign='left';g.fillText('PHARMA',x+5,y+13);g.fillStyle='#222';g.font=`900 ${t.length>4?17:21}px ${F}`;g.fillText(t,x+6,y+48,C-38);
     g.fillStyle=col;g.font='bold 11px Arial';g.fillText(e,x+6,y+66,C-12);g.fillStyle='#555';g.font=`10px ${F}`;g.fillText(['20 錠','30 粒','60 顆','10 包','15 ml','100 ml'][i%6]+' / 指示藥',x+6,y+82);
     g.fillStyle='#999';g.font='7px Arial';g.fillText('Lot '+(1000+i*37)+'  EXP 2028/06',x+6,y+94);bars(x+C-58,y+C-22,54,20)}
    else{const[t,e,bg,fg]=MT_N[i-32];g.fillStyle=bg;g.fillRect(x,y,C,C);const gr=g.createLinearGradient(x,y,x+C,y+C);gr.addColorStop(0,'rgba(255,255,255,.25)');gr.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=gr;g.fillRect(x,y,C,C);
     g.fillStyle=fg;g.globalAlpha=.25;g.beginPath();g.arc(x+C*.7,y+C*.6,30,0,7);g.fill();g.globalAlpha=1;g.fillStyle=fg;g.font=`900 ${t.length>3?22:28}px ${F}`;g.textAlign='center';g.fillText(t,x+C/2,y+56,C-10);
     g.font='bold 12px Arial';g.fillText(e,x+C/2,y+76,C-10);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y,C,10);bars(x+C-50,y+C-20,46,18)}
    g.restore()}
   const t=tx(c,true,false);t.anisotropy=8;return t}
  /* ---------- 2. materials ---------- */
  const MAT={};
  // indoor "light": adds diffuseColor * tint to the emissive term (lit store look without real lights → no extra shader cost per light)
  function selfLit(m,tint,k){m.userData.sk=true;const u={value:new T.Color(tint).multiplyScalar(k)};m.userData.uSelf=u;
   m.onBeforeCompile=sh=>{sh.uniforms.uSelf=u;sh.fragmentShader='uniform vec3 uSelf;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uSelf;')};m.needsUpdate=true;return m}
  const stdm=(o)=>new T.MeshStandardMaterial(o);
  function makeMats(){const P=TX,V2=(a)=>new T.Vector2(a,a);
   MAT.tile=stdm({map:P.tile.map,normalMap:P.tile.normalMap,normalScale:V2(.9),roughnessMap:P.tile.roughnessMap,roughness:.85,metalness:0,vertexColors:true,envMapIntensity:.9});
   MAT.granite=stdm({map:P.granite.map,normalMap:P.granite.normalMap,normalScale:V2(.6),roughnessMap:P.granite.roughnessMap,roughness:.7,metalness:0,vertexColors:true,envMapIntensity:1.1});
   MAT.metal=stdm({map:P.metal.map,roughnessMap:P.metal.roughnessMap,normalMap:P.metal.normalMap,normalScale:V2(.3),roughness:.55,metalness:.85,vertexColors:true,envMapIntensity:1.2});
   MAT.paint=stdm({roughness:.62,metalness:.05,vertexColors:true,map:P.plaster.map,normalMap:P.plaster.normalMap,normalScale:V2(.35)});
   MAT.wood=stdm({map:P.wood.map,normalMap:P.wood.normalMap,normalScale:V2(.7),roughnessMap:P.wood.roughnessMap,roughness:.8,vertexColors:true});
   MAT.awn=stdm({map:P.awn.map,normalMap:P.awn.normalMap,normalScale:V2(.8),roughness:.95,side:T.DoubleSide});
   MAT.ac=stdm({map:P.ac,roughness:.6,metalness:.2});
   MAT.decal=new T.MeshStandardMaterial({map:P.dirt,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
   MAT.glow=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
   const g=new T.MeshStandardMaterial({color:0xcfe3ea,roughness:.04,metalness:.1,transparent:true,opacity:.14,envMapIntensity:1.8,depthWrite:false,side:T.DoubleSide});
   g.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','float frS=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);gl_FragColor=vec4(outgoingLight,clamp(diffuseColor.a+frS*.5,0.,.8));')};MAT.glass=g;
   MAT.shard=new T.MeshStandardMaterial({roughness:.3,metalness:.05,side:T.DoubleSide});
   // interior variants (per shop tint): floor, plaster, ceiling, paint, wood, metal, goods
   MAT.goodsBase=null}
  function intMats(tint,k,floorTX){const V2=a=>new T.Vector2(a,a),P=TX;return{
   floor:selfLit(stdm({map:floorTX.map,normalMap:floorTX.normalMap,normalScale:V2(.6),roughnessMap:floorTX.roughnessMap,roughness:.6,envMapIntensity:.7}),tint,k*.8),
   plaster:selfLit(stdm({map:P.plaster.map,normalMap:P.plaster.normalMap,normalScale:V2(.3),roughness:.9,vertexColors:true}),tint,k),
   ceil:selfLit(stdm({map:P.ceil.map,normalMap:P.ceil.normalMap,normalScale:V2(.4),roughness:.9}),tint,k*1.1),
   paint:selfLit(stdm({roughness:.55,metalness:.05,vertexColors:true}),tint,k),
   wood:selfLit(stdm({map:P.wood.map,normalMap:P.wood.normalMap,normalScale:V2(.6),roughnessMap:P.wood.roughnessMap,roughness:.75,vertexColors:true}),tint,k),
   metal:selfLit(stdm({map:P.metal.map,roughnessMap:P.metal.roughnessMap,roughness:.45,metalness:.7,vertexColors:true}),tint,k*.6),
   drawers:selfLit(stdm({map:P.drawers,roughness:.5}),tint,k),
   goods:goodsMat(tint,k),
   flora:selfLit(stdm({roughness:.7,metalness:0}),tint,k*.8),
   glb:new Map(),tint,k}}
  function goodsMat(tint,k){const m=stdm({map:TX.labels,roughness:.45,metalness:0});const u={value:new T.Color(tint).multiplyScalar(k)};m.userData.uSelf=u;
   m.onBeforeCompile=sh=>{sh.uniforms.uSelf=u;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aCell;').replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_UV\nvUv=vUv*aCell.zw+aCell.xy;\n#endif');
    sh.fragmentShader='uniform vec3 uSelf;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uSelf;')};return m}
  /* ---------- 3. geometry buckets (world space, metre UVs, vertex colour = tint x grime) ---------- */
  const Bk=()=>({p:[],n:[],u:[],c:[]});
  function quad(B,v,nx,ny,nz,uv,hex,gr){_c.set(hex).convertSRGBToLinear();for(const k of[0,1,2,0,2,3]){const p=v[k];B.p.push(p[0],p[1],p[2]);B.n.push(nx,ny,nz);B.u.push(uv[k][0],uv[k][1]);
    const gm=gr?1-gr*Math.max(0,Math.min(1,1-(p[1]-.05)/.9)):1;B.c.push(_c.r*gm,_c.g*gm,_c.b*gm)}}
  // world AABB box; s = metres per texture repeat; skip bitmask (1 +x,2 -x,4 +y,8 -y,16 +z,32 -z); gr = grime near the ground
  function wb(B,x0,x1,y0,y1,z0,z1,hex,s=1,skip=0,gr=0){
   const F=[[1,0,0,[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]]],[-1,0,0,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]],[0,1,0,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]]],
    [0,-1,0,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]],[0,0,1,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]],[0,0,-1,[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]]]];
   for(let i=0;i<6;i++){if(skip&(1<<i))continue;const[nx,ny,nz,v]=F[i];quad(B,v,nx,ny,nz,v.map(p=>nx?[p[2]*nx/s,p[1]/s]:ny?[p[0]/s,p[2]/s]:[p[0]*nz/s,p[1]/s]),hex,gr)}}
  function geoOf(B){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));g.computeBoundingSphere();g.computeBoundingBox();return g}
  /* shop frame: u along the street (viewer's right when facing the shop), v outward (+ = street), y up; origin on the building face */
  function frame(ox,oz,tx,tz,nx,nz){const f={ox,oz,tx,tz,nx,nz};
   f.X=(u,v)=>ox+tx*u+nx*v;f.Z=(u,v)=>oz+tz*u+nz*v;
   f.R=(u0,u1,v0,v1)=>{const a=f.X(u0,v0),b=f.X(u1,v1),c=f.Z(u0,v0),d=f.Z(u1,v1);return[Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d)]};
   f.yaw=a=>{const dx=Math.sin(a)*tx+Math.cos(a)*nx,dz=Math.sin(a)*tz+Math.cos(a)*nz;return Math.atan2(dx,dz)};   // local yaw a (0 = facing the street) -> world yaw of a model whose front is +z
   f.dir=(du,dv)=>new V3(tx*du+nx*dv,0,tz*du+nz*dv);
   f.sub=u=>frame(ox+tx*u,oz+tz*u,tx,tz,nx,nz);return f}
  const lb=(B,f,u0,u1,y0,y1,v0,v1,hex,s,skip,gr)=>{const[x0,x1,z0,z1]=f.R(u0,u1,v0,v1);wb(B,x0,x1,y0,y1,z0,z1,hex,s,skip,gr)};
  function lq(B,f,pts,hex,s=1){const w=pts.map(p=>[f.X(p[0],p[2]),p[1],f.Z(p[0],p[2])]);const a=new V3(...w[0]),b=new V3(...w[1]),c=new V3(...w[2]),n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
   quad(B,w,n.x,n.y,n.z,pts.map(p=>[p[0]/s,(p[1]+p[2])/s]),hex,0)}
  function lcyl(B,f,u,v,y0,y1,r,seg,hex){for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283,P=(t)=>[f.X(u+Math.cos(t)*r,v+Math.sin(t)*r),f.Z(u+Math.cos(t)*r,v+Math.sin(t)*r)],A=P(a),Bp=P(b),m=(a+b)/2,dn=f.dir(Math.cos(m),Math.sin(m));
    quad(B,[[A[0],y0,A[1]],[A[0],y1,A[1]],[Bp[0],y1,Bp[1]],[Bp[0],y0,Bp[1]]].reverse(),dn.x,0,dn.z,[[0,0],[1,0],[1,1],[0,1]],hex,0)}}
  function hcyl(B,f,u0,u1,v,y,r,seg,hex){for(let i=0;i<seg;i++){const a=i/seg*6.283,b=(i+1)/seg*6.283,pt=(u,t)=>[f.X(u,v+Math.cos(t)*r),y+Math.sin(t)*r,f.Z(u,v+Math.cos(t)*r)],m=(a+b)/2,dn=f.dir(0,Math.cos(m));
    quad(B,[pt(u0,a),pt(u1,a),pt(u1,b),pt(u0,b)],dn.x,Math.sin(m),dn.z,[[0,0],[1,0],[1,1],[0,1]],hex,0)}}
  function meshOfB(B,mat,o={}){if(!B.p.length)return null;const m=new T.Mesh(geoOf(B),mat);m.castShadow=!!o.cast;m.receiveShadow=o.recv!==false;m.matrixAutoUpdate=false;m.updateMatrix();return m}
  /* ---------- 4. GLB kit (URBAN_BIN sk_*) ---------- */
  const GLB_KEYS=['sk_checkout_counter','sk_fridge_row','sk_grocery_shelf','sk_dairy_chiller','sk_aspidistra','sk_geranium','sk_terracotta_pots'];
  function loadGLBs(){const L=new T.GLTFLoader();let n=0;
   for(const k of GLB_KEYS){const s=window.URBAN_BIN&&window.URBAN_BIN[k];if(!s){n++;continue}
    try{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);
     L.parse(u.buffer,'',g=>{KIT.glb[k]=prepGLB(g.scene);if(++n===GLB_KEYS.length)glbDone()},e=>{console.warn('SHOPKIT glb',k,e);if(++n===GLB_KEYS.length)glbDone()})}catch(e){console.warn('SHOPKIT glb',k,e);n++}}
   if(n===GLB_KEYS.length)glbDone()}
  function glbDone(){KIT.glbReady=true;for(const s of KIT.shops)if(!s.glbDone)safe(()=>s.addGLB(),'addGLB')}
  // bake every mesh into the root frame, centre x/z on the bounding box, bottom at y 0; merge per material (non-indexed, keeps per-node vertex ranges)
  // interleaved / normalized GLB attributes -> plain Float32 (BufferGeometry.toNonIndexed / applyMatrix4 in r128 ignore stride and normalization)
  function deint(src){const g=new T.BufferGeometry();const MX={Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535};
   for(const k in src.attributes){const A=src.attributes[k],n=A.count,sz=A.itemSize,out=new Float32Array(n*sz),arr=A.isInterleavedBufferAttribute?A.data.array:A.array,m=A.normalized?(MX[arr.constructor.name]||1):1;
    const get=[A.getX,A.getY,A.getZ,A.getW];for(let i=0;i<n;i++)for(let c=0;c<sz;c++){let v=get[c].call(A,i);out[i*sz+c]=m>1?Math.max(v/m,-1):v}g.setAttribute(k,new T.BufferAttribute(out,sz))}
   if(src.index)g.setIndex(Array.from(src.index.array));return g}
  function prepGLB(root){root.updateMatrixWorld(true);const box=new T.Box3().setFromObject(root),c=box.getCenter(new V3()),off=new M4().makeTranslation(-c.x,-box.min.y,-c.z);
   const groups=new Map();root.traverse(o=>{if(!o.isMesh)return;let g=deint(o.geometry).applyMatrix4(new M4().multiplyMatrices(off,o.matrixWorld));g=g.index?g.toNonIndexed():g;
    for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);if(!g.attributes.color){const a=new Float32Array(g.attributes.position.count*3).fill(1);g.setAttribute('color',new T.BufferAttribute(a,3))}
    if(g.attributes.color.itemSize===4){const s=g.attributes.color,a=new Float32Array(s.count*3);for(let i=0;i<s.count;i++){a[i*3]=s.getX(i);a[i*3+1]=s.getY(i);a[i*3+2]=s.getZ(i)}g.setAttribute('color',new T.BufferAttribute(a,3))}
    if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
    const glass=/glass/i.test(o.name)||o.material.type==='MeshPhysicalMaterial',sep=/chair/i.test(o.name),key=glass?'glass':sep?'sep:'+o.name:o.material.uuid;
    if(!groups.has(key))groups.set(key,{mat:o.material,geos:[],names:[],glass,sep});const G=groups.get(key);G.geos.push(g);G.names.push(o.name)});
   const parts=[];for(const[k,G]of groups){let st=0;const ranges={};G.geos.forEach((g,i)=>{ranges[G.names[i]]=[st,g.attributes.position.count];st+=g.attributes.position.count});
    let geo=G.geos.length>1?T.BufferGeometryUtils.mergeBufferGeometries(G.geos,false):G.geos[0];if(!geo)geo=G.geos[0];geo.computeBoundingBox();geo.computeBoundingSphere();
    const m=G.mat;if(m.map)m.map.anisotropy=4;let offM=null;if(G.sep){const bb=geo.boundingBox,cc=bb.getCenter(new V3());geo.translate(-cc.x,-bb.min.y,-cc.z);geo.computeBoundingBox();geo.computeBoundingSphere();offM=new M4().makeTranslation(cc.x,bb.min.y,cc.z)}
    parts.push({geo,mat:m,glass:G.glass,sep:G.sep,ranges,name:G.names[0],offM})}
   return{parts,size:box.getSize(new V3())}}
  /* ---------- 5. shared dynamic systems: shards pool, rigid bodies, breakables ---------- */
  const SH={im:null,list:[],cap:260,i:0};
  function shardsInit(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.4,0,.55,-.3,0,-.1,.6,0],3));g.computeVertexNormals();
   SH.im=new T.InstancedMesh(g,MAT.shard,SH.cap);SH.im.instanceMatrix.setUsage(T.DynamicDrawUsage);SH.im.frustumCulled=false;SH.im.castShadow=false;SH.im.receiveShadow=true;
   for(let i=0;i<SH.cap;i++){SH.im.setMatrixAt(i,new M4().makeScale(0,0,0));SH.im.setColorAt(i,_c.set(0xffffff))}SH.list=[];scene.add(SH.im)}
  function shards(p,n,dir,col,size,fy){if(!SH.im)return;const cam2=cam.position.distanceTo(p);if(cam2>60)return;n=Math.min(n,cam2>30?Math.ceil(n/3):n);
   for(let k=0;k<n;k++){const i=SH.i;SH.i=(SH.i+1)%SH.cap;let s=SH.list[i];if(!s)s=SH.list[i]={};
    Object.assign(s,{p:p.clone().add(new V3(rr(-.3,.3),rr(-.3,.3),rr(-.3,.3))),v:dir.clone().multiplyScalar(rr(1,4)).add(new V3(rr(-1.5,1.5),rr(.5,3.5),rr(-1.5,1.5))),q:new QT().setFromEuler(_e.set(rr(0,6),rr(0,6),rr(0,6))),
     w:new V3(rr(-12,12),rr(-12,12),rr(-12,12)),sc:size*rr(.5,1.3),fy:fy??KH,live:true,t:0});SH.im.setColorAt(i,_c.set(col).offsetHSL(0,0,rr(-.08,.08)))}
   if(SH.im.instanceColor)SH.im.instanceColor.needsUpdate=true}
  function shardsTick(dt){if(!SH.im)return;let dirty=false;for(let i=0;i<SH.list.length;i++){const s=SH.list[i];if(!s||!s.live)continue;dirty=true;s.t+=dt;
    s.v.y-=18*dt;s.p.addScaledVector(s.v,dt);_q.setFromEuler(_e.set(s.w.x*dt,s.w.y*dt,s.w.z*dt));s.q.multiply(_q);
    if(s.p.y<s.fy+.01){s.p.y=s.fy+.01;s.v.set(0,0,0);s.w.set(0,0,0);s.live=false;s.q.setFromEuler(_e.set(-PI/2,rr(0,6),0))}   // rests flat: debris stays until the pool reuses it
    SH.im.setMatrixAt(i,_m.compose(s.p,s.q,_s.set(s.sc,s.sc,s.sc)))}if(dirty)SH.im.instanceMatrix.needsUpdate=true}
  // rigid bodies (only after a hit): target {o:Object3D} or {im,i,base scale}; sleep when slow; capped (oldest frozen first)
  const BODY_CAP=90;
  function body(t,p,q,sc,v,w,hy,o={}){const b={...t,p:p.clone(),q:q.clone(),sc:sc.clone(),v:v.clone(),w:w.clone(),hy,fy:o.fy??KH,shop:o.shop,t:0,live:true,bounds:o.bounds};
   const live=KIT.bodies.filter(x=>x.live);if(live.length>=BODY_CAP){const o0=live[0];o0.live=false;o0.p.y=Math.max(o0.fy+o0.hy,Math.min(o0.p.y,o0.fy+o0.hy));bodyApply(o0)}KIT.bodies.push(b);if(KIT.bodies.length>400)KIT.bodies=KIT.bodies.filter(x=>x.live);return b}
  function bodyApply(b){if(b.o){b.o.position.copy(b.p);b.o.quaternion.copy(b.q);b.o.scale.copy(b.sc);b.o.updateMatrix()}else{b.im.setMatrixAt(b.i,_m.compose(b.p,b.q,b.sc));b.im.instanceMatrix.needsUpdate=true}}
  function bodiesTick(dt){for(const b of KIT.bodies){if(!b.live)continue;if(b.shop&&b.shop.lod===2)continue;b.t+=dt;
    b.v.y-=17*dt;const ox=b.p.x,oz=b.p.z;b.p.addScaledVector(b.v,dt);
    if(b.bounds){const B=b.bounds;if(b.p.x<B[0]||b.p.x>B[1]){b.p.x=ox;b.v.x*=-.3}if(b.p.z<B[2]||b.p.z>B[3]){b.p.z=oz;b.v.z*=-.3}}
    const wl=b.w.length();if(wl>1e-4){_q.setFromAxisAngle(_v.copy(b.w).divideScalar(wl),wl*dt);b.q.premultiply(_q)}
    if(b.p.y-b.hy<b.fy){b.p.y=b.fy+b.hy;if(b.v.y<0)b.v.y*=-.22;b.v.x*=.55;b.v.z*=.55;b.w.multiplyScalar(.5);
     if(b.v.lengthSq()<.09&&b.t>.25){b.live=false;b.v.set(0,0,0);b.w.set(0,0,0)}}
    if(b.t>6){b.live=false;b.p.y=b.fy+b.hy}bodyApply(b)}}
  // breakables: {box:[x0,x1,y0,y1,z0,z1], alive, hit(pow,by,dir,p)}
  function brk(shop,box,hit,o={}){const it={shop,box,alive:true,...o};const ONCE=['door','fglass','pot','prop','chair','bucket','tier'];it.hit=(a,b2,c,d)=>{hit(a,b2,c,d,it);if(ONCE.includes(it.kind))it.alive=false};KIT.brk.push(it);shop.brk.push(it);return it}
  const boxD=(B,x,y,z)=>Math.hypot(Math.max(B[0]-x,0,x-B[1]),Math.max(B[2]-y,0,y-B[3]),Math.max(B[4]-z,0,z-B[5]));
  function hitAt(p,rad,pow,by,dir,filter){let n=0;for(const it of KIT.brk){if(!it.alive||(it.shop&&it.shop.dead))continue;if(filter&&!filter(it))continue;
    if(boxD(it.box,p.x,p.y,p.z)<rad){safe(()=>it.hit(pow,by,dir||new V3(),p),'hit');n++}}return n}
  const snd=(k,p,v=1)=>{try{DMG.SND.play(k,p,v)}catch(e){}};
  /* ---------- 6. signs (light box + stacked channel letters) ---------- */
  const FONT='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',LAT='"Arial Black","Helvetica Neue",Arial,sans-serif';
  function signTex(w,h,bg,draw){const c=cv(1024,Math.max(64,Math.round(1024*h/w))),g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
   const gr=g.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);
   if(draw)draw(g,c.width,c.height);const t=tx(c,true,false);t.anisotropy=8;return t}
  function letterTex(w,h,lines){const c=cv(1024,Math.max(64,Math.round(1024*h/w))),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
   for(const L of lines){g.font=L.font.replace('#',Math.round(L.px*c.height)+'px');g.fillStyle='#fff';g.textAlign=L.al||'center';g.textBaseline='middle';g.fillText(L.t,L.x*c.width,L.y*c.height,(L.mw||.95)*c.width)}
   const t=tx(c,true,false);t.anisotropy=8;return t}
  // builds a light box on frame f at u-centre uc, size w x h, mounted on face plane v0; returns {g: Group} (falls as one piece)
  function lightBox(shop,f,uc,yb,w,h,v0,o){const g=new T.Group(),dep=o.depth||.24;
   const Bc=Bk();lb(Bc,f,uc-w/2,uc+w/2,yb,yb+h,v0,v0+dep,o.case||0x2a2f33,1,0,0);for(const s of[-1,1])lb(Bc,f,uc+s*(w/2-.4)-.04,uc+s*(w/2-.4)+.04,yb+h*.35,yb+h*.65,v0-.12,v0,0x555b60,1);
   g.add(meshOfB(Bc,MAT.metal,{cast:true}));
   const face=signTex(w,h,o.bg,o.drawBg),fm=stdm({map:face,emissive:0xffffff,emissiveMap:face,emissiveIntensity:o.glow??.55,roughness:.35,metalness:0}),pl=new T.Mesh(new T.PlaneGeometry(w-.06,h-.06),fm);
   pl.position.set(f.X(uc,v0+dep+.003),yb+h/2,f.Z(uc,v0+dep+.003));pl.rotation.y=f.yaw(0);g.add(pl);
   if(o.lines){const lt=letterTex(w,h,o.lines);const side=stdm({map:lt,color:o.side||0x7a6a40,alphaTest:.5,roughness:.4,metalness:.6}),front=stdm({map:lt,color:o.fg,emissive:new T.Color(o.fg),emissiveMap:lt,emissiveIntensity:o.lglow??.85,alphaTest:.5,roughness:.3});
    for(let k=0;k<4;k++){const m=new T.Mesh(new T.PlaneGeometry(w-.06,h-.06),k<3?side:front);m.position.set(f.X(uc,v0+dep+.012+k*.014),yb+h/2,f.Z(uc,v0+dep+.012+k*.014));m.rotation.y=f.yaw(0);g.add(m)}}
   scene.add(g);g.userData.box=(()=>{const[x0,x1,z0,z1]=f.R(uc-w/2,uc+w/2,v0,v0+dep+.08);return[x0,x1,yb,yb+h,z0,z1]})();
   // damage: 3 -> one bracket fails (tilts, flickers), 6 -> falls to the pavement and stays as wreckage
   const S0={hp:0,st:0,ang:0,fall:null},pivU=uc+(o.pivot||1)*(w/2-.4);
   const it=brk(shop,g.userData.box,(pow)=>{if(S0.st>=2)return;S0.hp+=pow;if(S0.st===0&&S0.hp>=3){S0.st=1;S0.t=0;snd('chip',new V3(f.X(uc,.4),yb,f.Z(uc,.4)),.9)}
     if(S0.hp>=6){S0.st=2;it.alive=false;S0.fall={t:0};snd('break',new V3(f.X(uc,.4),yb,f.Z(uc,.4)),1);for(const m of g.children)if(m.material&&m.material.emissiveIntensity)m.material.emissiveIntensity*=.15}},{kind:'sign'});
   const P0=new V3(f.X(pivU,v0),yb+h,f.Z(pivU,v0)),axisT=f.dir(0,1),C0=new V3(f.X(uc,v0+dep/2),yb+h/2,f.Z(uc,v0+dep/2)),sg0=o.pivot||1;
   const place=(q,off)=>{_v.copy(P0).applyQuaternion(q);g.position.copy(P0).sub(_v);if(off)g.position.add(off);g.quaternion.copy(q)};
   shop.anims.push(dt=>{if(S0.st===1&&S0.ang<.22){S0.ang=Math.min(.22,S0.ang+dt*1.6);place(_q.setFromAxisAngle(axisT,S0.ang*sg0))}
    if(S0.st===1){S0.t=(S0.t||0)+dt;const fl=(Math.sin(S0.t*37)>.6)?.1:1;for(const m of g.children)if(m.material&&m.material.emissiveMap&&m.material.emissiveIntensity)m.material.emissiveIntensity=(m.material.userData.e0??(m.material.userData.e0=m.material.emissiveIntensity))*fl}
    if(S0.fall&&!S0.fall.done){const Fq=S0.fall;Fq.t+=dt;const k=Math.min(1,Fq.t/.8),q=new QT().setFromAxisAngle(f.dir(1,0).normalize(),-k*1.3*sg0).multiply(new QT().setFromAxisAngle(axisT,(S0.ang+k*.35)*sg0));
     place(q,f.dir(0,1).multiplyScalar(k*1.1).setY(-(C0.y-KH-.2)*k*k));if(k>=1){Fq.done=true;shards(new V3(f.X(uc,1),KH+.1,f.Z(uc,1)),10,f.dir(0,1),0x9aa4aa,.18)}}});
   it.state=S0;return{g,it}}
  /* ---------- 7. instanced goods (label boxes / bottles with per-instance atlas cell) ---------- */
  function goodsIM(shop,geo,mat,list,group){if(!list.length)return null;const g=geo.clone(),cell=new Float32Array(list.length*4);
   list.forEach((p,i)=>{const c=p.cell;cell[i*4]=(c%8)/8;cell[i*4+1]=1-(Math.floor(c/8)+1)/8;cell[i*4+2]=1/8;cell[i*4+3]=1/8});g.setAttribute('aCell',new T.InstancedBufferAttribute(cell,4));
   const im=new T.InstancedMesh(g,mat,list.length);im.castShadow=false;im.receiveShadow=true;
   list.forEach((p,i)=>{im.setMatrixAt(i,_m.compose(p.p,p.q,p.s));p.im=im;p.i=i});im.instanceMatrix.needsUpdate=true;group.add(im);return im}
  const boxGeoL=(()=>{const g=new T.BoxGeometry(1,1,1),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const face=Math.floor(i/4);if(face!==4){uv.setXY(i,.05+uv.getX(i)*.9,.88+uv.getY(i)*.1)}}return g})(); // front (+z) = full label, other faces = top colour band
  const botGeoL=(()=>{const g=new T.CylinderGeometry(.5,.5,1,10,1),uv=g.attributes.uv;return g})();
  const cupGeoL=new T.CylinderGeometry(.5,.38,1,10,1);
  /* ---------- 8. the shop builder ---------- */
  const TYPES={};
  // common storefront: segments list [{k:'win'|'door'|'wall', w}] between u0..u1; door kinds: 'slide2' (auto double), 'swing'
  function storefront(shop,f,u0,u1,segs,o){const B=shop.B,cols=shop.cols,host=shop.host,TOP=3.1,GLV=-.15,RD=-.95;let u=u0;
   const fixed=segs.filter(s=>s.w).reduce((a,s)=>a+s.w,0),flex=segs.filter(s=>!s.w).length,fw=(u1-u0-fixed)/Math.max(1,flex);
   for(const sg of segs){const w=sg.w||fw,a=u,e=u+w;u=e;
    if(sg.k==='wall'){shop.wallPatch(f,a,e,TOP);continue}
    if(sg.k==='win'){lb(B.tile,f,a,e,KH,.5,-.36,-.02,0x8e8a86,1,8,.8);                     // stall riser (bulkhead) in tile, grimy
     lb(B.metal,f,a,e,.5,.56,-.22,-.06,o.frame,1,8);lb(B.metal,f,a,e,TOP-.06,TOP,-.22,-.06,o.frame,1,0);lb(B.metal,f,a,e,2.5,2.56,-.2,-.1,o.frame,1,0);   // sill, head, transom bar
     const n=Math.max(1,Math.round(w/1.55)),pw=w/n;for(let i=0;i<=n;i++){const x=a+i*pw;lb(B.metal,f,x-.035,x+.035,.5,TOP,-.22,-.06,o.frame,1,8)}
     for(let i=0;i<n;i++){const x0=a+i*pw+.035,x1=a+(i+1)*pw-.035;shop.pane(f,x0,x1,.56,2.5,GLV,true);shop.pane(f,x0,x1,2.56,TOP-.06,GLV,false)}
     shop.C(f,a,e,-.36,-.02,0,.5,'prop');continue}
    if(sg.k==='door'){// recessed entrance: side returns (glass), threshold, soffit, transom, door leaves
     const d0=a,d1=e,dw=d1-d0-.16;lb(B.metal,f,d0,d0+.08,KH,TOP,RD-.04,-.06,o.frame,1,8);lb(B.metal,f,d1-.08,d1,KH,TOP,RD-.04,-.06,o.frame,1,8);
     lb(B.metal,f,d0,d1,2.5,2.58,RD-.05,RD+.05,o.frame,1,0);lb(B.metal,f,d0,d1,TOP-.06,TOP,RD,-.06,o.frame,1,0);lb(B.paint,f,d0,d1,TOP-.1,TOP-.06,RD,-.06,0xdedad2,1,0);   // transom bar, soffit
     shop.pane(f,d0+.08,d1-.08,2.58,TOP-.1,RD,false);
     for(const[uu,sgn]of[[d0+.04,1],[d1-.04,-1]]){lb(B.metal,f,uu-.035,uu+.035,.5,TOP,RD,-.12,o.frame,1,8);lb(B.tile,f,uu-.04,uu+.04,KH,.5,RD,-.12,0x8e8a86,1,8,.8);shop.paneSide(f,uu,RD+.06,-.18,.5,2.5)}
     lb(B.metal,f,d0+.06,d1-.06,KH,KH+.025,RD-.12,RD+.18,0x9a9fa3,.5,8);                       // stainless threshold
     lb(B.paint,f,d0+.15,d1-.15,KH,KH+.012,RD-1.25,RD-.2,0x34302c,1,8);                        // door mat inside
     lb(B.paint,f,d0+.1,d1-.1,KH,KH+.01,RD+.2,-.1,0x5c5852,1,8);                              // recess floor (granite strip)
     shop.door(f,(d0+d1)/2,dw,RD,sg.dk||'slide2',o);shop.C(f,d0,d1,RD,-.06,2.55,TOP,'bld',{ref:host});
     shop.entry={u:(d0+d1)/2,v:RD};continue}}}
  function newShop(type,f,w,D,host,row){const T0=TYPES[type],cfg=T0.cfg;
   const shop={type,cfg,f,w,D,H:3.5,host,row,cols:[],brk:[],anims:[],bodies:[],fireAnchors:[],lod:0,dead:false,glbDone:false,doors:[],panes:[],name:cfg.name,
    g:{ext:new T.Group(),extD:new T.Group(),int:new T.Group(),main:new T.Group(),det:new T.Group(),far:new T.Group()},B:{tile:Bk(),granite:Bk(),metal:Bk(),paint:Bk(),wood:Bk(),glow:Bk(),decal:Bk(),ac:Bk(),awn:Bk()},
    I:{floor:Bk(),plaster:Bk(),ceil:Bk(),paint:Bk(),wood:Bk(),metal:Bk(),glow:Bk(),drawers:Bk()},D:{paint:Bk(),wood:Bk(),metal:Bk(),glow:Bk()},M:{paint:Bk(),wood:Bk(),metal:Bk(),glow:Bk()}};
   shop.mi=intMats(cfg.tint,cfg.lit,TX[cfg.floor]);for(const k in shop.g)scene.add(shop.g[k]);
   const hw=w/2;shop.center=new V3(f.X(0,-D/2),1.6,f.Z(0,-D/2));
   shop.C=(ff,u0,u1,v0,v1,y0,y1,kind,extra={})=>{if(kind==='bld'&&!host){kind='prop';extra={}}const[x0,x1,z0,z1]=ff.R(u0,u1,v0,v1);const c=addCol({x0,x1,z0,z1,y0,y1,kind,...extra});shop.cols.push(c);row.cols.push(c);return c};
   // glass pane: instanced visual + 'glass' collider (original break rule) + camera blocker in the upper part (like the P1.5 shops)
   shop.pane=(ff,u0,u1,y0,y1,v,low)=>{const P=row.panes,idx=P.length,[x0,x1,z0,z1]=ff.R(u0,u1,v-.006,v+.006);P.push(new M4().makeScale(x1-x0,y1-y0,z1-z0).setPosition((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));
    const cb=low?shop.C(ff,u0,u1,v-.07,v+.07,1.8,y1,'wall'):null;const proxy={_v:true,get visible(){return this._v},set visible(x){this._v=x;if(!x){if(cb)cb.off=true;row.paneOff(idx)}}};
    shop.C(ff,u0,u1,v-.06,v+.06,y0,y1,'glass',{m:proxy});shop.panes.push(idx);return idx};
   shop.paneSide=(ff,u,v0,v1,y0,y1)=>{const P=row.panes,idx=P.length,[x0,x1,z0,z1]=ff.R(u-.006,u+.006,v0,v1);P.push(new M4().makeScale(Math.max(.012,x1-x0),y1-y0,Math.max(.012,z1-z0)).setPosition((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));
    const proxy={_v:true,get visible(){return this._v},set visible(x){this._v=x;if(!x)row.paneOff(idx)}};shop.C(ff,u-.05,u+.05,v0,v1,y0,y1,'glass',{m:proxy});shop.C(ff,u-.05,u+.05,v0,v1,0,y0,'prop');return idx};
   // breakable wall segment: 'bld' (ref host -> original building damage), extra threshold -> passable hole (c.off), remnant frame + rubble
   shop.wallPatch=(ff,u0,u1,TOP)=>{const Bw=Bk();lb(Bw,ff,u0,u1,0,TOP,-.32,0,0xe4ded2,1,8,.9);const wm=meshOfB(Bw,MAT.tile,{cast:true});shop.g.ext.add(wm);
    const Br=Bk();lb(Br,ff,u0,u1,TOP-.45,TOP,-.32,0,0xd8d2c6,1,8);for(const s of[0,1]){const uu=s?u1-.16:u0;lb(Br,ff,uu,uu+.16,0,TOP,-.32,0,0xd8d2c6,1,8)}
    for(let i=0;i<7;i++){const uu=rr(u0+.15,u1-.15);lb(Br,ff,uu-.08,uu+.08,TOP-.45-rr(.05,.35),TOP-.45,-.3,-.02,0xcfc8bb,1,0)}lb(Br,ff,u0,u1,KH,KH+.25,-.6,.4,0x9d978d,1,8);
    const rm=meshOfB(Br,MAT.tile,{cast:true});rm.visible=false;shop.g.ext.add(rm);
    const proxy={_v:true,get visible(){return this._v},set visible(x){if(this._v===x)return;this._v=x;if(!x){wm.visible=false;rm.visible=true;const p=new V3(ff.X((u0+u1)/2,0),1.2,ff.Z((u0+u1)/2,0));shards(p,22,ff.dir(0,-1),0xcfc8bb,.22);snd('break',p,1);try{DMG.clearOwner(c)}catch(e){}flowDirty=true}}};
    const c=shop.C(ff,u0,u1,-.32,0,0,TOP,'bld',{ref:host,m:proxy,skWall:{hp:7}});return c};
   // doors: 'slide2' = automatic double sliding glass door (opens when anyone comes within 2.6 m); 'swing' = framed glass door swinging inwards
   shop.door=(ff,uc,dw,v,kind,o)=>{const lw=kind==='slide2'?dw/2:dw,leaves=[];
    for(const s of kind==='slide2'?[-1,1]:[1]){const g=new T.Group(),Bf=Bk(),fr=kind==='swing'?.07:.045,cl=kind==='swing'?(o.doorFrame||0x4a3524):o.frame;
     const u0=kind==='slide2'?uc+(s<0?-lw:0):uc-lw/2,u1=u0+lw;
     lb(Bf,ff,u0,u0+fr,KH,2.5,v-.03,v+.03,cl,1);lb(Bf,ff,u1-fr,u1,KH,2.5,v-.03,v+.03,cl,1);lb(Bf,ff,u0,u1,KH,KH+.1,v-.03,v+.03,cl,1);lb(Bf,ff,u0,u1,2.5-fr,2.5,v-.03,v+.03,cl,1);
     const hu=kind==='slide2'?(s<0?u1-.12:u0+.12):u1-.16;lb(Bf,ff,hu-.015,hu+.015,.85,1.45,v+.03,v+.07,0xc9ced2,1);lb(Bf,ff,hu-.015,hu+.015,.85,1.45,v-.07,v-.03,0xc9ced2,1);   // pull handles
     const fm=meshOfB(Bf,kind==='swing'?MAT.wood:MAT.metal,{cast:true});fm.matrixAutoUpdate=true;g.add(fm);
     const[x0,x1,z0,z1]=ff.R(u0+fr,u1-fr,v-.006,v+.006),gl=new T.Mesh(new T.BoxGeometry(1,1,1),MAT.glass);gl.scale.set(Math.max(.012,x1-x0),2.5-fr-KH-.1,Math.max(.012,z1-z0));gl.position.set((x0+x1)/2,(KH+.1+2.5-fr)/2,(z0+z1)/2);gl.renderOrder=3;g.add(gl);
     if(kind==='swing'){const piv=new V3(ff.X(u0,v),0,ff.Z(u0,v));g.position.copy(piv);for(const c of g.children){c.position.sub(piv);if(!c.matrixAutoUpdate){c.matrixAutoUpdate=true}}}
     shop.g.ext.add(g);const L={g,gl,s,kind,open:0,broken:false,u0,u1,v,lw};leaves.push(L);
     const[bx0,bx1,bz0,bz1]=ff.R(u0,u1,v-.1,v+.1);brk(shop,[bx0,bx1,KH,2.5,bz0,bz1],(pow,by,dir,p)=>{if(L.broken)return;L.broken=true;gl.visible=false;const c=new V3((bx0+bx1)/2,1.3,(bz0+bz1)/2);shards(c,16,dir.lengthSq()?dir:ff.dir(0,-1),0xd8eef5,.13);snd('glass',c,.9)},{kind:'door'})}
    const D0={leaves,uc,v,kind,open:0,ff};shop.doors.push(D0);
    shop.anims.push(dt=>{let near=false;const cx=ff.X(uc,v),cz=ff.Z(uc,v);for(const q of[F.h,F.v])if(q.g.visible&&Math.hypot(q.g.position.x-cx,q.g.position.z-cz)<2.6&&q.g.position.y<2.5)near=true;
     if(!near&&shop.lod===0)for(const c of civs){if(c.st==='gone'||c.st==='dead')continue;const p=c.g.position;if(Math.abs(p.x-cx)<2.4&&Math.abs(p.z-cz)<2.4&&Math.hypot(p.x-cx,p.z-cz)<2.4){near=true;break}}
     const tgt=near?1:0;if(D0.open===tgt)return;D0.open=tgt>D0.open?Math.min(1,D0.open+dt*3.2):Math.max(0,D0.open-dt*1.6);const k=D0.open*D0.open*(3-2*D0.open);
     for(const L of leaves){if(L.kind==='slide2'){const d=ff.dir(L.s*L.lw*.92*k,0);L.g.position.set(d.x,0,d.z)}else L.g.rotation.y=-k*1.35}})};
   shop.decal=(ff,u0,u1,y0,y1,v,cell,col=0xffffff)=>{const c=[[0,.5],[.5,.5],[0,0],[.5,0]][cell],B=shop.B.decal;_c.set(col);const pts=[[u0,y0],[u1,y0],[u1,y1],[u0,y1]].map(([u,y])=>[ff.X(u,v),y,ff.Z(u,v)]),n=ff.dir(0,1);
    const uv=[[c[0],c[1]],[c[0]+.5,c[1]],[c[0]+.5,c[1]+.5],[c[0],c[1]+.5]];for(const k of[0,1,2,0,2,3]){const p=pts[k];B.p.push(p[0],p[1],p[2]);B.n.push(n.x,0,n.z);B.u.push(uv[k][0],uv[k][1]);B.c.push(1,1,1)}};
   shop.prop=(o3,hy,o={})=>{brk(shop,o.box,(pow,by,dir)=>{if(o3.userData.flying)return;o3.userData.flying=1;o3.matrixAutoUpdate=true;const d=(dir.lengthSq()?dir.clone():f.dir(0,1)).setY(0).normalize();
     body({o:o3},o3.position,o3.quaternion,o3.scale,d.multiplyScalar(rr(3,5.5)*(o.k||1)).setY(rr(1.8,3.2)),new V3(rr(-6,6),rr(-4,4),rr(-6,6)),hy,{shop,bounds:shop.bounds});snd('chip',o3.position,.7);if(o.onHit)o.onHit()},{kind:o.kind||'prop'})};
   shop.fire=(u,v,y,kind,r=1)=>shop.fireAnchors.push({x:f.X(u,v),y,z:f.Z(u,v),kind,r,shop:type});
   T0.build(shop,f,w,D);
   return shop}
  function finishShop(shop){const g=shop.g,mi=shop.mi;
   const add=(grp,B,mat,o)=>{const m=meshOfB(B,mat,o);if(m)grp.add(m);return m};
   add(g.ext,shop.B.tile,MAT.tile,{cast:true});add(g.ext,shop.B.granite,MAT.granite,{cast:true});add(g.ext,shop.B.metal,MAT.metal,{cast:true});add(g.ext,shop.B.paint,MAT.paint,{cast:true});
   add(g.ext,shop.B.wood,MAT.wood,{cast:true});add(g.ext,shop.B.glow,MAT.glow);add(g.extD,shop.B.decal,MAT.decal,{recv:true});add(g.extD,shop.B.ac,MAT.ac,{cast:true});
   add(g.int,shop.I.floor,mi.floor);add(g.int,shop.I.plaster,mi.plaster);add(g.int,shop.I.ceil,mi.ceil);add(g.int,shop.I.paint,mi.paint);add(g.int,shop.I.wood,mi.wood);add(g.int,shop.I.metal,mi.metal);add(g.int,shop.I.glow,MAT.glow);add(g.int,shop.I.drawers,mi.drawers);
   add(g.main,shop.M.paint,mi.paint);add(g.main,shop.M.wood,mi.wood);add(g.main,shop.M.metal,mi.metal);add(g.main,shop.M.glow,MAT.glow);
   add(g.det,shop.D.paint,mi.paint);add(g.det,shop.D.wood,mi.wood);add(g.det,shop.D.metal,mi.metal);add(g.det,shop.D.glow,MAT.glow);
   for(const k in g)g[k].traverse(o=>{if(o.isMesh&&o.parent===g[k]&&!o.isInstancedMesh){o.matrixAutoUpdate=false;o.updateMatrix()}});
   // far impostor: plane just behind the glass line, baked later from the near interior
   const f=shop.f,pl=new T.Mesh(new T.PlaneGeometry(shop.w-.7,2.6),new T.MeshBasicMaterial({color:0x40464a,toneMapped:false}));pl.position.set(f.X(0,-.4),.4+1.3,f.Z(0,-.4));pl.rotation.y=f.yaw(0);g.far.add(pl);g.far.visible=false;shop.farPlane=pl;
   if(KIT.glbReady)safe(()=>shop.addGLB(),'addGLB')}
  // GLB placement on a shop: instanced by part; returns handle with per-instance base matrices
  function glbPlace(shop,key,list,group,o={}){const G=KIT.glb[key];if(!G||!list.length)return null;const mi=shop.mi,h={ims:[],base:[],list,G};
   for(const p of list){const s=p.fit?Math.min(p.fit[0]/G.size.x,p.fit[1]/G.size.z,p.fit[2]?p.fit[2]/G.size.y:9):(p.s||1);p.scale=s;p.M=new M4().compose(new V3(shop.f.X(p.u,p.v),p.y??KH,shop.f.Z(p.u,p.v)),new QT().setFromAxisAngle(Y,shop.f.yaw(p.a||0)),new V3(s,s,s));h.base.push(p.M)}
   for(const part of G.parts){let mat;if(part.glass)mat=MAT.glass;else{mat=mi.glb.get(part.mat);if(!mat){mat=part.mat.clone();if(mat.map)mat.map.encoding=T.sRGBEncoding;mat.envMapIntensity=.8;if(o.lit!==false)selfLit(mat,mi.tint,mi.k*(o.litK||.9));mi.glb.set(part.mat,mat)}}
    if(!part.glass){mat.vertexColors=true;mat.aoMap=null}const geo=part.glass?part.geo.clone():part.geo;const im=new T.InstancedMesh(geo,mat,list.length);im.castShadow=!!o.cast;im.receiveShadow=true;if(part.glass)im.renderOrder=3;
    list.forEach((p,i)=>im.setMatrixAt(i,part.offM?_m.multiplyMatrices(p.M,part.offM):p.M));im.instanceMatrix.needsUpdate=true;im.userData.part=part;(part.sep&&o.sepGroup?o.sepGroup:group).add(im);h.ims.push(im)}
   h.set=(i,M)=>{for(const im of h.ims){if(im.userData.skip&&im.userData.skip[i])continue;const of=im.userData.part.offM;im.setMatrixAt(i,of?_m2.multiplyMatrices(M,of):M);im.instanceMatrix.needsUpdate=true}};
   h.hideRange=(im,name)=>{const r=im.userData.part.ranges[name];if(!r)return;const P=im.geometry.attributes.position;for(let i=r[0];i<r[0]+r[1];i++)P.setXYZ(i,0,0,0);P.needsUpdate=true};
   return h}
  // shelf topple: rotate an instance (or an Object3D / bucket mesh) about its bottom edge, away from the hitter
  function topple(shop,h,i,len,dep,ht,thin,o={}){const p=h.list[i],f=shop.f,base=h.base[i].clone();
   const st={a:0,v:0,done:false,on:false};const ax=f.dir(Math.cos(p.a||0),-Math.sin(p.a||0)),side=f.dir(Math.sin(p.a||0),Math.cos(p.a||0));   // ax: along the shelf length, side: its thin axis
   const c0=o.c0?o.c0.clone():new V3().setFromMatrixPosition(base);const[x0,x1,z0,z1]=f.R(p.u-(Math.abs(Math.cos(p.a||0))>.5?len/2:dep/2),p.u+(Math.abs(Math.cos(p.a||0))>.5?len/2:dep/2),p.v-(Math.abs(Math.cos(p.a||0))>.5?dep/2:len/2),p.v+(Math.abs(Math.cos(p.a||0))>.5?dep/2:len/2));
   const col=shop.C(f,0,0,0,0,0,0,'prop');Object.assign(col,{x0,x1,z0,z1,y0:0,y1:ht});
   brk(shop,[x0,x1,KH,ht,z0,z1],(pow,by,dir)=>{if(st.on)return;st.hp=(st.hp||0)+pow;if(st.hp<2&&pow<2)return;st.on=true;let sg=Math.sign(dir.dot(side))||1;if(o.wallSide)sg=o.wallSide;st.sg=sg;
     st.piv=c0.clone().addScaledVector(side,sg*dep/2);snd('break',c0,.8);if(o.onTop)o.onTop(sg>0?side.clone():side.clone().negate());flowDirty=true},{kind:'shelf'});
   shop.anims.push(dt=>{if(!st.on||st.done)return;st.v+=dt*(3+6*Math.sin(st.a+.15));st.a+=st.v*dt;const lim=o.lim||1.45;if(st.a>=lim){st.a=lim;st.done=true;shards(st.piv.clone().addScaledVector(side,st.sg*ht*.6).setY(KH+.2),8,new V3(0,1,0),0x9a9a96,.1);snd('break',st.piv,.9);
      const L=ht*Math.sin(lim);const a2=st.piv.clone().addScaledVector(side,st.sg*L);Object.assign(col,{x0:Math.min(x0,a2.x-dep/2*Math.abs(side.x)),x1:Math.max(x1,a2.x+dep/2*Math.abs(side.x)),z0:Math.min(z0,a2.z-dep/2*Math.abs(side.z)),z1:Math.max(z1,a2.z+dep/2*Math.abs(side.z)),y1:.55});flowDirty=true}
    _q.setFromAxisAngle(_v.copy(ax).normalize(),st.sg*st.a);_m.makeTranslation(st.piv.x,st.piv.y,st.piv.z).multiply(_m2.makeRotationFromQuaternion(_q)).multiply(new M4().makeTranslation(-st.piv.x,-st.piv.y,-st.piv.z)).multiply(base);
    if(h.set)h.set(i,_m);if(o.follow)o.follow(_m,st)});return st}
  // loose goods: spill (activate bodies) for goods records whose position is inside a world box
  function spill(shop,list,box,dir,max=40){let n=0;for(const p of list){if(p.dyn||n>=max)continue;const P=p.p;if(P.x<box[0]||P.x>box[1]||P.y<box[2]||P.y>box[3]||P.z<box[4]||P.z>box[5])continue;p.dyn=true;n++;
    body({im:p.im,i:p.i},P,p.q,p.s,dir.clone().multiplyScalar(rr(1,3.2)).add(new V3(rr(-1,1),rr(.5,2.6),rr(-1,1))),new V3(rr(-9,9),rr(-9,9),rr(-9,9)),Math.min(p.s.x,p.s.y,p.s.z)*.5,{shop,bounds:shop.bounds})}return n}
  /* ---------- 9. shop types ---------- */
  const R0=a=>new QT().setFromAxisAngle(Y,a);
  // ---- 青葉花店 ----
  TYPES.flower={cfg:{name:'青葉花店',tint:0xffd9a8,lit:.26,floor:'fFlower'},build(shop,f,w,D){const hw=w/2-.3,B=shop.B,I=shop.I,M=shop.M,Dd=shop.D,fr=0x3a2a1e;
   storefront(shop,f,-hw,hw,[{k:'win'},{k:'door',w:1.7,dk:'swing'},{k:'win',w:1.25},{k:'wall',w:1.25}],{frame:fr,doorFrame:0x4a3524});
   interiorShell(shop,f,w,D,{wall:0xf1ebe0,back:0xd9e4d2,base:0x5b4636});
   // fascia lightbox + 3D letters
   const sg=lightBox(shop,f,0,3.28,w-1.05,.78,.28,{bg:'#173627',fg:0xffedce,side:0x8a7a52,glow:.35,lglow:.6,pivot:-1,lines:[{t:'青葉花店',font:'900 # '+FONT,px:.62,x:.43,y:.53,mw:.62},{t:'AOBA  FLORIST',font:'bold # '+LAT,px:.24,x:.82,y:.56,mw:.3}],
    drawBg:(g,W,H)=>{g.strokeStyle='#c9b98a';g.lineWidth=6;g.strokeRect(10,10,W-20,H-20);g.fillStyle='#2f6a3a';for(let i=0;i<9;i++){g.beginPath();g.ellipse(70+i*14,H*.5+Math.sin(i)*18,8,22,i*.7,0,7);g.fill()}}});shop.sign=sg;
   // striped awning: 6 bays, each can sag / hang / fall
   awning(shop,f,-w/2+.35,w/2-.35,2.62,3.2,1.45);
   // tiered wooden display outside the left window + buckets of flowers, pots, planter boxes
   const tier=[];for(let j=0;j<3;j++){const v0=.35+j*.38,y=KH+.62-j*.2;tier.push({v0,y})}
   const tu0=-hw+.15,tu1=-1.2,Tb=Bk();for(const t of tier){lb(Tb,f,tu0,tu1,t.y-.05,t.y,t.v0,t.v0+.36,0xb07b4e,.6);for(const uu of[tu0+.05,(tu0+tu1)/2,tu1-.05])lb(Tb,f,uu-.03,uu+.03,KH,t.y-.05,t.v0+.04,t.v0+.32,0x7d5634,.6)}
   const tm=meshOfB(Tb,MAT.wood,{cast:true});tm.matrixAutoUpdate=true;shop.g.main.add(tm);
   const fl=[],buckets=[];for(const t of tier)for(let uu=tu0+.22;uu<tu1-.1;uu+=.36){buckets.push({u:uu,v:t.v0+.18,y:t.y,h:.26,r:.13});fl.push(...bunch(f,uu,t.v0+.18,t.y+.22,pk(['rose','tulip','daisy','mum']),pk([0xd81b60,0xf06292,0xfff176,0xffffff,0xff7043,0xba68c8,0xe53935,0xffb74d])))}
   // floor buckets at the door and inside
   for(const[uu,vv]of[[1.15,.5],[1.5,.62],[-2.5,-1.0],[-2.1,-1.15],[-2.7,-1.4]]){buckets.push({u:uu,v:vv,y:KH,h:.42,r:.16});fl.push(...bunch(f,uu,vv,KH+.4,pk(['rose','tulip','lily','daisy']),pk([0xe53935,0xffffff,0xf8bbd0,0xffeb3b,0xce93d8]),9,.5))}
   // collapsible tier: boards fall, buckets/flowers spill
   const tbox=(()=>{const[x0,x1,z0,z1]=f.R(tu0,tu1,.3,1.5);return[x0,x1,KH,KH+.7,z0,z1]})();
   brk(shop,tbox,(pow,by,dir)=>{if(shop.tierDown)return;shop.tierDown=1;tm.visible=false;const d=(dir.lengthSq()?dir.clone():f.dir(0,1)).setY(0).normalize();
     for(let j=0;j<3;j++){const bm=new T.Mesh(new T.BoxGeometry(Math.abs(tu1-tu0),.05,.36),MAT.wood);const c=new V3(f.X((tu0+tu1)/2,tier[j].v0+.18),tier[j].y,f.Z((tu0+tu1)/2,tier[j].v0+.18));bm.position.copy(c);bm.rotation.y=f.yaw(PI/2);bm.castShadow=true;shop.g.main.add(bm);
      body({o:bm},c,bm.quaternion,bm.scale,d.clone().multiplyScalar(rr(.5,2)).setY(rr(.5,2)),new V3(rr(-4,4),rr(-2,2),rr(-4,4)),.03,{shop})}
     floraSpill(shop,tbox,d);snd('break',new V3((tbox[0]+tbox[1])/2,.6,(tbox[4]+tbox[5])/2),1)},{kind:'tier'});
   shop.C(f,tu0,tu1,.3,1.5,0,.62,'prop');
   // wooden planter boxes (rose bushes) by the piers + terracotta stacks
   for(const uu of[-w/2+.15,hw-.45]){lb(B.wood,f,uu-.3,uu+.3,KH,KH+.42,.4,1.0,0x8a5a36,.5,0,.4);shop.C(f,uu-.3,uu+.3,.4,1.0,0,KH+.42,'prop')}
   shop.planters=[[-w/2+.15,.7],[hw-.45,.7]];for(const[uu,vv]of shop.planters){for(let k=0;k<5;k++)fl.push(...bunch(f,uu+rr(-.18,.18),vv+rr(-.18,.18),KH+.42,'mum',0x2f6b2c,5,.5,true).map(x=>(x.p.y+=rr(.05,.3),x)));fl.push(...bunch(f,uu,vv,KH+.42,'rose',pk([0xc62828,0xd81b60,0xfff176]),16,.55).map(x=>(x.p.y=Math.min(x.p.y,KH+.95),x)))}
   // interior: floral work table, counter + register, back shelving, flower cooler (glass), pendant lamps
   const tb={u0:-1.4,u1:.4,v0:-D+1.6,v1:-D+2.4};lb(M.wood,f,tb.u0,tb.u1,.88,.94,tb.v0,tb.v1,0xc09068,.6);for(const uu of[tb.u0+.05,tb.u1-.05])for(const vv of[tb.v0+.05,tb.v1-.05])lb(M.wood,f,uu-.04,uu+.04,KH,.88,vv-.04,vv+.04,0x6e4a30,.6);
   lb(M.wood,f,tb.u0+.05,tb.u1-.05,.3,.34,tb.v0+.05,tb.v1-.05,0x8a6040,.6);shop.C(f,tb.u0,tb.u1,tb.v0,tb.v1,0,.95,'prop');
   hcyl(Dd.paint,f,tb.u0+.15,tb.u0+.85,tb.v1-.15,.99,.05,8,0xe8d9b8);hcyl(Dd.paint,f,tb.u0+.2,tb.u0+.9,tb.v1-.3,.99,.045,8,0xf2c6d6);   // wrapping paper rolls
   for(let k=0;k<5;k++)lcyl(Dd.paint,f,-.2+k*.09,tb.v0+.2,.94,.97,.035,8,[0xe53935,0xfdd835,0x8e24aa,0x43a047,0xffffff][k]);   // ribbon spools
   lb(Dd.metal,f,.05,.22,.94,.952,tb.v0+.35,tb.v0+.4,0x9aa,1);   // scissors
   fl.push(...bunch(f,-.7,tb.v0+.4,.96,'rose',0xf48fb1,7,.25,true),...bunch(f,-.35,tb.v0+.45,.96,'daisy',0xffffff,6,.22,true));
   const ct={u0:1.0,u1:hw-.1,v0:-2.3,v1:-1.7};lb(M.wood,f,ct.u0,ct.u1,KH,1.0,ct.v0,ct.v1,0x5a4030,.6);lb(M.paint,f,ct.u0-.03,ct.u1+.03,1.0,1.04,ct.v0-.03,ct.v1+.03,0xe8e2d6,1);
   lb(Dd.paint,f,ct.u0+.15,ct.u0+.5,1.04,1.13,ct.v0+.1,ct.v0+.4,0x2b2e31,1);lb(Dd.paint,f,ct.u0+.2,ct.u0+.45,1.13,1.32,ct.v0+.15,ct.v0+.2,0x1b1f22,1);lb(Dd.glow,f,ct.u0+.22,ct.u0+.43,1.15,1.3,ct.v0+.205,ct.v0+.21,0x7fb8d8,1);
   shop.C(f,ct.u0,ct.u1,ct.v0,ct.v1,0,1.05,'prop');shop.fire((ct.u0+ct.u1)/2,(ct.v0+ct.v1)/2,1.1,'electrical');shop.fire((tb.u0+tb.u1)/2,(tb.v0+tb.v1)/2,1,'paper');
   for(const y of[1.05,1.7,2.35]){lb(M.wood,f,-1.6,hw-.2,y,y+.04,-D+.12,-D+.5,0xa87850,.6)}lb(M.wood,f,-1.6,-1.56,KH,2.4,-D+.12,-D+.5,0x6e4a30,.6);lb(M.wood,f,hw-.24,hw-.2,KH,2.4,-D+.12,-D+.5,0x6e4a30,.6);
   shop.backPots=[];for(const y of[1.09,1.74,2.39])for(let uu=-1.35;uu<hw-.4;uu+=.48)shop.backPots.push({u:uu,v:-D+.31,y,a:rr(0,6),s:rr(.55,.7)});
   // flower cooler (glass front, breakable)
   const fc={u0:-hw+.15,u1:-hw+1.35,v0:-D+.08,v1:-D+.83};lb(M.metal,f,fc.u0,fc.u1,KH,.3,fc.v0,fc.v1,0xdfe3e5,1);lb(M.metal,f,fc.u0,fc.u1,2.05,2.2,fc.v0,fc.v1,0xdfe3e5,1);
   for(const uu of[fc.u0,fc.u1-.05])lb(M.metal,f,uu,uu+.05,.3,2.05,fc.v0,fc.v1,0xcfd5d8,1);lb(M.glow,f,fc.u0+.05,fc.u1-.05,2.02,2.05,fc.v0+.1,fc.v1-.1,0xf4fbff,1);
   for(const y of[.75,1.35])lb(M.metal,f,fc.u0+.05,fc.u1-.05,y,y+.02,fc.v0+.05,fc.v1-.1,0xb0b8bc,1);
   for(const[y,n]of[[.3,3],[.77,3],[1.37,3]])for(let k=0;k<n;k++){const uu=fc.u0+.25+k*.37;buckets.push({u:uu,v:(fc.v0+fc.v1)/2,y,h:.22,r:.11});fl.push(...bunch(f,uu,(fc.v0+fc.v1)/2,y+.2,pk(['rose','tulip','lily']),pk([0xffffff,0xe53935,0xf8bbd0,0xfff59d]),6,.28))}
   shop.C(f,fc.u0,fc.u1,fc.v0,fc.v1,0,2.2,'prop');
   shop.flora=floraIM(shop,f,fl,buckets,shop.g.det);
   coolerGlass(shop,f,fc.u0+.05,fc.u1-.05,.3,2.02,fc.v1,0xd8eef5);
   // pendant lamps (warm)
   for(const uu of[-1.6,0,1.6]){lcyl(I.metal,f,uu,-D/2,2.75,3.5,.008,4,0x222222);lcyl(I.paint,f,uu,-D/2,2.62,2.75,.16,10,0x2f3a30);lcyl(I.glow,f,uu,-D/2,2.58,2.62,.12,10,0xffd59a)}
   // exterior details: AC unit with drain pipe, conduit, A-frame chalkboard, wall planter, dirt decals
   exteriorDetails(shop,f,w,{ac:[hw-.65],pipeU:w/2-.12,board:{u:1.85,v:1.5,t1:'今日鮮花',t2:'FRESH  $199 起',bg:'#26332b'}});
   shop.fire(-.5,-D+.6,1.2,'storage');
   shop.bounds=boundsOf(f,w,D);
   shop.addGLB=()=>{shop.glbDone=true;const P=[];
    for(const uu of[1.0,1.4,1.8])P.push({u:uu,v:.42,a:rr(0,6),s:rr(.55,.75)});            // geraniums along the front step
    const ger=glbPlace(shop,'sk_geranium',P.concat(shop.backPots),shop.g.det,{cast:false});
    const asp=glbPlace(shop,'sk_aspidistra',[{u:-2.75,v:-.75,a:1,s:.95},{u:hw-.5,v:-D+1.0,a:2,s:1.1},{u:2.6,v:-.85,a:.3,s:.85}],shop.g.main,{cast:true});
    const tp=glbPlace(shop,'sk_terracotta_pots',[{u:.95,v:1.2,a:.4,s:1},{u:2.1,v:1.05,a:2,s:.9}],shop.g.det,{lit:false});
    // pots shatter (instance hidden -> terracotta shards + soil stays)
    const potBrk=(h,i,hy)=>{const p=h.list[i];const c=new V3(shop.f.X(p.u,p.v),(p.y??KH)+hy,shop.f.Z(p.u,p.v));brk(shop,[c.x-.25,c.x+.25,c.y-hy,c.y+hy,c.z-.25,c.z+.25],(pow,by,dir)=>{h.set(i,_m.makeScale(0,0,0));
      shards(c,14,dir.lengthSq()?dir:new V3(0,1,0),0xb5653a,.12,(p.y??KH));shards(c,6,new V3(0,1,0),0x3e5f2a,.09,(p.y??KH));shards(c,4,new V3(0,.5,0),0x3b2a1e,.14,(p.y??KH));snd('chip',c,.9);
      for(const im of h.ims)if(im.userData.skip)im.userData.skip[i]=1;else im.userData.skip={[i]:1}},{kind:'pot'})};
    if(ger)ger.list.forEach((p,i)=>potBrk(ger,i,.2));if(asp)asp.list.forEach((p,i)=>potBrk(asp,i,.3));if(tp)tp.list.forEach((p,i)=>potBrk(tp,i,.1));
    shop.glbH={ger,asp,tp}}},
  };
  // ---- QUICK-STOP 便利商店 ----
  TYPES.mart={cfg:{name:'QUICK-STOP 快停超商',tint:0xeaf4ff,lit:.28,floor:'fMart'},build(shop,f,w,D){const hw=w/2-.3,B=shop.B,I=shop.I,M=shop.M,Dd=shop.D,fr=0x2b3034;
   storefront(shop,f,-hw,hw,[{k:'win'},{k:'door',w:2.3,dk:'slide2'},{k:'win'}],{frame:fr});
   interiorShell(shop,f,w,D,{wall:0xf4f5f3,back:0xe9edf0,base:0x9aa0a4});
   const sg=lightBox(shop,f,0,3.26,w-1.05,.8,.28,{bg:'#14215a',fg:0xffd21a,side:0x9a7d12,glow:.5,lglow:.9,pivot:1,lines:[{t:'QUICK-STOP',font:'900 # '+LAT,px:.58,x:.46,y:.52,mw:.62},{t:'快停超商 24H',font:'900 # '+FONT,px:.3,x:.86,y:.5,mw:.24}],
    drawBg:(g,W,H)=>{for(const[s,c]of[[0,'#ef5424'],[1,'#e8ae28']]){g.fillStyle=c;g.fillRect(20,H*.18+s*H*.36,90,H*.22);g.fillRect(W-110,H*.18+s*H*.36,90,H*.22)}}});shop.sign=sg;
   // canopy band under the sign (navy + yellow edge)
   lb(B.paint,f,-w/2+.3,w/2-.3,3.08,3.16,0,.9,0x152f60,1);lb(B.paint,f,-w/2+.3,w/2-.3,3.04,3.1,.84,.92,0xefb836,1);
   for(let uu=-hw+.4;uu<hw;uu+=.9)lb(B.glow,f,uu-.2,uu+.2,3.06,3.08,.3,.6,0xf4fbff,1);
   // interior: fluorescent troffers
   for(const uu of[-1.8,0,1.8])for(const vv of[-1.5,-3.2,-4.8])lb(I.glow,f,uu-.6,uu+.6,shop.H-.03,shop.H-.01,vv-.15,vv+.15,0xf4fbff,1);
   // wall shelf (left, front part) with instanced snacks + bottles; magazine rack under the window
   const goods=[];const ws={u0:-hw+.05,u1:-hw+.5,v0:-2.4,v1:-1.15};lb(M.metal,f,ws.u0,ws.u0+.04,KH,2.0,ws.v0,ws.v1,0xdfe2e4,1);
   for(const y of[.35,.8,1.25,1.7])lb(M.metal,f,ws.u0,ws.u1,y,y+.03,ws.v0,ws.v1,0xe9ebec,1);shop.C(f,ws.u0,ws.u1,ws.v0,ws.v1,0,2.0,'prop');
   for(const y of[.38,.83,1.28,1.73])fillShelfU(goods,f,ws.u0+.08,ws.u1-.02,ws.v0+.03,ws.v1-.03,y,32+((y*10)|0)%16,.08,.28);
   // checkout area (GLB counter) + hot-food warmer + register monitor; promo stand outside; dairy chiller instanced stock
   shop.goods=goods;shop.goodsIM=goodsIM(shop,boxGeoL,shop.mi.goods,goods,shop.g.det);
   shop.fire(1.9,-2.0,1.0,'electrical');shop.fire(-1.2,-D+.6,1.1,'fridge');shop.fire(2.6,-3.6,1.0,'fridge');
   exteriorDetails(shop,f,w,{ac:[-1.6,1.6],pipeU:-w/2+.12,board:{u:-2.0,v:1.35,t1:'飲料第二件6折',t2:'熱狗 2支 $50',bg:'#c0392b'},stand:{u:2.3,v:.8}});
   shop.bounds=boundsOf(f,w,D);
   shop.addGLB=()=>{shop.glbDone=true;const iw=w-.8;
    const fridge=glbPlace(shop,'sk_fridge_row',[{u:-hw+1.72,v:-D+.5,fit:[3.35,1.2]}],shop.g.main,{cast:false,litK:.8});
    const dairy=glbPlace(shop,'sk_dairy_chiller',[{u:hw-.52,v:-D+1.95,a:-PI/2,fit:[3.0,1.2]}],shop.g.main,{cast:false,litK:.8});
    const shelf=glbPlace(shop,'sk_grocery_shelf',[{u:-1.05,v:-3.25,a:PI/2,fit:[2.3,1.2]}],shop.g.main,{cast:false});
    const counter=glbPlace(shop,'sk_checkout_counter',[{u:1.55,v:-1.85,a:PI,fit:[2.6,1.6]}],shop.g.main,{cast:false,sepGroup:shop.g.det});
    // dairy stock: cartons / cups on its 4 decks (instanced, label atlas)
    const dg=[];if(dairy){const p=dairy.list[0],s2=p.scale,L=3.75*s2;for(let k=0;k<4;k++){const y=KH+(.5+k*.36)*s2;for(let t=-L/2+.14;t<L/2-.12;t+=.105){const c=[42,43,48,51,56,59][(k*3+Math.floor((t+2)*7))%6];
      dg.push({p:new V3(f.X(p.u-.05,p.v+t),y+.085,f.Z(p.u-.05,p.v+t)),q:R0(f.yaw(-PI/2)),s:new V3(.085,.17,.07),cell:c})}}}
    shop.dairyIM=goodsIM(shop,boxGeoL,shop.mi.goods,dg,shop.g.det);shop.goods.push(...dg);
    // gondola stock: instanced label boxes on both faces (the GLB's own stock mesh was too heavy for mobile and is replaced)
    const gg=[];if(shelf){const p=shelf.list[0],s2=p.scale,L=2.541*s2;for(const y of[.16,.56,.96,1.36,1.76])for(const sd of[-1,1])fillShelfU(gg,f,sd<0?p.u-.44*s2:p.u+.05,sd<0?p.u-.05:p.u+.44*s2,p.v-L/2+.08,p.v+L/2-.08,KH+y*s2,32+((y*10|0)*3)%16,.08,.3,sd)}
    shop.ggIM=goodsIM(shop,boxGeoL,shop.mi.goods,gg,shop.g.det);shop.goods.push(...gg);
    if(shelf){topple(shop,shelf,0,2.3,.95,2.0,true,{follow:(Mx,st)=>{if(!st.spilled){st.spilled=1;spill(shop,gg,[-1e9,1e9,-9,9,-1e9,1e9],st.sg>0?f.dir(1,0):f.dir(-1,0),200)}}});shop.fire(-1.05,-3.25,1.2,'shelf')}
    // fridge stock: bottles / cans behind the five glass doors
    const fb=[];if(fridge){const p=fridge.list[0],s2=p.scale,L=3.75*s2;for(const y of[.32,.72,1.12,1.52])for(let t=-L/2+.12;t<L/2-.1;t+=.085)for(const dv of[.12,-.02]){const tall=y<.5?.3:.22;
      fb.push({p:new V3(f.X(p.u+t,p.v+dv*s2),KH+y*s2+tall/2,f.Z(p.u+t,p.v+dv*s2)),q:R0(rr(0,6)),s:new V3(.07,tall,.07),cell:[40,41,45,46,48,49,50,51,52,53,54][(Math.floor(t*12)+((y*10)|0))%11]})}}
    shop.fbIM=goodsIM(shop,botGeoL,shop.mi.goods,fb,shop.g.det);shop.goods.push(...fb);
    // fridge doors: each glass breakable (vertex range of the merged glass part)
    if(fridge){const gim=fridge.ims.find(im=>im.userData.part.glass);const p=fridge.list[0],s=p.scale,L=3.75*s;for(let k=1;k<=5;k++){const uu=p.u-L/2+(k-.5)*L/5;const[x0,x1,z0,z1]=f.R(uu-L/10,uu+L/10,p.v+.3*s,p.v+.55*s);
      brk(shop,[x0,x1,KH+.2,KH+1.9*s,z0,z1],(pow,by,dir)=>{if(!gim)return;fridge.hideRange(gim,'door_'+k+'_glass');const c=new V3((x0+x1)/2,1.2,(z0+z1)/2);spill(shop,fb,[x0-.05,x1+.05,0,3,z0-.6,z1+.6],f.dir(0,1),10);shards(c,14,dir.lengthSq()?dir:f.dir(0,1),0xd8eef5,.12);snd('glass',c,.9)},{kind:'fglass'})}
     shop.C(f,p.u-L/2,p.u+L/2,p.v-.5*s,p.v+.5*s,0,2.1*s,'prop')}
    if(dairy){const p=dairy.list[0],s=dairy.list[0].scale;shop.C(f,p.u-.52*s,p.u+.52*s,p.v-1.88*s,p.v+1.88*s,0,2.05*s,'prop');
     const[x0,x1,z0,z1]=f.R(p.u-.6,p.u+.2,p.v-1.8,p.v+1.8);brk(shop,[x0,x1,KH+.3,KH+1.6,z0,z1],(pow,by,dir,pt)=>{spill(shop,dg,[pt.x-.7,pt.x+.7,0,3,pt.z-.7,pt.z+.7],f.dir(-1,0),14)},{kind:'goods',multi:true})}
    if(counter){const p=counter.list[0],s=p.scale;shop.C(f,p.u-1.75*s,p.u+1.75*s,p.v-.45*s,p.v+.45*s,0,1.0,'prop');
     const chair=counter.ims.find(im=>im.userData.part.sep);if(chair){const[x0,x1,z0,z1]=f.R(p.u-.5,p.u+.5,p.v+.2,p.v+1.1);
      brk(shop,[x0,x1,KH,1.1,z0,z1],(pow,by,dir)=>{const d=(dir.lengthSq()?dir.clone():f.dir(0,1)).setY(0).normalize();const M0=p.M.clone().multiply(chair.userData.part.offM||new M4());const pos=new V3(),q=new QT(),sc=new V3();M0.decompose(pos,q,sc);body({im:chair,i:0},pos,q,sc,d.multiplyScalar(4).setY(2.5),new V3(rr(-5,5),rr(-5,5),rr(-5,5)),0,{shop,bounds:shop.bounds})},{kind:'chair'})}}
    // wall-shelf goods scatter when hit
    brk(shop,(()=>{const[x0,x1,z0,z1]=f.R(-hw,-hw+.6,-2.4,-1.15);return[x0,x1,KH,2,z0,z1]})(),(pow,by,dir,pt)=>{spill(shop,goods,[pt.x-.8,pt.x+.8,0,3,pt.z-.8,pt.z+.8],f.dir(1,0),16)},{kind:'goods',multi:true})}},
  };
  // ---- 24H 藥局 ----
  TYPES.pharmacy={cfg:{name:'24H 藥局',tint:0xffffff,lit:.26,floor:'fPharm'},build(shop,f,w,D){const hw=w/2-.3,B=shop.B,I=shop.I,M=shop.M,Dd=shop.D,fr=0xd9dee2,G=0x0b8a45;
   storefront(shop,f,-hw,hw,[{k:'wall',w:1.25},{k:'win'},{k:'door',w:2.1,dk:'slide2'},{k:'win',w:.95}],{frame:fr});
   interiorShell(shop,f,w,D,{wall:0xf7f8f7,back:0xe6f1ea,base:G});
   const sg=lightBox(shop,f,.25,3.28,w-1.55,.78,.28,{bg:'#ffffff',fg:0x0b8a45,side:0x0a5a30,case:0xe8ecee,glow:.45,lglow:.5,pivot:-1,lines:[{t:'24H 藥局',font:'900 # '+FONT,px:.62,x:.42,y:.53,mw:.6},{t:'PHARMACY',font:'bold # '+LAT,px:.26,x:.84,y:.55,mw:.28}],
    drawBg:(g,W,H)=>{g.fillStyle='#0b8a45';g.fillRect(0,H-14,W,14);g.fillRect(0,0,W,8)}});shop.sign=sg;
   // projecting green cross (blade sign) on the right pier, glowing
   const bx=w/2-.02,cxv=.92,cy=3.62,cr=new T.Group(),Bc=Bk(),Bg=Bk(),C0=new V3(f.X(bx,cxv),cy,f.Z(bx,cxv));lb(Bc,f,bx-.05,bx+.05,3.1,3.2,.34,1.4,0x5a6166,1);lb(Bc,f,bx-.03,bx+.03,3.2,4.0,.36,.42,0x5a6166,1);
   for(const[a2,b2]of[[.42,.13],[.13,.42]]){lb(Bg,f,bx-.095,bx+.095,cy-b2,cy+b2,cxv-a2,cxv+a2,0x22d48c,1);lb(Bc,f,bx-.085,bx+.085,cy-b2-.025,cy+b2+.025,cxv-a2-.025,cxv+a2+.025,0xf4f6f6,1)}
   const cm=meshOfB(Bc,MAT.metal,{cast:true}),gmat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),gm=meshOfB(Bg,gmat);for(const m of[cm,gm])m.geometry.translate(-C0.x,-C0.y,-C0.z);cr.position.copy(C0);cr.add(cm,gm);scene.add(cr);shop.cross=cr;
   shop.anims.push(dt=>{shop._t=(shop._t||0)+dt;if(!shop.crossDown){const k=.78+.22*Math.sin(shop._t*2.2);gmat.color.setRGB(k,k,k)}});
   {const[x0,x1,z0,z1]=f.R(bx-.12,bx+.12,.3,1.4);brk(shop,[x0,x1,3.1,4.1,z0,z1],(pow,by,dir)=>{shop.crossHp=(shop.crossHp||0)+pow;if(shop.crossHp<3||shop.crossDown)return;shop.crossDown=1;gmat.color.setRGB(.12,.16,.14);
     body({o:cr},C0,cr.quaternion,cr.scale,f.dir(0,1).multiplyScalar(1.2).setY(.6),f.dir(1,0).multiplyScalar(2.5),.14,{shop});snd('break',C0,1)},{kind:'sign'})}
   // fluorescent panels
   for(const uu of[-1.7,0,1.7])for(const vv of[-1.6,-3.4,-5.0])lb(I.glow,f,uu-.3,uu+.3,shop.H-.03,shop.H-.01,vv-.3,vv+.3,0xffffff,1);
   // layered medicine cabinets: left wall (2 bays), right wall (2 bays) — white melamine, green lip, LED strip, instanced printed boxes
   const goods=[],cab=(u0,u1,v0,v1,side)=>{const isL=side<0,uw=isL?u0:u1;lb(M.paint,f,isL?u0:u1-.04,isL?u0+.04:u1,KH,2.25,v0,v1,0xf4f5f4,1);
    lb(M.paint,f,u0,u1,2.22,2.3,v0,v1,0xf4f5f4,1);lb(M.paint,f,u0,u1,KH,.32,v0,v1,0xf4f5f4,1);for(const vv of[v0,v1-.03])lb(M.paint,f,u0,u1,KH,2.3,vv,vv+.03,0xeef0ef,1);
    for(const y of[.32,.68,1.04,1.4,1.76]){lb(M.paint,f,u0,u1,y,y+.025,v0+.03,v1-.03,0xffffff,1);lb(M.paint,f,isL?u1-.02:u0,isL?u1:u0+.02,y-.03,y+.025,v0+.03,v1-.03,G,1);if(y<1.9)fillShelfU(goods,f,isL?u0+.06:u0+.02,isL?u1-.03:u1-.06,v0+.05,v1-.05,y+.025,(y*7|0)*4%32,.06,.3,-side)}
    lb(M.glow,f,isL?u0+.05:u1-.07,isL?u0+.07:u1-.05,2.0,2.2,v0+.05,v1-.05,0xf2fff8,1);shop.C(f,u0,u1,v0,v1,0,2.3,'prop')};
   cab(-hw+.02,-hw+.42,-2.6,-1.1,-1);cab(-hw+.02,-hw+.42,-4.4,-2.62,-1);cab(hw-.42,hw-.02,-4.4,-2.4,1);
   // center gondola (double sided, topples) with boxes on both sides
   const gv0=-3.35,gv1=-2.15,gu=-.35,gd=.36,gGoods=[];const Bgd=Bk();lb(Bgd,f,gu-.02,gu+.02,KH,1.45,gv0,gv1,0xf2f3f2,1);lb(Bgd,f,gu-gd,gu+gd,KH,.22,gv0,gv1,0xf2f3f2,1);lb(Bgd,f,gu-gd,gu+gd,1.42,1.48,gv0,gv1,G,1);
   for(const y of[.22,.62,1.02]){lb(Bgd,f,gu-gd,gu+gd,y,y+.025,gv0,gv1,0xffffff,1);for(const sd of[-1,1])fillShelfU(gGoods,f,sd<0?gu-gd+.02:gu+.04,sd<0?gu-.04:gu+gd-.02,gv0+.04,gv1-.04,y+.025,(y*11|0)*3%32,.06,.28,sd)}
   for(const v of[gv0,gv1-.03])lb(Bgd,f,gu-gd,gu+gd,KH,1.45,v,v+.03,0xeef0ef,1);
   const gmesh=meshOfB(Bgd,shop.mi.paint);gmesh.matrixAutoUpdate=false;shop.g.main.add(gmesh);
   shop.gIM=goodsIM(shop,boxGeoL,shop.mi.goods,gGoods,shop.g.det);
   const gH={list:[{u:gu,v:(gv0+gv1)/2,a:PI/2}],base:[new M4()],set:(i,Mx)=>{gmesh.matrix.copy(Mx);gmesh.matrixWorldNeedsUpdate=true}};
   topple(shop,gH,0,gv1-gv0,gd*2,1.48,true,{lim:1.5,c0:new V3(f.X(gu,(gv0+gv1)/2),KH,f.Z(gu,(gv0+gv1)/2)),follow:(Mx,st)=>{if(!st.spilled){st.spilled=1;spill(shop,gGoods,[-1e9,1e9,-9,9,-1e9,1e9],st.sg>0?f.dir(1,0):f.dir(-1,0),200)}}});
   // dispensing counter (back), drawers wall, computer, chair, acrylic screen, BP machine, consult desk
   const dc={u0:-1.2,u1:hw-.5,v0:-D+1.5,v1:-D+2.1};lb(M.paint,f,dc.u0,dc.u1,KH,1.02,dc.v0,dc.v1,0xf2f3f1,1);lb(M.paint,f,dc.u0-.03,dc.u1+.03,1.02,1.06,dc.v0-.04,dc.v1+.04,0xd9e4dd,1);lb(M.paint,f,dc.u0,dc.u1,.3,.36,dc.v1,dc.v1+.01,G,1);
   lb(M.paint,f,dc.u0+.1,dc.u1-.1,1.06,1.62,dc.v1-.05,dc.v1-.04,0xe8f4f8,1);   // acrylic sneeze screen (pale)
   shop.C(f,dc.u0,dc.u1,dc.v0,dc.v1,0,1.06,'prop');lb(I.drawers,f,-1.6,hw-.1,.3,2.4,-D+.02,-D+.5,0xffffff,.8);shop.C(f,-1.6,hw-.1,-D+.02,-D+.5,0,2.4,'prop');
   lb(I.paint,f,-1.6,hw-.1,2.4,2.5,-D+.02,-D+.52,G,1);
   lb(Dd.paint,f,.2,.7,1.06,1.1,dc.v0+.1,dc.v0+.4,0x2b2e31,1);lb(Dd.paint,f,.25,.65,1.1,1.42,dc.v0+.12,dc.v0+.16,0x15181a,1);lb(Dd.glow,f,.27,.63,1.12,1.4,dc.v0+.16,dc.v0+.165,0x9fd4ff,1);lb(Dd.paint,f,.2,.6,1.06,1.08,dc.v0+.45,dc.v0+.6,0x3a3d40,1);
   lb(Dd.paint,f,1.1,1.45,1.06,1.18,dc.v0+.15,dc.v0+.45,0xe6e8e9,1);lb(Dd.paint,f,1.15,1.4,1.12,1.18,dc.v0+.46,dc.v0+.47,0x223,1);   // label printer
   const sign2=signTex(3.4,.36,'#0b8a45',(g,W,H)=>{g.fillStyle='#fff';g.font=`900 ${H*.55|0}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('處方調劑　｜　健康諮詢',W/2,H*.55,W*.94)});
   {const pl=new T.Mesh(new T.PlaneGeometry(3.2,.34),stdm({map:sign2,emissive:0xffffff,emissiveMap:sign2,emissiveIntensity:.35}));pl.position.set(f.X(.3,-D+.53),2.72,f.Z(.3,-D+.53));pl.rotation.y=f.yaw(0);shop.g.int.add(pl)}
   const chair=officeChair(f,.4,dc.v0-.35,0x1f6f4a);shop.g.det.add(chair);shop.prop(chair,.0,{box:(()=>{const[x0,x1,z0,z1]=f.R(.1,.7,dc.v0-.65,dc.v0-.05);return[x0,x1,KH,1.1,z0,z1]})(),k:.8});
   const bp=new T.Group();{const Bb=Bk();lb(Bb,f,hw-.75,hw-.15,KH,.75,-1.55,-1.0,0xe9ecee,1);lb(Bb,f,hw-.7,hw-.2,.75,1.15,-1.45,-1.1,0xd8dde0,1);const m=meshOfB(Bb,shop.mi.paint);const Bs=Bk();lb(Bs,f,hw-.62,hw-.28,.95,1.1,-1.452,-1.448,0x88c0e8,1);const m2=meshOfB(Bs,MAT.glow);bp.add(m,m2)}
   shop.g.det.add(bp);shop.C(f,hw-.75,hw-.15,-1.55,-1.0,0,1.15,'prop');
   shop.goods=goods;shop.goodsIM=goodsIM(shop,boxGeoL,shop.mi.goods,goods,shop.g.det);
   for(const[u0,u1,v0,v1,sd]of[[-hw,-hw+.5,-4.4,-1.1,1],[hw-.5,hw,-4.4,-2.4,-1]]){const[x0,x1,z0,z1]=f.R(u0,u1,v0,v1);brk(shop,[x0,x1,KH,2.3,z0,z1],(pow,by,dir,pt)=>{spill(shop,goods,[pt.x-.7,pt.x+.7,0,3,pt.z-.7,pt.z+.7],f.dir(sd,0),pow>=2?24:12)},{kind:'goods',multi:true})}
   shop.fire(.3,-D+1.8,1.1,'electrical');shop.fire(-hw+.3,-3.3,1.2,'shelf');shop.fire(.6,-D+.3,1.5,'storage');
   exteriorDetails(shop,f,w,{ac:[-.9],pipeU:-w/2+.12,board:{u:-2.25,v:1.3,t1:'健保處方箋',t2:'歡迎調劑・慢簽',bg:'#0b8a45'},poster:{u0:-hw+.1,u1:-hw+1.15}});
   shop.bounds=boundsOf(f,w,D);
   shop.addGLB=()=>{shop.glbDone=true;glbPlace(shop,'sk_aspidistra',[{u:hw-.35,v:-.75,a:.5,s:1.25}],shop.g.main,{cast:true})}},
  };
  /* ---------- helpers used by the types ---------- */
  function boundsOf(f,w,D){const[x0,x1,z0,z1]=f.R(-w/2+.35,w/2-.35,-D+.1,4.5);return[x0,x1,z0,z1]}
  function interiorShell(shop,f,w,D,o){const I=shop.I,H=shop.H,hw=w/2;
   lb(I.floor,f,-hw+.25,hw-.25,0,KH,-D,-.12,0xffffff,1.2,0);
   lb(I.plaster,f,-hw+.25,hw-.25,KH,H,-D,-D+.02,o.back,2);                                     // back wall face
   for(const s of[-1,1])lb(I.plaster,f,s<0?-hw+.25:hw-.27,s<0?-hw+.27:hw-.25,KH,H,-D,-.36,o.wall,2);   // side linings (party wall / end wall)
   lb(I.ceil,f,-hw+.25,hw-.25,H,H+.02,-D,-.2,0xffffff,1.2,0);
   lb(I.plaster,f,-hw+.25,hw-.25,3.1,H,-.4,-.2,o.wall,2);                                     // inner face of the fascia
   for(const s of[-1,1])lb(I.paint,f,s<0?-hw+.27:hw-.3,s<0?-hw+.3:hw-.27,KH,KH+.1,-D,-.4,o.base,1);lb(I.paint,f,-hw+.27,hw-.27,KH,KH+.1,-D+.02,-D+.05,o.base,1)}
  // flora: instanced stems + heads (4 head types) + buckets
  const FG={stem:new T.CylinderGeometry(.006,.008,1,4,1),rose:new T.IcosahedronGeometry(.035,0),tulip:new T.CylinderGeometry(.03,.016,.06,6,1,true),daisy:new T.CylinderGeometry(.04,.04,.008,8,1),lily:new T.ConeGeometry(.04,.07,6,1,true),
   mum:new T.SphereGeometry(.04,6,4),bucket:new T.CylinderGeometry(1,.8,1,12,1),leaf:new T.PlaneGeometry(.05,.1)};FG.lily.rotateX(PI);FG.tulip.translate(0,.03,0);
  function bunch(f,u,v,y,kind,col,n=11,spread=.3,flat=false){const out=[];for(let i=0;i<n;i++){const a=S()*6.28,r=Math.sqrt(S())*spread*.35,h=flat?rr(.02,.06):rr(.22,.5)*(spread/.3+.3)*.8;
    const x=f.X(u+Math.cos(a)*r,v+Math.sin(a)*r),z=f.Z(u+Math.cos(a)*r,v+Math.sin(a)*r);out.push({kind,col:new T.Color(col).offsetHSL(rr(-.02,.02),0,rr(-.08,.08)),p:new V3(x,y+h,z),base:y,flat})}return out}
  function floraIM(shop,f,fl,bk,group){const mat=shop.mi.flora,res={heads:{},list:fl,bk,stems:null};const kinds=[...new Set(fl.map(x=>x.kind))];
   for(const k of kinds){const L=fl.filter(x=>x.kind===k),im=new T.InstancedMesh(FG[k],mat,L.length);L.forEach((x,i)=>{_q.setFromEuler(_e.set(rr(-.3,.3),rr(0,6),rr(-.3,.3)));im.setMatrixAt(i,_m.compose(x.p,_q,_s.setScalar(rr(.9,1.3))));im.setColorAt(i,x.col);x.im=im;x.i=i});
    im.instanceMatrix.needsUpdate=true;im.receiveShadow=true;group.add(im);res.heads[k]=im}
   const st=fl.filter(x=>!x.flat),sm=new T.InstancedMesh(FG.stem,mat,st.length);st.forEach((x,i)=>{const h=x.p.y-x.base;sm.setMatrixAt(i,_m.compose(new V3(x.p.x,x.base+h/2,x.p.z),R0(0),_s.set(1,h,1)));sm.setColorAt(i,_c.set(0x3f7a35));x.si=i});
   sm.instanceMatrix.needsUpdate=true;group.add(sm);res.stems=sm;
   const bm=new T.InstancedMesh(FG.bucket,shop.mi.metal,bk.length);bk.forEach((b,i)=>{bm.setMatrixAt(i,_m.compose(new V3(f.X(b.u,b.v),b.y+b.h/2,f.Z(b.u,b.v)),R0(0),_s.set(b.r,b.h,b.r)));bm.setColorAt(i,_c.set(pk([0xb8bec2,0x9aa3a8,0x2f4f3f,0xd9d2c3])))});
   bm.instanceMatrix.needsUpdate=true;bm.castShadow=true;group.add(bm);res.bm=bm;
   // a bucket knocked over: flies, its flowers scatter
   bk.forEach((b,i)=>{const c=new V3(f.X(b.u,b.v),b.y+b.h/2,f.Z(b.u,b.v));brk(shop,[c.x-.2,c.x+.2,b.y,b.y+b.h+.4,c.z-.2,c.z+.2],(pow,by,dir)=>{if(b.gone)return;b.gone=1;const d=(dir.lengthSq()?dir.clone():f.dir(0,1)).setY(0).normalize();
     body({im:bm,i},c,new QT(),new V3(b.r,b.h,b.r),d.clone().multiplyScalar(rr(2.5,4)).setY(2),new V3(rr(-6,6),0,rr(-6,6)),b.r*.8,{shop,bounds:shop.bounds});
     floraSpill(shop,[c.x-.25,c.x+.25,b.y,b.y+1.2,c.z-.25,c.z+.25],d);snd('chip',c,.8)},{kind:'bucket'})});
   return res}
  function floraSpill(shop,box,d){const F2=shop.flora;if(!F2)return;let n=0;for(const x of F2.list){if(x.dyn)continue;const P=x.p;if(P.x<box[0]||P.x>box[1]||P.z<box[4]||P.z>box[5]||P.y<box[2]||P.y>box[3])continue;x.dyn=1;
    body({im:x.im,i:x.i},P,new QT(),new V3(1,1,1),d.clone().multiplyScalar(rr(.8,2.6)).add(new V3(rr(-.8,.8),rr(.5,2),rr(-.8,.8))),new V3(rr(-8,8),rr(-8,8),rr(-8,8)),.03,{shop,bounds:shop.bounds});
    if(x.si!==undefined){F2.stems.setMatrixAt(x.si,_m.makeScale(0,0,0));F2.stems.instanceMatrix.needsUpdate=true}if(++n>40)break}}
  function coolerGlass(shop,f,u0,u1,y0,y1,v,col){const[x0,x1,z0,z1]=f.R(u0,u1,v-.005,v+.005);const m=new T.Mesh(new T.BoxGeometry(Math.max(.01,x1-x0),y1-y0,Math.max(.01,z1-z0)),MAT.glass);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.renderOrder=3;shop.g.main.add(m);
   brk(shop,[x0-.05,x1+.05,y0,y1,z0-.05,z1+.05],(pow,by,dir)=>{if(!m.visible)return;m.visible=false;const c=new V3((x0+x1)/2,1.1,(z0+z1)/2);shards(c,16,dir.lengthSq()?dir:f.dir(0,1),col,.12);snd('glass',c,.9)},{kind:'fglass'})}
  // goods row on a shelf running along v (wall cabinets / gondola sides); side +1 = facing +u, -1 = facing -u
  function fillShelfU(out,f,u0,u1,v0,v1,y,cell0,dmin,dmax,side=1){let v=v0;let k=0;while(v<v1-.06){const ww=rr(dmin,dmin+.1),hh=rr(.08,dmax),dd=Math.min(u1-u0,rr(.06,.16));const vv=Math.min(v+ww,v1)-ww/2;
    const uu=side>0?u0+dd/2+.005:u1-dd/2-.005;out.push({p:new V3(f.X(uu,vv),y+hh/2,f.Z(uu,vv)),q:R0(f.yaw(side>0?PI/2:-PI/2)),s:new V3(ww*.94,hh,dd),cell:(cell0+k*5+(S()*3|0))%32+(cell0>=32?32:0)});
    if(S()<.6&&hh<.2){out.push({p:new V3(f.X(uu,vv),y+hh+hh/2+.002,f.Z(uu,vv)),q:R0(f.yaw(side>0?PI/2:-PI/2)),s:new V3(ww*.94,hh,dd),cell:out[out.length-1].cell})}v+=ww+.008;k++}}
  function officeChair(f,u,v,col){const g=new T.Group(),Bc=Bk();const c=new V3(f.X(u,v),KH,f.Z(u,v));
   wb(Bc,-.24,.24,.44,.52,-.24,.24,col,1);wb(Bc,-.22,.22,.55,1.05,.2,.26,col,1);wb(Bc,-.02,.02,.1,.44,-.02,.02,0x2b2b2b,1);for(let i=0;i<5;i++){const a=i/5*6.28;wb(Bc,Math.cos(a)*.26-.03,Math.cos(a)*.26+.03,.04,.08,Math.sin(a)*.26-.03,Math.sin(a)*.26+.03,0x222,1)}
   wb(Bc,-.12,.12,.08,.11,-.12,.12,0x2b2b2b,1);const m=new T.Mesh(geoOf(Bc),MAT.paint);m.castShadow=true;g.add(m);g.position.copy(c);g.rotation.y=f.yaw(PI);return g}
  // awning: bays as instances of one bent-canvas geometry; each bay sags, hangs, then falls
  const awnGeoSK=(()=>{const g=new T.PlaneGeometry(1,1,1,6);const P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i)+.5;P.setZ(i,-Math.sin(y*PI)*.04)}g.rotateX(-PI/2);g.translate(0,0,.5);g.computeVertexNormals();return g})();
  const valGeo=(()=>{const g=new T.PlaneGeometry(1,.22,1,1);g.translate(0,-.11,0);return g})();
  function awning(shop,f,u0,u1,y,yTop,depth){const n=Math.max(4,Math.round((u1-u0)/1.25)),bw=(u1-u0)/n,ang=Math.atan2(yTop-y,depth),len=Math.hypot(yTop-y,depth);
   const im=new T.InstancedMesh(awnGeoSK,MAT.awn,n),iv=new T.InstancedMesh(valGeo,MAT.awn,n);im.castShadow=true;im.receiveShadow=true;iv.castShadow=true;shop.g.ext.add(im,iv);
   const B=shop.B;lb(B.metal,f,u0,u1,yTop-.04,yTop+.04,.26,.34,0x2a2f33,1);const items=[];
   const bays=[];for(let k=0;k<n;k++){const uc=u0+(k+.5)*bw;const b={uc,dmg:0,sag:0,tgt:0,fall:null};bays.push(b);
    const[x0,x1,z0,z1]=f.R(uc-bw/2,uc+bw/2,0,depth+.2);brk(shop,[x0,x1,y-.4,yTop+.3,z0,z1],(pow)=>{if(b.fall)return;b.dmg+=pow;b.tgt=b.dmg>=4?1:b.dmg>=2?.55:.2;if(b.dmg>=4)b.fall={t:0,v:0};snd('chip',new V3((x0+x1)/2,y,(z0+z1)/2),.6)},{kind:'awn'});items.push(items.length?null:null);b.it=KIT.brk[KIT.brk.length-1]}
   const yawW=f.yaw(PI);  // canvas plane extends along local +z of the instance; we point it outward (local v+) and tilt it down
   const set=(k)=>{const b=bays[k];const p=new V3(f.X(b.uc,.3),yTop,f.Z(b.uc,.3));const a=ang+b.sag*1.15;
    _q.setFromAxisAngle(Y,f.yaw(0));_q2.setFromAxisAngle(new V3(1,0,0),a);const q=_q.clone().multiply(_q2);let pos=p.clone();
    if(b.fall){pos.y-=b.fall.y||0;pos.add(f.dir(0,1).multiplyScalar(b.fall.x||0))}
    im.setMatrixAt(k,_m.compose(pos,q,_s.set(bw*.995,1,len)));
    const tip=new V3(0,0,len).applyQuaternion(q).add(pos);const qv=_q.clone().multiply(new QT().setFromAxisAngle(new V3(1,0,0),b.sag*.9));iv.setMatrixAt(k,_m.compose(tip,qv,_s.set(bw*.995,1,1)))};
   for(let k=0;k<n;k++)set(k);im.instanceMatrix.needsUpdate=iv.instanceMatrix.needsUpdate=true;
   shop.anims.push(dt=>{let d=false;bays.forEach((b,k)=>{if(b.fall&&!b.fall.done){b.fall.t+=dt;b.fall.v=(b.fall.v||0)+dt*14;b.fall.y=(b.fall.y||0)+b.fall.v*dt;b.fall.x=Math.min(.8,(b.fall.x||0)+dt*1.2);b.sag=Math.min(1.25,b.sag+dt*3);
     if(b.fall.y>=yTop-KH-len*Math.sin(Math.min(1.4,ang+b.sag*1.15))-.05){b.fall.done=true;shards(new V3(f.X(b.uc,1),KH+.1,f.Z(b.uc,1)),5,new V3(0,1,0),0x2a2f33,.1)}d=true;set(k)}
    else if(b.sag<b.tgt){b.sag=Math.min(b.tgt,b.sag+dt*1.5);d=true;set(k)}});if(d)im.instanceMatrix.needsUpdate=iv.instanceMatrix.needsUpdate=true});
   shop.awn={im,iv,bays}}
  // AC outdoor units on brackets above the fascia (2F level) + condensate drain pipe down the pier, conduit, A-frame board, standing promo, poster, dirt decals
  function exteriorDetails(shop,f,w,o){const B=shop.B,hw=w/2;
   for(const uu of o.ac||[]){const y=4.35;lb(B.ac,f,uu-.4,uu+.4,y,y+.58,.22,.52,0xffffff,1);lb(B.paint,f,uu-.4,uu+.4,y-.01,y,.22,.52,0xd9d8d2,1);lb(B.paint,f,uu-.42,uu+.42,y-.03,y,.18,.56,0x6a6e72,1);
    for(const s of[-1,1])lb(B.metal,f,uu+s*.32-.02,uu+s*.32+.02,y-.25,y,.0,.55,0x555b60,1);hcyl(B.paint,f,uu+.4,uu+.75,.3,y+.15,.018,6,0xeeeeea);
    shop.decal(f,uu-.25,uu+.25,4.0,y-.02,.226,2)}
   const pu=o.pipeU;lcyl(B.paint,f,pu,.42,KH,4.4,.045,8,0x9aa0a4);for(let y=.6;y<4.4;y+=1.1)lb(B.metal,f,pu-.06,pu+.06,y,y+.04,.36,.47,0x6e7478,1);
   lcyl(B.metal,f,-pu*.98,.38,1.2,4.3,.022,6,0x8a9094);lb(B.paint,f,-pu*.98-.14,-pu*.98+.14,1.0,1.4,.35,.45,0xb9bcbf,1);   // conduit + meter box
   for(const uu of[-hw,hw])shop.decal(f,uu-.32,uu+.32,KH,1.0,.36,1);
   shop.decal(f,-hw+.3,hw-.3,3.05,3.25,.3,0);
   if(o.board){const bd=o.board,g=new T.Group(),c=cv(256,384),gx=c.getContext('2d');gx.fillStyle=bd.bg;gx.fillRect(0,0,256,384);gx.strokeStyle='#d9c79a';gx.lineWidth=10;gx.strokeRect(5,5,246,374);
    gx.fillStyle='#fff';gx.textAlign='center';gx.font=`900 46px ${FONT}`;gx.fillText(bd.t1,128,130,230);gx.font=`bold 32px ${FONT}`;gx.fillStyle='#ffe9a8';gx.fillText(bd.t2,128,220,230);gx.font='bold 22px Arial';gx.fillStyle='#fff';gx.fillText(shop.cfg.name.split(' ')[0],128,320,220);
    const t=tx(c,true,false),pm=stdm({map:t,roughness:.6}),fm=stdm({color:0x6b4a2e,roughness:.7}),bw=.62,bh=.95;
    for(const s of[-1,1]){const pl=new T.Mesh(new T.BoxGeometry(bw,bh,.025),[fm,fm,fm,fm,pm,fm]);pl.position.set(0,bh/2,s*.17);pl.rotation.x=-s*.2;g.add(pl)}
    g.position.set(f.X(bd.u,bd.v),KH,f.Z(bd.u,bd.v));g.rotation.y=f.yaw(0);g.traverse(m=>{if(m.isMesh)m.castShadow=true});shop.g.extD.add(g);
    shop.prop(g,0,{box:[g.position.x-.4,g.position.x+.4,KH,KH+1,g.position.z-.4,g.position.z+.4],k:.8})}
   if(o.stand){const s=o.stand,g=new T.Group(),c=cv(256,512),gx=c.getContext('2d');const gr=gx.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#ffd21a');gr.addColorStop(1,'#ef5424');gx.fillStyle=gr;gx.fillRect(0,0,256,512);
    gx.fillStyle='#14215a';gx.font=`900 52px ${FONT}`;gx.textAlign='center';gx.fillText('新品上市',128,90,230);gx.fillStyle='#fff';gx.beginPath();gx.arc(128,250,90,0,7);gx.fill();gx.fillStyle='#c0392b';gx.font=`900 64px ${FONT}`;gx.fillText('$39',128,275);
    gx.fillStyle='#14215a';gx.font=`bold 30px ${FONT}`;gx.fillText('冰美式 中杯',128,420,230);const t=tx(c,true,false);
    const pl=new T.Mesh(new T.BoxGeometry(.55,1.1,.03),[stdm({color:0xdddddd}),stdm({color:0xdddddd}),stdm({color:0xdddddd}),stdm({color:0xdddddd}),stdm({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.25}),stdm({color:0xeeeeee})]);pl.position.y=.75;g.add(pl);
    const ft=new T.Mesh(new T.BoxGeometry(.5,.05,.35),stdm({color:0x333333,metalness:.6,roughness:.4}));ft.position.y=.025;g.add(ft);const po=new T.Mesh(new T.CylinderGeometry(.015,.015,.2,6),ft.material);po.position.y=.13;g.add(po);
    g.position.set(f.X(s.u,s.v),KH,f.Z(s.u,s.v));g.rotation.y=f.yaw(-.25);g.traverse(m=>{if(m.isMesh)m.castShadow=true});shop.g.extD.add(g);shop.prop(g,0,{box:[g.position.x-.35,g.position.x+.35,KH,KH+1.3,g.position.z-.35,g.position.z+.35]})}
   if(o.poster){const p=o.poster,c=cv(256,512),gx=c.getContext('2d');gx.fillStyle='#f4fbf7';gx.fillRect(0,0,256,512);gx.fillStyle='#0b8a45';gx.fillRect(0,0,256,90);gx.fillStyle='#fff';gx.font=`900 40px ${FONT}`;gx.textAlign='center';gx.fillText('流感疫苗',128,62);
    gx.fillStyle='#234';gx.font=`bold 26px ${FONT}`;['藥師諮詢','血壓量測','慢性處方箋','代客調劑'].forEach((t2,i)=>gx.fillText('・'+t2,128,160+i*60));gx.fillStyle='#0b8a45';gx.font='bold 22px Arial';gx.fillText('OPEN 24 HOURS',128,470);
    const t=tx(c,true,false),pl=new T.Mesh(new T.PlaneGeometry(p.u1-p.u0-.2,1.7),stdm({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.4,roughness:.3}));pl.position.set(f.X((p.u0+p.u1)/2,.012),1.75,f.Z((p.u0+p.u1)/2,.012));pl.rotation.y=f.yaw(0);shop.g.extD.add(pl);
    lb(B.metal,f,p.u0+.05,p.u1-.05,.85,2.65,0,.01,0x5a6166,1)}}
  /* ---------- 10. a row of shops mounted into a building's ground floor ---------- */
  function mountRow(b,face,types){const F=[[0,1],[0,-1],[1,0],[-1,0]][face],nx=F[0],nz=F[1],tx0=nz,tz0=-nx;   // t = viewer's right when facing the building
   const L=nx?b.d:b.w,halfT=nx?b.w/2:b.d/2,ox=b.x+nx*(b.w/2),oz=b.z+nz*(b.d/2),f=frame(ox,oz,tx0,tz0,nx,nz);
   const PW=.55,D=Math.min(6.1,(nx?b.w:b.d)-7),n=types.length,uw=Math.min(8,(L-1.4-PW)/n),W=uw*n,u0=-W/2,h=b.h;
   const row={b,face,f,W,D,u0,cols:[],panes:[],shops:[],full:{x0:b.col.x0,x1:b.col.x1,z0:b.col.z0,z1:b.col.z1},state:'live',groups:[]};
   row.paneOff=i=>{if(!row.pim)return;row.pim.setMatrixAt(i,new M4().makeScale(0,0,0));row.pim.instanceMatrix.needsUpdate=true};
   try{
   types.forEach((ty,i)=>{const uc=u0+uw*(i+.5),sf=f.sub(uc);const s=newShop(ty,sf,uw,D,b,row);s.uc=uc;row.shops.push(s);KIT.shops.push(s)});
   // row structure: piers (承重柱, granite), party walls with a breakable panel, fascia, upper mass, end blocks, floor slab
   const Rb={granite:Bk(),tile:Bk(),plaster:Bk()},RW=row,host=b,C=(u0_,u1_,v0,v1,y0,y1,kind,extra={})=>{const[x0,x1,z0,z1]=f.R(u0_,u1_,v0,v1);const c=addCol({x0,x1,z0,z1,y0,y1,kind,...extra});row.cols.push(c);return c};
   for(let k=0;k<=n;k++){const uu=u0+k*uw;lb(Rb.granite,f,uu-PW/2,uu+PW/2,0,4.0,-.3,.34,0xffffff,1.2,8,.7);lb(Rb.granite,f,uu-PW/2-.03,uu+PW/2+.03,0,.35,-.3,.38,0x8f8a84,1.2,8,.9);C(uu-PW/2,uu+PW/2,-.3,.34,0,4.0,'bld',{ref:host})}
   lb(Rb.tile,f,u0-PW/2,u0+W+PW/2,3.1,4.0,-.3,.28,0xf0ece4,1,8,0);lb(Rb.granite,f,u0-PW/2,u0+W+PW/2,3.96,4.06,-.3,.34,0xd0ccc4,1.2,0);   // fascia + coping
   C(u0,u0+W,-.3,.28,3.1,4.0,'bld',{ref:host});C(u0-PW/2,u0+W+PW/2,-D,0,shopsH(row),h,'bld',{ref:host});
   const fl=-L/2,fr=L/2;if(u0-PW/2>fl+.01)C(fl,u0-PW/2,-D,0,0,h,'bld',{ref:host});if(u0+W+PW/2<fr-.01)C(u0+W+PW/2,fr,-D,0,0,h,'bld',{ref:host});
   for(let k=1;k<n;k++){const uu=u0+k*uw,pv0=-D/2-.7,pv1=-D/2+.7;C(uu-.27,uu+.27,-D,pv0,0,h,'bld',{ref:host});C(uu-.27,uu+.27,pv1,-.3,0,h,'bld',{ref:host});C(uu-.27,uu+.27,pv0,pv1,2.4,h,'bld',{ref:host});
    const Bp=Bk();lb(Bp,f,uu-.27,uu+.27,KH,2.4,pv0,pv1,0xf2efe8,2);const pm=meshOfB(Bp,row.shops[k].mi.plaster);row.shops[k].g.int.add(pm);
    const Br=Bk();lb(Br,f,uu-.27,uu+.27,KH,KH+.3,pv0-.5,pv1+.5,0xa49d91,1);lb(Br,f,uu-.27,uu+.27,2.0,2.4,pv0,pv1,0xe8e3da,2);lb(Br,f,uu-.27,uu+.27,KH,2.4,pv0,pv0+.18,0xe8e3da,2);lb(Br,f,uu-.27,uu+.27,KH,2.4,pv1-.18,pv1,0xe8e3da,2);
    const rm=meshOfB(Br,row.shops[k].mi.plaster);rm.visible=false;row.shops[k].g.int.add(rm);
    const proxy={_v:true,get visible(){return this._v},set visible(x){if(this._v===x)return;this._v=x;if(!x){pm.visible=false;rm.visible=true;const p=new V3(f.X(uu,-D/2),1.2,f.Z(uu,-D/2));shards(p,24,f.dir(1,0),0xe8e3da,.22,KH);shards(p,10,f.dir(-1,0),0xe8e3da,.2,KH);snd('break',p,1);try{DMG.clearOwner(cw)}catch(e){}flowDirty=true}}};
    const cw=C(uu-.27,uu+.27,pv0,pv1,0,2.4,'bld',{ref:host,m:proxy,skWall:{hp:8}})}
   C(u0-PW/2,u0+W+PW/2,-D,.6,0,KH,'slab',{curb:true});
   const rg=new T.Group();rg.add(meshOfB(Rb.granite,MAT.granite,{cast:true}),meshOfB(Rb.tile,MAT.tile,{cast:true}));scene.add(rg);row.rg=rg;
   safe(()=>{const pv=window.URBAN_BIN&&window.URBAN_BIN.sk_pavers;if(!pv)return;if(!MAT.pavers){const t=new T.TextureLoader().load('data:image/jpeg;base64,'+pv);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;
     MAT.pavers=stdm({map:t,roughness:.92,color:0xcfcac0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}const Ba=Bk();lb(Ba,f,u0-PW/2-.3,u0+W+PW/2+.3,KH-.03,KH+.01,-.02,.95,0xffffff,1.6,59);rg.add(meshOfB(Ba,MAT.pavers))},'pavers');
   // glass panes: one instanced mesh for the row
   const pim=new T.InstancedMesh(new T.BoxGeometry(1,1,1),MAT.glass,row.panes.length);row.panes.forEach((m,i)=>pim.setMatrixAt(i,m));pim.instanceMatrix.needsUpdate=true;pim.renderOrder=3;pim.castShadow=false;scene.add(pim);row.pim=pim;
   for(const s of row.shops)finishShop(s);
   // host building: shrink its solid block behind the shops, cut the facade box / painted band / other layers over the opening, plinth strips
   {const[x0,x1,z0,z1]=f.R(-L/2,L/2,-(nx?b.w:b.d),-D);Object.assign(b.col,{x0,x1,z0,z1})}
   const la=u=>(nx?f.Z(u,0)-b.z:f.X(u,0)-b.x),hole=[Math.min(la(u0-PW/2),la(u0+W+PW/2)),Math.max(la(u0-PW/2),la(u0+W+PW/2)),-h/2-1,-h/2+4.0];
   row.fullGeo=b.m.geometry;row.cutGeo=holedGeo(b.m.geometry,nx,nz,[hole])||b.m.geometry;b.m.geometry=row.cutGeo;
   if(b.shopBand){row.fullBand=b.shopBand.geometry;row.cutBand=holedGeo(row.fullBand,nx,nz,[hole])||row.fullBand;b.shopBand.geometry=row.cutBand}
   const inReg=(x,y,z,m=.12)=>{const v=(x-ox)*nx+(z-oz)*nz,u=(x-ox)*tx0+(z-oz)*tz0;return y<4.05&&v>-.2&&v<1.2&&u>u0-PW/2-m&&u<u0+W+PW/2+m};
   safe(()=>{const t=b.tpe;if(!t||!t.cell)return;for(const m of t.cell.ms){const r=t.rng[m.userData.tpeK];if(!r||r[1]<=r[0])continue;const P=m.geometry.attributes.position;let hit=false;
     for(let i=r[0];i+2<r[1];i+=3){let all=true;for(let j=0;j<3;j++)if(!inReg(P.getX(i+j),P.getY(i+j),P.getZ(i+j))){all=false;break}if(all){for(let j=0;j<3;j++)P.setXYZ(i+j,0,-60,0);hit=true}}if(hit)P.needsUpdate=true}},'tpeClear');
   safe(()=>{for(const a of AWN){if(a.b!==b||!a.m)continue;const p=new V3().setFromMatrixPosition(a.m);if(inReg(p.x,p.y,p.z,1.5)){a.m=new M4().makeScale(0,0,0);a.on=undefined}}if(typeof awnIM!=='undefined'&&awnIM){AWN.forEach((a,i)=>{if(a.b===b&&a.m&&a.m.elements[0]===0)awnIM.setMatrixAt(i,a.m)});awnIM.instanceMatrix.needsUpdate=true}},'awn');
   safe(()=>{if(!STR)return;for(const k of['frame','glass','wood','canopy','step']){const Lp=STR.parts[k],im=STR.ims[k];if(!Lp||!im)continue;Lp.forEach((p,i)=>{if(p.b!==b||!inReg(p.x,Math.min(p.y,1),p.z,2.5))return;p.sx=p.sy=p.sz=0;im.setMatrixAt(i,new M4().makeScale(0,0,0))});im.instanceMatrix.needsUpdate=true}},'str');
   safe(()=>{if(!STR||!STR.parts.plinth)return;const out=[];for(const p of STR.parts.plinth){if(p.b!==b){out.push(p);continue}
     const[x0,x1,z0,z1]=f.R(-L/2-.08,L/2+.08,-(nx?b.w:b.d)-.08,-D-.05);out.push({b,x:(x0+x1)/2,y:.3,z:(z0+z1)/2,sx:x1-x0,sy:.6,sz:z1-z0});
     for(const[a0,a1]of[[-L/2-.08,u0-PW/2],[u0+W+PW/2,L/2+.08]]){if(a1-a0<.05)continue;const[q0,q1,w0,w1]=f.R(a0,a1,-D-.05,.08);out.push({b,x:(q0+q1)/2,y:.3,z:(w0+w1)/2,sx:q1-q0,sy:.6,sz:w1-w0})}}
    STR.parts.plinth=out;shopPlinths()},'plinth');
   }catch(e){for(const c of row.cols)c.off=true;Object.assign(b.col,row.full);if(row.fullGeo)b.m.geometry=row.fullGeo;if(row.fullBand&&b.shopBand)b.shopBand.geometry=row.fullBand;
    for(const sh of row.shops){for(const k in sh.g)scene.remove(sh.g[k]);if(sh.sign)scene.remove(sh.sign.g);if(sh.cross)scene.remove(sh.cross);KIT.shops.splice(KIT.shops.indexOf(sh),1)}if(row.rg)scene.remove(row.rg);if(row.pim)scene.remove(row.pim);flowDirty=true;throw e}
   flowDirty=true;KIT.rows.push(row);return row}
  function shopsH(row){return 3.5}
  /* ---------- 11. host selection, hooks, per-frame ---------- */
  function pickHost(){let best=null,bd=1e9;for(const b of blds){if(b.h>30||b.h<10||b.tpe&&b.tpe.kind==='apt')continue;const cell=CELLS.find(k=>Math.abs(b.x-k.cx)<43&&Math.abs(b.z-k.cz)<43);if(!cell||cell.type!=='office')continue;
    const d=Math.hypot((b.x-b.w/2)-(-39),b.z-(-100));if(d<bd&&b.d>=18&&b.w>=16){bd=d;best=b}}return best}
  function clearAll(){for(const r of KIT.rows){if(r.rg)scene.remove(r.rg);if(r.pim)scene.remove(r.pim);for(const s of r.shops){for(const k in s.g)scene.remove(s.g[k]);if(s.sign)scene.remove(s.sign.g);if(s.cross)scene.remove(s.cross);if(s.bake)s.bake.dispose()}}
   KIT.rows=[];KIT.shops=[];KIT.brk=[];KIT.bodies=[];KIT.baked=false;if(SH.im){SH.list=[];for(let i=0;i<SH.cap;i++)SH.im.setMatrixAt(i,_m.makeScale(0,0,0));SH.im.instanceMatrix.needsUpdate=true}}
  function init(){if(KIT.inited)return;KIT.inited=true;makeTextures();makeMats();shardsInit();loadGLBs()}
  function mountDefault(){clearAll();if(!KIT.on)return;init();for(const b of blds)b._skHost=false;const b=KIT.host;if(!b||b.dead||b.frame)return;
   const face=3;mountRow(b,face,['flower','mart','pharmacy']);KIT.stats.built=KIT.shops.length}
  function rowState(r){const b=r.b;const gone=b.dead||b.frame;
   if(r.state==='live'&&(b.falling||gone)){r.state='down';for(const c of r.cols)c.off=true;Object.assign(b.col,r.full);if(!b.dead)b.m.geometry=r.fullGeo;if(b.shopBand&&r.fullBand)b.shopBand.geometry=r.fullBand;flowDirty=true;
    if(b.falling&&!gone){b.m.updateMatrixWorld(true);for(const o of rowObjs(r))b.m.attach(o)}else for(const o of rowObjs(r))o.visible=false}
   if(r.state==='down'&&gone&&!r.hid){r.hid=true;for(const o of rowObjs(r))o.visible=false;for(const s of r.shops)s.dead=true}}
  function rowObjs(r){const L=[r.rg,r.pim];for(const s of r.shops){for(const k in s.g)L.push(s.g[k]);if(s.sign)L.push(s.sign.g);if(s.cross)L.push(s.cross)}return L.filter(Boolean)}
  // LOD: 0 near (< 24 m, everything + physics + doors), 1 mid (< 60 m: shell, glass, signs, main displays), 2 far (facade + baked interior plane)
  function lodTick(){const cp=cam.position,qq=q;const n0=qq==='low'?14:qq==='high'?30:24,n1=qq==='low'?40:qq==='high'?75:60;
   for(const s of KIT.shops){if(s.dead||s.row.state!=='live')continue;const d=cp.distanceTo(s.center),cur=s.lod;let L=d<n0-(cur===0?-2:0)?0:d<n1+(cur<=1?3:0)?1:2;if(window.__skForceLod!==undefined)L=window.__skForceLod;if(L===s.lod&&s.lodSet)continue;s.lod=L;s.lodSet=true;
    const g=s.g;g.int.visible=L<2;g.main.visible=L<2;g.det.visible=L===0;g.extD.visible=L<2;g.far.visible=L===2&&!!s.bake;if(L===2&&!s.bake){g.int.visible=true;g.main.visible=true}}}
  function bake(){if(KIT.baked||!KIT.glbReady||!TX.ok)return;KIT.baked=true;const camB=new T.PerspectiveCamera(62,1,.1,30);const prevT=renderer.getRenderTarget(),prevFog=scene.fog;
   for(const r of KIT.rows){if(r.pim)r.pim.visible=false}
   for(const s of KIT.shops){const f=s.f,rt=new T.WebGLRenderTarget(256,128,{encoding:T.sRGBEncoding});camB.aspect=(s.w-.7)/2.6;camB.fov=58;camB.updateProjectionMatrix();
    camB.position.set(f.X(0,1.2),1.7,f.Z(0,1.2));camB.lookAt(f.X(0,-s.D),1.5,f.Z(0,-s.D));const vis={};for(const k in s.g){vis[k]=s.g[k].visible;s.g[k].visible=k!=='far'}
    for(const d of s.doors)for(const L of d.leaves)L.g.visible=false;scene.fog=null;
    renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,camB);renderer.setRenderTarget(prevT);for(const k in s.g)s.g[k].visible=vis[k];for(const d of s.doors)for(const L of d.leaves)L.g.visible=true;
    s.bake=rt;s.farPlane.material.dispose();s.farPlane.material=new T.MeshBasicMaterial({map:rt.texture});s.lodSet=false}
   scene.fog=prevFog;for(const r of KIT.rows){if(r.pim)r.pim.visible=true}}
  let lastT=performance.now(),bakeWait=0;
  function tick(now){if(!KIT.on||!KIT.rows.length)return;const dt=Math.min(.05,Math.max(0,(now-lastT)/1000));lastT=now;
   for(const r of KIT.rows)rowState(r);lodTick();
   if(!KIT.baked&&KIT.glbReady&&(bakeWait+=dt)>.6)safe(bake,'bake');
   for(const s of KIT.shops){if(s.dead||s.lod===2)continue;for(const a of s.anims)a(dt)}
   // fighters thrown / dashing into things (kb > 8 or dodge dash): same thresholds the main line uses for breaking glass
   for(const q of[F.h,F.v]){if(!q.g.visible)continue;const k=q.kb.length();if(k>8||q.dashT>0){const p=q.g.position;_v.set(p.x,p.y+.9,p.z);const d=k>8?_v2.copy(q.kb).setY(0).normalize():_v2.set(Math.sin(q.face),0,Math.cos(q.face));hitAt(_v,.6,2,q,d.clone(),it=>it.kind!=='sign'&&it.kind!=='awn')}}
   bodiesTick(dt);shardsTick(dt)}
  // wrapping existing functions (originals always run first and unchanged)
  const attack0=attack;attack=function(f){const r=attack0.apply(this,arguments);if(KIT.rows.length)safe(()=>{const p=f.g.position,fw=new V3(Math.sin(f.face),0,Math.cos(f.face)),k=COMBO[f.combo];
    hitAt(new V3(p.x+fw.x*1.3,p.y+1,p.z+fw.z*1.3),1.05,k&&k.launch?2:1,f,fw)},'attack');return r};
  const ult0=ult;ult=function(f){const r=ult0.apply(this,arguments);if(KIT.rows.length&&f.team==='v')safe(()=>{const p=f.g.position;for(const it of KIT.brk){if(!it.alive)continue;const c=new V3((it.box[0]+it.box[1])/2,(it.box[2]+it.box[3])/2,(it.box[4]+it.box[5])/2);
    if(Math.hypot(c.x-p.x,c.z-p.z)<12&&S()<.75)safe(()=>it.hit(5,f,c.clone().sub(p).setY(0).normalize(),c),'ult')}},'ult');return r};
  const land0=land;land=function(f,h){const r=land0.apply(this,arguments);if(KIT.rows.length&&h>4)safe(()=>{const p=f.g.position;hitAt(new V3(p.x,p.y+.5,p.z),Math.min(4,1+h*.15),2,f,new V3())},'land');return r};
  const impact0=impact;impact=function(fl){const r=impact0.apply(this,arguments);if(KIT.rows.length)safe(()=>{const s=fl.shock;for(const it of KIT.brk){if(!it.alive||(it.shop&&it.shop.dead))continue;const cx=(it.box[0]+it.box[1])/2,cz=(it.box[4]+it.box[5])/2;
    if(cx>s.x0&&cx<s.x1&&cz>s.z0&&cz<s.z1)safe(()=>it.hit(5,null,new V3(cx-fl.b.x,0,cz-fl.b.z).normalize(),new V3(cx,1,cz)),'impact')}},'impact');return r};
  // wall patches: the original hitCol runs (building damage as before); our extra counter opens a hole; hits on the row's facade also shake the sign
  const hitCol0=hitCol;hitCol=function(c,dmg,by,px,pz,py){const was=!!(c&&c.off);const r=hitCol0.apply(this,arguments);
   if(c&&!was&&c.skWall&&!c.off&&by&&by.g)safe(()=>{c.skWall.hp-=dmg>=40?2.5:dmg>=24?1:.5;if(c.skWall.hp<=0){c.off=true;c.m.visible=false}},'wall');
   if(c&&KIT.rows.length&&by&&by.g&&(c.kind==='bld'||c.kind==='glass'))safe(()=>{for(const s of KIT.shops){if(!s.sign||s.dead)continue;const B=s.sign.g.userData.box;if(px>B[0]-1.2&&px<B[1]+1.2&&pz>B[4]-1.2&&pz<B[5]+1.2&&s.sign.it.alive)s.sign.it.hit((py||0)>1.2?.6:.3,by,new V3(),new V3(px,py||1,pz));
    if(s.awn)for(const b2 of s.awn.bays){const B2=b2.it&&b2.it.box;if(B2&&b2.it.alive&&px>B2[0]-.6&&px<B2[1]+.6&&pz>B2[4]-.6&&pz<B2[5]+.6)b2.it.hit(.5,by,new V3(),new V3(px,1,pz))}}},'sgn');return r};
  // the host building gets no P1.5 shop / LIFE-V venue (its ground floor is the shop row)
  const makeShop0=makeShop;makeShop=function(b,BK){if(b._skHost)return null;return makeShop0.apply(this,arguments)};
  const makeVenue0=makeVenue;makeVenue=function(b){if(b._skHost)return null;return makeVenue0.apply(this,arguments)};
  const buildShops0=buildShops;buildShops=function(){safe(()=>{KIT.host=pickHost();for(const b of blds)b._skHost=false;if(KIT.host)KIT.host._skHost=true},'host');return buildShops0.apply(this,arguments)};
  const buildCity0=buildCity;buildCity=function(){const r=buildCity0.apply(this,arguments);safe(mountDefault,'mount');return r};
  const update0=update;update=function(now){update0(now);safe(()=>tick(now),'tick')};
  // diagnostics / API
  function stats(){let tris=0,calls=0;for(const s of KIT.shops)for(const k in s.g)s.g[k].traverse(o=>{if(o.isMesh&&o.visible&&o.parent&&o.parent.visible){calls++;const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;tris+=n*(o.isInstancedMesh?o.count:1)}});
   return{shops:KIT.shops.map(s=>({type:s.type,name:s.name,lod:s.lod,brk:s.brk.length,alive:s.brk.filter(b=>b.alive).length,fire:s.fireAnchors.length,center:s.center.toArray().map(v=>+v.toFixed(2))})),bodiesLive:KIT.bodies.filter(b=>b.live).length,cols:KIT.rows.reduce((a,r)=>a+r.cols.length,0),
    host:KIT.host?{x:KIT.host.x,z:KIT.host.z,w:KIT.host.w,d:KIT.host.d,h:KIT.host.h}:null,glb:KIT.glbReady,baked:KIT.baked,err:KIT.err,calls,tris:Math.round(tris)}}
  const API={TYPES,build:(type,lot)=>{const f=frame(lot.ox,lot.oz,lot.tx,lot.tz,lot.nx,lot.nz);const row=lot.row||{cols:[],panes:[],paneOff:()=>{}};const s=newShop(type,f,lot.w,lot.D||6,lot.host||null,row);finishShop(s);KIT.shops.push(s);return s},
   mountRow,shops:()=>KIT.shops,rows:()=>KIT.rows,stats,hitAt:(x,y,z,r,pow)=>hitAt(new V3(x,y,z),r,pow,null,new V3(1,0,0)),fireAnchors:()=>KIT.shops.flatMap(s=>s.fireAnchors),kit:KIT,setOn:v=>{KIT.on=!!v}};
  return API})();
 window.SHOPKIT=SHOPKIT;
 /* ===================== [SHOPKIT] END ===================== */
 /* ===================== [CITY-V2] 素材庫 v2 實模型整合：銀行／辦公／商店陳列／公園廣場／地面材質／外牆材質與局部構件 BEGIN =====================
    資料：window.CITY_BIN（city_bin.js；GLB 與 WebP 皆 base64，GLB 已離線轉為 r128 可讀：無 meshopt/KTX2/量化、去 transmission 等擴充、貼圖 ≤512，地面 diff 1024）。
    共用：每種模型只解析一次 → 依材質合併成數個 primitive → 每 primitive 一個 InstancedMesh（全城共用），每 8 幀依相機距離重填（室內 60 m、戶外 90 m），
      看不到的種類 count=0 不畫。材質／貼圖以名稱快取。
    包裝（不改原函式本體）：
      makeVenue(bank)  — 原本的方塊家具改丟進暫存桶；保留候位椅（方塊）、盆栽、天花燈與所有碰撞／座位點／櫃員路線；改放 GLB 櫃台＋通道門、ATM、號碼機、櫃員椅，
                         房間後方夠深時挖出金庫室（vault-room）：後牆開門洞、原 'bld' 碰撞拆成金庫周圍實心塊（ref:b，受擊與倒塌規則不變）。
      makeShop         — 一般店面（非 wk_shop 主建築、非 VEN 場所）：貨架／陳列改 GLB（鐵架、木展示櫃、收銀機），原 'prop' 碰撞不動；櫃台、冷藏櫃本體以方塊重建。
      atrium           — 2F 辦公桌椅換成 Office_Retail（metal_office_desk / office-desk-chair），桌上加檯燈、便條；西牆加抽屜櫃（prop 碰撞，2F 樓板破就隱藏並關碰撞）。
      buildCity        — 公園（住宅區口袋公園、中央廣場兩側）放噴泉、模組座椅、路燈、花台、垃圾桶；地面覆蓋（騎樓磨石子、廣場石磚、公園草地＋步道）；
                         TPE 外牆依分區換材質；非臨街面一樓加 Urban_Facades 門／車庫門構件；全部同步加碰撞後 flowDirty。
      AMB.build        — 模組座椅提供 4 個坐位（'bench'）。
    規則數值、hp、傷害、倒塌時機都沒動；新家具不能被打倒（僅 prop 碰撞），建築倒塌／隱藏時跟著隱藏。 */
 const CV=(()=>{
  const BIN=window.CITY_BIN||{glb:{},tex:{}},on=!!(BIN.glb&&Object.keys(BIN.glb).length);
  const S={on,kinds:{},items:[],ims:new Map(),fail:[],loaded:0,tick:0,mats:new Map(),texC:new Map(),dirtyIM:true,officeReady:false,officeFail:false,ground:{},stats:{}};
  const V3=T.Vector3,_m=new T.Matrix4(),_m2=new T.Matrix4(),_q=new T.Quaternion(),_p=new V3(),_s=new V3(),_e=new T.Euler(),Y=new V3(0,1,0);
  const b64=s=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
  /* ---- 1. 模型：解析一次、依材質合併、原點 = 底面中心（模型 +Z 為正面） ---- */
  const waiters={};
  function kind(id,cb){const K=S.kinds[id];if(K&&K.ready){cb&&cb(K);return K}if(cb)(waiters[id]=waiters[id]||[]).push(cb);if(K)return K;
   const k=S.kinds[id]={id,ready:false,prims:[],box:null,n:0};const s=BIN.glb&&BIN.glb[id];if(!s){S.fail.push(id);return k}
   try{loader.parse(b64(s),'',g=>{try{bake(k,g.scene);k.ready=true;S.loaded++;S.dirtyIM=true;for(const f of waiters[id]||[])f(k);waiters[id]=[]}catch(e){S.fail.push(id+':'+e.message)}},e=>S.fail.push(id+':parse'))}catch(e){S.fail.push(id+':'+e.message)}
   return k}
  function bake(k,root){root.updateMatrixWorld(true);const byM=new Map();
   root.traverse(o=>{if(!o.isMesh)return;const g=flatGeo(o.geometry);g.applyMatrix4(o.matrixWorld);
    const m=o.material;if(!byM.has(m))byM.set(m,[]);byM.get(m).push(g)});
   const box=new T.Box3();for(const gs of byM.values())for(const g of gs){g.computeBoundingBox();box.union(g.boundingBox)}
   const c=box.getCenter(new V3());
   for(const[m,gs]of byM){const g=gs.length>1?T.BufferGeometryUtils.mergeBufferGeometries(gs):gs[0];g.translate(-c.x,-box.min.y,-c.z);g.computeBoundingSphere();
    if(m.map)m.map.anisotropy=4;if(m.transparent){m.depthWrite=false}m.envMapIntensity=.6;k.prims.push({geo:g,mat:m})}
   k.size=box.getSize(new V3());k.levels=levels(k)}
  // de-interleaved, non-indexed copy with position / normal / uv only (GLTF buffers may be interleaved; r128 toNonIndexed does not handle that)
  function flatGeo(src){const I=src.index,P=src.attributes.position,n=I?I.count:P.count,g=new T.BufferGeometry();
   for(const[name,size]of[['position',3],['normal',3],['uv',2]]){const A=src.attributes[name],out=new Float32Array(n*size);
    if(A)for(let i=0;i<n;i++){const k=I?I.getX(i):i;out[i*size]=A.getX(k);out[i*size+1]=A.getY(k);if(size===3)out[i*size+2]=A.getZ(k)}
    g.setAttribute(name,new T.BufferAttribute(out,size))}
   if(!src.attributes.normal)g.computeVertexNormals();return g}
  // heights of upward faces (shelf boards etc.), metres above the base
  function levels(k){const H=new Map();for(const p of k.prims){const P=p.geo.attributes.position,N=p.geo.attributes.normal;if(!N)continue;
    for(let i=0;i<P.count;i++)if(N.getY(i)>.97){const y=Math.round(P.getY(i)*25)/25;H.set(y,(H.get(y)||0)+1)}}
   return[...H.entries()].filter(e=>e[1]>=12&&e[0]>.05).map(e=>e[0]).sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>.12)}
  // an instance; m = world matrix (or local, with follow = Object3D); ok() -> shown; R = draw radius
  function put(id,x,y,z,yaw,sc=1,o={}){const k=kind(id);_e.set(0,yaw,0);_q.setFromEuler(_e);_p.set(x,y,z);if(typeof sc==='number')_s.set(sc,sc,sc);else _s.set(sc[0],sc[1],sc[2]);
   const it={k:id,m:new T.Matrix4().compose(_p,_q,_s),x,z,R:o.R||60,ok:o.ok||null,follow:o.follow||null,shadow:!!o.shadow,on:true};S.items.push(it);k.n++;S.dirtyIM=true;return it}
  /* ---- 2. InstancedMesh 共用池 ---- */
  function rebuildIM(){for(const v of S.ims.values())for(const im of v){scene.remove(im);im.dispose&&im.dispose()}S.ims.clear();
   const cnt={};for(const it of S.items)cnt[it.k]=(cnt[it.k]||0)+1;
   for(const id in cnt){const k=S.kinds[id];if(!k||!k.ready)continue;const sh=S.items.some(it=>it.k===id&&it.shadow);
    S.ims.set(id,k.prims.map(p=>{const im=new T.InstancedMesh(p.geo,p.mat,cnt[id]);im.count=0;im.frustumCulled=false;im.castShadow=sh&&!p.mat.transparent;im.receiveShadow=true;im.visible=false;im.userData.cityV2=id;if(p.mat.transparent)im.renderOrder=3;scene.add(im);return im}))}
   S.dirtyIM=false}
  function refresh(){if(S.dirtyIM)rebuildIM();const cp=cam.position,fill={};
   for(const it of S.items){const ims=S.ims.get(it.k);if(!ims)continue;let show=it.on&&(!it.ok||it.ok());
    if(show){let x=it.x,z=it.z;if(it.follow){it.follow.updateMatrixWorld();_m.multiplyMatrices(it.follow.matrixWorld,it.m);x=_m.elements[12];z=_m.elements[14]}show=(x-cp.x)**2+(z-cp.z)**2<it.R*it.R}
    if(!show)continue;const n=fill[it.k]=(fill[it.k]||0);const M=it.follow?_m:it.m;for(const im of ims)im.setMatrixAt(n,M);fill[it.k]=n+1}
   let calls=0;for(const[id,ims]of S.ims){const n=fill[id]||0;for(const im of ims){im.count=n;im.visible=n>0;if(n){im.instanceMatrix.needsUpdate=true;calls++}}}S.stats.calls=calls}
  /* ---- 3. 貼圖／材質快取（地面、外牆） ---- */
  function tex(name,srgb,vk=''){const key=name+(srgb?'s':'l')+vk;if(S.texC.has(key))return S.texC.get(key);const s=BIN.tex&&BIN.tex[name];if(!s){S.fail.push('tex:'+name);S.texC.set(key,null);return null}
   const t=texLoader.load('data:image/webp;base64,'+s);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());S.texC.set(key,t);return t}
  // PBR set: diff (sRGB) + nor_gl + arm (G = roughness, B = metal); uvM = Matrix3 for the (shared) uv transform
  function pbr(set,o={}){const key=set+'|'+(o.key||'');if(S.mats.has(key))return S.mats.get(key);
   const d=tex(set+'_diff',true),n=tex(set+'_nor_gl',false),a=tex(set+'_arm',false);if(!d)return null;
   if(o.uvM){const D=tex(set+'_diff',true,'|'+key);D.matrixAutoUpdate=false;D.matrix.copy(o.uvM);o.mapT=D}
   const m=new T.MeshStandardMaterial({color:o.color??0xffffff,map:o.mapT||d,normalMap:n,roughnessMap:a,roughness:1,metalness:0,vertexColors:!!o.vc,
    polygonOffset:!!o.po,polygonOffsetFactor:o.po?-1:0,polygonOffsetUnits:o.po?-1:0});m.normalScale=new T.Vector2(o.ns??.8,o.ns??.8);
   if(o.vc){const mix=(o.tint??.35).toFixed(3),gain=(o.gain??1).toFixed(3);m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#ifdef USE_COLOR\n diffuseColor.rgb*=mix(vec3(1.),vColor,${mix})*${gain};\n#endif`)};m.customProgramCacheKey=()=>'cv2tint'+mix+gain}
   S.mats.set(key,m);return m}
  const M3=(a,b,c,d,e,f)=>new T.Matrix3().set(a,b,c,d,e,f,0,0,1);
  return Object.assign(S,{kind,put,refresh,tex,pbr,M3})})();
 window.urbanCityV2=CV;
 if(CV.on){
 const cvY=(dx,dz)=>Math.atan2(dx,dz);                                    // yaw that turns model +Z toward world (dx,dz)
 const cvSH=(x,z)=>STREETS.surfH(x,z);
 const cvCol=(x0,x1,z0,z1,y0,y1,extra={})=>addCol({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),y0,y1,kind:'prop',cv2:1,...extra});
 // copy triangles of bucket A into bucket B when keep(cx,cy,cz) is true (centroid in world space)
 function cvCopy(A,B,keep){for(let i=0;i<A.p.length;i+=9){const cx=(A.p[i]+A.p[i+3]+A.p[i+6])/3,cy=(A.p[i+1]+A.p[i+4]+A.p[i+7])/3,cz=(A.p[i+2]+A.p[i+5]+A.p[i+8])/3;if(!keep(cx,cy,cz))continue;
   for(let j=0;j<9;j++){B.p.push(A.p[i+j]);B.n.push(A.n[i+j]);B.c.push(A.c[i+j])}const u=i/9*6;for(let j=0;j<6;j++)B.u.push(A.u[u+j])}}
 const cvLocal=(f,x,z)=>{const ox=f.X(0,0),oz=f.Z(0,0),dx=x-ox,dz=z-oz;return{t:f.tx*dx+f.tz*dz,q:-(f.nx*dx+f.nz*dz)}};
 /* ---------- 銀行 ---------- */
 const cvMakeVenue=makeVenue;makeVenue=function(b,kind,BK){
  if(kind!=='bank')return cvMakeVenue.apply(this,arguments);
  const ik='vint'+Math.round(b.x/100)+'_'+Math.round(b.z/100),real={ik:BK[ik],light:BK.light,shell:BK.shell},tmp={ik:GBk(),light:GBk(),shell:GBk()};
  BK[ik]=tmp.ik;BK.light=tmp.light;BK.shell=tmp.shell;let s=null;
  try{s=cvMakeVenue.apply(this,arguments)}finally{if(real.ik)BK[ik]=real.ik;else delete BK[ik];BK.light=real.light;BK.shell=real.shell}
  const IB=BK[ik]=BK[ik]||GBk();
  if(!s){cvCopy(tmp.shell,BK.shell,()=>true);cvCopy(tmp.light,BK.light,()=>true);cvCopy(tmp.ik,IB,()=>true);return s}
  const f=s.f,dc=s.dc,qb=s.qb,W=s.i1-s.i0,hw=W/2,H=s.H,fq0=qb-2.1,dq1=fq0+.75,UQ=(x,z)=>{const l=cvLocal(f,x,z);return{u:l.t-dc,q:l.q}};
  const r0={shell:BK.shell.p.length/3,light:BK.light.p.length/3,ik:IB.p.length/3};
  // vault annex behind the back wall (needs 6.4 m of building behind the room and 7.4 m of room width)
  const VW=6.8,VD=6.1,vu0=-hw+.15,vu1=vu0+VW,vc=(vu0+vu1)/2,vault=f.Dp-qb-.25>=VD+.4&&W>=VW+.6,O0=vc-1.25,O1=vc+1.25,OY=2.45;
  // shell: everything except (with a vault) the back wall + skirting across the opening, rebuilt around it below
  cvCopy(tmp.shell,BK.shell,(x,y,z)=>{if(!vault)return true;const p=UQ(x,z);return!(p.q>qb-.03&&p.q<qb+.26&&y<H+.06)});
  if(vault){const ib=(u0,u1,q0,q1,y0,y1,c,skip=8)=>{const[x0,x1,z0,z1]=f.R(dc+u0,dc+u1,q0,q1);gbox(BK.shell,x0,x1,y0,y1,z0,z1,c,skip)};
   ib(-hw,O0,qb,qb+.25,0,H+.05,s.K.accent);ib(O1,hw,qb,qb+.25,0,H+.05,s.K.accent);ib(O0,O1,qb,qb+.25,OY,H+.05,s.K.accent);
   ib(-hw,O0,qb-.015,qb,.045,.14,0x3b3632);ib(O1,hw,qb-.015,qb,.045,.14,0x3b3632);
   ib(O0-.06,O0,qb-.04,qb+.25,0,OY,0x9aa2a8,0);ib(O1,O1+.06,qb-.04,qb+.25,0,OY,0x9aa2a8,0);ib(O0,O1,qb-.04,qb+.25,OY-.06,OY,0x9aa2a8,0)}
  // light: ceiling panels only;  furniture: waiting chairs + plant (the rest becomes models)
  cvCopy(tmp.light,BK.light,(x,y,z)=>y>H-.1);
  cvCopy(tmp.ik,IB,(x,y,z)=>{const p=UQ(x,z);return(y<1.05&&p.q>1.5&&p.q<3.95&&Math.abs(p.u)>.85&&p.u<hw-.7)||(p.u<-hw+.75&&p.q>qb-3&&p.q<qb-2.35)});
  const r1={shell:BK.shell.p.length/3,light:BK.light.p.length/3,ik:IB.p.length/3};
  s.rng={...s.rng};s.rng.shell=[r0.shell,r1.shell];s.rng.light=[r0.light,r1.light];s.rng[ik]=[r0.ik,r1.ik];
  // models (placed in world space from (u,q) room coordinates)
  const ok=()=>s.live&&s.vis,P=(u,q)=>({x:f.X(dc+u,q),z:f.Z(dc+u,q)}),out=[f.nx,f.nz],tU=[f.tx,f.tz];
  const at=(id,u,q,y,dir,sc,o={})=>{const p=P(u,q);return CV.put(id,p.x,y,p.z,cvY(dir[0],dir[1]),sc,{ok,R:60,...o})};
  const n=Math.floor((W-1.1)/2),c0=-hw+(W-1.1-n*2)/2+1;
  for(let i=0;i<n;i++)at('bank-teller-counter',c0+i*2,fq0+.5,0,[-out[0],-out[1]],1);       // +Z (cabinets) to the tellers
  at('bank-teller-counter-gate',hw-.55,fq0+.45,0,[-out[0],-out[1]],[.88,1,1]);
  for(const q of[1.2,2.1])at('atm-kiosk',hw-.46,q,0,[-tU[0],-tU[1]],[.85,1,.85]);               // screens to the room
  at('ticket-vending-machine',-hw+.62,1.1,0,tU,[.55,.66,.55]);
  for(const u of[-3,0,3].filter(u=>u>-hw+.8&&u<hw-1.7))at('office-desk-chair',u,dq1+.3,0,[out[0],out[1]],1);
  if(vault){at('vault-room',vc,qb+.25+VD/2,0,[out[0],out[1]],1,{R:50});
   // colliders: the back 'bld' block becomes solid blocks around the vault (same ref:b, same height) — hits / collapse unchanged
   const R=f.R(s.i0,s.i1,qb,f.Dp),back=s.cols.find(c=>c.kind==='bld'&&Math.abs(c.x0-R[0])<.01&&Math.abs(c.x1-R[1])<.01&&Math.abs(c.z0-R[2])<.01&&Math.abs(c.z1-R[3])<.01);
   if(back){const h=back.y1,C=(ta,tb,q0,q1,y0,y1)=>{const[x0,x1,z0,z1]=f.R(ta,tb,q0,q1);return{x0,x1,z0,z1,y0,y1}};const t0=dc+vu0,t1=dc+vu1,qv=qb+.25+VD;
    const parts=[C(s.i0,s.i1,qv,f.Dp,0,h),C(s.i0,Math.min(t0,t1),qb,qv,0,h),C(Math.max(t0,t1),s.i1,qb,qv,0,h),C(t0,t1,qb,qv,3.55,h),
     C(t0,dc+O0,qb,qb+.55,0,3.55),C(dc+O1,t1,qb,qb+.55,0,3.55),C(dc+O0,dc+O1,qb,qb+.55,OY,3.55),
     C(t0,t1,qv-.3,qv,0,3.55),C(t0,t0+.3*Math.sign(t1-t0||1),qb,qv,0,3.55),C(t1-.3*Math.sign(t1-t0||1),t1,qb,qv,0,3.55)].filter(p=>p.x1-p.x0>.02&&p.z1-p.z0>.02);
    Object.assign(back,parts[0]);for(const p of parts.slice(1)){const c=addCol({...p,kind:'bld',ref:b,cv2:1});s.cols.push(c)}s.vault=true}}
  return s};
 /* ---------- 一般店面陳列（wk_shop 主建築與 VEN 場所不經過這裡） ---------- */
 const cvMakeShop=makeShop;makeShop=function(b,BK){
  if(b._vplan||b._skHost)return cvMakeShop.apply(this,arguments);
  const ik='int'+Math.round(b.x/100)+'_'+Math.round(b.z/100),real=BK[ik],tmp=GBk();BK[ik]=tmp;let s=null;
  try{s=cvMakeShop.apply(this,arguments)}finally{if(real)BK[ik]=real;else delete BK[ik]}
  const IB=BK[ik]=BK[ik]||GBk();if(!s){cvCopy(tmp,IB,()=>true);return s}
  const f=s.f,qb=s.qb,W=s.i1-s.i0,sg=s.sg,Ut=u=>sg>0?s.i1-u:s.i0+u,UQ=(x,z)=>{const l=cvLocal(f,x,z);return{u:sg>0?s.i1-l.t:l.t-s.i0,q:l.q}};
  const r0=IB.p.length/3,r=seed(Math.round(b.x*7+b.z*13+77));
  cvCopy(tmp,IB,(x,y,z)=>{const p=UQ(x,z);return(p.u>W-.6&&p.q>.3&&p.q<.84)||(p.u>2.2&&p.u<2.55&&p.q>qb-1.45&&p.q<qb-1.1)});   // plant + bin
  const iu=(u0,u1,q0,q1,y0,y1,c,skip=8)=>{const a=Ut(u0),e=Ut(u1),[x0,x1,z0,z1]=f.R(Math.min(a,e),Math.max(a,e),q0,q1);gbox(IB,x0,x1,y0,y1,z0,z1,c,skip)};
  {const u0=.1,u1=2.2,q0=qb-1.55,q1=qb-.95;iu(u0,u1,q0,q1,0,.95,r()<.5?0x5c4434:0x7b6a58);iu(u0-.03,u1+.03,q0-.03,q1+.02,.95,1.0,0xcfc8bc,0)}    // counter
  if(W>=3.95)iu(2.6,3.5,qb-.75,qb,0,2.05,0xd8dcdf);                                                                               // cooler body (lit front stays)
  const ok=()=>s.live&&s.vis,P=(u,q)=>{const t=Ut(u);return{x:f.X(t,q),z:f.Z(t,q)}},out=[f.nx,f.nz],du=sg>0?[-f.tx,-f.tz]:[f.tx,f.tz];
  const at=(id,u,q,y,dir,sc=1)=>{const p=P(u,q);return CV.put(id,p.x,y,p.z,cvY(dir[0],dir[1]),sc,{ok,R:55})};
  const shelves=[];
  for(const u of[.63,1.73])shelves.push(at('steel_frame_shelves_01',u,qb-.26,0,out)),shelves[shelves.length-1].sh={u,q:qb-.26,alongU:true};
  {const q0=.9,q1=qb-.15;for(let q=q0+.56;q+.55<=q1+.01;q+=1.12){const it=at('steel_frame_shelves_01',W-.26,q,0,[-du[0],-du[1]]);it.sh={u:W-.26,q,alongU:false};shelves.push(it)}}
  if(W>=4.9){const m=2.95,yx=d=>Math.atan2(-d[1],d[0]);for(const[du2,d]of[[-.2,[-du[0],-du[1]]],[.2,du]]){const p=P(m+du2,2.1);CV.put('wooden_display_shelves_01',p.x,0,p.z,yx(d),1,{ok,R:55})}}   // open side (+X) outward
  at('retail-cash-register',.75,qb-1.25,1.0,out,.95);
  // goods boxes on the steel shelf boards (merged into the block's interior bucket, collapsed with the shop)
  const GC=[0x8a4a40,0x4f6f86,0xa89255,0x5b7a5e,0xc9c4b8,0x6e5b78,0x9a6a45,0x7c8a8f,0xb7aa8f,0x3f5866,0x8c7a5c];
  const lv=[.145,.645,1.145,1.665];                                                                // steel_frame_shelves_01 board tops (measured from the model)
  for(const it of shelves){const{u,q,alongU}=it.sh;for(const y of lv){let a=-.5;while(a<.45){const w=.12+r()*.22,hh=.08+r()*.24,d=.18+r()*.2;if(r()<.12){a+=w;continue}
     const e=Math.min(a+w,.5);if(alongU)iu(u+a,u+e-.015,q-d/2,q+d/2,y+.02,y+.02+hh,pickC(r,GC));else iu(u-d/2,u+d/2,q+a,q+e-.015,y+.02,y+.02+hh,pickC(r,GC));a=e+.01}}}
  s.rng={...s.rng};s.rng[ik]=[r0,IB.p.length/3];
  return s};
 const _cvM=new T.Matrix4(),_cvP=new T.Vector3(),_cvQ=new T.Quaternion(),_cvE=new T.Euler(),_cvS=new T.Vector3();
 /* ---------- Atrium 2F 辦公：桌椅換模型，桌上檯燈＋便條，西牆抽屜櫃 ---------- */
 {const AMo=ATR.models,orig={},mine={},parts0=ATR.parts;
  for(const n of['desk','chair'])Object.defineProperty(AMo,n,{get(){return mine[n]||orig[n]},set(v){orig[n]=v},enumerable:true,configurable:true});
  Object.defineProperty(ATR,'parts',{get(){return CV.officeReady?parts0:[]},configurable:true});
  const wrapM=(K,id)=>{const g=new T.Group();for(const p of K.prims){const m=new T.Mesh(p.geo,p.mat);m.castShadow=m.receiveShadow=true;g.add(m)}return{o:g,s:K.size.clone()}};
  let got=0;for(const[n,id]of[['desk','metal_office_desk'],['chair','office-desk-chair']])CV.kind(id,K=>{mine[n]=wrapM(K,id);if(++got===2)CV.officeReady=true});
  CV.officeCheck=()=>{if(!CV.officeReady&&CV.fail.some(f=>/^(metal_office_desk|office-desk-chair)/.test(f))&&orig.desk&&orig.chair){CV.officeFail=true;for(const n in mine)delete mine[n];CV.officeReady=true}};   // fall back to the original models only if ours failed
  CV.atrTick=()=>{if(!CV.officeReady||!ATR.ready)return;for(const k of cores)if(!k.atr&&!k.ruined&&!k._cvTried){k._cvTried=1;atrium(k);if(k.atr)flowDirty=true}};
  const cvAtrium=atrium;atrium=function(k){const had=!!k.atr;const r=cvAtrium.apply(this,arguments);if(had||!k.atr)return r;
   const A=k.atr,ok=()=>!!k.atr&&!k.ruined;
   A.vis.forEach((g,i)=>{const p=parts0[i];if(!p||p.kind!=='desk'||p.pos[1]<8)return;const alive=()=>ok()&&g.visible;
    for(const[id,x,y,z,yaw,sc]of[['desk_lamp_arm_01',.82,.34,-.3,-2.4,1],['office_notepads',-.62,.345,-.1,.3,.42]]){
     _cvM.compose(_cvP.set(x,y,z),_cvQ.setFromEuler(_cvE.set(0,yaw,0)),_cvS.set(sc,sc,sc));const it=CV.put(id,0,0,0,0,1,{ok:alive,follow:g,R:45});it.m.copy(_cvM)}});
   const rot=k.s<0?Math.PI:0;
   for(const lz of[-7,-2]){const w=k.W(-15.1,lz),y=9;const col=cvCol(w.x-.3,w.x+.3,w.z-.62,w.z+.62,y,y+1.9,{core:k});
    // turn with the core: local x -> world sign k.s; footprint is symmetric so the box above is exact for both mirrorings
    const fl=()=>{const up=groundAt(w.x,w.z,9.3)[0]>8.8;col.off=!(ok()&&up);return!col.off};
    CV.put('drawer_cabinet',w.x,y,w.z,Math.PI/2+rot,1,{ok:fl,R:45})}
   flowDirty=true;return r}}
 /* ---------- 公園、廣場、地面、外牆（buildCity 之後，同步放置與碰撞；模型載入後才畫） ---------- */
 const CVP={seats:[],ground:[],facade:[]};
 function cvPark(){const out=[];
  const add=(id,x,z,yaw,sc,col,o={})=>{const y=cvSH(x,z)+(o.dy||0);CV.put(id,x,y,z,yaw,sc,{R:o.R||90,shadow:o.shadow!==false});if(col){const[hx,hz,h]=col,c=Math.abs(Math.cos(yaw))>.7;
    cvCol(x-(c?hx:hz),x+(c?hx:hz),z-(c?hz:hx),z+(c?hz:hx),0,y+h)}};
  const seat=(x,z,yaw)=>{add('modular_street_seating',x,z,yaw,1,[2.1,.35,.4]);CVP.seats.push({x,z,yaw})};
  // central plaza: both open sides (x = +-30)
  for(const sx of[-1,1]){const X=sx*30;add('stone-garden-fountain',X,0,0,1.6,[.95,.95,1.6]);
   for(const sz of[-1,1])seat(X,sz*4.6,cvY(0,-sz));
   for(const[dx,dz]of[[-6,-7],[6,-7],[-6,7],[6,7]])add('street_lamp_01',X+dx,dz,cvY(-dx,0),1.25,[.14,.14,4.8]);
   for(const sz of[-1,1]){add('empty-mall-planter',X,sz*17,0,.9,[1.25,1.25,1.2]);add('planter_box_02',X+sx*-8.5,sz*2.2,Math.PI/2,1.2,[.75,.3,.7]);
    add('shrub_04',X+sx*-8.5,sz*2.2,Math.PI/2,1.5,null,{shadow:false,dy:.4});add('metal_trash_can',X+sx*7.2,sz*3.2,cvY(-sx,0),.6,[.6,.2,1])}}
  // residential pocket parks: the lot that holds the 5 trees of each corner cell
  const byLot=new Map();for(const t of parks){const k=CELLS.find(q=>Math.abs(t.position.x-q.cx)<43&&Math.abs(t.position.z-q.cz)<43);if(!k)continue;
   const ox=Math.round((t.position.x-k.cx)/28)*28,oz=Math.round((t.position.z-k.cz)/28)*28,key=k.cx+','+k.cz+','+ox+','+oz;
   if(!byLot.has(key))byLot.set(key,{cx:k.cx+ox,cz:k.cz+oz,ox,oz,trees:[]});byLot.get(key).trees.push(t.position)}
  for(const L of byLot.values()){const free=(x,z,r)=>L.trees.every(t=>Math.hypot(t.x-x,t.z-z)>r)&&ambFree(x,z,r*.5);let best=null,bd=-1;
   for(let dx=-5;dx<=5;dx+=1)for(let dz=-5;dz<=5;dz+=1){const x=L.cx+dx,z=L.cz+dz,d=Math.min(...L.trees.map(t=>Math.hypot(t.x-x,t.z-z)))-Math.hypot(dx,dz)*.15;if(d>bd){bd=d;best=[x,z]}}
   if(best&&bd>2.6)add('stone-garden-fountain',best[0],best[1],0,1.25,[.75,.75,1.4]);
   for(const[dx,dz,yaw]of[[0,-8.6,0],[0,8.6,Math.PI],[-8.6,0,Math.PI/2],[8.6,0,-Math.PI/2]]){const x=L.cx+dx,z=L.cz+dz;if(free(x,z,2.4))seat(x,z,yaw)}
   for(const[dx,dz]of[[-8.8,-8.8],[8.8,-8.8],[-8.8,8.8],[8.8,8.8]]){const x=L.cx+dx,z=L.cz+dz;if(free(x,z,1.2))add('street_lamp_01',x,z,cvY(-dx,-dz),1.1,[.14,.14,4.3])}
   for(const[dx,dz,yaw]of[[-5,-8.4,0],[5,8.4,0],[-8.4,5,Math.PI/2],[8.4,-5,Math.PI/2]]){const x=L.cx+dx,z=L.cz+dz;if(free(x,z,1.4)){add('planter_box_01',x,z,yaw,1.3,[.6,.28,.7]);add('shrub_04',x,z,yaw,1.6,null,{shadow:false,dy:.42})}}
   {const x=L.cx+3.2,z=L.cz-8.4;if(free(x,z,1.2))add('metal_trash_can',x,z,0,.55,[.55,.2,1])}
   CVP.ground.push(L)}
  flowDirty=true}
 // ground overlays + material swaps (Ground_PBR: 2.4 m pavers, 2.0 m cobblestone/terrazzo, 3 m grass, 2.4 m grass pavers)
 const GSET={walk:['square_pavers',2.4],plaza:['square_cobblestone',2.0],arc:['concrete_debris',2.0],grass:['grass_path_3',3.0],path:['grass_concrete_pavement',2.4]};
 let cvOver=[];
 function cvGround(){for(const m of cvOver){scene.remove(m);m.geometry.dispose()}cvOver=[];
  const quads={plaza:[],arc:[],grass:[],path:[]};
  // plaza: the raised walk rects inside the centre cell, inside the 0.3 m kerb stones
  for(const r of STREETS.rects()){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;if(Math.abs(cx)>45||Math.abs(cz)>45)continue;const k=r.k||{},e=.3;
   quads.plaza.push([r.x0+(k.x0?e:0),r.x1-(k.x1?e:0),r.z0+(k.z0?e:0),r.z1-(k.z1?e:0),STREETS.KH+.004])}
  // arcades (騎樓): the 3.2 m strip in front of each arcade face, same extents as TPE arcade()
  const PREV=[3,2,0,1],NEXT=[2,3,1,0];
  for(const b of blds){const t=b.tpe;if(!t||!t.arc||!t.arc.length)continue;const o=[0,1,2,3].map(i=>t.arc.includes(i)?TPE_ARC:0),X0=b.x-b.w/2,X1=b.x+b.w/2,Z0=b.z-b.d/2,Z1=b.z+b.d/2;
   const F=[{ox:X0,oz:Z1,tx:1,tz:0,nx:0,nz:1,L:b.w},{ox:X1,oz:Z0,tx:-1,tz:0,nx:0,nz:-1,L:b.w},{ox:X1,oz:Z1,tx:0,tz:-1,nx:1,nz:0,L:b.d},{ox:X0,oz:Z0,tx:0,tz:1,nx:-1,nz:0,L:b.d}];
   for(let i=0;i<4;i++){if(!o[i])continue;const f=F[i],L2=f.L+o[NEXT[i]],xa=f.ox,xb=f.ox+f.tx*L2+f.nx*TPE_ARC,za=f.oz,zb=f.oz+f.tz*L2+f.nz*TPE_ARC;
    quads.arc.push([Math.min(xa,xb),Math.max(xa,xb),Math.min(za,zb),Math.max(za,zb),.03,b])}}
  // pocket parks: grass lot + a cross path
  for(const L of CVP.ground){const ext=o=>o<0?[-(TPE_EDGE-TPE_ARC)+.3,-18.6]:o>0?[18.6,TPE_EDGE-TPE_ARC-.3]:[-10.4,10.4],k={cx:L.cx-L.ox,cz:L.cz-L.oz},[a,b2]=ext(L.ox),[c,d]=ext(L.oz);
   quads.grass.push([k.cx+a,k.cx+b2,k.cz+c,k.cz+d,.021]);quads.path.push([L.cx-1.1,L.cx+1.1,k.cz+c,k.cz+d,.026],[k.cx+a,k.cx+b2,L.cz-1.1,L.cz+1.1,.027])}
  for(const key in quads){const Q=quads[key];if(!Q.length)continue;const[set,size]=GSET[key],mat=CV.pbr(set,{po:true,key:'g'});if(!mat)continue;
   const pos=[],uv=[],nor=[];for(const[x0,x1,z0,z1,y]of Q)for(const[x,z]of[[x0,z1],[x1,z1],[x1,z0],[x0,z1],[x1,z0],[x0,z0]]){pos.push(x,y,z);uv.push(x/size,-z/size);nor.push(0,1,0)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeBoundingSphere();
   const m=new T.Mesh(g,mat);m.receiveShadow=true;m.userData.cityV2='ground_'+key;m.userData.q=Q;scene.add(m);cvOver.push(m)}
  // sidewalks: swap the walk material's maps (UV = x / 1.8 m)
  CV.ground.walkPending=true}
 function cvWalkSwap(){if(!CV.ground.walkPending)return;let wm=null;scene.traverse(o=>{if(!wm&&o.isMesh&&Array.isArray(o.material)&&o.material.length===2&&o.material[0].color&&o.material[0].color.getHex()===0xf2efe9)wm=o});if(!wm)return;
  const m=wm.material[0],d=CV.tex('square_pavers_diff',true),n=CV.tex('square_pavers_nor_gl',false),a=CV.tex('square_pavers_arm',false);if(!d)return;CV.ground.walkPending=false;if(m.userData.cv2)return;
  const sc=1.8/2.4;for(const t of[d,n,a])t.repeat.set(sc,sc);Object.assign(m,{map:d,normalMap:n,roughnessMap:a,roughness:1});m.color.set(0xffffff);m.normalScale.set(.8,.8);m.userData.cv2=1;m.needsUpdate=true}
 // arcade overlay pieces disappear with their building
 function cvArcTick(){const m=cvOver.find(o=>o.userData.cityV2==='ground_arc');if(!m)return;const Q=m.userData.q,P=m.geometry.attributes.position;let d=false;
  Q.forEach((q,i)=>{const b=q[5];if(b&&(b.dead||b.frame)&&!q.off){q.off=1;for(let j=0;j<6;j++)P.setXYZ(i*6+j,0,-60,0);d=true}});if(d)P.needsUpdate=true}
 // TPE facades by district (Facade_PBR): uv of the 'wall' bucket is metres, 'stone' is metres / 1.8
 const FZONE={'-100,-100':{wall:['rectangular_facade_tiles',{uvM:CV.M3(0,1/2.72,0,1/3.05,0,0),tint:.3,gain:1.25,ns:.5}]},       // 二丁掛 (13 x 0.235 m by 40 x 0.068 m, laid horizontal)
  '100,-100':{wall:['rectangular_facade_tiles_02',{uvM:CV.M3(1/2.44,0,0,0,1/2.6,0),tint:.25,gain:1.1}]},                   // 小口 / long brick tiles
  '-100,100':{wall:['marble_mosaic_tiles',{uvM:CV.M3(1/1.8,0,0,0,1/1.8,0),tint:.2,gain:1.05,ns:.6}]},                      // old apartments: mosaic
  '100,100':{wall:['concrete_wall_008',{uvM:CV.M3(1/3,0,0,0,1/3,0),tint:.55,gain:1.05}]},                                  // stained concrete
  '0,-100':{stone:['concrete_wall_004',{uvM:CV.M3(1.8/3,0,0,0,1.8/3,0),tint:.5,gain:1.0}]},'0,100':{stone:['concrete_wall_004',{uvM:CV.M3(1.8/3,0,0,0,1.8/3,0),tint:.5,gain:1.0}]},
  '-100,0':{wall:['concrete_wall_008',{uvM:CV.M3(1/3,0,0,0,1/3,0),tint:.55,gain:1.05}]},'100,0':{wall:['rectangular_facade_tiles',{uvM:CV.M3(0,1/2.72,0,1/3.05,0,0),tint:.3,gain:1.25,ns:.5}]}};
 function fzMat(cx,cz,k){const z=FZONE[cx+','+cz];if(!z||!z[k])return null;const[set,o]=z[k];return CV.pbr(set,{...o,vc:true,key:'f'+k})}
 function cvFacades(){if(!TPE.cells)return;let n=0;for(const C of TPE.cells())for(const m of C.ms){const mm=fzMat(C.cx,C.cz,m.userData.tpeK);if(mm){m.material=mm;n++}}CV.stats.facadeMeshes=n}
 function cvFacadeOwn(){for(const b of blds){const t=b.tpe;if(!t||!t.own||t.own.userData.cv2||!t.cell)continue;t.own.userData.cv2=1;
   t.own.traverse(o=>{if(o.isMesh&&o.userData.tpeK){const mm=fzMat(t.cell.cx,t.cell.cz,o.userData.tpeK);if(mm)o.material=mm}})}}
 // Urban_Facades ground-floor pieces on the non-street faces (zones: residential = apartment doors, commercial = factory door / garage)
 function cvFacadePieces(){const r=seed(5150);
  for(const b of blds){if(b.dead||b.frame||b._skHost)continue;const k=CELLS.find(c=>Math.abs(b.x-c.cx)<43&&Math.abs(b.z-c.cz)<43);if(!k||k.type==='plaza')continue;
   const st=faceToStreet(b),arc=(b.tpe&&b.tpe.arc)||[],X0=b.x-b.w/2,X1=b.x+b.w/2,Z0=b.z-b.d/2,Z1=b.z+b.d/2;
   const F=[{ox:X0,oz:Z1,tx:1,tz:0,nx:0,nz:1,L:b.w},{ox:X1,oz:Z0,tx:-1,tz:0,nx:0,nz:-1,L:b.w},{ox:X1,oz:Z1,tx:0,tz:-1,nx:1,nz:0,L:b.d},{ox:X0,oz:Z0,tx:0,tz:1,nx:-1,nz:0,L:b.d}];
   const home=k.type==='home',id=home?(r()<.5?'apt_door':'apt_door_s'):(r()<.45?'fac_garage':'fac_door'),wd=id==='fac_garage'?6:3;
   // cover one painted ground-floor front (shop band segment, no sign on it) of a non-street, non-arcade face with a real door / garage module
   const cand=(b.shopFronts||[]).filter(fr=>{const f=F[fr.face];return f&&!(f.nx===st[0]&&f.nz===st[1])&&!arc.includes(fr.face)&&fr.t1-fr.t0>=wd-.05&&!fr.name&&fr.t0>.6&&fr.t1<f.L-.6})
    .map(fr=>({f:F[fr.face],p:fr.t0,q:fr.t1}));
   if(!cand.length||r()<.3)continue;const c=cand[Math.floor(r()*cand.length)],f=c.f,a=(c.p+c.q)/2;
   const x=f.ox+f.tx*(a-.05)+f.nx*.09,z=f.oz+f.tz*(a-.05)+f.nz*.09,y=cvSH(x+f.nx*1.2,z+f.nz*1.2);
   if(!ambFree(x+f.nx*1.4,z+f.nz*1.4,.9))continue;
   CV.put(id,x,y,z,cvY(f.nx,f.nz),1,{R:85,ok:()=>!b.dead&&!b.frame&&!b.falling})}}
 // build hook: everything is placed synchronously (colliders before the civilians' points), models draw once parsed
 const cvBuildCity=buildCity;buildCity=function(){
  for(const k in CV.kinds)CV.kinds[k].n=0;CV.items=[];CVP.seats=[];CVP.ground=[];CV.dirtyIM=true;
  for(const k of cores)k._cvTried=0;
  const r=cvBuildCity.apply(this,arguments);
  try{cvPark()}catch(e){console.warn('city-v2 park',e)}try{cvGround()}catch(e){console.warn('city-v2 ground',e)}
  try{cvFacades()}catch(e){console.warn('city-v2 facade',e)}try{cvFacadePieces()}catch(e){console.warn('city-v2 pieces',e)}
  flowDirty=true;return r};
 // modular seating -> 4 seats each (same 'bench' activity as the street benches)
 const cvAB=AMB.build;AMB.build=function(){cvAB.apply(this,arguments);
  for(const s of CVP.seats){const c=Math.cos(s.yaw),sn=Math.sin(s.yaw),g=ambGrp('bench',s.x,s.z);g.y=0;
   for(const a of[-1.55,-.75,.75,1.55]){const x=s.x+c*a+sn*.08,z=s.z-sn*a+c*.08;ambSpot(g,x,z,s.yaw,'sit',{ax:x+sn*.8,az:z+c*.8,sh:.45})}}};
 const cvUpdate=update;update=function(now){cvUpdate(now);
  if((++CV.tick&7)===0){try{CV.officeCheck();CV.atrTick();cvWalkSwap();cvArcTick();cvFacadeOwn();CV.refresh()}catch(e){if(!CV.err){CV.err=String(e&&e.message||e);console.warn('city-v2',e)}}}};
 }
 /* ===================== [CITY-V2] END ===================== */
 function setQuality(next){if(!quality[next])return;q=next;const opt=quality[q];renderer.setPixelRatio(Math.min(devicePixelRatio,opt.dpr));renderer.shadowMap.enabled=opt.shadows;
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}sun.shadow.mapSize.set(opt.size,opt.size);resize();renderer.shadowMap.needsUpdate=true;
  document.querySelectorAll('[data-art-quality]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.artQuality===q));
 }
 for(const b of document.querySelectorAll('[data-art-quality]'))b.addEventListener('click',()=>setQuality(b.dataset.artQuality));setQuality(q);
 function update(now){
  updStructure();
  atrUpdate(Math.min(.05,Math.max(0,(now-lastArt)/1000)));
  const dt=Math.min(.05,Math.max(0,(now-lastArt)/1000));lastArt=now;
  if(!lastReady&&concrete.image?.complete&&brick.image?.complete){redrawFacade();lastReady=true}
  sky.position.copy(cam.position);
  if(state==='play'||state==='intro'||state==='between'){
   const pos=player.g.position;sun.target.position.set(pos.x,0,pos.z);sun.position.set(pos.x+83,80,pos.z+60);sun.target.updateMatrixWorld();
  }
  for(const l of lamps)if(l.art){const visible=q!=='low'&&l.g.position.distanceToSquared(cam.position)<(q==='high'?48:30)**2;l.art.visible=visible;for(const child of l.g.children)if(child!==l.art)child.visible=!visible;}
  for(const b of blds)if(b.artTrim)b.artTrim.visible=!b.dead&&!b.frame&&q!=='low';
  for(const c of civs){const a=c.artCiv;if(!a)continue;const near=c.g.position.distanceToSquared(cam.position)<65*65&&q!=='low';a.v.visible=near;for(const child of c.bod.children)if(child!==a.v&&child!==(c.real&&c.real.holder))child.visible=!near;
   if(near)civPose(c,a,dt);
  }
  updRealCivs(dt);
  for(const v of mixers){const f=v.f;let key=f.chan?'Channel':f.guard?'Guard':f.swing>0?'Attack'+(f.swingK+1):!f.onGround?'Jump':f.dashT>0||Math.hypot(f.inp.x,f.inp.z)>.15?'Run':'Idle';if(ANIMX)key=ANIMX.fighterKey(v,f,dt,key);/*[ANIM-MOCAP]*/const action=v.actions[key]||v.actions.Idle||Object.values(v.actions)[0];
   if(action&&action!==v.active){const fd=ANIMX?ANIMX.fighterFade(v,key):.08;/*[ANIM-MOCAP]*/if(v.active)v.active.fadeOut(fd);action.reset().fadeIn(fd).play();v.active=action}
   if(action&&ANIMX&&ANIMX.fighterSpeed(v,f,action,key)){/*[ANIM-MOCAP] speed-matched timeScale*/}else if(action&&key==='Run')action.timeScale=f.dashT>0?1.6:clamp(.5+Math.hypot(f.vx||0,f.vz||0)/11,.6,1.6);v.mixer.update(dt);
  }
  sampleN++;frameTime+=dt;const span=now-lastMetric;if(span>=1000){fps=sampleN*1000/span;sampleN=0;frameTime=0;lastMetric=now;const e=$('artFps');if(e)e.textContent=Math.round(fps)+' FPS · '+({low:'低',balanced:'標準',high:'高'})[q]}
 }
 function snapshot(){return {state,round,timer,role,quality:q,fps,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,loaded,failed:failed.slice(),stats:{...stats},civCount:civs.length,bldCount:blds.length,coreCount:cores.length,players:{h:{hp:F.h.hp,gauge:F.h.gauge,pos:F.h.g.position.toArray()},v:{hp:F.v.hp,gauge:F.v.gauge,pos:F.v.g.position.toArray()}},rotated,canvas:[renderer.domElement.width,renderer.domElement.height]}}
 window.urbanDiagnostics={snapshot,setQuality};
 return {update,snapshot}
})();

buildCity();spawnCivs(45);
const W=(id,v)=>{$(id).style.width=v+'%'};
let prev=performance.now();const ray=new T.Raycaster();let camD=3.1,pivY=null;
/* camera sweep: distance along unit dir d from o to the first solid collider (boxes padded by pad); glass and railings don't block */
function camSeg(o,d,len,pad){let best=len;
  for(const c of cols){if(c.off||c.ramp||c.kind==='glass'||c.kind==='rail')continue;if(c.kind==='bld'&&c.ref&&!solid(c.ref))continue;
    const lo=[c.x0-pad,c.y0-pad,c.z0-pad],hi=[c.x1+pad,c.y1+pad,c.z1+pad],O=[o.x,o.y,o.z],Dv=[d.x,d.y,d.z];
    if(O[0]>lo[0]&&O[0]<hi[0]&&O[1]>lo[1]&&O[1]<hi[1]&&O[2]>lo[2]&&O[2]<hi[2])continue;
    let t0=0,t1=best,ok=true;for(let a=0;a<3;a++){if(Math.abs(Dv[a])<1e-7){if(O[a]<lo[a]||O[a]>hi[a]){ok=false;break}continue}
      let ta=(lo[a]-O[a])/Dv[a],tb=(hi[a]-O[a])/Dv[a];if(ta>tb){const s=ta;ta=tb;tb=s}if(ta>t0)t0=ta;if(tb<t1)t1=tb;if(t0>t1){ok=false;break}}
    if(ok&&t0<best)best=t0}
  return best}
function loop(now){
  const dt=Math.min(.05,(now-prev)/1000);prev=now;
  if(state==='paused'){renderer.render(scene,cam);requestAnimationFrame(loop);return}
  updCores(dt);updLifts(dt);
  if(state==='menu'||state==='over'){const t=now/12000;cam.position.set(Math.sin(t)*170,95,Math.cos(t)*170);cam.lookAt(0,0,0);updCivs(dt)}
  else{
    if(state==='play'){timer-=dt;timeline(dt)}
    readPlayer();for(const f of[F.h,F.v])if(f.ai)runAI(f,dt);
    updFighter(F.h,dt);updFighter(F.v,dt);updCivs(dt);separateBodies();
    const p=player.g.position;
    /* over-the-shoulder camera (PUBG / GTA): pivot at shoulder height, offset to the right shoulder, looks ahead */
    // GTA-style follow: when the player is running and hasn't touched the camera for a moment, it drifts in behind them
    {const sp=Math.hypot(player.vx||0,player.vz||0),idle=(performance.now()-(look.last||0))/1000;
     if(state==='play'&&!player.ride&&look.id===null&&idle>.9&&sp>3&&player.onGround){const want=player.face+Math.PI;let d=((want-yaw+Math.PI*3)%(Math.PI*2))-Math.PI;
       if(Math.abs(d)<1.35)yaw+=d*Math.min(1,dt*1.1*Math.min(1,sp/8));pitch+=(.2-pitch)*Math.min(1,dt*.8)}}
    const sh=player.team==='v'?2.0:1.75,head=new T.Vector3(p.x,p.y+sh,p.z),right=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
    if(pivY===null||!player.onGround||player.ride||Math.abs(head.y-pivY)>2)pivY=head.y;else pivY+=(head.y-pivY)*Math.min(1,dt*12);head.y=pivY;
    const ck=player.ride?player.ride.k:cores.find(k=>k.lift&&inCar(k,p));
    // inside the lift car the cabin itself is the camera's limit (floors and doors sliding past must not tug the camera)
    let side=ck?.65:Math.max(0,Math.min(.65,camSeg(head,right,1.1,.2)-.4));
    head.y+=.15;const pivot=head.clone().addScaledVector(right,side),D=3.1;
    const dir=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    const tgt=ck?D:Math.max(.3,Math.min(D,camSeg(pivot,dir,D+.4,.22)-.12));
    camD=tgt<camD||state!=='play'?tgt:Math.min(tgt,camD+dt*5);
    const want=pivot.clone().addScaledVector(dir,camD);
    if(ck){const[lx,lz]=liftLocal(ck,want);want.x=ck.cx+ck.s*clamp(lx,-2.1,2.1);want.z=ck.cz+ck.s*clamp(lz,-11.1,-7.5);want.y=clamp(want.y,ck.carY+.5,ck.carY+2.7)}
    cam.position.copy(want);
    if(shakeA>0){cam.position.x+=rnd(-1,1)*shakeA*.15;cam.position.y+=rnd(-1,1)*shakeA*.15;shakeA=Math.max(0,shakeA-dt*2)}
    cam.lookAt(pivot.x-dir.x*30,pivot.y-dir.y*30,pivot.z-dir.z*30);
    // HUD
    W('hpH',F.h.hp);W('hpV',F.v.hp);W('gH',F.h.gauge);W('gV',F.v.gauge);
    $('gbH').classList.toggle('frz',F.h.freezeT>0);
    $('timer').textContent=Math.ceil(timer);$('phase').textContent=phaseName();$('rnd').textContent=`第${round}回合　${wins.h} : ${wins.v}`;
    $('civ').textContent=`市民 ${civs.filter(c=>ALIVE.has(c.st)||c.st==='hurt').length}・逃離 ${fled}・死亡 ${casualties}`;
    $('bUlt').classList.toggle('ready',player.gauge>=100);
    /* 通用情境鍵 HUD：常駐固定位置；不可用＝淡化（.ctxOff），疏散/威脅/處決冷卻中＝半透明（.ctxCd） */
    const cb=$('bCtx'),cp=ctxPick(player),la=cp.a==='lift'?cp.la:null,car=la&&la.mode==='car'?la:null;
    if(cb.textContent!==cp.t)cb.textContent=cp.t;
    {const off=!cp.a||!!player.chan||!!player.ride,cd=!off&&cp.a==='spec'&&player.specCd>0;cb.classList.toggle('ctxOff',off);cb.classList.toggle('ctxCd',cd)}
    const lp=$('liftP');if(lp){const show=!!car&&car.k.lift.st!=='moving'&&!player.ride;lp.hidden=!show;if(show)for(const b of lp.children){const y=+b.dataset.y;b.classList.toggle('cur',Math.abs(y-player.g.position.y)<.8)}}
    const ch=player.chan||foe(player).chan;$('chan').hidden=!ch;
    if(player.ride){$('chan').hidden=false;const L=player.ride.k.lift;$('chanT').textContent=L.st==='moving'?'電梯運行中 → '+flName(L.dest??L.lv):'電梯門關閉中';$('chanB').style.width=(L.st==='moving'?L.t/LIFT_RIDE*100:0)+'%'}
    if(ch){const who=player.chan?'':`${foe(player).name} `;$('chanT').textContent=who+(ch.kind==='cube'?'啟動魔方中':ch.kind==='event'?'救災中':'加固危樓中');$('chanB').style.width=(ch.t/ch.dur*100)+'%'}
    drawRadar();
  }
  for(const b of blds){
    if((b.dead||b.frame)&&b.m.scale.y>b.ts){b.m.scale.y=Math.max(b.ts,b.m.scale.y-dt*.8);b.m.position.y=b.h*b.m.scale.y/2}
    b.col.y1=top(b);b.col.off=b.dead;
    if(b.flash>0){b.flash-=dt;b.mat.emissive.set(b.flash>0?0x552200:0)}
  }
  for(const l of lamps)l.g.visible=Math.hypot(l.g.position.x-cam.position.x,l.g.position.z-cam.position.z)>2.5;
  updFx(dt);
  Art.update(now);$('artFps').hidden=state==='menu'||state==='over';renderer.render(scene,cam);if(!window.urbanFirstFrame){window.urbanFirstFrame=true;document.getElementById('go').disabled=false;document.getElementById('go').textContent='開始戰鬥';document.getElementById('loadStatus').textContent='';}requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ===================== DMG：建築漸進受擊破損（純視覺；不改任何 hp / 傷害 / 倒塌時機與規則） =====================
   來源：_destruction_pkg（GPT 漸進破壞素材包）的作法＋預切碎塊（wall/slab/cladding/glass.glb 擷取 23 塊，tools_dmg/pack_frags.py 產生下方 DMG_FRAGS）。
   - 依實際命中點（hitBld/hitCol 的 px,pz,py；無 py 時用最近戰鬥者高度）在命中牆面建立「傷點 spot」，同點連打升級：
       L1 點狀凹痕＋分岔裂紋＋砂粒(短脆音) → L2 外層剝落/粗骨材＋大面積裂紋網＋碎塊 → L3+ 露出鋼筋＋大塊噴出＋揚塵；窗戶/玻璃帷幕改為蛛網裂→破洞。
     貼花貼在命中的碰撞面、與法向對齊、外推 3 cm（polygonOffset），跟著傾倒中的建築一起動；倒塌/清除時一併移除。
   - 碎塊（預切件）依撞擊方向飛散、重力、簡化反彈後休眠（不擋人、無碰撞體、落點用 groundAt 不穿過仍完整的樓板）；活動大塊上限 24，其餘改粒子。
   - 玻璃（kind 'glass'）照原判定破掉時：框內殘留鋸齒碎玻璃、地上碎玻璃、預切玻璃片順入射方向飛出。樓板格破洞時樓板碎塊落下。
   - 連續崩塌視覺：startFall 傾倒期間/一般建築 collapse 縮小期間/核心大樓 ruinCore 時，依序由上而下掉外皮、窗框玻璃、各樓層揚塵（倒塌時機不變，最後仍是原瓦礫）。
   - 音效：WebAudio 程式合成（依 _destruction_pkg/tools/foley.py 參數，免內嵌檔案），首次玩家輸入解鎖，距離衰減，同類短時間只播少數。
   - 近處才震動鏡頭；遠處（> 42 m）只留貼花不噴大塊。所有新網格不投射陰影。全部共 7 個 InstancedMesh（≤ +7 draw calls）。
   - 跨回合保留（startRound 不清），新對局 buildCity 才清空。連線：房主 snapshot().dm 帶最近 5 s（最多 40 筆）的傷點事件，客機依序號補畫。
   只用包裝函式掛勾：hitCol / hitBld / pillarHit / breakCol / startFall / collapse / impact / ruinCore / buildCity / updFx。 */
const DMG_FRAGS={meta:{"chunk": [84, 72, 72, 72, 60, 72, 72, 36, 72, 84], "flake": [72, 48, 72, 48, 36], "shard": [60, 48, 72, 48, 84, 48, 36, 48]},b64:"EP38KbsU18YRDNv+AMCIB7sUpBg+zrsUqsSx+bsUpyCU1UXrpyCU1UXrqsSx+bsUMNOp/UXr18YRDNv+qsSx+bsUAMCIB7sUMNOp/UXrqsSx+bsU18YRDNv+18YRDNv+2c6KCkXrMNOp/UXrOzkx8UXrODr587sUpBg+zrsUpBg+zrsUpyCU1UXrOzkx8UXrAEBCErsUiTQRH7sUEP38KbsUEP38KbsUODr587sUAEBCErsUAMCIB7sUqsSx+bsUEP38KbsUpBg+zrsUODr587sUEP38KbsUEP38KbsUqsSx+bsUpBg+zrsUEP38KbsUiTQRH7sUdQ7CMbsUyxp3LEXr2c6KCkXrEP38KbsU2c6KCkXr18YRDNv+EP38KbsUEP38KbsUdQ7CMbsUyxp3LEXrAEBCErsUODr587sU5T2nCUXrODr587sUOzkx8UXr5T2nCUXrMNOp/UXr2c6KCkXr1yEBKUXr1yEBKUXrpyCU1UXrMNOp/UXr1yEBKUXr2c6KCkXryxp3LEXr1yEBKUXrOzkx8UXrpyCU1UXr1yEBKUXr5T2nCUXrOzkx8UXrdQ7CMbsUiTQRH7sU1yEBKUXryxp3LEXrdQ7CMbsU1yEBKUXr1yEBKUXriTQRH7sUAEBCErsUAEBCErsU5T2nCUXr1yEBKUXrAEBt9n0bGglkwH0bvxJV4YPkvxJV4YPkOTJQAIPkAEBt9n0bAEBt9n0bpTBNFn0b+sgDP30b+sgDP30bGglkwH0bAEBt9n0b+sgDP30bfO1M0H0bGglkwH0b+sgDP30bpTBNFn0blc+cP30bUcHaFn0bfO1M0H0b+sgDP30bAEBt9n0bOTJQAIPkOS2yCoPkOS2yCoPkpTBNFn0bAEBt9n0blc+cP30bpTBNFn0bOS2yCoPkOS2yCoPk5ssdNIPklc+cP30bIsLDD4PkfO1M0H0bUcHaFn0bIsLDD4PkUcHaFn0bAMAqE4PkIsLDD4PkvxJV4YPkGglkwH0bGglkwH0bfO1M0H0bIsLDD4PkOTJQAIPkvxJV4YPkMcaaM4PkMcaaM4PkOS2yCoPkOTJQAIPkMcaaM4PkIsLDD4PkAMAqE4Pk5ssdNIPkOS2yCoPkMcaaM4PkvxJV4YPkIsLDD4PkMcaaM4PkUcHaFn0b+sgDP30bMcaaM4PkAMAqE4PkUcHaFn0bMcaaM4PkMcaaM4Pk+sgDP30blc+cP30blc+cP30b5ssdNIPkMcaaM4PkNtTyPSjj2TT4+9gcAEAtBijjAMBtONgc2TT4+9gcNtTyPSjjMBc5w9gc+sUS39gcp9WM1bT/EhUOwo8PMBc5w9gcp9WM1bT/osVx39gc2TT4+9gcAMBtONgcosVx39gcoxxcx9gc2TT4+9gcosVx39gc+sUS39gcMBc5w9gcMBc5w9gcoxxcx9gcosVx39gc6ifb0SjjNtTyPSjjAEAtBijjWtrc3CjjNtTyPSjj6ifb0Sjj6ifb0SjjvyBozCjjWtrc3Cjj6ifb0Sjjoxxcx9gcMBc5w9gc6ifb0SjjMBc5w9gcEhUOwo8PEhUOwo8PvyBozCjj6ifb0SjjAEAtBijj2TT4+9gc6ifb0Sjj2TT4+9gcoxxcx9gc6ifb0SjjWtrc3CjjvyBozCjj9NR72eny9NR72enyvyBozCjjEhUOwo8PEhUOwo8Pp9WM1bT/9NR72enyAMBtONgcNtTyPSjj9NR72eny9NR72enyNtTyPSjjWtrc3Cjj9NR72enyosVx39gcAMBtONgc9NR72enyp9WM1bT/+sUS39gc+sUS39gcosVx39gc9NR72enyYhG1NAD3Bg/+P0QgAED7F0QgAMDLN0QgAMDwKkTyAMCP5kQgy/UCwKAVJ/wCwEQgJeYCwEQga+tEKrzfqOZqH7zfXd3PKLzfa+tEKrzfYhG1NAD39TjxB0Qg9TjxB0QgqOZqH7zfa+tEKrzf9TjxB0QgYhG1NAD3AED7F0QgXvuy0fAFqOZqH7zf9TjxB0QgAMDLN0QgAMCP5kQg9TjxB0Qg9TjxB0QgBg/+P0QgAMDLN0QgAED7F0QgBg/+P0Qg9TjxB0Qg9TjxB0QgAMCP5kQgJeYCwEQgJeYCwEQgJ/wCwEQg9TjxB0QgXvuy0fAF9TjxB0Qgy/UCwKAVy/UCwKAV9TjxB0QgJ/wCwEQgAMDLN0QgBg/+P0QgXd3PKLzfXd3PKLzfAMDwKkTyAMDLN0QgXd3PKLzfYhG1NAD3a+tEKrzfBg/+P0QgYhG1NAD3Xd3PKLzfJeYCwEQgAMCP5kQgXd3PKLzfXd3PKLzfqOZqH7zfXvuy0fAFXd3PKLzfAMCP5kQgAMDwKkTyXd3PKLzfy/UCwKAVJeYCwEQgXvuy0fAFy/UCwKAVXd3PKLzfXy0GMu7esSnCwu7eAMAtCu7eAMAtCu7eyBs+Pe7eXy0GMu7eAEDJ3+7esSnCwu7eXy0GMu7eAhBuChIhyBs+Pe7eAMAtCu7eAMAtCu7e9dGAAdP6AhBuChIhAhBuChIh9dGAAdP6Cww6CBIhCww6CBIh9dGAAdP6lS8Xw78BlS8Xw78B/D7O0kwWGjr35BIhGjr35BIhCww6CBIhlS8Xw78BAMAtCu7esSnCwu7elS8Xw78BlS8Xw78B9dGAAdP6AMAtCu7elS8Xw78BsSnCwu7eAEDJ3+7eAEDJ3+7e/D7O0kwWlS8Xw78BAEDJ3+7eXy0GMu7eSzdg8RIhSzdg8RIh/D7O0kwWAEDJ3+7eGjr35BIh/D7O0kwWSzdg8RIhSzdg8RIhCww6CBIhGjr35BIhSzdg8RIhAhBuChIhCww6CBIhSzdg8RIhXy0GMu7eyBs+Pe7eyBs+Pe7eAhBuChIhSzdg8RIh3vQAwAvkbtvZwRn0bttbxAvk8iFQyjP4DAFEwQvkbSN0zgvkbtsAQAvkbttlLvUbmdv1Pwvkmdv1PwvkbttlLvUbhAKRJPUbkiQP8Avkmdv1PwvkfCGpAvUbfCGpAvUbmdv1PwvkhAKRJPUbbtsAQAvkbttbxAvkbtvZwRn0btv9zPUbbttlLvUbbtvZwRn0btvZwRn0bttlLvUbbtsAQAvk5h8X1PUbbttlLvUbbtv9zPUbhAKRJPUbbttlLvUb5h8X1PUb5h8X1PUbfCGpAvUbhAKRJPUb3vQAwAvkbttbxAvkbtsAQAvkkiQP8AvkbSN0zgvk3vQAwAvk3vQAwAvkmdv1PwvkkiQP8AvkbtsAQAvkmdv1Pwvk3vQAwAvkbSN0zgvkDAFEwQvk3vQAwAvk8iFQyjP4bSN0zgvkkiQP8AvkkiQP8AvkfCGpAvUb8iFQyjP4fCGpAvUb5h8X1PUb8iFQyjP4btv9zPUbbtvZwRn08iFQyjP48iFQyjP45h8X1PUbbtv9zPUb8iFQyjP43vQAwAvkDAFEwQvkbtvZwRn03vQAwAvk8iFQyjP4ruWqLTshjf6wJ8Xezcg0Jzshzcg0Jzshjf6wJ8XeAMCyGcXeL+mY1MXezcg0JzshAMCyGcXeYftW0jshzcg0JzshL+mY1MXeVxFL2sXe1DDWAMXecSoE2Tsh/z92AQoEpT2F8DshcSoE2TshcSoE2Tsh1DDWAMXe/z92AQoEYftW0jshL+mY1MXecSoE2TshcSoE2TshL+mY1MXeVxFL2sXeruWqLTshzcg0JzshwxpdFDshwxpdFDshzcg0JzshYftW0jshYftW0jshcSoE2TshwxpdFDshwxpdFDshcSoE2TshpT2F8DshwxpdFDshpT2F8Dsh/z92AQoE/z92AQoEqDrdB6gCwxpdFDshAMCyGcXejf6wJ8XerR/mF8XerR/mF8XeL+mY1MXeAMCyGcXeVxFL2sXeL+mY1MXerR/mF8XerR/mF8Xe1DDWAMXeVxFL2sXerR/mF8Xejf6wJ8XeruWqLTshruWqLTshwxpdFDshrR/mF8XerR/mF8XewxpdFDshqDrdB6gC/z92AQoE1DDWAMXerR/mF8XerR/mF8XeqDrdB6gC/z92AQoEAED149QbdtD149Qbwyv14yzkwyv14yzkdtD149QbAMD14yzkHuFFFyzkwyv14yzkAMD14yzkvgILHCzkwyv14yzkHuFFFyzkAED149Qbwyv14yzkwxf5GtQbwxf5GtQbwyv14yzkvgILHCzkAMD14yzkdtD149QbWvBhFdQbWvBhFdQbHuFFFyzkAMD14yzkWvBhFdQbdtD149QbAED149QbAED149Qbwxf5GtQbWvBhFdQbvgILHCzkHuFFFyzkWvBhFdQbWvBhFdQbwxf5GtQbvgILHCzkQTFW9EPPXDOm7CrSWiWm7KLEBCSm7NvDlu2m7CPawhFaE67LwhFaE67Llu2m7CPauu1aE27aAMCm7CU8Bi+m7CU8SMBaEyU8SMBaEyU8Bi+m7CU8DjNaEyU8SMBaEyU8lu2m7CPaAMCm7CU8uu1aE27alu2m7CPaSMBaEyU8AEBaE/b4DjNaEyU8gj6m7MbrDjNaEyU8Bi+m7CU8gj6m7MbrVzVaE3jgSMBaEyU8DjNaEyU8VzVaE3jgDjNaEyU8AEBaE/b4VzVaE3jgwhFaE67Luu1aE27auu1aE27aSMBaEyU8VzVaE3jgAEBaE/b4gj6m7MbrXDOm7CrSXDOm7CrSVzVaE3jgAEBaE/b4XDOm7CrSQTFW9EPPVzVaE3jgBCSm7NvDwhFaE67LWiWm7KLEwhFaE67LVzVaE3jgWiWm7KLEVzVaE3jgQTFW9EPPWiWm7KLEAMCm7CU8lu2m7CPaWiWm7KLEWiWm7KLEBi+m7CU8AMCm7CU8WiWm7KLElu2m7CPaBCSm7NvDWiWm7KLEgj6m7MbrBi+m7CU8WiWm7KLEXDOm7CrSgj6m7MbrAs2/2Rk33fO/2QBA9NnZ91M1qzq/2Uwi3fO/2QBA+si/2QDA+si/2QDAAs2/2Rk3VcW/2arB+si/2QDAeTi/2ZXGqzq/2Uwi+si/2QDA3fO/2QBAAs2/2Rk3VcW/2arBAs2/2Rk39NnZ91M19NnZ91M1gtGQ9U7DVcW/2arB9NnZ91M1cetBJscMGOdBJkvKGOdBJkvKgtGQ9U7D9NnZ91M1GOdBJkvKcetBJscMUOlBJkrJcetBJscM4itBJsDxUOlBJkrJUOlBJkrJ4itBJsDxvS9BJnLNiTkm9nMO3fO/2QBAqzq/2UwicetBJscM9NnZ91M1iTkm9nMOiTkm9nMO4itBJsDxcetBJscMiTkm9nMO9NnZ91M13fO/2QBAqzq/2UwieTi/2ZXGiTkm9nMOeTi/2ZXGUjfoENXLiTkm9nMOiTkm9nMOUjfoENXLvS9BJnLNvS9BJnLN4itBJsDxiTkm9nMOeTi/2ZXG+si/2QDAvNGN9TPDvS9BJnLNUjfoENXLvNGN9TPDvNGN9TPDUjfoENXLeTi/2ZXGvNGN9TPDUOlBJkrJvS9BJnLNvNGN9TPD+si/2QDAVcW/2arBVcW/2arBgtGQ9U7DvNGN9TPDvNGN9TPDgtGQ9U7DGOdBJkvKGOdBJkvKUOlBJkrJvNGN9TPDbjhi2c4Dbjhi2TL8AED4BzL8AED4BzL8AED4B84Dbjhi2c4DAMBi2TL8bjhi2TL8bjhi2c4Dbjhi2c4DAMBi2c4DAMBi2TL8hAieJs4D4yrcJc4D4yrcJTL84yrcJTL8hAieJjL8hAieJs4DhAieJjL8asC33DL8asC33M4DhAieJs4DhAieJjL8asC33M4DAMBi2TL8AMBi2c4DasC33M4DasC33M4DasC33DL8AMBi2TL8cDyUG84Dbjhi2c4DAED4B84DcDyUG84D4yrcJc4DhAieJs4DhAieJs4DasC33M4DcDyUG84DAMBi2c4Dbjhi2c4DcDyUG84DcDyUG84DasC33M4DAMBi2c4DAED4BzL8bjhi2TL8cDyUGzL8cDyUGzL8bjhi2TL8AMBi2TL8AMBi2TL8asC33DL8cDyUGzL8cDyUGzL8asC33DL8hAieJjL8hAieJjL84yrcJTL8cDyUGzL8cDyUGzL8AED4B84DAED4BzL8cDyUGzL8cDyUG84DAED4B84DcDyUGzL84yrcJTL84yrcJc4D4yrcJc4DcDyUG84DcDyUGzL8AEC77wT6wy3/zAT6NtEBMwT6NtEBMwT6acY+/gT6AMAKEQT6wy3/zAT6acY+/gT6NtEBMwT6AEC77/wFwy3/zAT6AEC77wT6AEC77/wFwy3/zPwFwy3/zAT6AEC77wT6NtEBMwT6AEC77/wFAEC77/wFNtEBMwT6NtEBM/wFacY+/vwFacY+/gT6wy3/zAT6wy3/zAT6wy3/zPwFacY+/vwFwy3/zPwFAEC77/wFAMAKEfwFAMAKEfwFAEC77/wFNtEBM/wFAMAKEfwFacY+/vwFwy3/zPwFAMAKEfwFNtEBMwT6AMAKEQT6NtEBM/wFNtEBMwT6AMAKEfwFAMAKEQT6acY+/gT6AMAKEfwFacY+/gT6acY+/vwFAMAKEfwFBTvzPcEHY/9ZwD/4BTvzPT/4Y/9ZwMEHY/9ZwD/4BTvzPcEHBTvzPT/4Y/9ZwD/4+8Tx+T/4ef0AwD/4Ud3Syj/4+8Tx+T/4+8Tx+T/41TgAQD/4BTvzPT/4+8Tx+T/4Y/9ZwD/4ef0AwD/4m8cgKD/41TgAQD/4+8Tx+T/4+8Tx+cEHm8cgKMEH+8Tx+T/4+8Tx+T/4m8cgKMEHm8cgKD/4ef0AwD/4Y/9ZwD/4ef0AwMEHef0AwMEHY/9ZwD/4Y/9ZwMEH1TgAQMEH1TgAQD/4m8cgKD/4m8cgKD/4m8cgKMEH1TgAQMEHBTvzPT/41TgAQD/41TgAQMEH1TgAQMEHBTvzPcEHBTvzPT/4Y/9ZwMEHBTvzPcEHUd3SysEHUd3SysEHef0AwMEHY/9ZwMEHUd3SysEHm8cgKMEH+8Tx+cEHUd3SysEH1TgAQMEHm8cgKMEHBTvzPcEH1TgAQMEHUd3SysEHUd3SysEH+8Tx+T/4Ud3Syj/4+8Tx+cEH+8Tx+T/4Ud3SysEHUd3SysEHUd3Syj/4ef0AwD/4ef0AwD/4ef0AwMEHUd3SysEHAECE7Yz6AECyF4z6AECyF3QFAECyF3QFAECE7XQFAECE7Yz6AcCyF3QFAECyF4z6AcCyF4z6AcCyF3QFAECyF3QFAECyF4z6AcCyF4z6YND4/Iz6AcCyF3QFYND4/Iz6YND4/HQFAcCyF3QF0y9O6Iz6AECyF4z6AECE7Yz6AcCyF4z6AECyF4z60y9O6Iz60y9O6Iz6YND4/Iz6AcCyF4z6AECE7XQFAECyF3QF0y9O6HQFAECyF3QFAcCyF3QF0y9O6HQF0y9O6HQFAcCyF3QFYND4/HQFAECE7Yz6AECE7XQF0y9O6HQF0y9O6HQF0y9O6Iz6AECE7Yz60y9O6HQFYND4/HQFYND4/Iz6YND4/Iz60y9O6Iz60y9O6HQFL/Dlytn1XdEbNdn1AECI9dn1AMCg39n1XdEbNdn1L/Dlytn1AECI9dn1AECI9ScKL/Dlytn1L/Dlytn1AECI9ScKL/DlyicKAECI9dn1XdEbNdn1XdEbNScKXdEbNScKAECI9ScKAECI9dn1AMCg39n1L/Dlytn1AMCg3ycKAMCg3ycKL/Dlytn1L/DlyicKAMCg3ycKXdEbNdn1AMCg39n1AMCg3ycKXdEbNScKXdEbNdn1L/DlyicKAECI9ScKAMCg3ycKAECI9ScKXdEbNScKAMCg3ycKb+OLDDQBrwsAQMz+b+OLDMz+rwsAQDQBrwsAQMz+b+OLDDQBkRwAQMz+kRwAwMz+gQpnwMz+gQpnwMz+kfu308z+b+OLDMz+b+OLDMz+rwsAQMz+gQpnwMz+gQpnwMz+rwsAQMz+kRwAQMz+gQpnwMz+kRwAwDQBgQpnwDQBkRwAwMz+kRwAwDQBgQpnwMz+kfu308z+gQpnwMz+kfu30zQBkfu30zQBgQpnwMz+gQpnwDQBb+OLDMz+kfu308z+kfu30zQBkfu30zQBb+OLDDQBb+OLDMz+rwsAQDQBb+OLDDQBkRwAQDQBgQpnwDQBkRwAwDQBkRwAQDQBkRwAQDQBkfu30zQBgQpnwDQBb+OLDDQBkfu30zQBkRwAQDQBkRwAQMz+rwsAQMz+kRwAQDQBkRwAQDQBrwsAQMz+rwsAQDQBkRwAQDQBkRwAwMz+kRwAQMz+kRwAQDQBkRwAwDQBkRwAwMz+lR99P3r+uAgAQHr+uAgAQIYBuAgAQIYBlR99P4YBlR99P3r+lR99P3r+lR8AwHr+EwjGwnr+a+APEHr+uAgAQHr+EwjGwnr+EwjGwnr+uAgAQHr+lR99P3r+lR8AwIYBlR8AwHr+lR99P3r+lR99P3r+lR99P4YBlR8AwIYBlR8AwIYBEwjGwnr+lR8AwHr+EwjGwoYBEwjGwnr+lR8AwIYBlR99P4YBuAgAQIYBa+APEIYBEwjGwoYBlR8AwIYBa+APEIYBa+APEIYBlR8AwIYBlR99P4YBa+APEHr+EwjGwnr+a+APEIYBa+APEIYBEwjGwnr+EwjGwoYBa+APEIYBuAgAQHr+a+APEHr+a+APEIYBuAgAQIYBuAgAQHr+AEBQDwT+WycrLwT+AEBQD/wBAEBQD/wBWycrLwT+WycrL/wBAEBQDwT+eQvV0AT+ls17FAT+ls17FAT+VMAH4gT+AcAN7AT+eQvV0AT+f8cG1QT+ls17FAT+ls17FAT+WycrLwT+AEBQDwT+f8cG1QT+VMAH4gT+ls17FAT+ls17FAT+AcAN7PwBls17FPwBAcAN7AT+AcAN7PwBls17FAT+WycrL/wBWycrLwT+ls17FAT+ls17FAT+ls17FPwBWycrL/wBeQvV0PwBf8cG1QT+eQvV0AT+f8cG1fwBf8cG1QT+eQvV0PwBeQvV0PwBeQvV0AT+AEBQDwT+AEBQDwT+AEBQD/wBeQvV0PwBVMAH4vwBAEBQD/wBWycrL/wBf8cG1fwBeQvV0PwBVMAH4vwBWycrL/wBls17FPwBVMAH4vwBls17FPwBAcAN7PwBVMAH4vwBVMAH4vwBeQvV0PwBAEBQD/wBVMAH4vwBVMAH4gT+f8cG1QT+VMAH4vwBf8cG1QT+f8cG1fwBAcAN7AT+VMAH4gT+VMAH4vwBVMAH4vwBAcAN7PwBAcAN7AT+AEB9K6j9ZCvr4aj9PxBcO6j9PxBcO6j9udykxKj9AMC+6aj9ZCvr4aj9udykxKj9PxBcO6j9AMC+6VgCPxBcO6j9AMC+6aj9PxBcO1gCPxBcO6j9AMC+6VgCAEB9K1gCZCvr4aj9AEB9K6j9AEB9K1gCZCvr4VgCZCvr4aj9AEB9K6j9PxBcO6j9AEB9K1gCAEB9K1gCPxBcO6j9PxBcO1gCPxBcO1gCAMC+6VgCudykxFgCudykxFgCAEB9K1gCPxBcO1gCZCvr4VgCAEB9K1gCudykxFgCudykxFgCudykxKj9ZCvr4aj9ZCvr4aj9ZCvr4VgCudykxFgCAMC+6aj9udykxKj9udykxFgCudykxFgCAMC+6VgCAMC+6aj9jCYxL7b99tmHFLb9jCYxL0oCjCYxL0oC9tmHFLb99tmHFEoCMy6T3rb9AEDcALb9My6T3koCMy6T3koCAEDcALb9AEDcAEoCbu/P0Lb9My6T3rb9My6T3koCMy6T3koCbu/P0EoCbu/P0Lb9AMBl/UoC9tmHFLb9AMBl/bb99tmHFEoC9tmHFLb9AMBl/UoCAMBl/bb9bu/P0Lb9AMBl/UoCbu/P0Lb9bu/P0EoCAMBl/UoC+DajI0oCjCYxL0oC9tmHFEoC9tmHFEoCAMBl/UoC+DajI0oC+DajI0oCMy6T3koCAEDcAEoCUzIzLUoCjCYxL0oC+DajI0oCbu/P0EoCMy6T3koC+DajI0oC+DajI0oCAMBl/UoCbu/P0EoCAEDcAEoCAEDcALb9+DajI0oCAEDcALb9+DajI7b9+DajI0oCUzIzLbb9bu/P0Lb9AMBl/bb9AMBl/bb99tmHFLb9UzIzLbb9UzIzLbb9My6T3rb9bu/P0Lb9UzIzLbb99tmHFLb9jCYxL7b9UzIzLbb9AEDcALb9My6T3rb9UzIzLbb9+DajI7b9AEDcALb9UzIzLbb9jCYxL0oCUzIzLUoCjCYxL7b9jCYxL0oCUzIzLbb9UzIzLUoC+DajI0oCUzIzLbb9UzIzLbb9+DajI0oC+DajI7b9ZBEAwAD+zhkAQAD+FB+86AD+7OB4/AD+gPI2OwD+ZBEAwAD+ZBEAwAD+gPI2OwD+zhkAQAD+7OB4/AD+ZBEAwAD+7OB4/AAC7OB4/AACZBEAwAD+ZBEAwAACFB+86AD+zhkAQAD+FB+86AACzhkAQAD+zhkAQAACFB+86AACFB+86AACZBEAwAD+FB+86AD+ZBEAwAACZBEAwAD+FB+86AACgPI2OwAC7OB4/AACZBEAwAACZBEAwAACFB+86AACgPI2OwACgPI2OwACFB+86AACzhkAQAACzhkAQAD+gPI2OwD+gPI2OwACgPI2OwACzhkAQAACzhkAQAD+gPI2OwACgPI2OwD+7OB4/AD+7OB4/AD+7OB4/AACgPI2OwACAEBnMx39BSGZzB39AMDX3R39AMAmLh39AEBnMx39AMDX3R39AEBnM+MCBSGZzB39AEBnMx39AEBnM+MCBSGZzOMCBSGZzB39AEBnM+MCAEBnMx39AMAmLh39AMAmLh39AMAmLuMCAEBnM+MCAMDX3eMCAMDX3R39BSGZzB39BSGZzB39BSGZzOMCAMDX3eMCBSGZzOMCAEBnM+MCAMDX3eMCAMDX3eMCAEBnM+MCAMAmLuMCAMAmLh39AMDX3R39AMDX3eMCAMDX3eMCAMAmLuMCAMAmLh39f/wAwEn9YNqsL7cCYNqsL0n9f/wAwLcCYNqsL7cCf/wAwEn9dSN+xkn90iQAQEn9oCUIykn9YNqsL0n90iQAQEn9dSN+xkn9dSN+xkn9f/wAwEn9YNqsL0n9f/wAwLcCf/wAwEn9dSN+xkn9dSN+xkn9dSN+xrcCf/wAwLcC0iQAQLcC0iQAQEn9YNqsL0n9YNqsL0n9YNqsL7cC0iQAQLcCoCUIyrcCYNqsL7cCf/wAwLcCf/wAwLcCdSN+xrcCoCUIyrcCoCUIyrcC0iQAQLcCYNqsL7cCoCUIyrcCdSN+xkn9oCUIykn9dSN+xrcCdSN+xkn9oCUIyrcCoCUIykn90iQAQEn9oCUIyrcC0iQAQEn90iQAQLcCoCUIyrcC"};
const DMG=(()=>{
 const CAP_ALL=200,CAP_OWN=24,CAP_PANE=60,CAP_ACT=24,CAP_SLEEP=140,CAP_GACT=24,CAP_GSLEEP=90,CAP_CHIP=200,CAP_CHIP_OWN=24,CAP_FLY=110,CAP_DUST=64,CAP_BAR=260,NEAR=42,OFF=.03;
 let rs=(Date.now()^0x5bd1e995)>>>0;const R=()=>{rs=(rs+0x6D2B79F5)>>>0;let t=rs;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}; // own PRNG: never touches Math.random (seeded city/rounds)
 const rr=(a,b)=>a+(b-a)*R(),V=T.Vector3,UP=new V(0,1,0),r2=v=>Math.round(v*100)/100,grey=v=>[v,v*.97,v*.92];
 /* ---------- canvas atlas (4x4 cells of 256 px) ----------
    0-2 concrete crater, 3-4 heavy crater + rebar, 5-6 glass spiderweb, 7-8 glass hole, 9 pane remnant, 10 floor glass,
    11-12 crack network, 13 ground crumbs, 14 crack network (long), 15 scorched blast crater */
 const CS=256,cv=document.createElement('canvas');cv.width=cv.height=CS*4;const g=cv.getContext('2d');
 const cellDraw=(i,fn)=>{const x=(i%4)*CS,y=Math.floor(i/4)*CS;g.save();g.beginPath();g.rect(x+6,y+6,CS-12,CS-12);g.clip();g.translate(x+CS/2,y+CS/2);fn();g.restore()};
 const jag=(r0,r1,n)=>{const p=[];for(let i=0;i<n;i++){const a=(i+rr(-.35,.35))/n*Math.PI*2,r=rr(r0,r1);p.push([Math.cos(a)*r,Math.sin(a)*r])}return p};
 const poly=p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
 function crackPath(x,y,a,len,depth,out){const n=Math.max(3,len/8|0),pts=[[x,y]];
  for(let i=0;i<n;i++){a+=rr(-.5,.5);x+=Math.cos(a)*len/n;y+=Math.sin(a)*len/n;pts.push([x,y]);if(depth>0&&R()<.2)crackPath(x,y,a+rr(-1.1,1.1),len*(1-i/n)*rr(.3,.65),depth-1,out)}
  out.push(pts);return out}
 function strokeCracks(paths,w,dark,light){g.lineCap='round';g.lineJoin='round';
  for(const pass of[0,1])for(const p of paths)for(let i=1;i<p.length;i++){const k=1-i/p.length;g.lineWidth=(pass?w:w+1.2)*(.35+k*.85);
   g.strokeStyle=pass?dark:light;g.beginPath();g.moveTo(p[i-1][0],p[i-1][1]+(pass?0:1.4));g.lineTo(p[i][0],p[i][1]+(pass?0:1.4));g.stroke()}}
 function specks(r,n,cols){for(let i=0;i<n;i++){const a=R()*Math.PI*2,d=Math.sqrt(R())*r;g.fillStyle=cols[(R()*cols.length)|0];g.fillRect(Math.cos(a)*d,Math.sin(a)*d,rr(1,3.2),rr(1,3.2))}}
 function crater(k,heavy,soot){
  let gr=g.createRadialGradient(0,0,18*k,0,0,120);gr.addColorStop(0,soot?'rgba(18,14,12,.85)':'rgba(66,60,54,.36)');gr.addColorStop(soot?.55:.7,soot?'rgba(30,24,20,.35)':'rgba(66,60,54,.12)');gr.addColorStop(1,'rgba(66,60,54,0)');
  g.fillStyle=gr;g.fillRect(-128,-128,256,256);
  const sp=jag(50*k,74*k,24);poly(sp);g.fillStyle=soot?'rgba(92,86,80,.95)':'rgba(170,164,154,.95)';g.fill();         // spalled plaster -> raw concrete
  g.save();poly(sp);g.clip();specks(74*k,320,['rgba(96,90,82,.75)','rgba(214,208,198,.75)','rgba(130,124,116,.7)']);g.restore();
  g.lineWidth=2.2;g.strokeStyle='rgba(52,47,42,.75)';poly(sp);g.stroke();
  const cr=[];const n=heavy?12:8;for(let i=0;i<n;i++){const a=(i+rr(-.3,.3))/n*Math.PI*2;crackPath(Math.cos(a)*46*k,Math.sin(a)*46*k,a,rr(38,118-46*k),heavy?2:1,cr)}
  strokeCracks(cr,heavy?3.2:2.4,'rgba(22,19,17,.95)','rgba(235,230,220,.45)');
  const h=jag(27*k,42*k,18);poly(h);gr=g.createRadialGradient(0,7*k,2,0,0,44*k);gr.addColorStop(0,'#141210');gr.addColorStop(.45,'#3a3531');gr.addColorStop(1,'#6a635b');g.fillStyle=gr;g.fill();
  g.save();poly(h);g.clip();                                                                                           // light from above: upper inner wall in shadow, lower inner wall lit
  const lg=g.createLinearGradient(0,-44*k,0,44*k);lg.addColorStop(0,'rgba(0,0,0,.7)');lg.addColorStop(.45,'rgba(0,0,0,0)');lg.addColorStop(.75,'rgba(200,192,180,0)');lg.addColorStop(1,'rgba(205,198,186,.6)');
  g.fillStyle=lg;g.fillRect(-64,-64,128,128);specks(40*k,180,['rgba(120,112,102,.8)','rgba(40,36,33,.8)','rgba(160,152,140,.7)']);
  for(let i=0;i<16;i++){const c=(70+R()*90)|0;g.fillStyle=`rgba(${c},${c-4},${c-9},.9)`;g.save();g.translate(rr(-30,30)*k,rr(-20,34)*k);poly(jag(2,6*k+2,5));g.fill();g.restore()}
  if(heavy){for(let i=0;i<3;i++){const y=rr(-22,22)*k;g.lineCap='round';g.strokeStyle='#4a2a14';g.lineWidth=4.5;g.beginPath();g.moveTo(-48*k,y);g.quadraticCurveTo(rr(-10,10),y+rr(6,22),48*k,y+rr(-12,12));g.stroke();
   g.strokeStyle='rgba(176,104,60,.9)';g.lineWidth=1.4;g.stroke()}}
  g.restore();
  g.lineWidth=3;g.strokeStyle='rgba(28,25,22,.85)';poly(h);g.stroke();
  g.save();g.translate(0,2.2);g.lineWidth=1.6;g.strokeStyle='rgba(232,226,214,.55)';poly(h);g.stroke();g.restore()}
 function glass(hole,k){
  let gr=g.createRadialGradient(0,0,2,0,0,34*k);gr.addColorStop(0,'rgba(245,250,255,.85)');gr.addColorStop(1,'rgba(245,250,255,0)');g.fillStyle=gr;g.fillRect(-60,-60,120,120);
  const n=(rr(12,17))|0,rays=[];for(let i=0;i<n;i++){const a=(i+rr(-.3,.3))/n*Math.PI*2,L=rr(70,122),p=[[0,0]];let x=0,y=0,b=a;for(let s=1;s<=6;s++){b+=rr(-.08,.08);x+=Math.cos(b)*L/6;y+=Math.sin(b)*L/6;p.push([x,y])}rays.push(p)}
  for(let i=0;i<n;i+=2){const p=rays[i],q=rays[(i+1)%n];g.fillStyle='rgba(205,232,255,.16)';g.beginPath();g.moveTo(0,0);for(const v of p)g.lineTo(v[0],v[1]);for(const v of[...q].reverse())g.lineTo(v[0],v[1]);g.fill()}
  const line=(p,w,c,dy)=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y+dy):g.moveTo(x,y+dy));g.stroke()};
  for(const p of rays){line(p,3.6,'rgba(10,18,28,.72)',.9);line(p,1.4,'rgba(248,252,255,.95)',0)}
  for(const ring of[1,2,3,4])for(let i=0;i<n;i++){if(R()<.22)continue;const a=rays[i][ring],b=rays[(i+1)%n][ring];if(!a||!b)continue;const mx=(a[0]+b[0])/2*rr(.8,.95),my=(a[1]+b[1])/2*rr(.8,.95);
   g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(mx,my,b[0],b[1]);g.lineWidth=2.8;g.strokeStyle='rgba(10,18,28,.55)';g.stroke();g.lineWidth=1.1;g.strokeStyle='rgba(248,252,255,.85)';g.stroke()}
  if(hole){const h=jag(16*k,34*k,13);poly(h);g.fillStyle='rgba(6,9,14,.96)';g.fill();g.lineWidth=2.4;g.strokeStyle='rgba(250,253,255,.95)';g.stroke();
   for(let i=0;i<9;i++){const a=R()*Math.PI*2,d=rr(30,46)*k;g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.rotate(a);g.fillStyle='rgba(8,12,18,.8)';poly([[-3,-2],[9,0],[-3,3]]);g.fill();g.restore()}}}
 function remnant(){g.lineJoin='miter';for(let side=0;side<4;side++){g.save();g.rotate(side*Math.PI/2);let x=-122;
   while(x<122){const w=rr(14,40),d=R()<.25?rr(50,95):rr(10,42),tip=x+rr(.2,.8)*w;g.beginPath();g.moveTo(x,-122);g.lineTo(Math.min(122,x+w),-122);g.lineTo(tip,-122+d);g.closePath();
    g.fillStyle='rgba(176,214,236,.55)';g.fill();g.lineWidth=1.6;g.strokeStyle='rgba(255,255,255,.9)';g.stroke();x+=w}
   g.restore()}}
 function floorGlass(){for(let i=0;i<150;i++){const x=rr(-118,118),y=(R()+R()+R()-1.5)*60;g.save();g.translate(x,y);g.rotate(R()*6.28);const s=rr(3,11);
   poly([[-s,-s*.4],[s*rr(.4,1),-s*.2],[rr(-.3,.3)*s,s*rr(.4,.8)]]);g.fillStyle='rgba(206,236,255,.8)';g.fill();g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.95)';g.stroke();g.restore()}
  for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(rr(-110,110),(R()+R()-1)*50,2,2)}}
 function network(len){let gr=g.createRadialGradient(0,0,4,0,0,110);gr.addColorStop(0,'rgba(60,54,48,.35)');gr.addColorStop(1,'rgba(60,54,48,0)');g.fillStyle=gr;g.fillRect(-128,-128,256,256);
  const cr=[];const n=(rr(5,8))|0;for(let i=0;i<n;i++){const a=(i+rr(-.4,.4))/n*Math.PI*2;crackPath(rr(-8,8),rr(-8,8),a,rr(60,len),3,cr)}strokeCracks(cr,3,'rgba(20,17,15,.95)','rgba(236,231,222,.4)')}
 function crumbs(){const p=jag(60,110,20);poly(p);const gr=g.createRadialGradient(0,0,10,0,0,112);gr.addColorStop(0,'rgba(128,122,112,.75)');gr.addColorStop(1,'rgba(128,122,112,0)');g.fillStyle=gr;g.fill();
  specks(95,420,['rgba(84,79,72,.85)','rgba(196,190,180,.85)','rgba(150,144,134,.85)']);
  for(let i=0;i<26;i++){const a=R()*6.28,d=Math.sqrt(R())*80;g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.fillStyle='rgba(40,36,32,.5)';poly(jag(3,8,6));g.fill();g.translate(-1.5,-1.5);const c=(130+R()*70)|0;g.fillStyle=`rgb(${c},${c-5},${c-12})`;poly(jag(2.5,7,6));g.fill();g.restore()}}
 cellDraw(0,()=>crater(.85,false));cellDraw(1,()=>crater(1,false));cellDraw(2,()=>crater(.75,false));cellDraw(3,()=>crater(1.25,true));cellDraw(4,()=>crater(1.32,true));
 cellDraw(5,()=>glass(false,1));cellDraw(6,()=>glass(false,1.2));cellDraw(7,()=>glass(true,1));cellDraw(8,()=>glass(true,1.35));cellDraw(9,remnant);cellDraw(10,floorGlass);
 cellDraw(11,()=>network(118));cellDraw(12,()=>network(100));cellDraw(13,crumbs);cellDraw(14,()=>network(122));cellDraw(15,()=>crater(1.2,true,true));
 const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 /* ---------- decals: one instanced mesh, cell picked per instance ---------- */
 const CAPI=CAP_ALL+CAP_PANE*3;
 const dGeo=new T.PlaneGeometry(1,1),aCell=new T.InstancedBufferAttribute(new Float32Array(CAPI),1);dGeo.setAttribute('aCell',aCell);
 const dMat=new T.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,roughness:.92,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 dMat.onBeforeCompile=s=>{s.vertexShader='attribute float aCell;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vUv=(vUv*.97+.015)*.25+vec2(mod(aCell,4.)*.25,(3.-floor(aCell/4.+.01))*.25);')};
 dMat.customProgramCacheKey=()=>'dmgDecal';
/* note: setColorAt sizes the colour buffer by .count, so it runs before count=0 */
 const IM=(geo,mat,n,name,ro)=>{const m=new T.InstancedMesh(geo,mat,n);m.setColorAt(0,new T.Color(1,1,1));m.count=0;m.visible=false;m.frustumCulled=false;m.receiveShadow=true;m.castShadow=false;m.name=name;if(ro)m.renderOrder=ro;scene.add(m);return m};
 const dIM=IM(dGeo,dMat,CAPI,'dmgDecals',1);
 /* ---------- pre-cut fragments (one merged geometry per material; each instance shows only its piece) ---------- */
 const FR=(()=>{const raw=atob(DMG_FRAGS.b64),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);const a=new Int16Array(u.buffer);let o=0;const sets={};
  for(const k in DMG_FRAGS.meta)sets[k]=DMG_FRAGS.meta[k].map(n=>{const p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=a[o++]/32767;return p});return sets})();
 function merged(list){let n=0;for(const p of list)n+=p.length/3;const pos=new Float32Array(n*3),pid=new Float32Array(n);let o=0;
  list.forEach((p,i)=>{pos.set(p,o*3);pid.fill(i,o,o+p.length/3);o+=p.length/3});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('pid',new T.BufferAttribute(pid,1));g.computeVertexNormals();return g}
 const selShader=key=>s=>{s.vertexShader='attribute float pid;\nattribute float aPid;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n if(abs(pid-aPid)>.5)transformed=vec3(0.);')};
 const conList=[...FR.chunk,...FR.flake],nChunk=FR.chunk.length,nFlake=FR.flake.length,nShard=FR.shard.length;
 const kGeo=merged(conList),kPid=new T.InstancedBufferAttribute(new Float32Array(CAP_ACT+CAP_SLEEP),1);kGeo.setAttribute('aPid',kPid);
 const kMat=new T.MeshStandardMaterial({color:0x5a554e,roughness:.97,metalness:0,flatShading:true});kMat.onBeforeCompile=selShader();kMat.customProgramCacheKey=()=>'dmgChunk';
 const kIM=IM(kGeo,kMat,CAP_ACT+CAP_SLEEP,'dmgChunks');
 const gGeo=merged(FR.shard),gPid=new T.InstancedBufferAttribute(new Float32Array(CAP_GACT+CAP_GSLEEP),1);gGeo.setAttribute('aPid',gPid);
 const gMat=new T.MeshStandardMaterial({color:0x8fb4c4,roughness:.05,metalness:.6,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false,flatShading:true});gMat.onBeforeCompile=selShader();gMat.customProgramCacheKey=()=>'dmgShard';
 const gIM=IM(gGeo,gMat,CAP_GACT+CAP_GSLEEP,'dmgShards',2);
 /* ---------- grit (small flying + resting crumbs), rebar, dust ---------- */
 const cIM=IM(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x4d4943,roughness:.95,metalness:0}),CAP_CHIP+CAP_FLY,'dmgGrit');
 const bIM=IM(new T.CylinderGeometry(.013,.013,1,5,1),new T.MeshStandardMaterial({color:0x7c4a2c,roughness:.62,metalness:.45}),CAP_BAR,'dmgRebar');
 const pc=document.createElement('canvas');pc.width=pc.height=64;{const q=pc.getContext('2d');for(let i=0;i<7;i++){const x=32+rr(-9,9),y=32+rr(-9,9),r=rr(14,26),gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,64,64)}}
 const uGeo=new T.PlaneGeometry(1,1),aA=new T.InstancedBufferAttribute(new Float32Array(CAP_DUST),1);uGeo.setAttribute('aA',aA);
 const uMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(pc),transparent:true,depthWrite:false,color:0xa39b8f});
 uMat.onBeforeCompile=s=>{s.vertexShader='attribute float aA;\nvarying float vA;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vA=aA;');
  s.fragmentShader='varying float vA;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a*=vA;\n#include <alphatest_fragment>')};
 uMat.customProgramCacheKey=()=>'dmgDust';
 const uIM=IM(uGeo,uMat,CAP_DUST,'dmgDust',3);uIM.receiveShadow=false;
 /* ---------- sound: synthesized once per type (foley.py recipe), unlocked by the first player input ---------- */
 const SND=(()=>{let ctx=null,master=null;const bufs={},hist={};
  const DEF={chip:[.34,105,2900,6,2],break:[.92,62,1700,32,2],collapse:[2.75,38,540,80,1],glass:[1.35,170,6700,56,2]};
  function synth(k){const[len,lo,hi,n]=DEF[k],sr=22050,N=(len*sr)|0,b=ctx.createBuffer(1,N,sr),y=b.getChannelData(0);
   const noise=hz=>{const out=new Float32Array(N),a=1-Math.exp(-2*Math.PI*hz/sr);let s1=0,s2=0,s3=0;for(let i=0;i<N;i++){const w=(R()+R()+R()-1.5)*2;s1+=a*(w-s1);s2+=a*(s1-s2);s3+=a*(s2-s3);out[i]=s3}return out};
   const nh=noise(hi),nl=noise(lo*3),nc=k==='collapse'?noise(170):null;let mx=0;
   for(let i=0;i<N;i++){const t=i/sr;y[i]=nh[i]*Math.exp(-t*19)*3+.65*Math.sin(2*Math.PI*(lo*t+.9*(1-Math.exp(-t*43))))*Math.exp(-t*17)+nl[i]*9*Math.exp(-t*4/len);if(nc)y[i]+=nc[i]*16*Math.pow(Math.sin(t*Math.PI/len),2)}
   for(let j=0;j<n;j++){const d=-Math.log(1-R())*len*.24,f=rr(.6,1.8)*Math.min(hi,9000),dec=k==='glass'?28:100,amp=rr(.025,.17)*Math.exp(-d/len);for(let i=(d*sr)|0;i<N;i++){const u=i/sr-d,e=Math.exp(-u*dec);if(e<.002)break;y[i]+=Math.sin(2*Math.PI*f*u)*e*amp}}
   for(let i=0;i<N;i++){const t=i/sr;y[i]*=Math.min(1,t*2000)*Math.min(1,(len-t)*30);mx=Math.max(mx,Math.abs(y[i]))}for(let i=0;i<N;i++)y[i]*=.82/(mx||1);return b}
  function unlock(){if(window.AUD){const a=AUD.unlock();if(a){ctx=a;master=AUD.bus('dmg')}return}/*[AUDIO] shared context*/if(!ctx){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination)}catch(e){ctx=null;return}}if(ctx.state==='suspended')ctx.resume()}
  for(const ev of['pointerdown','touchstart','keydown'])window.addEventListener(ev,unlock,{passive:true});
  function play(k,p,vol=1){if(window.AUD&&AUD.dmg(k,p,vol))return;/*[AUDIO] real glass/break recordings*/if(!ctx||ctx.state!=='running'||!DEF[k]||(window.AUD&&!AUD.pref.on))return;const now=ctx.currentTime,h=hist[k]||(hist[k]=[]);while(h.length&&now-h[0]>.3)h.shift();if(h.length>=DEF[k][4])return; // only a few "main" sounds per burst
   const d=p?cam.position.distanceTo(p):0,g=vol/(1+(d/9)*(d/9));if(g<.025)return;h.push(now);
   try{if(!bufs[k])bufs[k]=synth(k);const s=ctx.createBufferSource();s.buffer=bufs[k];s.playbackRate.value=rr(.88,1.12);const gn=ctx.createGain();gn.gain.value=Math.min(1,g);let tail=gn;
    if(ctx.createStereoPanner&&p){const pn=ctx.createStereoPanner(),rt=new V(1,0,0).applyQuaternion(cam.quaternion),dx=tV.copy(p).sub(cam.position).normalize().dot(rt);pn.pan.value=clamp(dx,-.8,.8);gn.connect(pn);tail=pn}
    s.connect(gn);tail.connect(master);s.start()}catch(e){}}
  return{play,unlock,ctx:()=>ctx}})();
 const nearShake=(p,a)=>{const q=player&&player.g?player.g.position:cam.position,d=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);if(d<10)shake(a*(1-d/10))};
 const camNear=p=>cam.position.distanceTo(p)<NEAR;
 /* ---------- state ---------- */
 let marks=[],spots=[],panes=[],chips=[],fly=[],dust=[],act=[],sleep=[],gact=[],gsleep=[],bars=[],casc=[],dDirty=false,cDirty=false,kDirty=false,gDirty=false,bDirty=false,sweepT=0,seq=0,peakAct=0;
 const epoch=(R()*1e9)|0,outQ=[];
 const tM=new T.Matrix4(),tM2=new T.Matrix4(),tQ=new T.Quaternion(),tV=new V(),tS=new V(),tC=new T.Color(),ONE=new V(1,1,1),tE=new T.Euler();
 function mk(p,n,up,rot,sx,sy){const z=n.clone().normalize();let y=up.clone().addScaledVector(z,-up.dot(z));if(y.lengthSq()<1e-6)y=new V(0,0,-1).addScaledVector(z,z.z);y.normalize();
  const x=new V().crossVectors(y,z).normalize(),c=Math.cos(rot),s=Math.sin(rot),x2=x.clone().multiplyScalar(c).addScaledVector(y,s),y2=y.clone().multiplyScalar(c).addScaledVector(x,-s);
  return new T.Matrix4().makeBasis(x2.multiplyScalar(sx),y2.multiplyScalar(sy),z).setPosition(p)}
 // building rest pose (before any tilt): marks on a building follow it while it falls
 const restOf=b=>{const f=falls.find(f=>f.b===b);return f?f.base:b.m.position};
 const restInv=b=>{const r=restOf(b);return new T.Matrix4().makeTranslation(-r.x,-r.y,-r.z)};
 const curM=b=>tM2.compose(b.m.position,b.m.quaternion,ONE);
 const isB=o=>o&&o.col!==undefined&&o.m&&o.max!==undefined;
 const ownCount=(arr,o)=>{let n=0;for(const m of arr)if(m.o===o)n++;return n};
 function dropMark(m){const i=marks.indexOf(m);if(i>=0)marks.splice(i,1);for(const s of spots){if(s.main===m)s.main=null;if(s.net===m)s.net=null}dDirty=true}
 function dropOldest(o){const m=o?marks.find(m=>m.o===o):marks[0];if(m)dropMark(m)}
 /* decal: kind 'b' building (follows its fall), 'c' static collider (core pillar), 'g' ground */
 function addMark(o,kind,cell,p,n,rot,sx,sy,up){
  while(ownCount(marks,o)>=CAP_OWN)dropOldest(o);while(marks.length>=CAP_ALL)dropOldest();
  const m={o,kind,cell,p:p.clone(),n:n.clone(),s:Math.max(sx,sy),rot,up:up||UP};setMarkM(m,sx,sy);marks.push(m);dDirty=true;return m}
 function setMarkM(m,sx,sy){m.M=mk(tV.copy(m.p).addScaledVector(m.n,OFF+(marks.length%5)*.002),m.n,m.up,m.rot,sx,sy);if(m.kind==='b')m.L=restInv(m.o).multiply(m.M);m.s=Math.max(sx,sy);dDirty=true}
 /* where on collider box c a hit lands: face normal from the hit point if it is outside the box, else from the attacker, else the shallowest face */
 function faceHit(c,px,py,pz,from,s){
  const out=(x,z)=>x<c.x0||x>c.x1||z<c.z0||z>c.z1;let sx=px,sz=pz;
  if(sx===undefined||!out(sx,sz)){if(from&&out(from.x,from.z)){sx=from.x;sz=from.z}}
  if(sx===undefined){sx=(c.x0+c.x1)/2+rr(-1,1);sz=c.z1+1}
  let n;if(out(sx,sz)){const ox=Math.max(c.x0-sx,sx-c.x1,0),oz=Math.max(c.z0-sz,sz-c.z1,0);n=ox>=oz?new V(sx<c.x0?-1:1,0,0):new V(0,0,sz<c.z0?-1:1)}
  else{const d=[sx-c.x0,c.x1-sx,sz-c.z0,c.z1-sz],i=d.indexOf(Math.min(...d));n=[new V(-1,0,0),new V(1,0,0),new V(0,0,-1),new V(0,0,1)][i]}
  const tx=px===undefined?sx:px,tz=pz===undefined?sz:pz,H=c.y1-c.y0,Wt=n.x?c.z1-c.z0:c.x1-c.x0;s=Math.max(.25,Math.min(s,Wt*.96,H*.96));
  const lim=(v,a,b)=>a>b?(a+b)/2:clamp(v,a,b),p=new V();
  if(n.x){p.x=n.x<0?c.x0:c.x1;p.z=lim(tz,c.z0+s/2,c.z1-s/2)}else{p.z=n.z<0?c.z0:c.z1;p.x=lim(tx,c.x0+s/2,c.x1-s/2)}
  p.y=lim(py,c.y0+s/2,c.y1-s/2);return{p,n,s}}
 const ray=new T.Raycaster();
 function snap(o,h){const m=isB(o)?o.m:o.m;if(!m||!m.isMesh)return h;m.updateMatrixWorld();ray.set(tV.copy(h.p).addScaledVector(h.n,1.2),h.n.clone().negate());ray.far=2.6;
  const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true},x=ray.intersectObject(m,isB(o)).find(x=>x.distance>.4&&(x.object===m||vis(x.object)));if(x){h.p.addScaledVector(h.n,1.2-x.distance)}return h} // visible surface along the face normal (falls back to the collider face)
 function hitY(px,pz,by,py){if(py!==undefined&&py!==null)return py+rr(-.1,.5); // main line passes attacker height + 0.5
  let f=null,d=1e9;for(const q of[F.h,F.v]){const e=px===undefined?(q===by?0:1e9):Math.hypot(q.g.position.x-px,q.g.position.z-pz);if(e<d){d=e;f=q}}
  return f&&d<6?f.g.position.y+rr(.75,1.45):null}
 /* default window test — the facade side may override DMG.glassAt(b,col,y,n) or set b.dmgGlass = 0..1 (share of hits that land on glass) */
 function glassAt(b,col,y){if(col!==b.col)return false;if(typeof b.dmgGlass==='number')return R()<b.dmgGlass;
  const fy=(((y-col.y0)%3)+3)%3;if(fy<.85||fy>2.55)return false;return R()<(b.h>=13?.7:.45)}
 /* ---------- host: a hit on building b / core pillar c -> spot level -> applySpot (also what guests replay) ---------- */
 function onBld(b,col,dmg,by,px,pz,py){
  if(!col||b.dead||b.frame)return;const big=dmg>=100,from=by&&by.g?by.g.position:null;
  let y=hitY(px,pz,by,py);if(y===null)y=big?rr(1.5,Math.min(9,top(b)-1)):rr(1,4);
  const h=faceHit(col,px,y,pz,from,big?rr(2.4,3.2):clamp(1+dmg/50,1.05,1.9)*rr(.9,1.15));
  const mx=b.pil?b.pil.reduce((t,q)=>t+q.max,0):b.max,frac=clamp(1-b.hp/Math.max(1,mx),0,1);
  hitSpot(b,'b',snap(b,h),dmg,frac,!big&&DMG.glassAt(b,col,h.p.y,h.n),from,big)}
 function onCol(c,dmg,by,px,pz,py){
  if(c.off)return;const from=by&&by.g?by.g.position:null;let y=hitY(px,pz,by,py);if(y===null)y=c.y0+rr(1,2.5);
  const h=faceHit(c,px,y,pz,from,dmg>=100?1.35:rr(.9,1.25)),frac=c.hp!==undefined&&c.max?1-c.hp/c.max:clamp(1-(c.hp||0)/400,0,1);
  hitSpot(c,'c',snap(c,h),dmg,frac,false,from,dmg>=100)}
 function hitSpot(o,kind,h,dmg,frac,gl,from,big){
  let sp=null,sd=1e9;for(const s of spots)if(s.o===o&&s.n.dot(h.n)>.9){const d=s.p.distanceTo(h.p);if(d<sd){sd=d;sp=s}}
  if(!(sp&&sd<Math.max(.6,sp.s*.42)))sp=null;
  const inc=1+(dmg>=40?1:0)+(big?1:0)+(frac>.6&&R()<.4?1:0),level=Math.min(6,(sp?sp.level:0)+inc);
  const p=sp?sp.p:h.p,s=Math.min(big?4:3.4,Math.max(sp?sp.s:0,h.s*(1+.16*(level-1)))),dir=from?tV.copy(h.p).sub(from).setY(0).normalize().clone():h.n.clone().negate();
  const flags=((sp?sp.glass:gl)?1:0)|(big?2:0)|(dmg>=300&&from?8:0);
  const a=[kind,kind==='c'?cols.indexOf(o):blds.indexOf(o),r2(p.x),r2(p.y),r2(p.z),h.n.x,h.n.y,h.n.z,level,r2(s),flags,r2(h.p.x),r2(h.p.y),r2(h.p.z),r2(dir.x),r2(dir.z)];
  if(a[1]>=0){outQ.push({t:performance.now(),a:[++seq,...a]});if(outQ.length>40)outQ.shift()}
  applySpot(o,kind,p,h.n,level,s,flags,h.p,dir)}
 function applySpot(o,kind,p,n,level,s,flags,hp,dir){
  const gl=!!(flags&1),big=!!(flags&2),scorch=!!(flags&8);
  let sp=spots.find(q=>q.o===o&&q.p.distanceTo(p)<.05&&q.n.dot(n)>.9);
  const fresh=!sp;if(!sp){sp={o,kind,p:p.clone(),n:n.clone(),level:0,s:0,glass:gl,main:null,net:null,bars:0,crumb:false};spots.push(sp);if(spots.length>CAP_ALL*1.5)spots.shift()}
  const prev=sp.level;sp.level=Math.max(sp.level,level);sp.s=Math.max(sp.s,s);const L=sp.level;
  const cell=sp.glass?(L>=2?(R()<.5?7:8):(R()<.5?5:6)):scorch?15:L===1?[0,1,2][(R()*3)|0]:(R()<.5?3:4);
  const rot=sp.glass?rr(0,6.28):rr(-.22,.22),dk=kind==='c'?'c':'b';
  if(sp.main&&marks.includes(sp.main)){if(sp.main.cell!==cell||sp.main.s<sp.s-.01){sp.main.cell=cell;setMarkM(sp.main,sp.s,sp.s)}}else sp.main=addMark(o,dk,cell,sp.p,n,rot,sp.s,sp.s);
  if(!sp.glass&&L>=2&&!(sp.net&&marks.includes(sp.net))){const s2=Math.min(sp.s*rr(1.8,2.3),5.5);sp.net=addMark(o,dk,[11,12,14][(R()*3)|0],sp.p.clone().add(new V(rr(-.2,.2),rr(-.2,.3),rr(-.2,.2)).projectOnPlane(n)),n,rr(-.3,.3),s2,s2)}
  if(!sp.glass&&L>=3&&sp.bars===0)addBars(sp);
  if(!sp.glass&&!sp.crumb&&kind==='b'&&sp.p.y<30){sp.crumb=true;const gp=sp.p.clone().addScaledVector(n,rr(.5,1.1)),[gy]=groundAt(gp.x,gp.z,sp.p.y);gp.y=gy+.012;addMark(o,'g',13,gp,UP,rr(0,6.28),rr(1.2,2),rr(1.2,2))}
  // ejecta: concrete chunks / glass shards thrown back out of the face, biased along the incoming direction
  const near=camNear(hp),k=big?2:1,tg=new V(-n.z,0,n.x);
  if(sp.glass){if(L>=2&&near)for(let i=0;i<(L>=3?6:4)*k;i++)throwShard(hp.clone().addScaledVector(n,.05).addScaledVector(tg,rr(-.4,.4)).add(new V(0,rr(-.4,.4),0)),dir.clone().multiplyScalar(-rr(.3,1.2)).addScaledVector(n,rr(1,3.5)).add(new V(0,rr(0,2),0)),rr(.12,.3),o)}
  else if(near){const nb=L===1?0:L===2?2:4,nf=L===1?1:2;for(let i=0;i<(nb+nf)*k;i++){const flake=i>=nb*k;
    throwChunk(flake?nChunk+((R()*nFlake)|0):(R()*nChunk)|0,hp.clone().addScaledVector(n,.18).addScaledVector(tg,rr(-.3,.3)).add(new V(0,rr(-.25,.25),0)),
     n.clone().multiplyScalar(rr(1.6,4.5)).addScaledVector(dir,-rr(.2,1.4)).addScaledVector(tg,rr(-1.2,1.2)).add(new V(0,rr(.5,3),0)),flake?rr(.16,.32)*(big?1.5:1):rr(.14,.3)*(1+.12*L)*(big?1.4:1),o)}}
  burstAt(hp,n,sp.glass?'glass':'conc',k,o,L>=2||big);
  SND.play(sp.glass?'glass':L>=2||big?'break':'chip',hp,big?1:.8);
  if(L>=3||big)nearShake(hp,big?.35:.15)}
 function addBars(sp){const n=sp.n,tg=new V(-n.z,0,n.x),w=sp.s*.36,c=sp.p.clone().addScaledVector(n,.012);sp.bars=1;
  for(let i=0;i<5;i++){if(bars.length>=CAP_BAR)bars.shift();const vert=i<3,off=(vert?i-1:i-3.5)*w*.42,len=w*rr(.75,1.1),q=new T.Quaternion();
   const axis=vert?UP:tg,pos=c.clone().addScaledVector(vert?tg:UP,off+rr(-.03,.03));q.setFromUnitVectors(UP,axis.clone().applyAxisAngle(n,rr(-.12,.12)).addScaledVector(n,rr(.05,.25)).normalize());
   bars.push({o:sp.o,kind:sp.kind,M:new T.Matrix4().compose(pos,q,new V(1,len,1)),L:null})}
  for(const b of bars)if(b.o===sp.o&&sp.kind==='b'&&!b.L)b.L=restInv(sp.o).multiply(b.M);bDirty=true}
 /* ---------- active fragments ---------- */
 function throwChunk(pid,p,v,s,o){if(act.length>=CAP_ACT){fly.length<CAP_FLY&&grit(p,v,s*.4);return}
  act.push({pid,p,v,q:new T.Quaternion().setFromEuler(tE.set(rr(0,6),rr(0,6),rr(0,6))),w:new V(rr(-7,7),rr(-7,7),rr(-7,7)),sc:new V(s*rr(.8,1.2),s*rr(.8,1.2),s*rr(.8,1.2)),t:0,o,fy:null,fx:1e9,fz:1e9,c:grey(rr(.82,1))});peakAct=Math.max(peakAct,act.length+gact.length)}
 function throwShard(p,v,s,o){if(gact.length>=CAP_GACT)return;gact.push({pid:(R()*nShard)|0,p,v,q:new T.Quaternion().setFromEuler(tE.set(rr(0,6),rr(0,6),rr(0,6))),w:new V(rr(-9,9),rr(-9,9),rr(-9,9)),sc:new V(s,s,s*.6),t:0,o,fy:null,fx:1e9,fz:1e9,c:[1,1,1]});peakAct=Math.max(peakAct,act.length+gact.length)}
 function grit(p,v,s){if(fly.length>=CAP_FLY)fly.shift();fly.push({p:p.clone(),v:v.clone(),sc:new V(1,1,1).multiplyScalar(Math.max(.04,Math.min(.16,s))),q:new T.Quaternion(),w:new V(rr(-9,9),rr(-9,9),rr(-9,9)),t:0,dur:rr(.9,1.5),gy:groundAt(p.x,p.z,p.y)[0],c:grey(rr(.82,1))})}
 function stepFrag(f,dt,restAt,sleepArr,cap){f.t+=dt;f.v.y-=22*dt;f.p.addScaledVector(f.v,dt);f.q.multiply(tQ.setFromEuler(tE.set(f.w.x*dt,f.w.y*dt,f.w.z*dt)));
  if(f.fy===null||Math.abs(f.p.x-f.fx)+Math.abs(f.p.z-f.fz)>.6){f.fx=f.p.x;f.fz=f.p.z;f.fy=groundAt(f.p.x,f.p.z,f.p.y+.3)[0]} // floor under it (intact slabs stop it)
  const hh=Math.min(f.sc.x,f.sc.y,f.sc.z)*.45;
  if(f.p.y-hh<f.fy){f.p.y=f.fy+hh;if(f.v.y<0)f.v.y=-f.v.y*.28;f.v.x*=.55;f.v.z*=.55;f.w.multiplyScalar(.55);
   if(f.v.lengthSq()<1.2||f.t>4){f.M=new T.Matrix4().compose(f.p,f.q,f.sc);while(sleepArr.length>=cap)sleepArr.shift();sleepArr.push(f);return true}}
  return f.t>6}
 /* ---------- grit + dust burst ---------- */
 function burstAt(p,n,type,k,owner,heavy){
  const gl=type==='glass',nf=(gl?8:heavy?10:7)*k,base=p.clone().addScaledVector(n,.12),gy=groundAt(base.x+n.x*.5,base.z+n.z*.5,p.y)[0];
  for(let i=0;i<nf;i++){if(fly.length>=CAP_FLY)fly.shift();const v=n.clone().multiplyScalar(rr(2.5,7)*(gl?.8:1)).add(new V(rr(-3,3),rr(0,4.5),rr(-3,3)));
   fly.push({p:base.clone(),v,sc:gl?new V(rr(.05,.12),rr(.05,.12),.015):new V(1,1,1).multiplyScalar(rr(.04,.13)),q:new T.Quaternion().setFromEuler(tE.set(rr(0,6),rr(0,6),0)),w:new V(rr(-9,9),rr(-9,9),rr(-9,9)),t:0,dur:rr(.9,1.6),gy,c:gl?[1,1,1]:grey(rr(.82,1))})}
  for(let i=0;i<(gl?2:heavy?5:3)*k;i++)puff(base.clone().add(new V(rr(-.3,.3),rr(-.3,.3),rr(-.3,.3))),n.clone().multiplyScalar(rr(.6,1.8)).add(new V(rr(-.5,.5),rr(.2,.9),rr(-.5,.5))),rr(.5,.9)*k,rr(2,3.4)*k,gl?.35:.62,gl?1.15:rr(.92,1.02));
  if(!gl&&owner&&isB(owner)){const nc=(R()*3+1)|0;for(let i=0;i<nc*k;i++){while(ownCount(chips,owner)>=CAP_CHIP_OWN){const j=chips.findIndex(c=>c.o===owner);chips.splice(j,1)}if(chips.length>=CAP_CHIP)chips.shift();
   const t=new V(-n.z,0,n.x),q=p.clone().addScaledVector(n,rr(.3,1.4)).addScaledVector(t,rr(-.6,.6)),[g2]=groundAt(q.x,q.z,p.y),s=rr(.06,.17);q.y=g2+s*.55;
   chips.push({o:owner,M:new T.Matrix4().compose(q,new T.Quaternion().setFromEuler(tE.set(rr(0,6),rr(0,6),rr(0,6))),new V(s*rr(.8,1.4),s,s*rr(.8,1.3))),c:grey(rr(.82,1))})}cDirty=true}}
 function puff(p,v,s0,s1,a,c,dur){if(dust.length>=CAP_DUST)dust.shift();dust.push({p,v,t:0,dur:dur||rr(1.1,1.9),s0,s1,a,c})}
 /* ---------- glass pane broken (original rule broke it): remnant in the frame + shards ---------- */
 function onPane(c,by){
  const w=c.x1-c.x0,d=c.z1-c.z0,y0=c.shop?c.y0+.66:c.y0,y1=c.shop?c.y1-.06:c.y1,H=y1-y0; // shop panes: visible glass starts above the 0.66 m sill
  if(H<.3||Math.max(w,d)<.3)return;while(panes.length>=CAP_PANE)panes.shift();
  const n=w<d?new V(1,0,0):new V(0,0,1),Lg=Math.max(w,d),ctr=new V((c.x0+c.x1)/2,(y0+y1)/2,(c.z0+c.z1)/2),e=Math.min(w,d)/2*.2+.004,along=w<d?new V(0,0,1):new V(1,0,0);
  const P={o:c,ms:[]};for(const sg of[1,-1]){const nn=n.clone().multiplyScalar(sg);P.ms.push({cell:9,M:mk(ctr.clone().addScaledVector(nn,e),nn,UP,0,Lg,H)})}
  const[gy]=groundAt(ctr.x,ctr.z,c.y0+.4);P.ms.push({cell:10,M:mk(new V(ctr.x,Math.max(gy,c.y0)+.015,ctr.z),UP,n,R()<.5?0:Math.PI,Math.min(Lg,4)*1.05,1.8)});panes.push(P);dDirty=true;
  // shards follow the incoming direction (attacker -> pane), then gravity
  const from=by&&by.g?by.g.position:null,sg=from?Math.sign(tV.copy(ctr).sub(from).dot(n))||1:(R()<.5?1:-1);
  if(camNear(ctr)){const ns=Math.min(10,3+Lg*H*.5|0);for(let i=0;i<ns;i++)throwShard(ctr.clone().addScaledVector(along,rr(-Lg/2,Lg/2)*.85).add(new V(0,rr(-H/2,H/2)*.8,0)),n.clone().multiplyScalar(sg*rr(1.5,4.5)).addScaledVector(along,rr(-1,1)).add(new V(0,rr(0,2),0)),rr(.15,.4),c)}
  burstAt(ctr,n.clone().multiplyScalar(sg),'glass',1,null,false);SND.play('glass',ctr,.9)}
 /* floor tile given way (pillarDown rule) -> slab chunks drop through the hole; core pillar snapped -> chunks */
 function onTile(c){const ctr=new V((c.x0+c.x1)/2,c.y1,(c.z0+c.z1)/2);
  if(camNear(ctr))for(let i=0;i<7;i++)throwChunk(nChunk-1-((R()*2)|0),new V(rr(c.x0+.4,c.x1-.4),c.y0+rr(-.1,.2),rr(c.z0+.4,c.z1-.4)),new V(rr(-1,1),rr(-2,.5),rr(-1,1)),rr(.45,.9),c.core||c);
  for(let i=0;i<4;i++)puff(new V(rr(c.x0,c.x1),c.y0-rr(.2,1.5),rr(c.z0,c.z1)),new V(rr(-.4,.4),rr(-.8,.2),rr(-.4,.4)),1.2,4,.55,1);SND.play('break',ctr,1);nearShake(ctr,.25)}
 function onPillarBreak(c){const ctr=new V((c.x0+c.x1)/2,c.y0+1.2,(c.z0+c.z1)/2);
  if(camNear(ctr))for(let i=0;i<9;i++){const a=R()*6.28;throwChunk((R()*nChunk)|0,ctr.clone().add(new V(Math.cos(a)*.6,rr(-.5,2.5),Math.sin(a)*.6)),new V(Math.cos(a)*rr(1.5,4),rr(1,4),Math.sin(a)*rr(1.5,4)),rr(.3,.6),c.core||c)}
  for(let i=0;i<5;i++)puff(ctr.clone().add(new V(rr(-1,1),rr(-1,1.5),rr(-1,1))),new V(rr(-1,1),rr(.2,1),rr(-1,1)),1,4,.6,1);SND.play('break',ctr,1.2);nearShake(ctr,.3)}
 /* ordinary building: a load-bearing corner pillar failed (host rule in pillarHit) -> heavy spots at that corner, both faces */
 function onCornerDown(b,q,by){const y=rr(1.4,2.4);for(const n of[new V(q.sx,0,0),new V(0,0,q.sz)]){const c=b.col,p=new V(n.x?(n.x<0?c.x0:c.x1):clamp(q.x,c.x0+1.4,c.x1-1.4),y,n.z?(n.z<0?c.z0:c.z1):clamp(q.z,c.z0+1.4,c.z1-1.4));
  hitSpot(b,'b',{p,n,s:2.6},300,1,false,null,true)}}
 /* ---------- layered collapse visuals (timing/rules untouched) ---------- */
 function cascadeFor(o,type,dur){casc.push({o,type,t:0,dur,next:0})}
 function stepCascade(C,dt){C.t+=dt;if(C.t<C.next)return C.t>C.dur;C.next=C.t+(C.type==='core'?.09:.12);
  const k=C.t/C.dur;let bx,top_,xf=null;
  if(C.type==='core'){const K=C.o;bx={x0:K.x0,x1:K.x1,z0:K.z0,z1:K.z1};top_=18}else{const b=C.o;bx={x0:b.x-b.w/2,x1:b.x+b.w/2,z0:b.z-b.d/2,z1:b.z+b.d/2};top_=C.type==='shrink'?top(b):b.h;if(C.type==='fall')xf=tM.multiplyMatrices(curM(b),restInv(b)).clone()}
  const y=Math.max(.6,top_*(1-k*.9)-rr(0,2)),side=(R()*4)|0,n=[new V(-1,0,0),new V(1,0,0),new V(0,0,-1),new V(0,0,1)][side],p=new V(side===0?bx.x0:side===1?bx.x1:rr(bx.x0,bx.x1),y,side===2?bx.z0:side===3?bx.z1:rr(bx.z0,bx.z1));
  if(xf){p.applyMatrix4(xf);n.transformDirection(xf)}
  const near=camNear(p);
  // skin first, then window frames / glass, then the floor line puffs out dust
  if(near){throwChunk(k<.5?nChunk+((R()*nFlake)|0):(R()*nChunk)|0,p.clone().addScaledVector(n,.2),n.clone().multiplyScalar(rr(1,3)).add(new V(0,rr(-1,1),0)),rr(.35,.8),null);
   if(R()<.6)throwShard(p.clone().addScaledVector(n,.1).add(new V(0,rr(-1,1),0)),n.clone().multiplyScalar(rr(1,3)).add(new V(0,rr(0,1),0)),rr(.2,.45),null)}else grit(p,n.clone().multiplyScalar(2),.12);
  const fl=Math.floor(y/3)*3+.2;puff(new V(p.x,fl,p.z).addScaledVector(n,.6),n.clone().multiplyScalar(rr(.8,2)).add(new V(0,rr(-.2,.3),0)),1.2,rr(3.5,5.5),.6,rr(.92,1.02),rr(1.6,2.6));
  return false}
 /* ---------- removal ---------- */
 function clearOwner(o){const n0=marks.length+chips.length+bars.length+spots.length+sleep.length;
  marks=marks.filter(m=>m.o!==o);chips=chips.filter(m=>m.o!==o);bars=bars.filter(m=>m.o!==o);spots=spots.filter(m=>m.o!==o);sleep=sleep.filter(m=>m.o!==o);
  if(n0!==marks.length+chips.length+bars.length+spots.length+sleep.length)dDirty=cDirty=bDirty=kDirty=true}
 function clearAll(){marks=[];spots=[];panes=[];chips=[];fly=[];dust=[];act=[];sleep=[];gact=[];gsleep=[];bars=[];casc=[];dDirty=cDirty=bDirty=kDirty=gDirty=true}
 const gone=o=>isB(o)?(o.dead||o.frame||!blds.includes(o)):o.cx!==undefined&&o.cs?o.ruined:(o.core&&o.core.ruined)||(o.kind==='pillar'&&o.off);
 const paneGone=c=>!cols.includes(c)||(c.core&&c.core.ruined)||(c.shop&&c.shop.b&&(c.shop.b.dead||c.shop.b.frame||c.shop.b.falling));
 /* ---------- per frame ---------- */
 const fmtFrag=(im,pidA,list,start)=>{let i=start;for(const f of list){im.setMatrixAt(i,f.M||tM.compose(f.p,f.q,f.sc));pidA.array[i]=f.pid;im.setColorAt(i,tC.setRGB(f.c[0],f.c[1],f.c[2]));i++}return i};
 function update(dt){
  sweepT-=dt;if(sweepT<=0){sweepT=.3;const os=new Set([...marks.map(m=>m.o),...chips.map(m=>m.o),...bars.map(m=>m.o),...sleep.map(m=>m.o).filter(Boolean)]);for(const o of os)if(gone(o))clearOwner(o);
   const n=panes.length;panes=panes.filter(P=>!paneGone(P.o));if(n!==panes.length)dDirty=true}
  for(let i=casc.length-1;i>=0;i--)if(stepCascade(casc[i],dt))casc.splice(i,1);
  let falling=false;for(const m of marks)if(m.kind==='b'&&m.o.falling){falling=true;break}
  if(dDirty||falling){dDirty=false;let i=0;
   for(const m of marks){dIM.setMatrixAt(i,m.kind==='b'?tM.multiplyMatrices(curM(m.o),m.L):m.M);aCell.array[i]=m.cell;i++}
   for(const P of panes)for(const q of P.ms){dIM.setMatrixAt(i,q.M);aCell.array[i]=q.cell;i++}
   dIM.count=i;dIM.visible=i>0;dIM.instanceMatrix.needsUpdate=true;aCell.needsUpdate=true}
  if(bDirty||falling){bDirty=false;let i=0;for(const b of bars){bIM.setMatrixAt(i,b.L?tM.multiplyMatrices(curM(b.o),b.L):b.M);i++}bIM.count=i;bIM.visible=i>0;bIM.instanceMatrix.needsUpdate=true}
  // fragments: active -> sleeping (static, kept until recycled or the owner goes)
  for(let i=act.length-1;i>=0;i--)if(stepFrag(act[i],dt,0,sleep,CAP_SLEEP)){act.splice(i,1);kDirty=true}
  for(let i=gact.length-1;i>=0;i--)if(stepFrag(gact[i],dt,0,gsleep,CAP_GSLEEP)){gact.splice(i,1);gDirty=true}
  if(kDirty||act.length){kDirty=false;const i=fmtFrag(kIM,kPid,act,fmtFrag(kIM,kPid,sleep,0));kIM.count=i;kIM.visible=i>0;kIM.instanceMatrix.needsUpdate=true;kPid.needsUpdate=true;kIM.instanceColor.needsUpdate=true}
  if(gDirty||gact.length){gDirty=false;const i=fmtFrag(gIM,gPid,gact,fmtFrag(gIM,gPid,gsleep,0));gIM.count=i;gIM.visible=i>0;gIM.instanceMatrix.needsUpdate=true;gPid.needsUpdate=true}
  // grit
  for(let i=fly.length-1;i>=0;i--){const f=fly[i];f.t+=dt;if(f.t>=f.dur){fly.splice(i,1);continue}f.v.y-=22*dt;f.p.addScaledVector(f.v,dt);
   if(f.p.y<f.gy+.05){f.p.y=f.gy+.05;f.v.multiplyScalar(.35);f.v.y=Math.abs(f.v.y)*.3;f.w.multiplyScalar(.5)}f.q.multiply(tQ.setFromEuler(tE.set(f.w.x*dt,f.w.y*dt,f.w.z*dt)))}
  if(cDirty||fly.length||cIM.count!==chips.length){let i=0;
   if(cDirty){for(const c of chips){cIM.setMatrixAt(i,c.M);cIM.setColorAt(i,tC.setRGB(c.c[0],c.c[1],c.c[2]));i++}cDirty=false;cIM.instanceColor.needsUpdate=true}else i=chips.length;
   for(const f of fly){const k=f.t/f.dur,s=k>.8?(1-k)*5:1;cIM.setMatrixAt(i,tM.compose(f.p,f.q,tS.copy(f.sc).multiplyScalar(s)));cIM.setColorAt(i,tC.setRGB(f.c[0],f.c[1],f.c[2]));i++}
   cIM.count=i;cIM.visible=i>0;cIM.instanceMatrix.needsUpdate=true;if(fly.length)cIM.instanceColor.needsUpdate=true}
  // dust
  if(dust.length||uIM.count){let i=0;for(let j=dust.length-1;j>=0;j--){const d=dust[j];d.t+=dt;if(d.t>=d.dur)dust.splice(j,1)}
   for(const d of dust){const k=d.t/d.dur;d.p.addScaledVector(d.v,dt);d.v.multiplyScalar(1-dt*1.6);const s=d.s0+(d.s1-d.s0)*(1-(1-k)*(1-k));
    uIM.setMatrixAt(i,tM.compose(d.p,cam.quaternion,tS.set(s,s,s)));aA.array[i]=d.a*(k<.12?k/.12:1-(k-.12)/.88);uIM.setColorAt(i,tC.setRGB(d.c,d.c*.97,d.c*.92));i++}
   uIM.count=i;uIM.visible=i>0;uIM.instanceMatrix.needsUpdate=true;aA.needsUpdate=true;if(i)uIM.instanceColor.needsUpdate=true}
  if(hidden)for(const m of[dIM,kIM,gIM,cIM,bIM,uIM])m.visible=false}
 let hidden=false; // diagnostics only (draw-call A/B)
 /* ---------- network: host -> guests ---------- */
 function out(){const now=performance.now();while(outQ.length&&now-outQ[0].t>5000)outQ.shift();return outQ.length?[epoch,outQ.map(e=>e.a)]:null}
 let seenE=null,seenS=0;
 function inp(dm){if(!Array.isArray(dm))return;const[ep,evs]=dm;if(ep!==seenE){seenE=ep;seenS=0}
  for(const a of evs||[]){const[sq,kind,oi,x,y,z,nx,ny,nz,level,s,flags,hx,hy,hz,dx,dz]=a;if(sq<=seenS)continue;seenS=sq;
   const o=kind==='c'?cols[oi]:blds[oi];if(!o||gone(o)||o.falling)continue;applySpot(o,kind,new V(x,y,z),new V(nx,ny,nz),level,s,flags,new V(hx,hy,hz),new V(dx,0,dz))}}
 const stats=()=>({marks:marks.length,spots:spots.length,panes:panes.length,chips:chips.length,bars:bars.length,active:act.length+gact.length,sleeping:sleep.length+gsleep.length,peakActive:peakAct,fly:fly.length,dust:dust.length,casc:casc.length,
   inst:{decal:dIM.count,chunk:kIM.count,shard:gIM.count,grit:cIM.count,rebar:bIM.count,dust:uIM.count},seq,maxSpotLevel:spots.reduce((m,s)=>Math.max(m,s.level),0),
   perOwner:(()=>{const m=new Map();for(const k of marks)m.set(k.o,(m.get(k.o)||0)+1);return Math.max(0,...m.values())})(),audio:SND.ctx()?SND.ctx().state:'locked'});
 return{onBld,onCol,onPane,onTile,onPillarBreak,onCornerDown,cascadeFor,update,clearOwner,clearAll,out,inp,stats,glassAt,SND,
   marks:()=>marks,spots:()=>spots,meshes:[dIM,kIM,gIM,cIM,bIM,uIM],tex:cv,cur:null,resetPeak:()=>{peakAct=act.length+gact.length},hide:v=>{hidden=!!v;dDirty=cDirty=kDirty=gDirty=bDirty=true}};
})();
window.__dmg=DMG;
{ // DMG hooks — wrap existing functions only (call the originals unchanged, then add visuals). hitCol/hitBld forward every argument (incl. the main line's 6th 'py').
 const W=(f)=>{try{f()}catch(e){console.warn('DMG',e)}};
 const hitCol0=hitCol;hitCol=function(c,dmg,by,px,pz,py){const prev=DMG.cur;DMG.cur=c;const pre=c&&!c.off&&c.kind==='pillar';
  try{return hitCol0.apply(this,arguments)}finally{DMG.cur=prev;if(pre)W(()=>DMG.onCol(c,dmg,by,px,pz,py))}};
 const hitBld0=hitBld;hitBld=function(b,dmg,by,px,pz,py){const ok=solid(b)&&!b.frame&&!b.falling,col=DMG.cur&&DMG.cur.ref===b?DMG.cur:b.col;
  const r=hitBld0.apply(this,arguments);if(ok)W(()=>DMG.onBld(b,col,dmg,by,px,pz,py));return r};
 const pillarHit0=pillarHit;pillarHit=function(b,dmg,by){const was=b.pil?b.pil.map(q=>q.dead):[];const r=pillarHit0.apply(this,arguments);
  if(b.pil)b.pil.forEach((q,i)=>{if(q.dead&&!was[i])W(()=>DMG.onCornerDown(b,q,by))});return r};
 const breakCol0=breakCol;breakCol=function(c,by){const was=c&&c.off;const r=breakCol0.apply(this,arguments);
  if(c&&!was&&c.off)W(()=>{DMG.clearOwner(c);if(c.kind==='glass')DMG.onPane(c,by);else if(c.tile)DMG.onTile(c);else if(c.kind==='pillar')DMG.onPillarBreak(c)});return r};
 const startFall0=startFall;startFall=function(b,by){const was=b.falling||b.dead;const r=startFall0.apply(this,arguments);if(!was&&b.falling)W(()=>{DMG.cascadeFor(b,'fall',2);DMG.SND.play('collapse',new T.Vector3(b.x,b.h/2,b.z),1.3)});return r};
 const collapse0=collapse;collapse=function(b,by){const was=b.dead||b.frame;const r=collapse0.apply(this,arguments);if(!was&&(b.dead||b.frame))W(()=>{DMG.clearOwner(b);DMG.cascadeFor(b,'shrink',1.4);DMG.SND.play('collapse',new T.Vector3(b.x,b.h/2,b.z),1)});return r};
 const impact0=impact;impact=function(f){const r=impact0.apply(this,arguments);W(()=>DMG.clearOwner(f.b));return r};
 const ruinCore0=ruinCore;ruinCore=function(k){const was=k.ruined;const r=ruinCore0.apply(this,arguments);if(!was&&k.ruined)W(()=>{DMG.clearOwner(k);DMG.cascadeFor(k,'core',2.6);DMG.SND.play('collapse',new T.Vector3(k.cx,9,k.cz),1.4)});return r};
 const bcDMG=buildCity;buildCity=function(){DMG.clearAll();return bcDMG.apply(this,arguments)};
 const updFxDMG=updFx;updFx=function(dt){updFxDMG(dt);W(()=>DMG.update(dt))};
}
/* ===================== /DMG ===================== */
/* ===================== INC：事故素材視覺層（純視覺；不改任何事件規則 / 數值 / 判定 / 碰撞 / 尋路） =====================
   Models: tevy.dev, CC0 1.0 (https://tevy.dev/models/<name>) — wrecked-sedan, wrecked-pickup, burnt-truck-cab, fire-engine, ambulance,
   fire-hydrant, traffic-cone, road-barrier, guardrail-section, fire-extinguisher. fire-station is not used on this map (MAP05 asset).
   Source: _pkg2/fire_rescue/Rescue (compatible GLB, no meshopt / KTX2), decimated offline (vehicles <= 6000 tris, props <= 800, JPEG 512/256),
   embedded as URBAN_BIN.inc_* (assets_bin.js). Effects: Incident_Flipbooks (CC0 1.0) flame / smoke / spark / dust sheets in assets/fx/*.webp,
   drawn by one pooled particle mesh per sheet (FB below), emitters distance-culled and capped (3 near the camera). Credits: credits_incident.csv.
   Everything is driven by the existing `events` list (host: real events; guest: the synced copy), so host and guest build the same visuals.
   Hooks (wrap only, originals called unchanged): spawnEvent (nothing extra), detonate / resolveEvent (remember the outcome), startRound (round
   remnants), Art.update (per frame). Own PRNG only: Math.random is never consumed (seeded round start / withSeed stay in step). */
/* ---- INC-A：受困者 / 圍觀者動作（加進 MIXANIM.LIB，與既有片段同一套慣例；寫實市民模型載入時一起 build） ---- */
(()=>{const L=MIXANIM.LIB,cyc=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n)),TAU=Math.PI*2,ov=(a,b)=>Object.assign({},a,b);
 const STAND={armL:[0,0,-72],foreL:[0,-14,0],handL:[0,0,-6],upL:[0,0,1.5],legL:[2,0,0],sp:[2,0,0],fist:.25};
 Object.assign(L,{
  // calling for help at a window / door: both arms overhead, waving across
  Wave:{dur:1.1,loop:1,keys:cyc(8,t=>{const s=Math.sin(t*TAU);return[t*1.1,ov(STAND,{sp:[6,0,0],sp1:[4,0,0],neck:[-12,s*8,0],head:[-8,0,0],
   armL:[-18,0,66+s*22],foreL:[0,-28-s*10,0],handL:[0,0,s*20],armR:[-18,0,-66+s*22],foreR:[0,28-s*10,0],handR:[0,0,s*20],fist:0})]})},
  // coughing in smoke: bent over, right hand over the mouth, left arm across the stomach, short jerks
  CoughCover:{dur:1.3,loop:1,keys:cyc(10,t=>{const j=Math.max(0,Math.sin(t*TAU*3))**3;return[t*1.3,{hips:[0,0,0,-.08],sp:[26+j*10,0,0],sp1:[10+j*4,0,0],neck:[8+j*6,0,0],head:[6,0,0],
   upL:[-18,0,4],legL:[28,0,0],upR:[-14,0,-4],legR:[22,0,0],armR:[-62,-42,44],foreR:[0,138,0],handR:[0,0,-20],armL:[-30,32,-62],foreL:[0,-100,0],fist:.4}]})},
  // hurt, sitting on the ground against the car, hand on the head
  SitHurt:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);return[t*3,{hips:[0,0,0,-.84],sp:[-18,0,0],sp1:[-4,0,0],neck:[14+s*4,0,8],head:[8,0,6],
   upL:[-80,-6,10],legL:[40,0,0],footL:[-20,0,0],upR:[-60,6,-14],legR:[80,0,0],footR:[-10,0,0],armL:[30,-10,-74],foreL:[0,-10,0],handL:[0,0,40],
   armR:[-70,-50,40],foreR:[0,150,0],handR:[0,0,-20],fist:.2}]})},
  // onlooker: phone held up in front of the face with both hands
  Photo:{dur:3,loop:1,keys:cyc(6,t=>{const s=Math.sin(t*TAU);return[t*3,ov(STAND,{neck:[2,s*4,0],head:[4,0,0],armL:[-58,-24,-40],foreL:[0,-104,0],handL:[0,0,10],armR:[-58,24,40],foreR:[0,104,0],handR:[0,0,-10],fist:.2})]})}
 })})();
const INC=(()=>{
 const R=(()=>{let s=0x1ce5d;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})();
 const V=(x,y,z)=>new T.Vector3(x,y,z),_v=new T.Vector3(),_o=new T.Object3D(),Z0=new T.Matrix4().makeScale(0,0,0);
 /* ---------- models (URBAN_BIN.inc_*) ---------- */
 const loader=new T.GLTFLoader(),M={},flashM=[];
 const bin=k=>{const s=window.URBAN_BIN&&window.URBAN_BIN[k];if(!s)return null;const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
 const KEYS={sedan:'inc_wsedan',pickup:'inc_wpickup',burnt:'inc_burnt',fire:'inc_fireeng',amb:'inc_amb',cone:'inc_cone',barrier:'inc_barrier',rail:'inc_rail',ext:'inc_ext',hydrant:'inc_hydrant'};
 const failed=[];
 for(const[k,key]of Object.entries(KEYS)){const buf=bin(key);if(!buf){failed.push(k);continue}
  try{loader.parse(buf,'',g=>{const o=g.scene;o.traverse(m=>{if(!m.isMesh)return;const big=k==='sedan'||k==='pickup'||k==='burnt';   // moving emergency vehicles: no shadow passm.castShadow=big;m.receiveShadow=true;
     const mt=m.material;if(mt.map)mt.map.anisotropy=2;
     if(k==='burnt'){mt.color.multiplyScalar(.3);mt.roughness=1;mt.metalness=0}   // rusty source texture -> freshly burnt look
     if(/^(beacon|blue)/.test(mt.name)){mt.emissive=mt.color.clone().multiplyScalar(1.6);mt.toneMapped=false;flashM.push(mt)}});
    M[k]=o;built=false},()=>failed.push(k))}catch(e){failed.push(k)}}
 // first-mesh geometry + material list of a template (world transform baked), for InstancedMesh use
 function parts(o){o.updateMatrixWorld(true);const out=[];o.traverse(m=>{if(m.isMesh)out.push({geo:m.geometry,mat:m.material,loc:m.matrixWorld.clone()})});return out}
 function instanced(o,list,cast){const g=new T.Group(),ps=parts(o);for(const p of ps){const im=new T.InstancedMesh(p.geo,p.mat,list.length);
   list.forEach((m,i)=>im.setMatrixAt(i,m.clone().multiply(p.loc)));im.instanceMatrix.needsUpdate=true;im.castShadow=cast;im.receiveShadow=true;im.frustumCulled=false;g.add(im)}return g}
 // same, but frustum-culled: own geometry copy whose bounding sphere covers all instances (small groups placed far apart)
 function instancedC(o,list,cast){const g=instanced(o,list,cast);for(const im of g.children){const geo=im.geometry.clone();geo.computeBoundingSphere();const r0=geo.boundingSphere.radius,c=new T.Vector3(),P=[];
   for(let i=0;i<list.length;i++){const m=new T.Matrix4();im.getMatrixAt(i,m);const p=geo.boundingSphere.center.clone().applyMatrix4(m);P.push(p);c.add(p)}c.multiplyScalar(1/P.length);
   let r=0;for(const p of P)r=Math.max(r,p.distanceTo(c));geo.boundingSphere.center.copy(c);geo.boundingSphere.radius=r+r0*1.5;im.geometry=geo;im.frustumCulled=true}return g}
 const mat4=(x,y,z,ry,s=1)=>{_o.position.set(x,y,z);_o.rotation.set(0,ry,0);_o.scale.setScalar(s);_o.updateMatrix();return _o.matrix.clone()};

 const TIME={value:0};
 /* ---------- incident effects: flipbook particles (Incident_Flipbooks, CC0 1.0: flame / smoke / spark / dust, 6 x 6 frames) ----------
    r128 rewrite of the package's IncidentFX / fx.mjs usage: no point lights, no per-sprite textures. One pooled particle mesh per sheet
    (frame, size, alpha, tint and rotation are vertex attributes; the frame is picked in the shader), so all incidents together cost at most
    4 draw calls. Emitters keep the IncidentFX modes: 1 smoke, 2 burning, 3 embers (light smoke), 4 black smoke only; impact = spark + dust. */
 const FB=(()=>{
  const tl=new T.TextureLoader(),CAP={flame:28,smoke:56,spark:12,dust:40},FPS={flame:24,smoke:18,spark:48,dust:30};
  const VS=`attribute vec2 corner;attribute vec4 prm;attribute vec3 tint;varying vec2 vUv;varying float vA;varying vec3 vT;
   void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float c=cos(prm.w),s=sin(prm.w);mv.xy+=vec2(corner.x*c-corner.y*s,corner.x*s+corner.y*c)*prm.x;gl_Position=projectionMatrix*mv;
   float n=floor(prm.y),col=mod(n,6.),row=floor(n/6.);vec2 u=corner+.5;vUv=vec2((col*192.+1.+u.x*190.)/1152.,((5.-row)*192.+1.+u.y*190.)/1152.);vA=prm.z;vT=tint;}`;
  const FS=`uniform sampler2D map;varying vec2 vUv;varying float vA;varying vec3 vT;void main(){vec4 t=texture2D(map,vUv);gl_FragColor=vec4(t.rgb*vT,t.a*vA);}`;
  const P={};
  for(const k of['smoke','dust','flame','spark']){const n=CAP[k],g=new T.BufferGeometry(),pos=new Float32Array(n*12),cor=new Float32Array(n*8),prm=new Float32Array(n*16),tin=new Float32Array(n*12),idx=[];
   for(let i=0;i<n;i++){cor.set([-.5,-.5,.5,-.5,.5,.5,-.5,.5],i*8);idx.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)}
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('corner',new T.BufferAttribute(cor,2));g.setAttribute('prm',new T.BufferAttribute(prm,4));g.setAttribute('tint',new T.BufferAttribute(tin,3));g.setIndex(idx);
   const tex=tl.load('./assets/fx/'+k+'.webp');tex.encoding=T.LinearEncoding;   // sampled raw and written raw: the sheets keep their authored colours
   const mat=new T.ShaderMaterial({uniforms:{map:{value:tex}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:k==='spark'?T.AdditiveBlending:T.NormalBlending});
   const m=new T.Mesh(g,mat);m.frustumCulled=false;m.renderOrder={smoke:10,dust:11,flame:12,spark:13}[k];m.visible=false;scene.add(m);P[k]={m,g,list:[],n}}
  // spawn one sprite: life in s, size s0 -> s1 (m), velocity, tint, alpha, loop (flame) or play once over its life
  function add(k,p,o){const L=P[k];if(!L)return;if(L.list.length>=L.n)L.list.shift();L.list.push({p:p.clone(),v:o.v||V(0,0,0),t:0,life:o.life,s0:o.s0,s1:o.s1??o.s0,a:o.a??1,c:o.c||[1,1,1],f0:o.f0||0,loop:!!o.loop,rot:o.rot||0,lift:o.lift||0})}
  function step(dt){for(const k in P){const L=P[k];L.list=L.list.filter(q=>(q.t+=dt)<q.life);const n=L.list.length;L.m.visible=n>0;if(!n)continue;
    const pos=L.g.attributes.position.array,prm=L.g.attributes.prm.array,tin=L.g.attributes.tint.array;
    L.list.forEach((q,i)=>{const u=q.t/q.life,s=q.s0+(q.s1-q.s0)*u,a=q.a*Math.min(1,q.t/.12)*Math.min(1,(1-u)/.35),fr=q.loop?(q.f0+q.t*FPS[k])%36:Math.min(35,u*36);
     q.p.addScaledVector(q.v,dt);const y=q.p.y+q.lift*s;
     for(let j=0;j<4;j++){pos[i*12+j*3]=q.p.x;pos[i*12+j*3+1]=y;pos[i*12+j*3+2]=q.p.z;prm[i*16+j*4]=s;prm[i*16+j*4+1]=fr;prm[i*16+j*4+2]=a;prm[i*16+j*4+3]=q.rot;tin[i*12+j*3]=q.c[0];tin[i*12+j*3+1]=q.c[1];tin[i*12+j*3+2]=q.c[2]}});
    L.g.setDrawRange(0,n*6);L.g.attributes.position.needsUpdate=L.g.attributes.prm.needsUpdate=L.g.attributes.tint.needsUpdate=true}}
  const r=(a,b)=>a+R()*(b-a);
  function impact(p,s=1){add('spark',p,{life:.75,s0:2*s,s1:2.4*s});add('dust',p,{life:1.2,s0:1.6*s,s1:3.4*s,v:V(0,.4,0),a:.9,lift:.3})}
  function hidden(h){for(const k in P)P[k].m.visible=!h&&P[k].list.length>0}
  // DMG (building hit damage) dust puffs: same instanced quads and rules, the soft canvas blob is swapped for one frame of the dust sheet
  {const dm=scene.getObjectByName('dmgDust');if(dm&&dm.material&&dm.material.map){tl.load('./assets/fx/dust.webp',t=>{t.encoding=T.sRGBEncoding;const n=14;t.repeat.set(190/1152,190/1152);
    t.offset.set(((n%6)*192+1)/1152,((5-Math.floor(n/6))*192+1)/1152);dm.material.map=t;dm.material.color.set(0xd6d0c6);dm.material.needsUpdate=true})}}
  return {add,step,impact,r,hidden,P,count:()=>Object.fromEntries(Object.entries(P).map(([k,L])=>[k,L.list.length]))}})();
 // emitter driver (pooled, at most FXN near the camera): spawns sprites for its emitter's current mode
 function makeFX(){
  const d={em:null,group:{visible:false},tF:0,tS:0,tK:0};
  d.update=function(em){const dt=Math.min(.05,TIME.value-(d.last??TIME.value));d.last=TIME.value;const s=em.s||1,mode=em.mode,f=em.fade,p=em.p,R2=FB.r;
   if(em.hit>-1&&!em.hitDone&&TIME.value-em.hit<1.5){em.hitDone=1;FB.impact(p,s)}   // one-shot impact sparks + dust
   if(mode===2&&(d.tF-=dt)<=0){d.tF=.11;FB.add('flame',V(p.x+R2(-.25,.25)*s,p.y,p.z+R2(-.25,.25)*s),{life:R2(.7,1),s0:R2(1.2,1.7)*s,s1:R2(1.5,2.1)*s,v:V(0,.5,0),a:f,loop:true,f0:R2(0,35),lift:.42})}
   const rate={1:.24,2:.22,3:.45,4:.2}[mode];
   if(rate&&(d.tS-=dt)<=0){d.tS=rate*R2(.8,1.2);const dark=mode===2||mode===4,c=dark?[.2,.19,.19]:mode===1?[.34,.34,.35]:[.72,.72,.73];
    FB.add('smoke',V(p.x+R2(-.2,.2),p.y+(dark?1.3:.4)*s,p.z+R2(-.2,.2)),{life:R2(2.6,3.4),s0:R2(.9,1.3)*s,s1:R2(3.8,5)*s,v:V(R2(.15,.45),R2(1,1.5),R2(-.15,.15)),c,a:(mode===3?.7:mode===1?1:.85)*f,rot:R2(-.6,.6)})}
   if(mode===2&&(d.tK-=dt)<=0){d.tK=R2(.9,1.6);FB.add('spark',V(p.x,p.y+.3*s,p.z),{life:.75,s0:1.4*s,s1:1.8*s,a:.8*f})}};
  return d}
 const FXN=3,FX_FAR=110,pool=[];

 /* ---------- shared visuals ---------- */
 const scorchTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
   {const gr=g.createRadialGradient(128,170,10,128,150,128);gr.addColorStop(0,'rgba(10,8,7,.7)');gr.addColorStop(.6,'rgba(10,8,7,.35)');gr.addColorStop(1,'rgba(10,8,7,0)');g.fillStyle=gr;g.fillRect(0,0,256,256)}
   for(let i=0;i<70;i++){const x=128+(R()-.5)*120,y=150-R()*130,r=20+R()*60,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(12,10,9,${.3+R()*.35})`);gr.addColorStop(1,'rgba(12,10,9,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
   for(let i=0;i<26;i++){const x=128+(R()-.5)*90;g.strokeStyle=`rgba(5,4,4,${.2+R()*.3})`;g.lineWidth=2+R()*5;g.beginPath();g.moveTo(x,250);g.quadraticCurveTo(x+(R()-.5)*60,130,x+(R()-.5)*90,10+R()*40);g.stroke()}
   const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const scorchGeo=new T.PlaneGeometry(1,1);
 const scorchMat=()=>new T.MeshBasicMaterial({map:scorchTex,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 const charMats=new Map();   // body material -> charred copy (burning / detonated wrecks)
 const charred=m=>{if(!charMats.has(m)){const c=m.clone();c.color.setRGB(.16,.14,.13);c.roughness=1;c.metalness=0;charMats.set(m,c)}return charMats.get(m)};
 const charIt=o=>o.traverse(m=>{if(m.isMesh&&!m.userData.char){m.userData.char=1;m.material=charred(m.material)}});

 /* ---------- incidents (one per event, matched by type + position; works for host events and guest copies) ---------- */
 let incs=[],outs=[],burnSites=[],remnants=null,guestMs=null,clockT=0,lastNow=0,maxFX=FXN,qT=0;
 const near=(a,b,t=.12)=>Math.abs(a.x-b.x)<t&&Math.abs(a.z-b.z)<t;
 // road line nearest to a point: main roads x=+-50 (along z) / z=+-50 (along x), lane 3.2 m right of the centre line;
 // with all=true also the one-way perimeter street (centre +-146, driven on its centre) for the emergency vehicles
 const LINES=[...ROADS.flatMap(c=>[{ax:'z',c,lane:3.2},{ax:'x',c,lane:3.2}]),...[-146,146].flatMap(c=>[{ax:'z',c,lane:0,per:1},{ax:'x',c,lane:0,per:1}])];
 function roadOf(x,z,all){let best=null;for(const L of LINES){if(L.per&&!all)continue;const d=Math.abs((L.ax==='z'?x:z)-L.c),t=L.ax==='z'?z:x;
   if(!best||d<best.d)best={ax:L.ax,c:L.c,lane:L.lane,d,t}}return best}
 const W2=(ax,c,t,off)=>ax==='z'?V(c+off,0,t):V(t,0,c+off);
 function origOf(inc){const ev=inc.ev;if(ev&&ev.ms&&ev.ms.length)return ev.ms;
  if(guestMs)for(const g of guestMs.values())if(Math.abs(g.position.x-inc.x)<.06&&Math.abs(g.position.z-inc.z)<.06)return g.children;return []}
 function bldOf(x,z){let best=null,bd=.2;for(const b of blds){const d=Math.abs(b.z-z)+Math.abs(Math.abs(x-b.x)-(b.w/2+2.5));if(d<bd){bd=d;best=b}}return best}

 function create(ev){
  const inc={type:ev.type,x:ev.x,z:ev.z,ev,age:0,live:true,out:null,endAge:0,g:new T.Group(),ems:[],veh:[],orig:[],ready:false};
  scene.add(inc.g);
  if(ev.type==='crash')buildCrash(inc);else buildFire(inc);
  incs.push(inc);return inc}
 function buildCrash(inc){
  if(!M.sedan||!M.pickup)return;inc.ready=true;const{x,z}=inc,road=roadOf(x,z),along=road.d<8?road.ax:(Math.abs(x)<42&&Math.abs(z)<42?'x':'z');
  // same spots / headings as the original event cars (x -1.6 / +1.6 around the centre), visual only like before
  const a=M.sedan.clone(true);a.position.set(x-1.6,0,z);a.rotation.y=.5;
  const b=M.pickup.clone(true);b.position.set(x+1.6,0,z);b.rotation.y=Math.PI-.4;
  inc.g.add(a,b);inc.cars=[a,b];a.updateMatrixWorld(true);b.updateMatrixWorld(true);
  // trapped people: one still in the driver's seat, one sitting hurt against the sedan, one coughing by the pickup's front (visual only)
  const sl=(car,lx,ly,lz,dy,k)=>{const w=car.localToWorld(V(lx,ly,lz));return{x:w.x,y:ly,z:w.z,yaw:car.rotation.y+dy,k}};
  inc.slots=[sl(a,.36,.02,-.25,0,'Sit'),sl(a,-1.5,0,.3,-Math.PI/2,'SitHurt'),sl(b,1.45,0,1.6,Math.PI/2+.4,'CoughCover')];
  inc.ems.push({p:a.localToWorld(V(0,.75,1.58)),mode:1,fade:1,hit:inc.fresh?TIME.value:-9,s:1.15,fx:null});
  // cordon: two road barriers across the lanes + a cone ring (visual only: no colliders, civilians / AI paths unchanged)
  if(M.barrier&&M.cone){const ry=along==='z'?0:Math.PI/2,L=(u,w)=>along==='z'?[x+u,z+w]:[x+w,z+u];
   const bm=[[-2.2,-8.5],[2.2,8.5]].map(([u,w])=>{const[px,pz]=L(u,w);return mat4(px,0,pz,ry)});
   const cm=[];for(let i=0;i<10;i++){const a2=i/10*Math.PI*2+.3,u=Math.cos(a2)*6.4,w=Math.sin(a2)*7.2;if(Math.abs(w)>6.6&&Math.abs(u)<4.5)continue;const[px,pz]=L(u,w);cm.push(mat4(px,0,pz,R()*6.28))}
   inc.g.add(instanced(M.barrier,bm,false),instanced(M.cone,cm,false))}}
 // outermost street surface in front of the building face at height y (street facades / arcades can stand in front of the box face);
 // one ray per point at event creation only. Returns the x of that surface (falls back to the box face).
 const _rc=new T.Raycaster();
 function outerX(b,side,y,z){const fx=b.x+side*b.w/2;_rc.set(V(fx+side*7,y,z),V(-side,0,0));_rc.far=9;
  try{for(const h of _rc.intersectObjects(scene.children,true)){const o=h.object;if(!o.visible||!o.isMesh||o.material&&o.material.isShaderMaterial)continue;
    const x=h.point.x;if(Math.abs(x-fx)<2.6)return x}}catch(e){}return fx}
 const glowMat=new T.MeshBasicMaterial({color:0xff7a28,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false});
 function buildFire(inc){
  const b=bldOf(inc.x,inc.z);inc.b=b;inc.ready=true;if(!b)return;const side=Math.sign(inc.x-b.x)||1,fx=b.x+side*(b.w/2),H=top(b);inc.side=side;
  // the fire is inside: it breaks out of the shop front (low buildings) or a 2F window (taller ones); black smoke from the window above
  const fl=H>=7?3:0,zA=b.z-Math.min(2.2,b.d*.2),zW=b.z+Math.min(2.6,b.d*.22),oxA=outerX(b,side,fl+1.6,zA);inc.fl=fl;
  inc.ems.push({p:V(oxA+side*.3,fl+.95,zA),mode:2,fade:1,hit:-9,s:1.45,fx:null});
  if(H>fl+5.5){const ox2=outerX(b,side,fl+4.6,zA);inc.ems.push({p:V(ox2+side*.25,fl+4.1,zA+.3),mode:4,fade:1,hit:-9,s:1.25,fx:null})}
  const gl=new T.Mesh(scorchGeo,glowMat);gl.scale.set(2.6,1.7,1);gl.position.set(oxA+side*.05,fl+1.75,zA);gl.rotation.y=side>0?Math.PI/2:-Math.PI/2;inc.g.add(gl);inc.glow=gl;
  // scorch decal on the outer surface, around the burning opening and up the facade above it
  const y0=fl,y1=Math.min(H,fl+7.5);
  const sm=new T.Mesh(scorchGeo,scorchMat());sm.scale.set(Math.min(7,b.d*.7),y1-y0,1);sm.position.set(oxA+side*.06,(y0+y1)/2,zA);sm.rotation.y=side>0?Math.PI/2:-Math.PI/2;
  inc.scorch=sm;scene.add(sm);
  // where the trapped people are shown (visual only; their simulated positions stay where the rules put them)
  const out=side>0?Math.PI/2:-Math.PI/2,S=b.shopRoom,f=S&&S.f,shopHere=S&&S.live&&f&&Math.abs(f.nx-side)<.01&&Math.abs(f.nz)<.01;
  const zs=[zW,b.z-Math.min(3.6,b.d*.36),b.z+.6],gx=outerX(b,side,1.1,b.z)+side*.45;
  // (the city's buildings are solid boxes above the ground floor, so nobody is put "in" an upper window: they would be drawn inside the wall)
  inc.slots=[{x:gx,y:0,z:zs[0],yaw:out,k:'Wave'},{x:gx,y:0,z:zs[1],yaw:out+.5,k:'CoughCover'},{x:gx-side*.1,y:0,z:zs[2],yaw:out-.4,k:'SitHurt'}];
  if(shopHere){const P=(t,q)=>({x:f.X(t,q),z:f.Z(t,q)}),a1=P(S.i0+1.2,.9),a2=P(S.i1-1.4,Math.min(S.qb-.8,3.2)),a3=P((S.i0+S.i1)/2,Math.min(S.qb-.7,4));   // inside the shop
   inc.slots=[{x:a1.x,y:0,z:a1.z,yaw:out,k:'Wave'},{x:a2.x,y:0,z:a2.z,yaw:out+2.4,k:'CoughCover'},{x:a3.x,y:0,z:a3.z,yaw:out,k:'SitHurt'}]}}
 // outcome of an ended event: 'clear' (hero rescue), 'boom' (villain detonate), otherwise the 60 s timeout / round end
 function mark(ev,o){outs.push({type:ev.type,x:Math.round(ev.x*100)/100,z:Math.round(ev.z*100)/100,o,t:performance.now()})}
 function outcomeOf(inc){for(let i=outs.length-1;i>=0;i--){const q=outs[i];if(q.type===inc.type&&near(q,inc))return q.o}return 'timeout'}
 function end(inc){inc.live=false;inc.out=outcomeOf(inc);inc.endAge=inc.age;
  for(const v of inc.veh)v.leaveAt=inc.age+(inc.out==='boom'?14:9);
  if(inc.type==='crash'){if(inc.out==='boom'){if(inc.cars)inc.cars.forEach(charIt);for(const e of inc.ems){e.mode=2;e.fade=1}burnSites.push({x:inc.x,z:inc.z});if(burnSites.length>2)burnSites.shift()}
   else for(const e of inc.ems)e.mode=inc.out==='clear'?3:1}
  else for(const e of inc.ems)e.mode=inc.out==='clear'?3:2;
  if(inc.out==='boom'){if(inc.scorch)inc.scorch.userData.boost=1;for(const e of inc.ems)if(e.p.distanceToSquared(cam.position)<FX_FAR*FX_FAR)FB.impact(e.p,1.6)}}
 function dispose(inc){scene.remove(inc.g);for(const e of inc.ems)if(e.fx){e.fx.em=null;e.fx=null}for(const v of inc.veh)scene.remove(v.o)}
 function clearAll(keepScorch){for(const c of[...held.keys()])release(c);for(const inc of incs){dispose(inc);if(inc.scorch&&!keepScorch)scene.remove(inc.scorch)}incs=[];for(const f of pool){f.em=null;f.group.visible=false}}

 /* ---------- emergency vehicles: decorative only (no collider, never hurts anyone, no effect on civilians / fighters / AI) ---------- */
 function dispatch(inc,kind,slot){
  const tpl=M[kind];if(!tpl)return;const road=roadOf(inc.x,inc.z,true),onRoad=road.d<8&&inc.type==='crash',LANE=road.lane;
  // on-road crash: both stop before the wreck (fire engine 13 m, ambulance 26 m); otherwise fire engine abreast, ambulance just past it
  let sign=road.t>=0?1:-1;if(onRoad&&Math.abs(road.t)+26>140)sign=-sign;
  const want=onRoad?road.t+sign*(kind==='fire'?13:26):road.t+(kind==='fire'?sign*2:-sign*11);
  const dir=-sign,hx=road.ax==='z'?0:dir,hz=road.ax==='z'?dir:0,rx=-hz,rz=hx,off=road.ax==='z'?rx*LANE:rz*LANE;  // right-hand lane
  const tS=Math.max(-140,Math.min(140,want)),tE=sign*162;
  const o=tpl.clone(true);scene.add(o);
  const v={o,kind,pts:[W2(road.ax,road.c,tE,off),W2(road.ax,road.c,tS,off)],i:0,sp:0,vmax:12,yaw:Math.atan2(hx,hz),wait:0,leaveAt:1e9,gone:false,road,dir,off,tS};
  o.position.copy(v.pts[0]);o.rotation.y=v.yaw;inc.veh.push(v)}
 function leave(v){const{road,dir,off,tS}=v,k=road.ax==='z',hx=k?0:dir,hz=k?dir:0;
  if(!off){v.pts=[v.o.position.clone(),W2(road.ax,road.c,dir*162,0)];v.i=0;v.leaving=true;return}   // perimeter street (one-way): carry on out
  // U-turn into the opposite lane, then back out of the same map edge
  const c=W2(road.ax,road.c,tS,0),pts=[];for(let i=1;i<=6;i++){const a=i/6*Math.PI,u=Math.cos(a),w=Math.sin(a)*3.4;
   pts.push(V(c.x+(k?off*u:hx*w),0,c.z+(k?hz*w:off*u)))}
  pts.push(W2(road.ax,road.c,-dir*162,-off));v.pts=[v.o.position.clone(),...pts];v.i=0;v.vmax=12;v.leaving=true}
 const ahead=(v,px,pz)=>{const dx=px-v.o.position.x,dz=pz-v.o.position.z,fx=Math.sin(v.yaw),fz=Math.cos(v.yaw),f=dx*fx+dz*fz,s=Math.abs(dx*fz-dz*fx);return f>2&&f<(v.kind==='fire'?9.5:7.5)&&s<1.8};
 function drive(v,dt){
  if(v.i>=v.pts.length-1){v.sp=0;return}
  const P=v.o.position,tg=v.pts[v.i+1],dx=tg.x-P.x,dz=tg.z-P.z,d=Math.hypot(dx,dz);
  let rem=d;for(let j=v.i+1;j<v.pts.length-1;j++)rem+=v.pts[j].distanceTo(v.pts[j+1]);
  let want=Math.min(v.leaving&&v.i<6?4:v.vmax,Math.sqrt(2*3.5*rem)+.3);
  // brake for people in front (visual courtesy only; gives up after a few seconds so it can never stall)
  if(v.wait<3){let blk=false;for(const f of[F.h,F.v])if(ahead(v,f.g.position.x,f.g.position.z))blk=true;
   if(!blk)for(const c of civs)if(c.st!=='gone'&&ahead(v,c.g.position.x,c.g.position.z)){blk=true;break}
   if(blk){want=0;v.wait+=dt}else v.wait=Math.max(0,v.wait-dt*.5)}
  v.sp+=(want-v.sp)*Math.min(1,dt*(want<v.sp?3:1.2));
  const step=Math.min(d,v.sp*dt);if(d>1e-4){P.x+=dx/d*step;P.z+=dz/d*step;const y=Math.atan2(dx,dz);let dy=((y-v.yaw+Math.PI*3)%(Math.PI*2))-Math.PI;v.yaw+=dy*Math.min(1,dt*4);v.o.rotation.y=v.yaw}
  if(d<.35)v.i++}

 /* ---------- people at incidents (visual only: the body is drawn at a believable spot, the simulated civilian stays where the rules put it) ----------
    Trapped: the 3 'danger' civilians of an event (host: ev.trapped; guest: 'danger' civilians within 3 m of the synced event, in civilian order, which is
    the host's creation order). Their body group (c.bod) is offset to the incident's slot and plays its slot clip (Wave / CoughCover / SitHurt / Sit)
    instead of Cower — through a per-civilian getter on the mixer action table, so updRealCivs is untouched. Released (offset cleared) the moment the
    rules change their state (rescued / hurt / panic). Onlookers: standing walkers 14–40 m from a live event hold a phone up towards it (Photo). */
 const held=new Map();   // civ -> slot
 function patchActs(c){const r=c.real;if(!r||r._inc)return;r._inc=1;const a0=Object.assign({},r.acts);r.acts0=a0;
  Object.defineProperty(r.acts,'Cower',{configurable:true,enumerable:true,get(){return(c._incK&&a0[c._incK])||a0.Cower}});
  Object.defineProperty(r.acts,'Stand',{configurable:true,enumerable:true,get(){return(c._incSK&&a0[c._incSK])||a0.Stand}})}
 function release(c){c._incK=null;c.bod.position.x=c.bod.position.z=0;c.bod.rotation.y=0;if(c.st!=='hurt'&&c.st!=='dead'&&c.st!=='held')c.bod.position.y=0;c.mk.position.x=c.mk.position.z=0;held.delete(c)}
 function people(dt){
  const now=new Map();
  for(const inc of incs){if(!inc.live||!inc.slots||inc.g.visible===false)continue;
   let tr=inc.ev&&inc.ev.trapped&&inc.ev.trapped.length?inc.ev.trapped.filter(c=>c.st==='danger'):null;
   if(!tr){tr=[];for(const c of civs)if(c.st==='danger'&&Math.hypot(c.g.position.x-inc.x,c.g.position.z-inc.z)<3)tr.push(c)}
   tr.slice(0,3).forEach((c,i)=>now.set(c,inc.slots[i]))}
  for(const c of[...held.keys()])if(!now.has(c))release(c);
  for(const[c,sl]of now){held.set(c,sl);patchActs(c);c._incK=sl.k;const g=c.g,r=g.rotation.y,k=g.scale.x||1,dx=sl.x-g.position.x,dz=sl.z-g.position.z;
   const lx=(dx*Math.cos(r)-dz*Math.sin(r))/k,lz=(dx*Math.sin(r)+dz*Math.cos(r))/k;
   c.bod.position.set(lx,(sl.y-g.position.y)/k,lz);c.bod.rotation.y=sl.yaw-r;c.mk.position.x=lx;c.mk.position.z=lz}
  // onlookers
  const ev0=incs.filter(i=>i.live);
  for(const c of civs){if(!c.real||!c.real.holder)continue;let k=null,yaw=0;
   if(ev0.length&&c.st==='walk'&&!c.act&&(c.mv||0)<.25)for(const i of ev0){const dx=i.x-c.g.position.x,dz=i.z-c.g.position.z,d=Math.hypot(dx,dz);if(d>14&&d<40){k='Photo';yaw=Math.atan2(dx,dz);break}}
   if(k||c._incSK){patchActs(c);c._incSK=k;c.real.holder.rotation.y=k?yaw-c.g.rotation.y:0}}
 }
 /* ---------- round remnants: a burnt truck cab where a crash was detonated in the previous round (visual only, like the old event cars) ---------- */
 function placeRemnants(){if(remnants){scene.remove(remnants);remnants=null}
  if(round<=1||!burnSites.length||!M.burnt){burnSites=[];return}
  remnants=new T.Group();for(const s of burnSites){const road=roadOf(s.x,s.z),o=M.burnt.clone(true),k=road.d<8;
   const kerb=k?road.c+Math.sign((road.ax==='z'?s.x:s.z)-road.c||1)*4.2:0;
   if(k&&road.ax==='z')o.position.set(kerb,0,s.z);else if(k)o.position.set(s.x,0,kerb);else o.position.set(s.x,0,s.z);
   o.rotation.y=(road.ax==='z'?0:Math.PI/2)+(R()-.5)*.5;remnants.add(o)}
  scene.add(remnants);burnSites=[]}

 /* ---------- street dressing: extra hydrants, edge guardrails, extinguishers in venues ---------- */
 let built=false,dress=null,extG=null,extSig='';
 function buildDress(){if(built)return;built=true;if(dress){scene.remove(dress);dress=null}dress=new T.Group();
  if(M.hydrant){const L=[];for(const c of ROADS){for(const t of[-114,86])L.push([c-7.75,t]);for(const t of[-86,114])L.push([t,c+7.75])}
   const ok=L.filter(([x,z])=>lamps.every(l=>Math.hypot(l.g.position.x-x,l.g.position.z-z)>1.6)&&!cols.some(c=>!c.off&&c.kind==='prop'&&x>c.x0-.6&&x<c.x1+.6&&z>c.z0-.6&&z<c.z1+.6));
   const hs=1/Math.max(.01,new T.Box3().setFromObject(M.hydrant).getSize(_v).y)*.75;
   for(const[x,z]of ok)dress.add(instancedC(M.hydrant,[mat4(x,.18,z,R()*6.28,hs)],false));dress.userData.hy=ok}
  if(M.rail)for(const c of ROADS)for(const s of[-1,1]){   // median, last 9 m before the perimeter street; one culled group per road end
   dress.add(instancedC(M.rail,[130.2,134.6].map(t=>mat4(c,0,s*t,Math.PI/2)),false),instancedC(M.rail,[130.2,134.6].map(t=>mat4(s*t,0,c,0)),false))}
  scene.add(dress)}
 function buildExt(){const VEN=window.urbanVenues;if(!VEN||!M.ext)return;const sig=VEN.list.length+':'+VEN.list.map(s=>s.b.x+s.b.z).join(',');if(sig===extSig)return;extSig=sig;
  if(extG){scene.remove(extG);extG=null}if(!VEN.list.length)return;
  const ms=VEN.list.map(s=>{const p=s.W(s.i1-s.dc-.45,s.qb-.12),f=s.f;return mat4(p.x,.62,p.z,Math.atan2(-f.nx,-f.nz)+Math.PI,1.2)});
  extG=new T.Group();ms.forEach(m=>extG.add(instancedC(M.ext,[m],false)));extG.userData.list=VEN.list.slice();extG.userData.ms=ms;scene.add(extG)}
 function updExt(){if(!extG)return;const L=extG.userData.list;   // one small group per venue, drawn only close by
  L.forEach((s,i)=>{extG.children[i].visible=s.vis&&!s.b.dead&&Math.abs(cam.position.x-s.b.x)+Math.abs(cam.position.z-s.b.z)<32})}

 /* ---------- per frame ---------- */
 let OFF=false;   // window.__inc.off(true): show the game exactly as before this layer (for before/after comparisons); off(false) brings it back
 let offVis=[];
 function setOff(v){OFF=!!v;if(!OFF){for(const o of offVis)o.visible=true;offVis=[];return}offVis=[...incs.map(i=>i.g),dress,extG,remnants].filter(o=>o&&o.visible);for(const c of[...held.keys()])release(c);for(const c of civs){c._incSK=null;if(c.real&&c.real.holder)c.real.holder.rotation.y=0}
  for(const inc of incs){inc.g.visible=false;if(inc.scorch)inc.scorch.visible=false;for(const v of inc.veh)v.o.visible=false;if(inc.live)for(const m of origOf(inc))m.visible=true}
  FB.hidden(true);for(const o of[dress,extG,remnants])if(o)o.visible=false}
 function update(now){
  if(OFF){lastNow=now;return}
  const dt=Math.min(.05,Math.max(0,(now-(lastNow||now))/1000));lastNow=now;if(!dt&&clockT)return;clockT+=dt;TIME.value=clockT;
  if(!built&&M.hydrant&&M.rail&&lamps.length)buildDress();
  if((qT-=dt)<=0){qT=1;maxFX=document.querySelector('[data-art-quality=low][aria-pressed=true]')?2:FXN;buildExt();outs=outs.filter(q=>now-q.t<15000)}
  updExt();
  const live=state==='play'||state==='intro'||state==='between';
  // match events <-> incidents
  for(const inc of incs)inc.seen=false;
  if(live)for(const ev of events){let inc=incs.find(i=>i.live&&i.type===ev.type&&near(i,ev));if(!inc){const f=(ev.t||0)<2;inc=create(ev);inc.fresh=f;if(f)for(const e of inc.ems)if(inc.type==='crash')e.hit=TIME.value}
   inc.seen=true;inc.ev=ev;if(ev.t>inc.age)inc.age=ev.t}
  for(const inc of incs){if(inc.live&&!inc.seen)end(inc);inc.age+=dt;
   if(!inc.ready&&inc.type==='crash'&&M.sedan&&M.pickup)buildCrash(inc);
   const ea=inc.age-inc.endAge;
   if(inc.live){if(!inc.veh.length&&inc.age>=4.5){dispatch(inc,'fire');dispatch(inc,'amb')}
    if(inc.scorch)inc.scorch.material.opacity=Math.min(.95,inc.age/25)}
   else{for(const e of inc.ems){
     if(inc.type==='crash'&&inc.out==='boom'){if(ea>10){e.mode=3;e.fade=Math.max(0,1-(ea-10)/9)}}
     else if(inc.type==='fire'&&inc.out!=='clear'){if(ea>(inc.out==='boom'?8:4)){e.mode=3;e.fade=Math.max(0,1-(ea-(inc.out==='boom'?8:4))/12)}}
     else e.fade=Math.max(0,1-ea/12)}
    if(inc.scorch&&inc.scorch.userData.boost)inc.scorch.material.opacity=Math.min(1,inc.scorch.material.opacity+dt*.3)}
   if(inc.scorch)inc.scorch.visible=!(inc.b&&(inc.b.dead||inc.b.frame||inc.b.falling));
   for(const v of inc.veh){if(!v.leaving&&inc.age>=v.leaveAt&&v.i>=v.pts.length-1)leave(v);
    const dist=v.o.position.distanceToSquared(cam.position),act=v.i<v.pts.length-1;
    if(act)drive(v,dt);v.o.visible=dist<170*170;if(v.leaving&&!act)v.gone=true}
   for(const v of inc.veh)if(v.gone)scene.remove(v.o);inc.veh=inc.veh.filter(v=>!v.gone);
   // wrecks + cordon stay a little after the end, then go once the smoke is gone (or the camera is away)
   if(!inc.live){const far=Math.hypot(cam.position.x-inc.x,cam.position.z-inc.z)>32,ttl=inc.type==='crash'?(inc.out==='boom'?19:13):20;
    if(ea>ttl&&(far||ea>45))inc.g.visible=false;if(inc.g.visible===false&&!inc.veh.length&&ea>ttl)inc.dead=true}}
  for(const inc of incs)if(inc.dead){dispose(inc)}incs=incs.filter(i=>!i.dead);
  // FX pool: nearest emitters within range, at most maxFX
  const cand=[];for(const inc of incs)if(inc.g.visible!==false)for(const e of inc.ems){if(e.fade<=.01){if(e.fx){e.fx.em=null;e.fx=null}continue}e.d=e.p.distanceToSquared(cam.position);if(e.d<FX_FAR*FX_FAR){e.k=e.d*(inc.live?1:3);cand.push(e)}else if(e.fx){e.fx.em=null;e.fx=null}}
  cand.sort((a,b)=>a.k-b.k);const keep=new Set(cand.slice(0,maxFX));
  for(const f of pool)if(f.em&&!keep.has(f.em)){f.em.fx=null;f.em=null}
  for(const e of keep)if(!e.fx){let f=pool.find(p=>!p.em);if(!f&&pool.length<FXN){f=makeFX();pool.push(f)}if(f){f.em=e;e.fx=f}}
  for(const f of pool)if(f.em)f.update(f.em);
  FB.step(dt);
  // original placeholder meshes: cars hidden once the wreck models are in; cones / smoke balls only as the far fallback when no FX is assigned
  for(const inc of incs){if(!inc.live)continue;const hasFX=inc.ems.some(e=>e.fx),ms=origOf(inc);
   for(const m of ms){if(m.geometry===carGeo)m.visible=!inc.cars;else if(m.material===fireM||m.material===smokeM)m.visible=!hasFX}}
  // fire glow in the burning opening (flicker), off once the fire is out
  for(const inc of incs)if(inc.glow){const on=inc.ems.some(e=>e.mode===2&&e.fade>.05);inc.glow.visible=on;if(on)inc.glow.material.opacity=.55+.3*Math.sin(clockT*17+inc.x)*Math.sin(clockT*7.3)}
  people(dt);
  // warning lights: amber / blue alternate (emissive only, no dynamic lights)
  const ph=Math.sin(clockT*11)>0;for(const m of flashM)m.emissiveIntensity=/^blue/.test(m.name)?(ph?3.2:.15):(ph?.15:3.2);
 }
 return {_incs:()=>incs,update,mark,startRound:()=>{clearAll(false);placeRemnants()},outs:()=>{const n=performance.now();return outs.filter(q=>n-q.t<6000).map(q=>[q.type,q.x,q.z,q.o])},
  netIn:ix=>{if(!Array.isArray(ix))return;for(const[type,x,z,o]of ix)if(!outs.some(q=>q.type===type&&near(q,{x,z})&&q.o===o))outs.push({type,x,z,o,t:performance.now()})},
  guestOrig:m=>{guestMs=m},off:setOff,fb:()=>FB.count(),
  _hide:h=>{for(const i of incs){i.g.visible=!h;if(i.scorch)i.scorch.visible=!h;for(const v of i.veh)v.o.visible=!h}FB.hidden(h);for(const o of[dress,extG,remnants])if(o)o.visible=!h},  // test helper
  stats:()=>({incs:incs.length,live:incs.filter(i=>i.live).length,fx:pool.filter(f=>f.em).length,pool:pool.length,veh:incs.reduce((s,i)=>s+i.veh.length,0),models:Object.keys(M),failed:failed.slice(),
   remnants:remnants?remnants.children.length:0,burnSites:burnSites.length,ext:extG?extG.userData.ms.length:0,dress:dress?dress.children.map(g=>g.children[0]&&g.children[0].count):[],hydrants:dress&&dress.userData.hy||[]}),
  _incs:()=>incs};
})();
{ // INC hooks — wrap only; the originals run unchanged and first
 const det0=detonate;detonate=function(ev,by){INC.mark(ev,'boom');return det0(ev,by)};
 const res0=resolveEvent;resolveEvent=function(ev){INC.mark(ev,'clear');return res0(ev)};
 const sr0=startRound;startRound=function(){const r=sr0.apply(this,arguments);try{INC.startRound()}catch(e){console.warn('INC round',e)}return r};
 const au0=Art.update;Art.update=function(now){au0(now);try{INC.update(now)}catch(e){console.warn('INC',e)}};
 window.__inc=INC;
 if(!INC.vehPts)INC.vehPts=()=>{const out=[];try{for(const inc of (INC._incs?INC._incs():[]))for(const v of inc.veh||[])if(v.o)out.push([v.o.position.x,v.o.position.z,6])}catch(e){}return out};   // TRAF hook: rescue vehicles block demo traffic
}
/* ===================== /INC ===================== */
/* ===================== [REST-2] 寫實餐廳（Amazon Lumberyard Bistro, CC BY 4.0）整合成 MAP01 的一棟真正城市建築 =====================
   ・位置：REST_LOT（[REST-1] 移出的 (28,-72) 地塊）東南角，正面朝中央廣場（z=-50 主幹道）、側面朝 x=50 主幹道，轉角入口對著兩條主幹道交口。
   ・規則：這棟樓在 blds 裡是一般的可倒建築（razable、四根承重角柱 initPillars、hp=h*25），被打時走原本的 hitCol→hitBld→pillarHit→startFall→impact；
     整棟倒塌的時機完全由原規則決定。餐廳引擎（rest_engine.js / RSTG）只負責「局部」破壞的視覺與局部碰撞：破窗（glass 碰撞＝原本的 breakCol 規則）、
     牆面龜裂→剝落→破洞（破洞貫穿後該段牆的 bld 碰撞關閉，可穿越）、樓板開洞（反派重擊腳下樓板／家具砸落，只是局部，不扣建築 hp）、家具推擠與投擲（不加傷害）。
     引擎裡的柱、梁永不因局部打擊而斷（整合版 hitCol hp 下限 1），所以不會產生額外的連鎖倒塌。
   ・抓取／投擲：沿用情境鍵 bCtx（R 鍵）。靠近可抓的家具時顯示「抓取」，拿著時顯示「投擲」（攻擊也會順手丟出）。投擲物只破壞與推擠，不加傷害。
   ・效能：60 m 內（遲滯 66 m）才顯示室內高細節並步進物理；遠處只畫簡化外殼（5 個材質）。物理世界只在有活動剛體或有角色在 14 m 內時步進。
   ・連線：房主權威。客機以 __rest.inp(s.rs) 重播房主的局部破壞事件（破窗／牆洞／樓板）並同步被移動過的家具（最多 14 件）；碰撞開關仍走原本的 offStr。 */
{
const RWrap=f=>{try{return f()}catch(e){console.warn('REST',e)}};
const RG=window.RSTG,RC=window.CANNON;
const RS={ok:false,ready:false,b:null,cols:[],k:0,seq:0,log:[],gk:null,gseq:-1,near:false,far:null,outer:null,det:null,held:new Map(),zones:[],inHit:false,replay:false,stat:{}};
window.__rest=RS;
if(RG&&RC&&RG.boot){
 RWrap(()=>{RG.boot({renderer,scene,camera:cam,shake:a=>shake(a)});RG.initMats();RG.initFX();RG.loadFractures().catch(e=>console.warn('REST frac',e));
  // 所有家具 GLB 先平行解析（之後 buildFurnish 的 await 都直接命中快取）
  RS.pre=Promise.all(Object.keys(window.REST_BIN||{}).filter(k=>/^[gp]_/.test(k)).map(k=>window.RSTL.glb(k,true).catch(()=>null)))});
 RS.ok=true;RS.GX0=RG.GX.slice();RS.GZ0=RG.GZ.slice();
 const V3=T.Vector3,_q=new T.Quaternion(),_m3=new T.Matrix3();
 const guest=()=>{const N=window.URBAN_NET;return !!N&&(N.mode==='guest'||N.mode==='spect')}; // net.js 的 NET 在另一個區塊，經 window.URBAN_NET 取得
 /* ---------- 局部破壞事件記錄（房主）／抑制（客機只接受重播） ---------- */
 const dmg0=RG.damageAt;
 RG.damageAt=function(e,wp,dir,power,src,speed){if(!e||!RS.ready||RS.dead)return;if(guest()&&!RS.replay)return;
  if(!guest()){const r2=v=>Math.round(v*100)/100;RS.log.push({s:++RS.seq,t:performance.now(),a:[RS.seq,0,e.id,r2(wp.x),r2(wp.y),r2(wp.z),r2(dir.x),r2(dir.y),r2(dir.z),r2(power),r2(speed||0)]});if(RS.log.length>240)RS.log.shift()}
  return dmg0.apply(this,arguments)};
 const logEv=a=>{if(guest())return;RS.log.push({s:++RS.seq,t:performance.now(),a:[RS.seq,...a]});if(RS.log.length>240)RS.log.shift()};
 /* ---------- 主遊戲碰撞（cols）由引擎的靜態剛體產生（世界座標，皆為軸向對齊） ---------- */
 function shapeBox(body,i){const s=body.shapes[i],h=s.halfExtents,o=body.shapeOffsets[i],q=body.quaternion;_q.set(q.x,q.y,q.z,q.w);
  const c=new V3(o.x,o.y,o.z).applyQuaternion(_q).add(new V3(body.position.x,body.position.y,body.position.z));
  _m3.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(_q));const e=_m3.elements;
  const hx=Math.abs(e[0])*h.x+Math.abs(e[3])*h.y+Math.abs(e[6])*h.z,hy=Math.abs(e[1])*h.x+Math.abs(e[4])*h.y+Math.abs(e[7])*h.z,hz=Math.abs(e[2])*h.x+Math.abs(e[5])*h.y+Math.abs(e[8])*h.z;
  return{x0:c.x-hx,x1:c.x+hx,y0:c.y-hy,y1:c.y+hy,z0:c.z-hz,z1:c.z+hz}}
 const uni=(a,b)=>a?{x0:Math.min(a.x0,b.x0),x1:Math.max(a.x1,b.x1),y0:Math.min(a.y0,b.y0),y1:Math.max(a.y1,b.y1),z0:Math.min(a.z0,b.z0),z1:Math.max(a.z1,b.z1)}:{...b};
 function mkCols(b,OX,OZ){const out=[],add=o=>{const c=addCol({...o,rst:o.rst||{}});out.push(c);return c};
  for(const bd of RG.W.bodies){if(bd.type!==RC.Body.STATIC||!bd.el)continue;const e=bd.el,k=e.kind;
   if(k==='wall'){let all=null;const strips={};e.cells.forEach((cl,ci)=>{const bx=shapeBox(bd,ci);all=uni(all,bx);(strips[cl.i]=strips[cl.i]||{bx:null,cells:[]});strips[cl.i].bx=uni(strips[cl.i].bx,bx);strips[cl.i].cells.push(cl)});
    const fl=(e.L||0)*RG.FH;e._mc={panel:add({...all,kind:'bld',ref:b,rst:{e,t:'wall'}}),strips:[]};
    for(const i in strips){const s=strips[i];const band=s.cells.filter((cl,j)=>{const by=s.bx;return true});const c=add({...s.bx,kind:'bld',ref:b,off:true,rst:{e,t:'strip',i:+i}});c.band=s.cells.filter(cl=>{const cy=e.cy-e.h/2+(cl.j+.5)*e.h/e.ny;return cy>fl+.15&&cy<fl+1.95});e._mc.strips.push(c)}}
   else if(k==='glass'){e._mc={glass:add({...shapeBox(bd,0),kind:'glass',m:new T.Object3D(),rst:{e,t:'glass'}})}}
   else if(k==='slab'){e._mc={subs:e.sub.map((s,i)=>add({...shapeBox(bd,i),kind:'slab',rst:{e,t:'slab',s}}))}}
   else if(k==='col'||k==='beam'||e.mk==='bld'){const c=add({...shapeBox(bd,0),kind:'bld',ref:b,rst:{e,t:k}});e._mc={c};if(k==='col'&&e.L===0&&e.i===4&&e.j===3)b.col=c}
   else if(e.mk==='ramp'){const[x,z0,z1,y0,y1]=e.fl,lo=Math.min(y0,y1),hi=Math.max(y0,y1),inc=(z1>z0)===(y1>y0);
    add({x0:x-.6+OX,x1:x+.6+OX,z0:Math.min(z0,z1)+OZ,z1:Math.max(z0,z1)+OZ,y0:lo,y1:hi,kind:'ramp',ramp:{axis:'z',dir:inc?1:-1}})}
   else if(e.mk==='landing'||e.mk==='wall'||e.mk==='prop')add({...shapeBox(bd,0),kind:e.mk})}
  // 吧台（家具階段才建立剛體；主遊戲碰撞在此同步建立，維持 cols 順序固定）
  for(const[x,z,w,d,h]of[[4.03,-3.78+.43,6.3,.66,1.15],[4.03,-3.78-1.75,6.4,.55,2.4],[.95,-3.78-.6,.5,1.6,1.15]])add({x0:x-w/2+OX,x1:x+w/2+OX,z0:z-d/2+OZ,z1:z+d/2+OZ,y0:0,y1:h,kind:'prop'});
  return out}
 RG.onChange=function(e){const m=e&&e._mc;if(!m)return;
  if(e.kind==='wall'){if(e.state==='failed'){m.panel.off=true;for(const s of m.strips)s.off=true}
   else{m.panel.off=true;for(const s of m.strips)s.off=!s.band.some(cl=>cl.alive)}}
  else if(e.kind==='glass'){if(!m.glass.off){m.glass.off=true}}
  else if(e.kind==='slab'){m.subs.forEach(c=>{c.off=!e.ok||!c.rst.s.alive})}
  flowDirty=true};
 /* ---------- 遠景簡化外殼（5 個材質） ---------- */
 function farShell(parent,OX,OZ){const M=RG.M,Mg=new RG.Merge('far'),dark=new T.MeshStandardMaterial({color:0x1d272c,roughness:.18,metalness:.55});
  const box=(w,h,d,x,y,z,m)=>{const g=RG.boxGeo(w,h,d,1.6);Mg.add(g,new T.Matrix4().makeTranslation(x+OX,y,z+OZ),m)};
  box(16,3.0,12,0,1.5,0,[dark,M.brick,M.stucco,M.stucco,dark,M.brick]);box(16.1,.6,12.1,0,3.3,0,M.stucco);box(16,3.0,12,0,5.1,0,M.brick);box(16.1,.6,12.1,0,6.9,0,M.stucco);
  for(const[x,z,w,d]of[[0,6.1,16.4,.2],[0,-6.1,16.4,.2],[8.1,0,.2,12],[-8.1,0,.2,12]])box(w,1.05,d,x,7.72,z,M.stucco);box(4.2,2.6,4.2,-6,8.5,-4,M.stucco);
  for(const gx of RG.GX)for(const gz of RG.GZ)if(Math.abs(gx)===8||Math.abs(gz)===6)box(.47,3.6,.47,gx,1.8,gz,M.granite);
  for(let i=0;i<4;i++)box(2.4,1.7,.06,-6+i*4,4.45,6.02,dark);for(let j=0;j<3;j++)box(.06,1.7,2.4,8.02,4.45,-4+j*4,dark);
  const g=new T.Group();Mg.build(g,{cast:true});parent.add(g);return g}
 /* ---------- 建造（在所有 buildCity 包裝之後） ---------- */
 RS.build=function(lite){if(RS.outer){scene.remove(RS.outer);RS.outer.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.userData.own)o.geometry.dispose()});RS.outer=null}RS.ready=false;RS.dead=false;RS.falling=false;RS.b=null;RS.cols=[];RS.held.clear();RS.log.length=0;RS.k++;RS.zones=[];
  for(const bd of RG.W.bodies.slice())RG.W.removeBody(bd);for(const c of RG.W.constraints.slice())RG.W.removeConstraint(c);RG.clearFX();RS.proxy=null;
  if(!REST_LOT)return;const L=REST_LOT,OX=L.x1-8.3,OZ=L.z1-6.3;RS.OX=OX;RS.OZ=OZ;
  RG.GX.splice(0,RG.GX.length,...RS.GX0);RG.GZ.splice(0,RG.GZ.length,...RS.GZ0);
  const outer=new T.Group();outer.name='rest';scene.add(outer);const det=new T.Group();outer.add(det);RS.outer=outer;RS.det=det;
  RG.buildStructure(det);
  // 第一次平移：結構（物件、剛體、構件座標）→ 世界座標
  const shiftBody=bd=>{for(const v of[bd.position,bd.previousPosition,bd.interpolatedPosition]){v.x+=OX;v.z+=OZ}bd.aabbNeedsUpdate=true};
  for(const o of det.children){o.position.x+=OX;o.position.z+=OZ}for(const bd of RG.W.bodies)shiftBody(bd);
  for(const e of RG.els)if(e.pos){e.pos.x+=OX;e.pos.z+=OZ}for(const e of RG.els)if(e.kind==='wall'){e.cx+=OX;e.cz+=OZ}
  RS.zones=(RG.camZones||[]).map(q=>({x0:q.x0+OX,x1:q.x1+OX,z0:q.z0+OZ,z1:q.z1+OZ,dist:q.dist,fade:q.fade}));
  const h=8.25,b={m:outer,mat:RG.M.brick,x:OX,z:OZ,w:16.45,d:12.45,h,hp:(REST_LOT&&REST_LOT.h0||h)*25,max:(REST_LOT&&REST_LOT.h0||h)*25,dead:false,frame:false,razable:true,ts:1,flash:0,unstable:false,uT:0,ring:null,rst:true};   // keeps the original lot's durability (same difficulty as before)
  RS.cols=mkCols(b,OX,OZ);if(!b.col)b.col=RS.cols.find(c=>c.kind==='bld');blds.push(b);initPillars(b);RS.b=b;flowDirty=true;
  RS.far=farShell(outer,OX,OZ);RS.far.visible=true;det.visible=false;RS.near=false;
  if(lite)return; // 載入時的選單背景城市：只建碰撞與遠景外殼（不載家具），開局時再完整建造
  const nC=det.children.length,nB=RG.W.bodies.length,k=RS.k;
  (RS.pre||Promise.resolve()).then(()=>k===RS.k?RG.buildFurnish(det):null).then(()=>{if(!RG.furn.length&&k===RS.k)return;if(k!==RS.k)return;
   // 第二次平移：家具階段新增的物件／剛體（合併網格內是原點座標）；家具 InstancedMesh 的矩陣直接取自剛體（世界座標）不平移
   const inst=new Set();for(const n in RG.FT){const t=RG.FT[n];for(const m of[...(t.hi||[]),...(t.loM||[]),...(t.exM||[])])inst.add(m)}
   det.children.slice(nC).forEach(o=>{if(!inst.has(o)){o.position.x+=OX;o.position.z+=OZ}});
   RG.W.bodies.slice(nB).forEach(shiftBody);
   for(const f of RG.furn){f.home[0]+=OX;f.home[2]+=OZ;f.dirty=true}for(const d of RG.decor)if(d.obj&&!d.obj.parent){d.obj.position.x+=OX;d.obj.position.z+=OZ}
   for(let i=0;i<RG.GX.length;i++)RG.GX[i]+=OX;for(let i=0;i<RG.GZ.length;i++)RG.GZ[i]+=OZ;
   if(guest())for(const f of RG.furn){f.body.type=RC.Body.KINEMATIC;f.body.updateMassProperties()}
   RS.ready=true;RS.near=null}).catch(e=>console.warn('REST furnish',e))};
 /* ---------- 主遊戲事件 → 局部破壞 ---------- */
 const nearestPt=(c,x,y,z)=>new V3(Math.max(c.x0,Math.min(c.x1,x)),Math.max(c.y0+.05,Math.min(c.y1-.05,y)),Math.max(c.z0,Math.min(c.z1,z)));
 const alive=()=>RS.ready&&RS.b&&!RS.b.dead&&!RS.b.falling&&!RS.b.frame;
 RS.onHit=function(c,dmg,by,px,pz,py){if(!alive()||!c.rst||!c.rst.e)return;const e=c.rst.e;if(e.kind==='glass')return;
  const p=by&&by.g?by.g.position:{x:px,y:(py||1)-.5,z:pz};const hy=p.y+1.15,q=nearestPt(c,px,hy,pz);const d=new V3(q.x-p.x,0,q.z-p.z);if(d.lengthSq()<1e-4)d.set(Math.sin(by?by.face:0),0,Math.cos(by?by.face:0));d.normalize();
  const heavy=dmg>=40;RG.damageAt(e,q,d,heavy?2.2:1,'main',heavy?9:4)};
 RS.onGlass=function(c,by){if(!RS.ready||!c.rst)return;const e=c.rst.e;if(!e.ok)return;let d=null;if(by&&by.g){const p=by.g.position;d=new V3(e.obj.position.x-p.x,0,e.obj.position.z-p.z).normalize()}
  const r2=v=>Math.round(v*100)/100;logEv([1,e.id,0,0,0,d?r2(d.x):0,0,d?r2(d.z):0,0,0]);RG.shatter(e,null,d,7)};
 RS.blast=function(x,z,dmg){if(!alive())return;const P=new V3(x,1.2,z);for(const e of RG.els){if(!e.ok)continue;
   if(e.kind==='glass'){const g=e._mc&&e._mc.glass;const c=new V3(e.obj.position.x,e.obj.position.y,e.obj.position.z);if(c.distanceTo(P)<14&&g&&!g.off)breakCol(g,null)}
   else if(e.kind==='wall'&&e.obj&&e._mc){const c=e._mc.panel,q=nearestPt(c,x,1.2+(e.L||0)*RG.FH,z);if(q.distanceTo(P)<7){const d=q.clone().sub(P).setY(0).normalize();RG.damageAt(e,q,d,3,'blast',9)}}}};
 RS.cornerDown=function(q){if(!alive())return;let best=null,bd=1e9;for(const e of RG.els)if(e.kind==='col'&&e.L===0&&(e.i===0||e.i===4)&&(e.j===0||e.j===3)){const d=Math.hypot(e.pos.x-q.x,e.pos.z-q.z);if(d<bd){bd=d;best=e}}
  if(!best)return;const d=new V3(best.pos.x-RS.b.x,0,best.pos.z-RS.b.z).normalize().negate();for(const y of[.6,1.2,1.8]){const p=best.pos.clone();p.y=y;p.addScaledVector(d,-.24);RG.damageAt(best,p,d,4,'corner',9)}};
 /* ---------- 抓取／投擲（房主執行；客機只送出 R/情境鍵） ---------- */
 const fwd=f=>new V3(Math.sin(f.face||0),0,Math.cos(f.face||0));
 RS.nearFurn=function(f){if(!RS.ready||!RS.near||RS.b.dead||RS.b.falling)return null;const p=f.g.position,fw=fwd(f);let best=null,bs=1e9;
  for(const it of RG.furn){if(it.t.mass>60||it.held)continue;const bp=it.body.position,dx=bp.x-p.x,dz=bp.z-p.z,dy=bp.y-p.y,dd=Math.hypot(dx,dz);if(dd>1.7||dy<-.6||dy>1.4)continue;
   const dot=(dx*fw.x+dz*fw.z)/Math.max(.01,dd);if(dot<-.2)continue;const s=dd-dot*.6;if(s<bs){bs=s;best=it}}return best};
 RS.heldBy=f=>RS.held.get(f)||null;
 function grab(f,it){const bd=it.body;bd.type=RC.Body.KINEMATIC;bd.mass=0;bd.updateMassProperties();bd.collisionResponse=false;bd.velocity.set(0,0,0);bd.angularVelocity.set(0,0,0);it.held=true;if(it.extra&&RG.detachExtra)RG.detachExtra(it);RS.held.set(f,it);it.mvT=3}
 function release(f,throwIt){const it=RS.held.get(f);if(!it)return;RS.held.delete(f);it.held=false;const bd=it.body;bd.type=RC.Body.DYNAMIC;bd.mass=it.t.mass;bd.updateMassProperties();bd.collisionResponse=true;bd.wakeUp();
  if(throwIt){const fw=fwd(f),sp=it.t.mass>35?10:14,p=f.g.position;bd.position.set(p.x+fw.x*.75,p.y+1.25,p.z+fw.z*.75);bd.previousPosition.copy(bd.position);bd.interpolatedPosition.copy(bd.position);bd.velocity.set(fw.x*sp+(f.vx||0)*.3,1.4,fw.z*sp+(f.vz||0)*.3);bd.angularVelocity.set(2.5,1.5,-2);it.thrown=2.5;it.by=f;it.pushed=new Set();RG.sfx('chip',new V3(bd.position.x,bd.position.y,bd.position.z),.35,.6)}it.mvT=3}
 RS.ctx=function(f){if(RS.held.get(f))release(f,true);else{const it=RS.nearFurn(f);if(it)grab(f,it)}};
 RS.ctxWanted=f=>!guest()&&RS.ready&&state==='play'&&!f.ride&&!f.chan&&!(f.stun>0)&&!(nearCube(f)&&f.gauge>=100)&&!liftAct(f)&&(!!RS.held.get(f)||!!RS.nearFurn(f));
 /* ---------- 每幀 ---------- */
 const HSTEP=1/60;let acc=0,nearT=0;
 function proxies(dt){if(!RS.proxy){RS.proxy=[F.h,F.v].map(f=>{const bd=new RC.Body({mass:0,type:RC.Body.KINEMATIC,collisionFilterGroup:2,collisionFilterMask:4|8});bd.addShape(new RC.Sphere(.42),new RC.Vec3(0,.5,0));bd.addShape(new RC.Sphere(.38),new RC.Vec3(0,1.25,0));RG.W.addBody(bd);return{f,bd}})}
  for(const x of RS.proxy){const p=x.f.g.position,bd=x.bd,on=x.f.g.visible&&!x.f.ride,ty=on?p.y:-60;const dx=p.x-bd.position.x,dy=ty-bd.position.y,dz=p.z-bd.position.z;
   if(Math.abs(dx)+Math.abs(dy)+Math.abs(dz)>1.5||dt<=0){bd.position.set(p.x,ty,p.z);bd.previousPosition.copy(bd.position);bd.velocity.set(0,0,0)}else bd.velocity.set(dx/dt,dy/dt,dz/dt)}}
 function physics(dt){let awake=false;for(const bd of RG.W.bodies)if(bd.type===RC.Body.DYNAMIC&&bd.sleepState!==RC.Body.SLEEPING){awake=true;break}
  const fx=[F.h,F.v].some(f=>Math.hypot(f.g.position.x-RS.b.x,f.g.position.z-RS.b.z)<14);
  if(!awake&&!fx&&!RS.held.size){acc=0;return 0}
  acc+=dt;let n=0;while(acc>=HSTEP&&n<3){RG.W.step(HSTEP);acc-=HSTEP;n++}if(n===3&&acc>HSTEP)acc=HSTEP*.5;
  const a=acc/HSTEP;for(const bd of RG.W.bodies){if(bd.type===RC.Body.STATIC)continue;if(bd.sleepState===RC.Body.SLEEPING){bd.interpolatedPosition.copy(bd.position);bd.interpolatedQuaternion.copy(bd.quaternion);continue}
   bd.previousPosition.lerp(bd.position,a,bd.interpolatedPosition);bd.previousQuaternion.slerp(bd.quaternion,a,bd.interpolatedQuaternion)}return n}
 RS.update=function(dt){if(!RS.ok||!RS.b)return;const b=RS.b;RS.guestMode=guest();if(b.dead){if(RS.det)RS.det.visible=false;return}
  // LOD（60 m 進／66 m 出）
  const c=cam.position;let d=Math.hypot(c.x-b.x,c.z-b.z);for(const f of[F.h,F.v])d=Math.min(d,Math.hypot(f.g.position.x-b.x,f.g.position.z-b.z));
  const near=RS.ready&&(RS.near?d<66:d<60);if(near!==RS.near){RS.near=near;RS.det.visible=near;RS.far.visible=!near}
  if(RS.guestMode&&RS.pend){const p=RS.pend;RS.pend=null;RWrap(()=>applyIn(p))}
  if(!near||b.falling)return;
  const t0=performance.now();
  if(!RS.guestMode)proxies(dt);
  const n=physics(dt);
  const df=RG.defer.splice(0);for(const fn of df)RWrap(fn);
  RWrap(()=>{RG.updateStructure(dt);RG.updateChunks(dt);RG.updateFurn();RG.updateCustom();RG.updateFX(dt)});
  // LOD：某一階層沒有任何家具在用時整個 InstancedMesh 不畫（省 draw call）
  for(const n in RG.FT){const t=RG.FT[n];if(!t.loM||!t.list.length)continue;let h=0,l=0;for(const f of t.list){if(f.lod===1)l=1;else h=1}for(const m of t.hi)m.visible=!!h;for(const m of t.loM)m.visible=!!l;if(t.exM)for(const m of t.exM)m.visible=!!h}
  // 搬運：舉在頭上；攻擊時順手丟出；受控／暈眩／搭電梯時放下
  for(const[f,it]of[...RS.held]){if(f.stun>0||f.ride||f.chan){release(f,false);continue}if(f.swing>.2&&!it.sw){it.sw=1;release(f,true);continue}if(f.swing<=0)it.sw=0;
   const p=f.g.position,fw=fwd(f),bd=it.body;bd.position.set(p.x+fw.x*.3,p.y+1.95+it.t.size.y*.5,p.z+fw.z*.3);bd.quaternion.setFromAxisAngle(new RC.Vec3(0,1,0),f.face||0);
   bd.previousPosition.copy(bd.position);bd.interpolatedPosition.copy(bd.position);bd.interpolatedQuaternion.copy(bd.quaternion);it.dirty=true}
  // 投擲物推擠角色（不加傷害）
  if(!RS.guestMode)for(const it of RG.furn){if(!(it.thrown>0)||!it.by)continue;it.thrown-=dt;const bp=it.body.position,v=it.body.velocity,sp=Math.hypot(v.x,v.z);if(sp<4)continue;
   for(const f of[F.h,F.v]){if(f===it.by||it.pushed.has(f))continue;const p=f.g.position;if(Math.hypot(bp.x-p.x,bp.z-p.z)<.9&&bp.y>p.y-.2&&bp.y<p.y+2.2){it.pushed.add(f);f.kb.x+=v.x/sp*6;f.kb.z+=v.z/sp*6}}}
  for(const it of RG.furn){if(it.body.sleepState!==RC.Body.SLEEPING||it.held)it.mvT=3;else if(it.mvT>0)it.mvT-=dt}
  RS.stat.ms=performance.now()-t0;RS.stat.steps=n};
 /* ---------- 連線：房主 → 客機 ---------- */
 RS.out=function(){if(!RS.ready)return null;const now=performance.now(),q=[];for(const L of RS.log)if(now-L.t<8000)q.push(L.a);if(q.length>120)q.splice(0,q.length-120);
  const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1000)/1000,fs=[];
  RG.furn.forEach((it,i)=>{if(!(it.mvT>0)||fs.length>=14)return;const p=it.body.position,o=it.body.quaternion;fs.push([i,r2(p.x),r2(p.y),r2(p.z),r3(o.x),r3(o.y),r3(o.z),r3(o.w)])});
  const ids=k=>RG.els.filter(e=>e.kind===k&&!e.ok).map(e=>e.id);
  const wm=RG.els.filter(e=>e.kind==='wall'&&e.dmg&&e.ok&&e.cells.some(c=>!c.alive)).map(e=>[e.id,e.cells.map(c=>c.alive?0:1).join('')]);
  return{k:RS.k,q,f:fs,g:ids('glass'),w:ids('wall'),s:ids('slab'),wm,h:[RG.furn.indexOf(RS.held.get(F.h)),RG.furn.indexOf(RS.held.get(F.v))]}};
 RS.inp=function(s){if(!s)return;if(RS.pend&&RS.pend.k===s.k){const seen=new Set(s.q.map(a=>a[0]));for(const a of RS.pend.q)if(!seen.has(a[0]))s.q.push(a);s.q.sort((a,b)=>a[0]-b[0])}RS.pend=s}; // 客機幀率低時把多個快照的事件累積起來，不只看最新一筆
 function applyIn(s){if(!RS.ready||!s)return;if(s.k!==RS.gk){RS.gk=s.k;RS.gseq=-1}
  RS.replay=true;try{for(const a of s.q||[]){if(a[0]<=RS.gseq)continue;RS.gseq=a[0];const e=RG.els[a[2]];if(!e)continue;
    if(a[1]===0)dmg0.call(RG,e,new V3(a[3],a[4],a[5]),new V3(a[6],a[7],a[8]),a[9],'net',a[10]);else if(a[1]===1&&e.ok)RG.shatter(e,null,new V3(a[6],0,a[8]),7)}
   for(const id of s.g||[]){const e=RG.els[id];if(e&&e.ok)RG.shatter(e,null,null,6)}
   for(const id of s.s||[]){const e=RG.els[id];if(e&&e.ok&&RG.failSlab)RG.failSlab(e,'net')}
   // 補齊：錯過事件時，依房主的牆格破洞遮罩在該格中心補打（外觀近似、碰撞以 offStr 為準）
   for(const[id,mk]of s.wm||[]){const e=RG.els[id];if(!e||!e.ok||!e.obj)continue;e.cells.forEach((c,i)=>{if(mk[i]!=='1'||!c.alive||(c.fix|0)>5)return;c.fix=(c.fix|0)+1;
     const lp=new V3(-e.w/2+(c.i+.5)*e.w/e.nx,-e.h/2+(c.j+.5)*e.h/e.ny,e.t/2+e.ct),wp=e.obj.localToWorld(lp.clone()),d=new V3(0,0,-1).transformDirection(e.obj.matrixWorld);dmg0.call(RG,e,wp,d,3,'net',9)})}
   for(const id of s.w||[]){const e=RG.els[id];if(e&&e.ok&&e.kind==='wall'&&RG.failWall)RG.failWall(e,new V3(0,-1,0))}}finally{RS.replay=false}
  for(const a of s.f||[]){const it=RG.furn[a[0]];if(!it)continue;const bd=it.body;if(bd.type!==RC.Body.KINEMATIC){bd.type=RC.Body.KINEMATIC;bd.updateMassProperties()}
   bd.position.set(a[1],a[2],a[3]);bd.quaternion.set(a[4],a[5],a[6],a[7]);bd.velocity.set(0,0,0);bd.angularVelocity.set(0,0,0);bd.previousPosition.copy(bd.position);bd.interpolatedPosition.copy(bd.position);bd.interpolatedQuaternion.copy(bd.quaternion);it.dirty=true;it.mvT=1}
  RS.gHeld=s.h||[-1,-1]}
 RS.guestHeld=f=>{if(!RS.gHeld)return false;return RS.gHeld[f===F.h?0:1]>=0};
 RS.zoneDist=function(x,z){let d=1e9;for(const q of RS.zones){const dx=Math.max(q.x0-x,0,x-q.x1),dz=Math.max(q.z0-z,0,z-q.z1);const f=Math.max(0,1-Math.hypot(dx,dz)/q.fade);if(f>0){const s=f*f*(3-2*f);d=Math.min(d,3.1+(q.dist-3.1)*s)}}return d};
 /* ---------- 包裝既有函式（先呼叫原函式、不改任何數值） ---------- */
 const hitColR=hitCol;hitCol=function(c,dmg,by,px,pz,py){const was=c&&c.rst&&!c.off;RS.inHit=true;let r;try{r=hitColR.apply(this,arguments)}finally{RS.inHit=false}
  if(was&&c.kind!=='glass')RWrap(()=>RS.onHit(c,dmg,by,px,pz,py));return r};
 const hitBldR=hitBld;hitBld=function(b,dmg,by,px,pz,py){const big=b&&b.rst&&!RS.inHit&&dmg>=100&&!b.falling&&!b.dead;const r=hitBldR.apply(this,arguments);if(big)RWrap(()=>RS.blast(px??b.x,pz??b.z,dmg));return r};
 const breakColR=breakCol;breakCol=function(c,by){if(c&&c.rst&&c.kind==='glass'){if(c.off)return;c.off=true;flowDirty=true;RWrap(()=>RS.onGlass(c,by));return}return breakColR.apply(this,arguments)};
 const pillarHitR=pillarHit;pillarHit=function(b,dmg,by){const was=b&&b.rst&&b.pil?b.pil.map(q=>q.dead):null;const r=pillarHitR.apply(this,arguments);
  if(was)b.pil.forEach((q,i)=>{if(q.dead&&!was[i])RWrap(()=>RS.cornerDown(q))});return r};
 const startFallR=startFall;startFall=function(b,by){const r=startFallR.apply(this,arguments);if(b&&b.rst&&b.falling)RWrap(()=>{RS.falling=true;for(const[f]of[...RS.held])release(f,false);if(!RS.near&&RS.ready){RS.near=true;RS.det.visible=true;RS.far.visible=false}});return r};
 const impactR=impact;impact=function(f){const r=impactR.apply(this,arguments);if(f&&f.b&&f.b.rst)RWrap(()=>{RS.dead=true;for(const c of RS.cols)c.off=true;flowDirty=true;
   for(const bd of RG.W.bodies.slice())RG.W.removeBody(bd);for(const c of RG.W.constraints.slice())RG.W.removeConstraint(c);RS.proxy=null;RS.held.clear();RG.clearFX()});return r};
 // 反派第三段（上挑重擊）站在餐廳樓板上時：震地打擊腳下那格樓板（純局部：龜裂→開洞→該格崩落，不扣建築 hp、不加集氣）
 const attackR=attack;attack=function(f){const r=attackR.apply(this,arguments);RWrap(()=>{if(!alive()||guest()||!f||f.combo!==2)return;const p=f.g.position;const gg=groundAt(p.x,p.z,p.y),gc=gg[1];
   if(!gc||!gc.rst||gc.kind!=='slab'||Math.abs(p.y-gg[0])>.2)return;const e=gc.rst.e;if(e&&e.ok)RG.damageAt(e,new V3(p.x,gg[0],p.z),new V3(0,-1,0),2.4,'slam',9)});return r};
 const updFighterR=updFighter;updFighter=function(f,dt){if(f&&f.inp&&f.inp.ctx&&RS.ok&&RWrap(()=>RS.ctxWanted(f))){f.inp.ctx=false;RWrap(()=>RS.ctx(f))}return updFighterR.apply(this,arguments)};
 // 主相機在餐廳內：樓梯間距離預先縮短（區域），並把 camSeg 的結果做「拉近快、放遠慢」的平滑（原本是瞬間跳到障礙物前），避免上樓／窄空間來回伸縮與閃動
 const camSegR=camSeg,CS={};camSeg=function(o,d,len,pad){let r=camSegR(o,d,len,pad);const b=RS.b;
  if(!b||b.dead||!player||!RS.near)return r;const p=player.g.position;if(Math.abs(p.x-b.x)>b.w/2+1.5||Math.abs(p.z-b.z)>b.d/2+1.5){CS.d=CS.s=null;return r}
  if(len>2&&RS.zones.length){const z=RS.zoneDist(p.x,p.z)+.12;if(z<r)r=z}
  const k=len>2?'d':'s',dt=RS.lastDt||.016;const pv=CS[k];
  if(pv==null||dt<=0){CS[k]=r;return r}const v=r<pv?pv+(r-pv)*Math.min(1,dt*15):pv+(r-pv)*Math.min(1,dt*3.5);CS[k]=v;return v};
 const updFxR=updFx;updFx=function(dt){updFxR(dt);RS.lastDt=Math.min(.05,dt);RWrap(()=>{RS.update(dt);
   if(state==='play'&&player&&!player.ride&&!player.chan&&RS.ready&&RS.near){const cubeOk=nearCube(player)&&player.gauge>=100,la=!cubeOk&&liftAct(player);
    if(!cubeOk&&!(la&&la.mode==='call')){const h=guest()?RS.guestHeld(player):!!RS.held.get(player);if(h||RS.nearFurn(player)){const cb=$('bCtx');cb.textContent=h?'投擲':'抓取';cb.style.visibility='visible'}}}})};
 const bcRest2=buildCity;buildCity=function(){const r=bcRest2.apply(this,arguments);RWrap(()=>RS.build());return r};
 // 場所（VEN）：本街廓原本的「餐廳」場所由這棟寫實餐廳取代（不再另外挑一棟大樓做室內餐廳）；同街廓的另一種場所不變
 {const VN=window.urbanVenues;if(VN&&VN.plan){const p0=VN.plan;VN.plan=function(){const out=p0.apply(this,arguments);if(!REST_LOT)return out;
   const cx=(REST_LOT.x0+REST_LOT.x1)/2,cz=(REST_LOT.z0+REST_LOT.z1)/2,k=CELLS.find(c=>Math.abs(cx-c.cx)<43&&Math.abs(cz-c.cz)<43);
   return k?out.filter(p=>!(p.kind==='rest'&&Math.abs(p.b.x-k.cx)<43&&Math.abs(p.b.z-k.cz)<43)):out}}}
 // DMG（通用受擊貼花）不處理這棟：餐廳引擎自己負責牆面、玻璃、角柱的破損外觀
 if(window.__dmg){const D=window.__dmg;for(const k of['onBld','onCornerDown','onPane']){const f0=D[k];if(typeof f0==='function')D[k]=function(a){if(a&&(a.rst||a.ref&&a.ref.rst))return;return f0.apply(this,arguments)}}}
 // 第一次 buildCity（載入時的選單背景城市）在本區塊之前就執行了：這裡補建
 if(REST_LOT&&blds.length)RWrap(()=>RS.build(true));
 // 第一次使用者操作時解鎖餐廳音效
 const unlock=()=>{RWrap(()=>RG.unlockAudio());removeEventListener('pointerdown',unlock);removeEventListener('keydown',unlock)};addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
}
}
/* ===================== /REST-2 ===================== */
/* ===== [AUDIO] 音效系統：分類匯流排、距離衰減＋左右聲道、同類上限、最短間隔、總線限制器（資料在 audio_bin.js 的 window.AUDIO_BIN） =====
 * 只讀遊戲狀態（戰鬥員 hp/onGround、市民 st、events、cube、state），主機與客機都在本地依同步後的狀態播放，不傳音效。
 * DMG 受擊破損的合成音改走同一個 AudioContext 與匯流排；玻璃／碎裂換成真實音檔，崩塌與碎屑保留合成。 */
const AUD=(()=>{
 const BIN=window.AUDIO_BIN&&window.AUDIO_BIN.s||{};
 const CAT={amb:{max:2,ref:1e9,vol:.32},ppl:{max:4,ref:14,vol:.8},cmb:{max:6,ref:12,vol:.9},veh:{max:3,ref:22,vol:.75},dis:{max:4,ref:26,vol:.6},dmg:{max:5,ref:12,vol:1},ui:{max:3,ref:1e9,vol:.5}};
 const GAP={punch:.06,heavy:.1,kick:.08,block:.08,glass:.12,crash:.35,scream:.5,step:.07,horn:1.2,skid:1,passcar:6,ui:.15};
 const pref=(()=>{try{return Object.assign({on:true,vol:.8},JSON.parse(localStorage.getItem('urbanAudio')||'{}'))}catch(e){return{on:true,vol:.8}}})();
 let ctx=null,master=null,lim=null;const bus={},buf={},act={},last={},loops={};
 const st={calls:0,played:0,culled:0,throttledCap:0,throttledGap:0,decoded:0,decodeFail:[],byName:{},unlocked:false,loopsActive:0};
 window.__aud=st;
 function save(){try{localStorage.setItem('urbanAudio',JSON.stringify(pref))}catch(e){}}
 function applyVol(){if(master)master.gain.value=pref.on?pref.vol:0}
 function unlock(){if(!ctx){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ctx=new AC();
    lim=ctx.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.003;lim.release.value=.18;lim.connect(ctx.destination);
    master=ctx.createGain();master.connect(lim);applyVol();for(const k in CAT){const g=ctx.createGain();g.gain.value=CAT[k].vol;g.connect(master);bus[k]=g;act[k]=0}
    decodeAll()}catch(e){ctx=null;return null}}
  if(ctx.state==='suspended'&&!hidden())ctx.resume();st.unlocked=true;return ctx}
 for(const ev of['pointerdown','touchstart','keydown'])window.addEventListener(ev,unlock,{passive:true});
 const hidden=()=>document.hidden||(typeof state!=='undefined'&&state==='paused');
 function decodeAll(){for(const n in BIN){try{const s=atob(BIN[n].d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
   const done=b=>{buf[n]=b;st.decoded++},fail=()=>st.decodeFail.push(n);const p=ctx.decodeAudioData(u.buffer,done,fail);if(p&&p.catch)p.catch(fail)}catch(e){st.decodeFail.push(n)}}}
 const _v=new T.Vector3(),_r=new T.Vector3();
 function spatial(p,ref){if(!p)return[1,0];const d=cam.position.distanceTo(p);_r.set(1,0,0).applyQuaternion(cam.quaternion);_v.copy(p).sub(cam.position);const l=_v.length()||1;
  return[1/(1+(d/ref)*(d/ref)),Math.max(-.85,Math.min(.85,_v.dot(_r)/l))]}
 const variants=n=>BIN[n]?[n]:Object.keys(BIN).filter(k=>k.replace(/\d+$/,'')===n);
 // one-shot. name: clip or group (punch → punch0/punch1). o:{vol,rate,cat,gap,key}
 function play(name,p,o={}){st.calls++;if(!ctx||ctx.state!=='running'||!pref.on)return false;
  const vs=variants(name);if(!vs.length)return false;const n=vs[(Math.random()*vs.length)|0],cat=o.cat||(BIN[n]&&BIN[n].c)||'cmb',C=CAT[cat]||CAT.cmb;
  const key=o.key||name.replace(/\d+$/,''),now=ctx.currentTime,gap=o.gap??GAP[key]??.05;
  if(last[key]!==undefined&&now-last[key]<gap){st.throttledGap++;return false}
  if(act[cat]>=C.max){st.throttledCap++;return false}
  const[g,pan]=spatial(p,o.ref||C.ref);const vol=(o.vol??1)*g;if(vol<.02){st.culled++;return false}
  const b=buf[n];if(!b)return false;
  try{const s=ctx.createBufferSource();s.buffer=b;s.playbackRate.value=(o.rate||1)*(o.jit===0?1:.94+Math.random()*.12);
   const gn=ctx.createGain();gn.gain.value=Math.min(1.2,vol);s.connect(gn);let tail=gn;
   if(ctx.createStereoPanner&&p){const pn=ctx.createStereoPanner();pn.pan.value=pan;gn.connect(pn);tail=pn}
   tail.connect(bus[cat]);act[cat]++;last[key]=now;s.onended=()=>{act[cat]--};s.start();st.played++;st.byName[key]=(st.byName[key]||0)+1;return true}catch(e){return false}}
 // looping positional sound with a fade; id is unique per emitter
 function loop(id,name,p,vol=1,cat){if(!ctx||!buf[name])return null;let L=loops[id];
  if(!L){const b=buf[name],s=ctx.createBufferSource();s.buffer=b;s.loop=true;const lp=BIN[name].loop||[0,b.duration];s.loopStart=lp[0];s.loopEnd=Math.min(b.duration,lp[1]);
   const gn=ctx.createGain();gn.gain.value=0;s.connect(gn);let tail=gn,pn=null;if(ctx.createStereoPanner){pn=ctx.createStereoPanner();gn.connect(pn);tail=pn}tail.connect(bus[cat||BIN[name].c]);
   s.start(0,lp[0]+Math.random()*(lp[1]-lp[0]));L=loops[id]={s,gn,pn,p:p?p.clone():null,vol,name,cat:cat||BIN[name].c};st.loopsActive++}
  L.vol=vol;if(p){if(!L.p)L.p=p.clone();else L.p.copy(p)}return L}
 function stop(id,fade=.6){const L=loops[id];if(!L)return;delete loops[id];st.loopsActive--;try{const t=ctx.currentTime;L.gn.gain.cancelScheduledValues(t);L.gn.gain.setValueAtTime(L.gn.gain.value,t);L.gn.gain.linearRampToValueAtTime(0,t+fade);L.s.stop(t+fade+.05)}catch(e){}}
 function updLoops(){if(!ctx)return;const t=ctx.currentTime;for(const id in loops){const L=loops[id],C=CAT[L.cat]||CAT.dis;const[g,pan]=spatial(L.p,C.ref);
   L.gn.gain.setTargetAtTime(Math.min(1,L.vol*g),t,.15);if(L.pn)L.pn.pan.setTargetAtTime(L.p?pan:0,t,.1)}}
 // tiny synthesized stings (cube / rounds) — no matching recording in the pack
 function tone(freqs,dur=.5,type='triangle',vol=.35,delay=0){if(!ctx||ctx.state!=='running'||!pref.on)return;st.calls++;st.played++;st.byName.ui=(st.byName.ui||0)+1;
  const t=ctx.currentTime+delay;freqs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t+i*.09);g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(vol,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*.09+dur);o.connect(g);g.connect(bus.ui);o.start(t+i*.09);o.stop(t+i*.09+dur+.05)})}
 function boom(vol=.6){if(!ctx||ctx.state!=='running'||!pref.on)return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(32,t+1.2);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g);g.connect(bus.ui);o.start(t);o.stop(t+1.5)}
 // DMG damage sounds: real glass / break recordings; other kinds fall back to the DMG synth on the shared bus
 function dmg(k,p,vol){if(!ctx||!pref.on)return !!ctx;if(k==='glass'&&variants('glass').some(n=>buf[n])){play('glass',p,{vol:vol*.9,cat:'cmb'});return true}
  if(k==='break'&&buf.crash_s){play('crash_s',p,{vol:vol*.55,rate:.72,cat:'cmb',key:'break',gap:.15});return true}return false}
 /* ---- watchers (host and guest alike) ---- */
 const FS={};let civT=0,evKeys=new Map(),cubePh=null,lastState=null,passT=20,crowdN=0;
 const fpos=f=>_p.copy(f.g.position).add(_up),_p=new T.Vector3(),_up=new T.Vector3(0,1.2,0);
 function fighters(dt){for(const k of['h','v']){const f=F[k];if(!f||!f.g)continue;const S=FS[k]||(FS[k]={hp:f.hp,g:f.onGround,air:0,step:0,sw:0});
   if(f.hp<S.hp-.4&&state!=='menu'){const d=S.hp-f.hp,e=F[k==='h'?'v':'h'],p=fpos(f);
    if(f.guard&&d<3)play('block',p);else if(e&&e.swing>0&&e.swingK===2)play(e.team==='h'?'kick':'heavy',p,{vol:1});else if(d>=10)play('heavy',p,{vol:1});else play('punch',p,{vol:.9})}
   S.hp=f.hp;
   if(!f.onGround)S.air+=dt;
   if(S.g&&!f.onGround&&f.g.visible)play('step',f.g.position,{vol:.5,rate:.85,key:'jump'+k,gap:.2});
   if(!S.g&&f.onGround){if(S.air>.35)play(S.air>1.2?'heavy':'step',f.g.position,{vol:S.air>1.2?.45:.7,rate:S.air>1.2?.6:.8,key:'land'+k,gap:.2});S.air=0}
   S.g=f.onGround;
   const sp=Math.hypot(f.vx||0,f.vz||0);if(f.onGround&&sp>1.5&&f.g.visible&&!f.ride){S.step-=dt;if(S.step<=0){S.step=Math.max(.2,.58-sp*.03);play('step',f.g.position,{vol:f===player?.55:.4,key:'step'+k,gap:.12})}}else S.step=0}}
 function civScan(){let n=0;const cp=cam.position;for(const c of civs){const s=c.st,ps=c._ast;c._ast=s;if(ps===undefined)continue;
   const near=c.g.position.distanceToSquared(cp)<35*35;if(near&&(s==='panic'||s==='danger'||s==='held'))n++;
   if(s!==ps&&(s==='hurt'||s==='dead')&&(ps!=='hurt'||s==='dead'))play('scream',_p.copy(c.g.position).setY(c.g.position.y+1.5),{vol:.8,cat:'ppl'})}crowdN=n}
 function evScan(){const now=new Set();for(const ev of events){const key=ev.type+(+ev.x).toFixed(0)+'_'+(+ev.z).toFixed(0);now.add(key);const p=_p.set(ev.x,1,ev.z);
   if(!evKeys.has(key)){evKeys.set(key,{t:0,type:ev.type});if(ev.type==='crash'){play('skid',p,{cat:'veh'});setTimeout(()=>play('crash_car',new T.Vector3(ev.x,1,ev.z),{cat:'veh'}),350);setTimeout(()=>play('horn',new T.Vector3(ev.x,1,ev.z),{cat:'veh'}),1600)}}
   const E=evKeys.get(key);E.t+=.25;
   if(ev.type==='fire'){loop('fire:'+key,'fire',p,1,'dis');if(E.t>3)loop('siren:'+key,'firetruck',p,.7,'dis')}
   else{loop('eng:'+key,'engine',p,.35,'veh');if(E.t>2.5)loop('siren:'+key,'police',p,.65,'dis');if(E.t>6)loop('amb:'+key,'ambulance',p.clone().add(_v.set(6,0,4)),.5,'dis')}}
  for(const [key] of evKeys)if(!now.has(key)){evKeys.delete(key);for(const pre of['fire:','siren:','eng:','amb:'])stop(pre+key,1.2)}}
 function tick(dt){if(!ctx)return;
  if(hidden()){if(ctx.state==='running')ctx.suspend();return}else if(ctx.state==='suspended'&&st.unlocked)ctx.resume();
  const inGame=state==='play'||state==='intro'||state==='between';
  if(state!==lastState){if(state==='intro')tone([392,523,659],.45);else if(state==='play'&&lastState==='intro')tone([523,784],.35,'square',.22);else if(state==='between'||state==='over')tone([659,523,392,330],.7,'triangle',.3);lastState=state}
  if(inGame){loop('amb','city',null,1,'amb');fighters(dt);civT-=dt;if(civT<=0){civT=.25;civScan();evScan()}
   if(crowdN>0)loop('crowd','crowd',null,Math.min(1,.25+crowdN/8)*.8,'ppl');else stop('crowd',1.5);
   passT-=dt;if(passT<=0&&state==='play'){passT=22+Math.random()*25;const a=Math.random()*Math.PI*2,r=18+Math.random()*16;play('passcar',_p.set(cam.position.x+Math.sin(a)*r,1,cam.position.z+Math.cos(a)*r),{cat:'veh',vol:.6})}
   const ph=cube?cube.phase:null;if(ph!==cubePh){if(ph==='warn'){tone([523,659,784,1047],.9,'sine',.3)}else if(ph==='live'){boom(.7);play('heavy',cube?_p.set(cube.x,cube.y+1,cube.z):null,{vol:.8,rate:.5,key:'cube',gap:1})}cubePh=ph}}
  else{for(const id in loops)stop(id,.8);evKeys.clear();cubePh=null;for(const k in FS)delete FS[k]}
  updLoops()}
 let lt=performance.now();(function raf(now){requestAnimationFrame(raf);const dt=Math.min(.1,Math.max(0,(now-lt)/1000));lt=now;try{tick(dt)}catch(e){if(!st.err){st.err=String(e);console.warn('AUD',e)}}})(lt);
 /* ---- settings UI: 音效 開關 / 音量 (menu + pause panel) ---- */
 function ui(host){if(!host||host.querySelector('.audSet'))return;const d=document.createElement('div');d.className='artQuality audSet';d.setAttribute('aria-label','音效');
  d.innerHTML='音效 <button type="button" data-aud="on"></button><input type="range" min="0" max="100" step="5" aria-label="音量" style="width:110px;accent-color:#eec768">';
  const b=d.querySelector('button'),r=d.querySelector('input');const sync=()=>{b.textContent=pref.on?'開':'關';b.setAttribute('aria-pressed',pref.on);r.value=Math.round(pref.vol*100);r.disabled=!pref.on};sync();
  b.addEventListener('click',()=>{pref.on=!pref.on;save();applyVol();sync();for(const x of document.querySelectorAll('.audSet'))x.dispatchEvent(new Event('sync'))});
  r.addEventListener('input',()=>{pref.vol=r.value/100;save();applyVol()});d.addEventListener('sync',sync);host.appendChild(d)}
 {const q=document.querySelector('#menu .artQuality');if(q)ui(q.parentNode.insertBefore(document.createElement('div'),q.nextSibling))}
 const mo=new MutationObserver(()=>{const pc=document.querySelector('#pauseP .pc');if(pc&&!pc.querySelector('.audSet')){const h=document.createElement('div');h.style.cssText='display:flex;justify-content:center;margin:0 0 10px';pc.insertBefore(h,pc.querySelector('.row'));ui(h);mo.disconnect()}});
 mo.observe(document.body,{childList:true,subtree:true});
 return {unlock,play,loop,stop,dmg,tone,bus:k=>bus[k],ctx:()=>ctx,stat:st,pref}
})();
window.AUD=AUD;
/* ===== [AUDIO] end ===== */
/* ===================== [NAV] 市民導航：室內逃生導航圖、通用防卡死、室外繞行（P1.7 NAV） =====================
   只在房主／單人端的 updCivs 內運作（連線客機的 updCivs 被 net.js 換成 applySnap，不會進來）；只用 Math.random。
   不改任何規則或數值：誰會逃、20 m 逃跑、報警 >= 22 m、救援、受傷三段、市民數、集氣、速度（含跛行減半）全部照舊，
   這裡只決定「往哪個方向走」，移動與碰撞仍由原本的 updCivs / pushOut 負責。
   1) 導航圖 = 小型 2.5D 格網（0.5 m 格、每格可有多層地面：街面 0、樓板、樓梯 ramp、平台），直接從 cols 產生：
      未破的玻璃、牆、建築、家具、電梯門（edoor 對市民永遠擋）都是障礙；off 的玻璃（被打破）、牆洞自動變通道；
      樓板開洞處沒有地面所以不會走過去；ramp 讓樓上的人自然走樓梯。每個室內空間（核心大樓、VEN 場所、可進入店面、
      其他有天花板的空間）一張圖，從「窗框外的室外格（接回原本室外逃生流場 fDist）」反向 Dijkstra，每個節點存往出口的下一步。
      flowDirty（breakCol 打破玻璃、樓板破洞、倒塌、店面毀損…都會設）→ 圖過期，背景分幀重算（generator 切片：每幀導航圖 <= 2.5 ms、室外加權場 <= 1.5 ms），
      重算期間沿用舊圖（物理碰撞仍擋住實體障礙）。可走判定與 groundAt / pushOut 相同（高差 <= 0.6 可上、<= 1.2 可下、
      身高 0.6~1.8 m 內有東西就擋），所以「圖上能走」= 物理上走得過去。
   2) 恐慌／被救援：在室內或樓上 → 走導航圖到門口或破窗、樓上先走樓梯；出門後在圖的外圈交回室外流場。
      室外 → 偏好道路與人行道的加權流場（同 1 m 格與阻擋；道路／人行道成本 2、其他 3；分幀重算）；前方 1.3 m 有障礙（建築、車、騎樓柱、機車、護欄…）→ 改走局部細格網繞行。
   3) 通用防卡死（walk / panic / rescued / coerced）：每 1 秒位移 < 預期 20% 記一次卡住 → 重新規劃（細格網）；
      同一個障礙連續卡兩次 → 封掉那個障礙附近（換出口／換方向，私有導航圖）；卡 4 秒以上 → 沿牆滑動找開口；
      只有身體真的陷在幾何內部時才做最小距離推出。 直線走向目標前用 navClear（含玻璃）檢查，會撞就改走導航圖。 */
{
const NAV={on:true,gen:0,hard:0,fields:new Map(),q:[],byPos:new WeakMap(),id:0,
  stats:{builds:0,ms:0,maxMs:0,frameMs:0,maxFrameMs:0,wMs:0},hash:null,hashGen:-1,hashN:-1,stamp:1,wD:null,wGen:-1,wT:0,warmT:0};
window.urbanNav=NAV;
const NCS=.5,NR=.38,MAXF=28,BUDGET=2.5;
const blkC=(c,y)=>!c.ramp&&(!c.off||c.kind==='edoor')&&c.y1>y+.6&&c.y0<y+1.8;
/* ---------- spatial hash of colliders (4 m buckets), rebuilt with the flow field ---------- */
const HB=4,HO=160,HN=80;
function hashBuild(){const H=new Array(HN*HN);
  for(const c of cols){const i0=Math.max(0,Math.floor((c.x0+HO)/HB)),i1=Math.min(HN-1,Math.floor((c.x1+HO)/HB)),j0=Math.max(0,Math.floor((c.z0+HO)/HB)),j1=Math.min(HN-1,Math.floor((c.z1+HO)/HB));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)(H[j*HN+i]||(H[j*HN+i]=[])).push(c)}
  NAV.hash=H;NAV.hashGen=NAV.gen;NAV.hashN=cols.length}
function hashQ(x0,z0,x1,z1,fn){if(!NAV.hash||NAV.hashGen!==NAV.gen||NAV.hashN!==cols.length)hashBuild();const H=NAV.hash,st=++NAV.stamp;
  const i0=Math.max(0,Math.floor((x0+HO)/HB)),i1=Math.min(HN-1,Math.floor((x1+HO)/HB)),j0=Math.max(0,Math.floor((z0+HO)/HB)),j1=Math.min(HN-1,Math.floor((z1+HO)/HB));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const L=H[j*HN+i];if(!L)continue;for(const c of L){if(c._ns===st)continue;c._ns=st;if(fn(c)===true)return true}}return false}
/* straight walkability at height y for a body of radius r (glass, walls, buildings, props; ramps and broken glass are open) */
function segHit(ax,az,bx,bz,c,r){const x0=c.x0-r,x1=c.x1+r,z0=c.z0-r,z1=c.z1+r;let t0=0,t1=1;const dx=bx-ax,dz=bz-az;
  if(Math.abs(dx)<1e-9){if(ax<=x0||ax>=x1)return false}else{let a=(x0-ax)/dx,b=(x1-ax)/dx;if(a>b){const s=a;a=b;b=s}if(a>t0)t0=a;if(b<t1)t1=b;if(t0>=t1)return false}
  if(Math.abs(dz)<1e-9){if(az<=z0||az>=z1)return false}else{let a=(z0-az)/dz,b=(z1-az)/dz;if(a>b){const s=a;a=b;b=s}if(a>t0)t0=a;if(b<t1)t1=b;if(t0>=t1)return false}
  return true}
function navClear(ax,az,bx,bz,y,r=.35,hard=false){return !hashQ(Math.min(ax,bx)-r,Math.min(az,bz)-r,Math.max(ax,bx)+r,Math.max(az,bz)+r,c=>{
  if(!blkC(c,y)||(hard&&c.kind==='prop'))return;if(ax>c.x0-r&&ax<c.x1+r&&az>c.z0-r&&az<c.z1+r)return;   // already touching: judged by the stuck logic, not here
  return segHit(ax,az,bx,bz,c,r)})}
NAV.clear=navClear;
function indoorAt(x,z,y){return hashQ(x,z,x,z,c=>!c.ramp&&!c.off&&c.kind!=='edoor'&&x>=c.x0&&x<=c.x1&&z>=c.z0&&z<=c.z1&&c.y0>=y+1.8&&c.y0<y+14)}
function contactCol(p,y){let best=null,bd=.75;hashQ(p.x-1,p.z-1,p.x+1,p.z+1,c=>{if(!blkC(c,y))return;const dx=Math.max(c.x0-p.x,0,p.x-c.x1),dz=Math.max(c.z0-p.z,0,p.z-c.z1),d=Math.hypot(dx,dz);if(d<bd){bd=d;best=c}});return best}
function embedded(p,y){return hashQ(p.x-.5,p.z-.5,p.x+.5,p.z+.5,c=>blkC(c,y)&&p.x>c.x0-.3&&p.x<c.x1+.3&&p.z>c.z0-.3&&p.z<c.z1+.3)}
const onRoad=(x,z)=>(Math.abs(x)<42&&Math.abs(z)<42)||ROADS.some(r=>Math.abs(x-r)<12||Math.abs(z-r)<12)||CELLS.some(k=>k.type==='office'&&Math.abs(x-k.cx)<44&&Math.abs(z-k.cz)<44&&(Math.abs(Math.abs(x-k.cx)-14)<4||Math.abs(Math.abs(z-k.cz)-14)<4));
function coarseD(x,z){if(!fDist)return -1;const id=fIdx(x,z);if(id<0||fBlk[id]||fDist[id]>=1e9)return -1;return fDist[id]}
/* ---------- road-weighted escape field (same 1 m grid / blocking as the flow field; road & sidewalk cells cost 2, others 3) ---------- */
let wRoad=null,WQ=null;
function* weightedJob(){let ops=0;const t0=performance.now(),gen=NAV.gen;if(!fBlk)return;const blk=fBlk;
  if(!wRoad){const w=new Uint8Array(FN*FN);for(let j=0;j<FN;j++){if(performance.now()>NAV.dl)yield 0;for(let i=0;i<FN;i++)w[j*FN+i]=onRoad(i-FO+.5,j-FO+.5)?2:3}wRoad=w}const wr=wRoad;
  const D=new Int32Array(FN*FN);D.fill(1e9);
  // Dial's algorithm (integer costs 2 / 3): four stack buckets, typed arrays only
  if(!WQ)WQ=[0,1,2,3].map(()=>new Int32Array(FN*FN*2));const ln=[0,0,0,0],cap=FN*FN*2;let cur=0,left=0;
  const push=(n,nd)=>{const b=nd&3;if(ln[b]<cap){WQ[b][ln[b]++]=n;left++}};
  for(let k=0;k<FN;k++)for(const id of[k,(FN-1)*FN+k,k*FN,k*FN+FN-1])if(!blk[id]&&D[id]>0){D[id]=0;push(id,0)}
  while(left>0){if((++ops&63)===0&&performance.now()>NAV.dl)yield 0;const b=cur&3;if(!ln[b]){cur++;continue}const id=WQ[b][--ln[b]];left--;const d=D[id];if(d!==cur)continue;
    const i=id%FN;let n,nd;
    if(i>0){n=id-1;if(!blk[n]){nd=d+wr[n];if(nd<D[n]){D[n]=nd;push(n,nd)}}}
    if(i<FN-1){n=id+1;if(!blk[n]){nd=d+wr[n];if(nd<D[n]){D[n]=nd;push(n,nd)}}}
    if(id>=FN){n=id-FN;if(!blk[n]){nd=d+wr[n];if(nd<D[n]){D[n]=nd;push(n,nd)}}}
    if(id<FN*FN-FN){n=id+FN;if(!blk[n]){nd=d+wr[n];if(nd<D[n]){D[n]=nd;push(n,nd)}}}}
  if(blk!==fBlk)return;NAV.wD=D;NAV.wGen=gen;NAV.stats.wMs=+(performance.now()-t0).toFixed(1)}
function wDir(p){const D=NAV.wD;if(!D)return null;const i=Math.floor(p.x+FO),j=Math.floor(p.z+FO);let best=1e9,bi=0,bj=0;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>=FN||jj>=FN)continue;
    const id=jj*FN+ii;if(fBlk[id])continue;if(di&&dj&&(fBlk[j*FN+ii]||fBlk[jj*FN+i]))continue;const d=D[id]+(di&&dj?1:0);if(d<best){best=d;bi=ii;bj=jj}}
  if(best>=1e9)return null;const dx=bi-FO+.5-p.x,dz=bj-FO+.5-p.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l]}
/* ---------- local 2.5D navigation field ---------- */
// binary heap (key, id)
const HP={k:new Float64Array(1<<15),v:new Int32Array(1<<15),n:0};
function hpPush(k,v){if(HP.n>=HP.k.length){const K=new Float64Array(HP.k.length*2),V=new Int32Array(HP.k.length*2);K.set(HP.k);V.set(HP.v);HP.k=K;HP.v=V}
  let i=HP.n++;while(i>0){const p=(i-1)>>1;if(HP.k[p]<=k)break;HP.k[i]=HP.k[p];HP.v[i]=HP.v[p];i=p}HP.k[i]=k;HP.v[i]=v}
function hpPop(){const v=HP.v[0],k=HP.k[--HP.n],w=HP.v[HP.n];let i=0;for(;;){let a=2*i+1;if(a>=HP.n)break;if(a+1<HP.n&&HP.k[a+1]<HP.k[a])a++;if(HP.k[a]>=k)break;HP.k[i]=HP.k[a];HP.v[i]=HP.v[a];i=a}
  if(HP.n){HP.k[i]=k;HP.v[i]=w}return v}
const SURF_MAX=6,DI=[1,-1,0,0,1,1,-1,-1],DJ=[0,0,1,-1,1,-1,1,-1];
function* fieldJob(sp){let ops=0,tw=0,ta=performance.now();const gen=NAV.gen;
  const x0=sp.x0,z0=sp.z0,W=Math.max(2,Math.ceil((sp.x1-sp.x0)/NCS)),H=Math.max(2,Math.ceil((sp.z1-sp.z0)/NCS)),N=W*H;
  // colliders touching the window
  NAV.ph='collect';const L=[];hashQ(x0-1,z0-1,sp.x1+1,sp.z1+1,c=>{if(c.off&&c.kind!=='edoor')return;L.push(c)});
  // per-cell collider lists (inflated by NR for blockers); exact cover is re-tested for surfaces / ceilings
  const cnt=new Int32Array(N+1),rng=[];
  for(let k=0;k<L.length;k++){if((ops+=8)>1024){ops=0;if(performance.now()>NAV.dl)yield 0}const c=L[k],a=Math.max(0,Math.ceil((c.x0-NR-x0)/NCS-.5)),b=Math.min(W-1,Math.floor((c.x1+NR-x0)/NCS-.5)),e=Math.max(0,Math.ceil((c.z0-NR-z0)/NCS-.5)),f=Math.min(H-1,Math.floor((c.z1+NR-z0)/NCS-.5));
    rng.push(a,b,e,f);ops+=Math.max(0,(b-a+1)*(f-e+1));for(let j=e;j<=f;j++)for(let i=a;i<=b;i++)cnt[j*W+i+1]++}
  for(let i=0;i<N;i++)cnt[i+1]+=cnt[i];const CL=new Int32Array(cnt[N]),fill=cnt.slice(0,N);
  for(let k=0;k<L.length;k++){const a=rng[4*k],b=rng[4*k+1],e=rng[4*k+2],f=rng[4*k+3];if((ops+=Math.max(0,(b-a+1)*(f-e+1)))>1024){ops=0;if(performance.now()>NAV.dl)yield 0}for(let j=e;j<=f;j++)for(let i=a;i<=b;i++)CL[fill[j*W+i]++]=k}
  // surfaces per cell -> nodes
  NAV.ph='cells';
  const n0=new Int32Array(N+1),nS=[],nF=[],nB=[],tmp=[];const BL=sp.block||[];
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){if((ops+=4+cnt[j*W+i+1]-cnt[j*W+i])>1024){ops=0;if(performance.now()>NAV.dl)yield 0}const id=j*W+i,x=x0+(i+.5)*NCS,z=z0+(j+.5)*NCS;n0[id]=nS.length;tmp.length=0;tmp.push(0);
    for(let q=cnt[id];q<cnt[id+1];q++){const c=L[CL[q]];if(x<c.x0||x>c.x1||z<c.z0||z>c.z1)continue;
      if(c.ramp)tmp.push(Math.max(c.y0,Math.min(c.y1,rampH(c,x,z))));else if(!c.off&&c.kind!=='edoor'&&c.y1<30)tmp.push(c.y1)}
    tmp.sort((a,b)=>a-b);let m=0;for(let q=0;q<tmp.length;q++){if(m&&tmp[q]-tmp[m-1]<.2)tmp[m-1]=tmp[q];else tmp[m++]=tmp[q]}
    const xb=BL.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]);
    for(let s=Math.max(0,m-SURF_MAX);s<m;s++){const y=tmp[s];let fl=xb?1:0,ind=0,bt=xb?1e9:0;
      for(let q=cnt[id];q<cnt[id+1];q++){const c=L[CL[q]];if(blkC(c,y)){fl|=1;if(c.y1>bt)bt=c.y1}
        if(!ind&&!c.ramp&&!c.off&&c.kind!=='edoor'&&x>=c.x0&&x<=c.x1&&z>=c.z0&&z<=c.z1&&c.y0>=y+1.8&&c.y0<y+14)ind=1}
      nS.push(y);nF.push(fl|(ind?2:0));nB.push(bt)}}
  n0[N]=nS.length;const NN=nS.length,S=Float32Array.from(nS),FL=Uint8Array.from(nF),BT=Float32Array.from(nB),cellOf=new Int32Array(NN);
  for(let id=0;id<N;id++)for(let q=n0[id];q<n0[id+1];q++)cellOf[q]=id;
  // forward step u -> cell: physics picks the highest surface <= y+.6 (groundAt); it must be free and at most 1.2 m lower.
  // Stepping down off a ledge (stair landing lip -> ramp) the body is still high while it passes the ledge: the ledge itself does not block then.
  const fwd=(u,cell)=>{const y=S[u];let v=-1;for(let q=n0[cell+1]-1;q>=n0[cell];q--)if(S[q]<=y+.6){v=q;break}if(v<0)return -1;const dr=y-S[v];if(dr>1.2)return -1;
    if(FL[v]&1&&!(dr>.3&&BT[v]<=y+.6))return -1;return v};
  const road=new Uint8Array(N);for(let j=0;j<H;j++)for(let i=0;i<W;i++)road[j*W+i]=onRoad(x0+(i+.5)*NCS,z0+(j+.5)*NCS)?1:0;
  const dist=new Float32Array(NN).fill(Infinity),par=new Int32Array(NN).fill(-1),seed=new Uint8Array(NN);
  HP.n=0;
  for(let u=0;u<NN;u++){if(FL[u]&1)continue;const id=cellOf[u],i=id%W,j=(id/W)|0,x=x0+(i+.5)*NCS,z=z0+(j+.5)*NCS;let k=-1;
    if(sp.mode==='exit'){if(S[u]<.5&&!(FL[u]&2)&&(i<2||j<2||i>=W-2||j>=H-2)){const d=coarseD(x,z);if(d>=0)k=d}}
    else if(sp.mode==='down'){if(S[u]<.5&&(!sp.seedR||(x>sp.seedR[0]&&x<sp.seedR[1]&&z>sp.seedR[2]&&z<sp.seedR[3])))k=0}
    else if(sp.mode==='to'){if(Math.abs(x-sp.tx)<.6&&Math.abs(z-sp.tz)<.6&&Math.abs(S[u]-sp.ty)<.9)k=0}
    if(k>=0){dist[u]=k;seed[u]=1;hpPush(k,u)}}
  NAV.ph='fw';
  // forward step table: FW[u*8+d] = node reached from u by one step in direction d (-1: wall, drop, no corner cutting)
  const FW=new Int32Array(NN*8).fill(-1);
  for(let u=0;u<NN;u++){if((++ops&63)===0&&performance.now()>NAV.dl)yield 0;if(FL[u]&1&&BT[u]>=1e9)continue;const cu=cellOf[u],iu=cu%W,ju=(cu/W)|0;
    for(let d=0;d<8;d++){const iv=iu+DI[d],jv=ju+DJ[d];if(iv<0||jv<0||iv>=W||jv>=H)continue;const v=fwd(u,jv*W+iv);if(v<0)continue;
      if(d>=4&&(fwd(u,ju*W+iv)<0||fwd(u,jv*W+iu)<0))continue;FW[u*8+d]=v}}
  NAV.ph='dij';
  while(HP.n){if((++ops&63)===0&&performance.now()>NAV.dl)yield 0;const u=hpPop(),du=dist[u],cu=cellOf[u],iu=cu%W,ju=(cu/W)|0;
    for(let d=0;d<8;d++){const iw=iu-DI[d],jw=ju-DJ[d];if(iw<0||jw<0||iw>=W||jw>=H)continue;const cw=jw*W+iw;    // w steps +(DI,DJ) into u's cell
      for(let w=n0[cw];w<n0[cw+1];w++){if(FW[w*8+d]!==u)continue;
        const nd=du+(d>=4?.7071:.5)*(S[w]<.5&&!(FL[w]&2)&&!road[cw]?1.25:1);
        if(nd<dist[w]){dist[w]=nd;par[w]=u;hpPush(nd,w)}}}}
  NAV.stats.last=[sp.key,NN,+(performance.now()-ta).toFixed(1)];NAV.stats.builds++;
  return{key:sp.key,sp,gen,hard:NAV.hard,x0,z0,W,H,n0,S,FL,dist,par,seed,cellOf,NN,used:0}}
/* field cache + build queue (priority: 2 = someone in danger is waiting, 1 = re-route, 0 = warm-up) */
function want(sp,pri){let F=NAV.fields.get(sp.key);
  if(F&&F.hard!==NAV.hard){NAV.fields.delete(sp.key);F=null}
  if(!F||F.gen!==NAV.gen){const q=NAV.q.find(e=>e.sp.key===sp.key);if(q)q.pri=Math.max(q.pri,pri);else NAV.q.push({sp,pri})}
  if(F){F.used=NAV.tick;NAV.fields.delete(sp.key);NAV.fields.set(sp.key,F)}
  return F||null}
// time-sliced: one graph job at a time, resumed every frame within BUDGET ms (a phone gets more frames, never a long frame)
function pump(){const t0=performance.now();NAV.dl=t0+BUDGET;
  for(let g=0;g<6&&performance.now()<NAV.dl;g++){
    if(!NAV.job){let bi=-1;for(let i=0;i<NAV.q.length;i++){const e=NAV.q[i],F=NAV.fields.get(e.sp.key);if(F&&F.gen===NAV.gen&&F.hard===NAV.hard){NAV.q.splice(i--,1);continue}if(bi<0||e.pri>NAV.q[bi].pri)bi=i}
      if(bi<0)break;const e=NAV.q.splice(bi,1)[0];NAV.job={sp:e.sp,hard:NAV.hard,it:fieldJob(e.sp)}}
    if(NAV.job.hard!==NAV.hard){NAV.job=null;continue}
    const ts=performance.now();const r=NAV.job.it.next();const dt=performance.now()-ts;if(dt>(NAV.stats.slice||[0])[0])NAV.stats.slice=[+dt.toFixed(1),NAV.ph,NAV.job.sp.key];if(!r.done)break;NAV.fields.set(NAV.job.sp.key,r.value);NAV.job=null}
  // road-weighted outdoor field: its own small slice
  if(NAV.wJob||(NAV.wGen!==NAV.gen&&NAV.wT<=0&&fDist)){if(!NAV.wJob){NAV.wJob=weightedJob();NAV.wT=.5}NAV.dl=performance.now()+1.5;const ts=performance.now();if(NAV.wJob.next().done)NAV.wJob=null;const dw=performance.now()-ts;if(dw>(NAV.stats.wslice||0))NAV.stats.wslice=+dw.toFixed(1)}
  const ms=performance.now()-t0;NAV.stats.ms+=ms;NAV.stats.maxMs=Math.max(NAV.stats.maxMs,ms);
  while(NAV.fields.size>MAXF){const k=NAV.fields.keys().next().value;NAV.fields.delete(k)}
  if(NAV.q.length>40)NAV.q.splice(0,NAV.q.length-40)}
/* nearest usable node to a body at (x, y, z) */
function fNode(F,x,z,y){const ci=Math.floor((x-F.x0)/NCS),cj=Math.floor((z-F.z0)/NCS);let best=-1,bs=1e9;
  for(let r=0;r<=3&&best<0;r++)for(let j=cj-r;j<=cj+r;j++)for(let i=ci-r;i<=ci+r;i++){if(r&&Math.abs(i-ci)<r&&Math.abs(j-cj)<r)continue;if(i<0||j<0||i>=F.W||j>=F.H)continue;
    const id=j*F.W+i;for(let q=F.n0[id];q<F.n0[id+1];q++){if(F.FL[q]&1||F.dist[q]===Infinity)continue;const dy=Math.abs(F.S[q]-y);if(dy>.9)continue;
      const s=F.dist[q]+dy*2+Math.hypot(F.x0+(i+.5)*NCS-x,F.z0+(j+.5)*NCS-z)*3;if(s<bs){bs=s;best=q}}}
  return best}
const nX=(F,q)=>F.x0+(F.cellOf[q]%F.W+.5)*NCS,nZ=(F,q)=>F.z0+(((F.cellOf[q]/F.W)|0)+.5)*NCS;
function gridLos(F,x,z,y,q){const tx=nX(F,q),tz=nZ(F,q),ty=F.S[q],L=Math.hypot(tx-x,tz-z),n=Math.ceil(L/.25);
  for(let k=1;k<n;k++){const t=k/n,px=x+(tx-x)*t,pz=z+(tz-z)*t,py=y+(ty-y)*t,i=Math.floor((px-F.x0)/NCS),j=Math.floor((pz-F.z0)/NCS);if(i<0||j<0||i>=F.W||j>=F.H)return false;
    const id=j*F.W+i;let ok=false;for(let r=F.n0[id];r<F.n0[id+1];r++)if(!(F.FL[r]&1)&&F.dist[r]<Infinity&&Math.abs(F.S[r]-py)<.75){ok=true;break}if(!ok)return false}
  return true}
const RES=[0,0];
// direction along field F for body at p; null = not covered, 'done' = reached the hand-over ring / the goal
function fieldDir(F,p){const q=fNode(F,p.x,p.z,p.y);if(q<0)return null;if(F.seed[q])return'done';
  // look ahead along the path for the farthest node in straight sight; never shortcut past a step down (ledge, side of a stair flight):
  // the drop point itself is the target, so the body really walks over the edge instead of hovering beside it
  let k=q,best=F.par[q];for(let s=0;s<9;s++){const nk=F.par[k];if(nk<0)break;const drop=F.S[k]-F.S[nk]>.45;k=nk;if(s===0||gridLos(F,p.x,p.z,p.y,k))best=k;if(F.seed[k]||drop)break}
  if(best<0)return'done';let dx=nX(F,best)-p.x,dz=nZ(F,best)-p.z,l=Math.hypot(dx,dz);
  if(l<.05){const nb=F.par[best];if(nb<0)return'done';dx=nX(F,nb)-p.x;dz=nZ(F,nb)-p.z;l=Math.hypot(dx,dz)||1}
  RES[0]=dx/l;RES[1]=dz/l;return RES}
/* ---------- which space a body is in ---------- */
function roomBox(s){if(s.box)return s.box;if(!s._nb){const[x0,x1,z0,z1]=s.f.R(s.i0,s.i1,.2,s.qb);s._nb=[x0,x1,z0,z1]}return s._nb}
const SNAP=4;
function spaceSpec(c,p,mode){
  const up=p.y>1.2;
  for(let i=0;i<cores.length;i++){const k=cores[i];if(k.ruined)continue;if(inFoot(k,p.x,p.z)||(up&&inFoot(k,p.x,p.z,6))){
    if(mode==='down')return{key:'kd'+i,mode:'down',x0:k.x0-6,x1:k.x1+6,z0:k.z0-6,z1:k.z1+6,seedR:[k.x0,k.x1,k.z0,k.z1]};
    return{key:'k'+i,mode:'exit',x0:k.x0-5,x1:k.x1+5,z0:k.z0-5,z1:k.z1+5}}}
  const SL=window.urbanShops&&urbanShops.list;
  if(SL&&p.y<1.2)for(let i=0;i<SL.length;i++){const s=SL[i];if(!s.live)continue;const B=roomBox(s);if(p.x>B[0]-.3&&p.x<B[1]+.3&&p.z>B[2]-.3&&p.z<B[3]+.3)
    return{key:'s'+i,mode:'exit',x0:B[0]-7,x1:B[1]+7,z0:B[2]-7,z1:B[3]+7}}
  if(up||indoorAt(p.x,p.z,p.y)){const gx=Math.round(p.x/SNAP)*SNAP,gz=Math.round(p.z/SNAP)*SNAP;
    return mode==='down'?{key:'gd'+gx+'_'+gz,mode:'down',x0:gx-20,x1:gx+20,z0:gz-20,z1:gz+20}:{key:'g'+gx+'_'+gz,mode:'exit',x0:gx-20,x1:gx+20,z0:gz-20,z1:gz+20}}
  return null}
const assistSpec=p=>{const gx=Math.round(p.x/SNAP)*SNAP,gz=Math.round(p.z/SNAP)*SNAP;return{key:'a'+gx+'_'+gz,mode:'exit',x0:gx-18,x1:gx+18,z0:gz-18,z1:gz+18}};
/* ---------- per-civilian state ---------- */
const newNv=()=>({acc:0,exp:0,p0x:0,p0z:0,stk:0,col:null,same:0,slideT:0,sd:[0,0],sg:1,assistT:0,aspec:null,priv:null,privT:0,probeT:Math.random()*.3,
  ld:[0,0],ttT:0,lineOK:true,lineT:0,mode:'',pt:-1,pd:null,inSp:false});
const nvOf=c=>c.nv||(c.nv=newNv());
function slideDir(c){const nv=c.nv;if(nv.slideT>0){RES[0]=nv.sd[0];RES[1]=nv.sd[1];return RES}return null}
/* escape direction for panic / rescued; null = let the original logic decide */
NAV.panicDir=function(c){const nv=nvOf(c);if(nv.pt===NAV.tick)return nv.pd;nv.pt=NAV.tick;nv.pd=panicDir0(c,nv);if(nv.pd)nv.pd=[nv.pd[0],nv.pd[1]];return nv.pd};
function panicDir0(c,nv){const p=c.g.position;nv.inSp=false;
  const s=slideDir(c);if(s)return s;
  const sh=spaceSpec(c,p,'exit');nv.inSp=!!sh;
  for(const sp of nv.priv&&nv.privT>0?[nv.priv,sh]:[sh]){if(!sp)continue;
    const F=want(sp,2);if(!F)continue;const d=fieldDir(F,p);if(d&&d!=='done'){nv.mode='in';nv.ld[0]=d[0];nv.ld[1]=d[1];return d}
    if(sp===nv.priv){nv.priv=null;nv.privT=0}else break}
  if(nv.assistT>0&&!sh){const F=want(nv.aspec,1);if(F){const d=fieldDir(F,p);if(d&&d!=='done'){nv.mode='assist';nv.ld[0]=d[0];nv.ld[1]=d[1];return d}nv.assistT=0}}
  nv.mode='';return null}
/* outdoor: look 1.3 m ahead along the chosen escape direction; an obstacle there -> walk around it on the fine grid */
function probe(c,d){const nv=nvOf(c),p=c.g.position;nv.probeT-=NAV.dt||.016;if(nv.probeT>0)return;nv.probeT=.3;
  if(!navClear(p.x,p.z,p.x+d[0]*1.3,p.z+d[1]*1.3,p.y,.32)){nv.assistT=Math.max(nv.assistT,4);nv.aspec=assistSpec(p);want(nv.aspec,1)}}
/* walking / coerced: straight to the target if the line is clear (glass included), else the fine grid; upstairs in a core: stairs first */
NAV.walkDir=function(c,tx,tz,r){const p=c.g.position,nv=nvOf(c);
  const s=slideDir(c);if(s){r[0]=s[0];r[1]=s[1];return r}
  if(p.y>1.2&&(c.st==='walk'||c.st==='coerced')){const sp=spaceSpec(c,p,'down');if(sp){const F=want(sp,1);if(F){const d=fieldDir(F,p);if(d&&d!=='done'){r[0]=d[0];r[1]=d[1];return r}}}}
  let wx=tx,wz=tz;if(r[2]===99&&c.route&&c.route.length){wx=c.route[0].x;wz=c.route[0].z}
  const L=Math.hypot(wx-p.x,wz-p.z);if(L<1.2)return r;
  nv.lineT-=NAV.dt||.016;if(nv.lineT<=0){nv.lineT=.4;nv.lineOK=navClear(p.x,p.z,wx,wz,p.y,.33,true)}
  if(nv.lineOK&&nv.ttT<=0)return r;
  if(L>34)return r;
  const ty=p.y<1.2?0:p.y,key='t'+Math.round(wx*2)+'_'+Math.round(wz*2)+'_'+Math.round(ty);
  const sp={key,mode:'to',tx:wx,tz:wz,ty,x0:Math.min(p.x,wx)-6,x1:Math.max(p.x,wx)+6,z0:Math.min(p.z,wz)-6,z1:Math.max(p.z,wz)+6};
  const F=want(sp,1);if(!F)return r;const d=fieldDir(F,p);if(!d||d==='done')return r;r[0]=d[0];r[1]=d[1];return r};
/* ---------- hooks (wrap the existing functions; the original logic stays as the fallback) ---------- */
const mkNAV=makeCiv;makeCiv=function(){const c=mkNAV.apply(this,arguments);NAV.byPos.set(c.g.position,c);c.nv=newNv();c.nid=NAV.id++;return c};
const bfNAV=buildFlow;buildFlow=function(){bfNAV();NAV.gen++};
const bcNAV=buildCity;buildCity=function(){const r=bcNAV.apply(this,arguments);NAV.hard++;NAV.fields.clear();NAV.q.length=0;NAV.job=null;NAV.wJob=null;NAV.wD=null;wRoad=null;return r};
// safety: an unexpected error switches the navigation layer off (original behaviour) instead of stopping the game loop
function navErr(e){if(!NAV.err){NAV.err=String(e&&e.stack||e);console.warn('[NAV] off after error:',e)}NAV.on=false}
const guard=(f,base)=>function(){if(NAV.on)try{return f.apply(this,arguments)}catch(e){navErr(e)}return base.apply(this,arguments)};
const flNAV=flowDir;flowDir=guard(function(p){const c=NAV.on&&NAV.byPos.get(p);
  if(!c||(c.st!=='panic'&&c.st!=='rescued'))return flNAV(p);
  const d=NAV.panicDir(c);if(d){c.stuck=0;if(c.t<=.8){c.fx=d[0];c.fz=d[1]}return d}
  if(c.nv.inSp)return flNAV(p);
  // outdoors: road-weighted escape field, falling back to the original field
  const w=NAV.wD&&!(Math.abs(p.x)>146||Math.abs(p.z)>146)?wDir(p):null,b=w||flNAV(p);if(b)probe(c,b);return b},flNAV);
const cdNAV=civDir;civDir=guard(function(c,tx,tz){if(!NAV.on)return cdNAV(c,tx,tz);
  if(c.st==='panic'||c.st==='rescued'){const d=NAV.panicDir(c);if(d){c.stuck=0;if(c.t<=.8){c.fx=d[0];c.fz=d[1]}return[d[0],d[1],99]}return cdNAV(c,tx,tz)}
  return NAV.walkDir(c,tx,tz,cdNAV(c,tx,tz))},cdNAV);
const adNAV=ambDown;ambDown=guard(function(c){if(!NAV.on)return adNAV(c);const p=c.g.position;
  if(c.st==='panic'||c.st==='rescued'){const d=NAV.panicDir(c);if(d){AMV[0]=d[0];AMV[1]=d[1];c.dn=null;return true}return p.y>1.2?adNAV(c):false}
  if(p.y>1.2){const s=slideDir(c);if(s){AMV[0]=s[0];AMV[1]=s[1];return true}
    const sp=spaceSpec(c,p,'down');if(sp){const F=want(sp,1);if(F){const d=fieldDir(F,p);if(d&&d!=='done'){AMV[0]=d[0];AMV[1]=d[1];c.dn=null;return true}}}}
  else if(c.act&&c.act.ph==='down'&&c.dn==null&&p.y<.5)return false;
  return adNAV(c)},adNAV);
/* ---------- stuck handling ---------- */
const MOVERS=new Set(['walk','panic','rescued','coerced']);
function onStuck(c){const nv=c.nv,p=c.g.position,col=contactCol(p,p.y),panic=c.st==='panic'||c.st==='rescued';
  if(col&&col===nv.col)nv.same++;else{nv.same=1;nv.col=col}
  // 1st: re-plan on the fine grid
  if(panic){if(!nv.mode||nv.mode===''){nv.assistT=6;nv.aspec=assistSpec(p);want(nv.aspec,2)}else{const sp=nv.priv||spaceSpec(c,p,'exit')||nv.aspec;if(sp)want(sp,2)}}
  else if(c.st==='walk'||c.st==='coerced')nv.ttT=6;
  // same obstacle twice: change exit / direction
  if(nv.same>=2&&col){
    if(panic){const base=spaceSpec(c,p,'exit')||assistSpec(p),pad=1.1;
      const bl=(nv.priv&&nv.privT>0&&nv.priv.block?nv.priv.block.slice(-3):[]).concat([[col.x0-pad,col.x1+pad,col.z0-pad,col.z1+pad]]);
      nv.priv=Object.assign({},base,{key:'p'+c.nid+'_'+(NAV.tick%100000),block:bl});nv.privT=10;want(nv.priv,2)}
    else if(c.st==='walk'&&!c.act){c.tgt=roadNext(c);nv.ttT=6}
    nv.same=0}
  // 4 s or more: slide along the wall looking for an opening (side alternates)
  if(nv.stk>=4&&nv.slideT<=0){let nx=0,nz=0;if(col){const qx=Math.max(col.x0,Math.min(col.x1,p.x)),qz=Math.max(col.z0,Math.min(col.z1,p.z));nx=p.x-qx;nz=p.z-qz}
    const l=Math.hypot(nx,nz);if(l<1e-3){const a=Math.random()*Math.PI*2;nx=Math.cos(a);nz=Math.sin(a)}else{nx/=l;nz/=l}
    let tx=-nz,tz=nx;if(tx*nv.ld[0]+tz*nv.ld[1]<0){tx=-tx;tz=-tz}if(nv.stk>=8){nv.sg=-nv.sg}tx*=nv.sg;tz*=nv.sg;
    nv.sd[0]=tx*.85+nx*.15;nv.sd[1]=tz*.85+nz*.15;const m=Math.hypot(nv.sd[0],nv.sd[1]);nv.sd[0]/=m;nv.sd[1]/=m;nv.slideT=1.5}
  // last resort, only when the body is really inside geometry: smallest push to the nearest free node
  if(nv.stk>=6&&embedded(p,p.y)){const sp=spaceSpec(c,p,'exit')||assistSpec(p),F=NAV.fields.get(sp.key);if(F){const q=fNode(F,p.x,p.z,p.y);
    if(q>=0){const x=nX(F,q),z=nZ(F,q);if(Math.hypot(x-p.x,z-p.z)<2.5){p.x=x;p.z=z;c.last.copy(p);NAV.stats.unstick=(NAV.stats.unstick||0)+1}}}}}
const ucNAV=updCivs;updCivs=function(dt){if(!NAV.on)return ucNAV(dt);
  const t0=performance.now();NAV.tick=(NAV.tick||0)+1;NAV.dt=dt;try{
  if(flowDirty)buildFlow();
  NAV.wT-=dt;
  pump();
  // warm-up: build the escape graph of every occupied indoor space before anyone needs it
  NAV.warmT-=dt;if(NAV.warmT<=0){NAV.warmT=.5;for(const c of civs){if(!ALIVE.has(c.st))continue;const p=c.g.position;if(p.y<1.2&&!c.core&&!(c.act&&c.act.venue)&&!(c.act&&c.act.s&&c.act.s.venue))continue;const sp=spaceSpec(c,p,'exit');if(sp)want(sp,0)}}
  }catch(e){navErr(e);return ucNAV(dt)}
  NAV.stats.frameMs=performance.now()-t0;
  const r=ucNAV(dt);
  const t1=performance.now();try{
  for(const c of civs){const nv=nvOf(c),p=c.g.position;if(nv.slideT>0)nv.slideT-=dt;if(nv.assistT>0)nv.assistT-=dt;if(nv.privT>0)nv.privT-=dt;if(nv.ttT>0)nv.ttT-=dt;
    if(!MOVERS.has(c.st)||(c.st==='walk'&&c.act&&c.act.ph==='do')){nv.acc=0;nv.exp=0;nv.stk=0;nv.p0x=p.x;nv.p0z=p.z;continue}
    nv.acc+=dt;nv.exp+=(c.mv||0)*dt;
    if(nv.acc>=1){const d=Math.hypot(p.x-nv.p0x,p.z-nv.p0z);
      if(nv.exp>.4&&d<.2*nv.exp){nv.stk+=nv.acc;onStuck(c)}else nv.stk=0;
      nv.acc=0;nv.exp=0;nv.p0x=p.x;nv.p0z=p.z}}
  }catch(e){navErr(e)}
  NAV.stats.frameMs+=performance.now()-t1;NAV.stats.maxFrameMs=Math.max(NAV.stats.maxFrameMs,NAV.stats.frameMs);
  return r};
NAV._dbg=function(c){const p=c.g.position,sp=spaceSpec(c,p,'exit');if(!sp)return null;const F=NAV.fields.get(sp.key);if(!F)return{key:sp.key,none:1};const q=fNode(F,p.x,p.z,p.y),ch=[];let k=q;
  for(let i=0;i<12&&k>=0;i++){ch.push([+nX(F,k).toFixed(2),+nZ(F,k).toFixed(2),+F.S[k].toFixed(2),+F.dist[k].toFixed(1),F.FL[k]]);k=F.par[k]}const d=fieldDir(F,p);return{key:sp.key,fg:F.gen,g:NAV.gen,p:[p.x,p.y,p.z].map(v=>+v.toFixed(2)),q,ch,d:d&&d!=='done'?[+RES[0].toFixed(2),+RES[1].toFixed(2)]:d}};
NAV._hash=hashBuild;NAV._build=sp=>{NAV.dl=1e18;return fieldJob(sp).next().value};NAV._weighted=()=>{NAV.dl=1e18;weightedJob().next()};   // (diagnostics)
// existing civilians (spawned before this block ran)
for(const c of civs){NAV.byPos.set(c.g.position,c);c.nv=newNv();c.nid=NAV.id++}
}
/* ===================== /NAV ===================== */
/* ===================== 情報感知：犯罪噪音波紋、災害信標、魔方暴露、濃煙柱 =====================
 * No permanent enemy dot: the opponent shows on the radar only in line of sight, within 15 m, or while channelling the cube.
 * Villain crimes (hurting civilians, breaking load-bearing pillars, wrecking the lift, detonating a disaster, toppling a
 * building) drop a 3 s ping at the spot: the hero gets the ping + an edge arrow with distance and floor hint; the villain
 * sees a red "位置已暴露" frame. Disasters get a teal beacon both sides can see until resolved. Damaged buildings and fires
 * raise tall smoke columns that can be read from rooftops. Runs on the host / single player; pings travel in snapshots.
 */
const INTEL={pings:[],seq:0,exposedT:0,losT:0,see:false};
(function(){
const $i=id=>document.getElementById(id);
const AREA=(x,z)=>{const c=x<-50?'西':x>50?'東':'中',r=z<-50?'北':z>50?'南':'中';return c==='中'&&r==='中'?'中央廣場':(r==='中'?'':r)+(c==='中'?'':c)+'街區'};
function ping(kind,x,y,z,label){INTEL.pings.push({id:INTEL.seq++,kind,x,y,z,t:3,label});if(INTEL.pings.length>12)INTEL.pings.shift();
  if(player.team==='h')toast(`警報：${AREA(x,z)}${label}`,'#ff6b5a');
  if(player.team==='v'){INTEL.exposedT=3}}
INTEL.ping=ping;
// hooks — only villain actions are reported
const hurtCiv1=hurtCiv;hurtCiv=function(c,by,kx,kz,dmg){const was=ALIVE.has(c.st);const r=hurtCiv1(c,by,kx,kz,dmg);if(was&&by&&by.team==='v'&&!(typeof evacBlocked!=='undefined'&&evacBlocked)){const p=c.g.position;ping('crime',p.x,p.y,p.z,'發生市民傷亡！')}return r};
const pillarHit1=pillarHit;pillarHit=function(b,dmg,by,px,pz){const before=b.pil?b.pil.filter(q=>q.dead).length:0;const r=pillarHit1(b,dmg,by,px,pz);
  if(by&&by.team==='v'&&b.pil&&b.pil.filter(q=>q.dead).length>before)ping('struct',b.x,0,b.z,'大樓承重柱遭破壞！');return r};
const elevDown1=elevDown;elevDown=function(k,by){const r=elevDown1(k,by);if(!by||by.team==='v')ping('struct',k.carC.x,k.carY,k.carC.z,'電梯遭破壞！');return r};
const detonate1=detonate;detonate=function(ev,by){const x=ev.x,z=ev.z,r=detonate1(ev,by);if(by&&by.team==='v')ping('crime',x,0,z,'災害現場被引爆！');return r};
const startFall1=startFall;startFall=function(b,by){const was=b.falling||b.dead;const r=startFall1(b,by);if(!was&&b.falling){b.smokeT=0;if(by&&by.team==='v')ping('struct',b.x,0,b.z,'大樓倒塌！')}return r};

/* ---------- who can be seen ---------- */
const _o=new T.Vector3(),_d=new T.Vector3();
function los(a,b){_o.set(a.x,a.y+1.7,a.z);_d.set(b.x-a.x,b.y+1.2-a.y-1.7,b.z-a.z);const L=_d.length();if(L<.1)return true;_d.multiplyScalar(1/L);return camSeg(_o,_d,L,.02)>=L-.6}
INTEL.visible=function(){const e=foe(player),p=player.g.position,q=e.g.position;
  if(e.chan&&e.chan.kind==='cube')return true;if(p.distanceTo(q)<15)return true;return INTEL.see};

/* ---------- HUD: red exposure frame, markers & edge arrows ---------- */
const st=document.createElement('style');st.textContent=`#intelF{position:fixed;inset:0;pointer-events:none;z-index:25;box-shadow:inset 0 0 0 4px rgba(255,40,40,.85),inset 0 0 60px rgba(255,0,0,.45);opacity:0;transition:opacity .2s}
#intelF b{position:absolute;left:50%;top:22%;transform:translateX(-50%);font:800 15px system-ui;color:#fff;background:rgba(200,20,20,.8);padding:3px 10px;border-radius:8px}
.imk{position:absolute;pointer-events:none;z-index:24;transform:translate(-50%,-50%);font:800 12px system-ui;color:#fff;text-shadow:0 1px 3px #000;text-align:center;white-space:nowrap}
.imk i{display:block;margin:0 auto 2px;width:22px;height:22px;border-radius:50%;border:3px solid currentColor;box-sizing:border-box}
.imk.arrow i{border:none;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:20px solid currentColor;border-radius:0}`;
document.head.appendChild(st);
const app=$i('app')||document.body;
const frame=document.createElement('div');frame.id='intelF';frame.innerHTML='<b>位置已暴露</b>';app.appendChild(frame);
const pool=[];function mk(i){if(!pool[i]){const d=document.createElement('div');d.className='imk';d.innerHTML='<i></i><span></span>';app.appendChild(d);pool[i]=d}return pool[i]}
const _v=new T.Vector3();
function place(i,x,y,z,color,text){const d=mk(i),c=renderer.domElement,W=c.clientWidth,H=c.clientHeight;_v.set(x,y,z).project(cam);
  let behind=_v.z>1,sx=_v.x,sy=_v.y;if(behind){sx=-sx;sy=-sy}
  const on=!behind&&Math.abs(sx)<.92&&Math.abs(sy)<.88;d.style.display='block';d.style.color=color;d.querySelector('span').textContent=text;
  if(on){d.classList.remove('arrow');d.style.left=((sx+1)/2*W)+'px';d.style.top=((1-sy)/2*H)+'px';d.querySelector('i').style.transform=''}
  else{const a=Math.atan2(-sy,sx),k=Math.min(.84/Math.abs(Math.cos(a)||1e-6),.62/Math.abs(Math.sin(a)||1e-6));d.classList.add('arrow');
    d.style.left=((1+Math.cos(a)*k)/2*W)+'px';d.style.top=((1+Math.sin(a)*k)/2*H)+'px';d.querySelector('i').style.transform=`rotate(${a*180/Math.PI+90}deg)`}}
function hint(x,y,z){const p=player.g.position,d=Math.round(Math.hypot(x-p.x,z-p.z)),dy=y-p.y;return`${dy>4?'▲':dy<-4?'▼':''}${d}m`}

/* ---------- 3D: disaster beacons and smoke columns ---------- */
const beaconMat=new T.MeshBasicMaterial({color:0x35ffd0,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
const beaconGeo=new T.CylinderGeometry(1.3,1.3,90,16,1,true);beaconGeo.translate(0,45,0);
const smokeTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(40,38,36,.9)');gr.addColorStop(.55,'rgba(55,52,50,.45)');gr.addColorStop(1,'rgba(60,58,56,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const smokeMats=[0,1,2].map(i=>new T.MeshBasicMaterial({map:smokeTex,transparent:true,depthWrite:false,opacity:.8-i*.15,color:i?0x6a6662:0x3a3836,fog:true})),smokeGeo=new T.PlaneGeometry(1,1);
const beacons=new Map(),smokes=new Map();const SMOKE_N=9;
function smokeAt(key,x,z,base,h){let s=smokes.get(key);if(!s){const g=new T.Group();for(let i=0;i<SMOKE_N;i++){const sp=new T.Mesh(smokeGeo,smokeMats[i%3]);sp.userData.o=i/SMOKE_N;sp.renderOrder=4;g.add(sp)}scene.add(g);s={g,x,z};smokes.set(key,s)}
  s.seen=true;s.g.position.set(x,base,z);s.h=h;return s}
function updSmoke(dt){const t=performance.now()/1000;
  for(const[k,s]of smokes){if(!s.seen){scene.remove(s.g);smokes.delete(k);continue}s.seen=false;
    s.g.children.forEach((sp,i)=>{const u=(sp.userData.o+t*.05)%1,y=u*s.h;sp.position.set(Math.sin(t*.3+i)*1.2+u*4,y,Math.cos(t*.25+i)*1.2+u*2);const sc=3+u*11;sp.scale.set(sc,sc,1);sp.quaternion.copy(cam.quaternion);sp.visible=true})}}
INTEL.update=function(dt){
  const online=window.URBAN_NET&&URBAN_NET.mode;const isHost=!online||URBAN_NET.mode==='host';
  for(const p of INTEL.pings)p.t-=dt;INTEL.pings=INTEL.pings.filter(p=>p.t>0);
  if(isHost&&player.team==='v'&&INTEL.pings.length)INTEL.exposedT=Math.max(INTEL.exposedT,Math.max(...INTEL.pings.map(p=>p.t)));
  INTEL.exposedT=Math.max(0,INTEL.exposedT-dt);
  frame.style.opacity=state==='play'&&player.team==='v'&&INTEL.exposedT>0?(.55+.45*Math.abs(Math.sin(performance.now()/180))):0;
  INTEL.losT-=dt;if(INTEL.losT<=0){INTEL.losT=.2;INTEL.see=los(player.g.position,foe(player).g.position)}
  let n=0;
  if(state==='play'||state==='intro'){
    if(player.team==='h'||(online&&URBAN_NET.mode==='spect'))for(const p of INTEL.pings)place(n++,p.x,p.y+1,p.z,p.kind==='crime'?'#ff4b3b':'#ff9a3c',`${p.kind==='crime'?'市民傷亡':'結構破壞'} ${hint(p.x,p.y,p.z)}`);
    for(const ev of events){const left=Math.max(0,Math.ceil(60-(ev.t||0)));place(n++,ev.x,3,ev.z,'#35ffd0',`${ev.type==='fire'?'火災':'車禍'} ${hint(ev.x,0,ev.z)} ${left}s`)}
    const e=foe(player);if(e.chan&&e.chan.kind==='cube'){const q=e.g.position;place(n++,q.x,q.y+2.6,q.z,'#ffd84a',`${e.team==='h'?'熾光':'鏽王'}啟動魔方中 ${hint(q.x,q.y,q.z)}`)}
  }
  for(let i=n;i<pool.length;i++)pool[i].style.display='none';
  // beacons for disasters (both sides), smoke for fires and wrecked buildings
  const want=new Set();for(const ev of events){const key=ev.x.toFixed(1)+','+ev.z.toFixed(1);want.add(key);if(!beacons.has(key)){const m=new T.Mesh(beaconGeo,beaconMat);m.position.set(ev.x,0,ev.z);m.renderOrder=3;scene.add(m);beacons.set(key,m)}
    if(ev.type==='fire')smokeAt('e'+key,ev.x,ev.z,4,48);else smokeAt('e'+key,ev.x,ev.z,1,20)}
  for(const[k,m]of beacons)if(!want.has(k)){scene.remove(m);beacons.delete(k)}
  beaconMat.opacity=.2+.1*Math.sin(performance.now()/300);
  let sc=0;for(const b of blds){if(sc>=8)break;const hot=b.unstable||b.falling||((b.dead||b.frame)&&(b.smokeT=(b.smokeT||0)+dt)<60);if(!hot)continue;sc++;smokeAt('b'+b.x.toFixed(0)+','+b.z.toFixed(0),b.x,b.z,b.unstable?b.h*.8:2,b.unstable?Math.max(30,50-b.h*.6):46)}
  updSmoke(dt);
};
})();

// drive the intel layer once per rendered frame (radar is drawn every frame during a match)
{const drawRadar1=drawRadar;let lt=performance.now();drawRadar=function(){const now=performance.now(),dt=Math.min(.1,(now-lt)/1000);lt=now;try{INTEL.update(dt)}catch(e){console.warn('intel',e)}return drawRadar1()}}
/* ===================== 好友房連線 (friend rooms) =====================
 * Host-authoritative: the host's phone runs the whole simulation; the guest sends its controls
 * and renders the host's snapshots; spectators only receive. Transport: Firebase Realtime Database
 * (GitHub Pages build) or a BroadcastChannel mock for local tests (?net=mock).
 * Loaded after game.js; uses its top-level globals (F, player, civs, blds, cols, cores, state, ...).
 */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const Q=new URLSearchParams(location.search);
const NET={mode:null,code:null,seed:0,myId:Math.random().toString(36).slice(2,10),hostRole:'h',guestRole:'v',tr:null,unsubs:[],
  remoteIn:null,lastIn:null,edges:{},snap:null,round:0,msgs:[],msgSeq:0,lastMsg:-1,staticCols:0,spect:0,lastHeard:0};
window.URBAN_NET=NET;

/* ---------- seeded Math.random so both phones build the same city / round ---------- */
function withSeed(seed,fn){const orig=Math.random;let s=(seed>>>0)||1;Math.random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);try{return fn()}finally{Math.random=orig}}

/* ---------- transports ---------- */
function mockTransport(){ // same-origin tabs share one store over BroadcastChannel
  const bc=new BroadcastChannel('ub-net'),store={},subs=new Map(),dis=[];
  const get=p=>p.split('/').reduce((o,k)=>o==null?undefined:o[k],store);
  const put=(p,v)=>{const ks=p.split('/');let o=store;for(let i=0;i<ks.length-1;i++){o[ks[i]]=o[ks[i]]||{};o=o[ks[i]]}if(v===null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v};
  const fire=p=>{for(const[sp,fs]of subs)if(p===sp||p.startsWith(sp+'/')||sp.startsWith(p+'/'))for(const f of fs)f(get(sp)??null)};
  bc.onmessage=e=>{const m=e.data;if(m.t==='set'){put(m.p,m.v);fire(m.p)}else if(m.t==='hello')bc.postMessage({t:'dump',s:JSON.parse(JSON.stringify(store))});else if(m.t==='dump'){for(const k in m.s)if(!(k in store))store[k]=m.s[k]}};
  bc.postMessage({t:'hello'});
  addEventListener('beforeunload',()=>{for(const p of dis)bc.postMessage({t:'set',p,v:null})});
  return {kind:'mock',
    set(p,v){v=v===undefined?null:JSON.parse(JSON.stringify(v));put(p,v);fire(p);bc.postMessage({t:'set',p,v});return Promise.resolve()},
    once(p){return new Promise(r=>setTimeout(()=>r(get(p)??null),300))},
    on(p,f){if(!subs.has(p))subs.set(p,new Set());subs.get(p).add(f);setTimeout(()=>f(get(p)??null),0);return()=>subs.get(p).delete(f)},
    claim(p,val){return this.once(p).then(v=>{if(v&&v!==val)return false;return this.set(p,val).then(()=>true)})},
    onDisconnectRemove(p){dis.push(p)},
    serverNow(){return Date.now()}};
}
function fireTransport(){
  const cfg=window.URBAN_FIREBASE;if(!cfg||!window.firebase)return null;
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(cfg),db=firebase.database(app);
  let off=0;db.ref('.info/serverTimeOffset').on('value',s=>{off=s.val()||0});
  return {kind:'firebase',
    set(p,v){return db.ref(p).set(v===undefined?null:v)},
    once(p){return db.ref(p).once('value').then(s=>s.val())},
    on(p,f){const r=db.ref(p),h=s=>f(s.val());r.on('value',h);return()=>r.off('value',h)},
    claim(p,val){return db.ref(p).transaction(cur=>cur&&cur!==val?undefined:val).then(r=>r.committed)},
    onDisconnectRemove(p){db.ref(p).onDisconnect().remove()},
    serverNow(){return Date.now()+off}};
}
function transport(){if(NET.tr)return NET.tr;NET.tr=(Q.get('net')==='mock'?null:fireTransport())||((Q.get('net')==='mock'||!window.URBAN_FIREBASE)?mockTransport():null);return NET.tr}
// Firebase is only downloaded when someone opens the friend-room screen
let fbLoad=null;
function loadFirebase(){if(Q.get('net')==='mock'||window.firebase)return Promise.resolve();if(fbLoad)return fbLoad;
  const add=src=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=src;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
  const V='https://www.gstatic.com/firebasejs/10.14.1/';fbLoad=add(V+'firebase-app-compat.js').then(()=>add(V+'firebase-database-compat.js')).catch(e=>{fbLoad=null;throw e});return fbLoad}

/* ---------- lobby UI (lives inside #app, so it is landscape like the rest) ---------- */
const css=document.createElement('style');css.textContent=`
#netP{position:fixed;inset:0;display:grid;place-items:center;z-index:60;background:radial-gradient(120% 80% at 50% 0%,#3a2658 0%,#140f22 60%)}
#netP[hidden]{display:none!important}
#netP .nc{width:min(760px,96%);display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:center;color:#fff}
#netP h2{margin:0 0 6px;font-size:22px}#netP p{margin:4px 0;opacity:.8;font-size:13px}
#netP .nb{display:block;width:100%;margin:6px 0;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.07);color:#fff;font-size:16px;font-weight:700}
#netP .nb.pri{background:#ff7a3c;border-color:#ff7a3c}
#netP .nb:disabled{opacity:.45;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.2)}
#netP .code{font:800 40px/1 ui-monospace,Menlo,monospace;letter-spacing:8px;margin:8px 0}
#netP .digits{display:flex;gap:6px;margin:6px 0 10px}#netP .digits b{width:38px;height:48px;border-radius:8px;border:2px solid rgba(255,255,255,.4);display:grid;place-items:center;font:800 26px ui-monospace,monospace}
#netP .digits b.on{border-color:#ffb36b}
#netP .pad{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#netP .pad button{height:46px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font:800 20px system-ui}
#netP .pad button.ok{background:#ff7a3c;border-color:#ff7a3c;font-size:16px}
#netP .st{min-height:20px;color:#ffd7a8;font-size:14px;margin-top:6px}
#netTag{position:fixed;left:50%;bottom:4px;transform:translateX(-50%);z-index:40;font:700 11px system-ui;color:#fff;background:rgba(0,0,0,.45);padding:2px 8px;border-radius:8px;pointer-events:none}
#netTag[hidden]{display:none}`;
document.head.appendChild(css);
const P=document.createElement('div');P.id='netP';P.hidden=true;($('app')||document.body).appendChild(P);
const tag=document.createElement('div');tag.id='netTag';tag.hidden=true;($('app')||document.body).appendChild(tag);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roleName=r=>r==='h'?'熾光（英雄）':'鏽王（反派）';
function view(html){P.innerHTML=html;P.hidden=false;for(const b of P.querySelectorAll('[data-a]'))b.addEventListener('click',e=>{e.preventDefault();ACT[b.dataset.a](b)})}
function home(msg=''){
  view(`<div class="nc"><div><h2>好友房連線</h2><p>一對一對戰，其他人輸入同一個房號可以觀戰。</p><p>你選的角色：<b>${roleName(role)}</b>（在主選單切換）</p><p class="st">${esc(msg)}</p></div>
  <div><button class="nb pri" data-a="create">建立房間</button><button class="nb" data-a="join">輸入房號加入</button><button class="nb" data-a="back">返回</button></div></div>`)}
let entry='';
function pad(msg=''){
  const d=[...Array(6)].map((_,i)=>`<b class="${i===entry.length?'on':''}">${entry[i]||''}</b>`).join('');
  view(`<div class="nc"><div><h2>輸入房號</h2><div class="digits">${d}</div><p>向開房的朋友要 6 位數房號。</p><p class="st">${esc(msg)}</p><button class="nb" data-a="home">返回</button></div>
  <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="digit" data-d="${n}">${n}</button>`).join('')}<button data-a="del">⌫</button><button data-a="digit" data-d="0">0</button><button class="ok" data-a="enter">加入</button><button data-a="clear">清除</button></div></div>`)}
let busy=false;
const fresh=gt=>gt&&NET.tr&&NET.tr.serverNow()-gt<8000;
async function lookup(code){
  if(busy||NET.mode)return;const tr=transport();if(!tr)return pad('連線元件未載入');
  busy=true;pad('查詢房間中…');
  try{const meta=await tr.once(`rooms/${code}/meta`);
    if(!meta){entry='';return pad('找不到這個房號')}
    const g=await tr.once(`rooms/${code}/guest`),gt=await tr.once(`rooms/${code}/gt`);
    choose(code,meta,!!g&&g!==NET.myId&&fresh(gt))}
  finally{busy=false}}
function choose(code,meta,taken,msg=''){
  const me=roleName(meta.hostRole==='h'?'v':'h'),hostR=roleName(meta.hostRole);
  view(`<div class="nc"><div><h2>房號 ${code}</h2><p>房主扮演 ${hostR}。請選擇加入方式：</p><p class="st">${esc(msg)}</p><button class="nb" data-a="home">返回</button></div>
  <div><button class="nb pri" data-a="asPlay" ${taken?'disabled':''}>${taken?'玩家位置已有人':`以玩家加入（扮演 ${me}）`}</button><button class="nb" data-a="asSpect">觀戰</button></div></div>`)}
function waiting(msg){
  view(`<div class="nc"><div><h2>房間已建立</h2><p>把房號告訴朋友：</p><div class="code">${NET.code}</div><p>你是 ${roleName(NET.hostRole)}，朋友會是 ${roleName(NET.guestRole)}。</p><p class="st">${esc(msg)}</p></div>
  <div><button class="nb" data-a="cancel">取消房間</button></div></div>`)}
const ACT={
  back(){P.hidden=true},home(){entry='';home()},
  digit(b){if(entry.length<6)entry+=b.dataset.d;pad();if(entry.length===6)ACT.enter()},
  del(){entry=entry.slice(0,-1);pad()},clear(){entry='';pad()},
  enter(){if(entry.length<6)return pad('請輸入 6 位數');lookup(entry)},
  asPlay(){joinRoom(entry,'play')},asSpect(){joinRoom(entry,'spect')},
  create(){createRoom()},cancel(){leave();home('房間已取消')},join(){entry='';pad()}};
// enable the menu button
{const mb=[...document.querySelectorAll('.modes button')].find(b=>b.textContent.includes('好友房'));if(mb){mb.disabled=false;mb.innerHTML='好友房連線<small>房號・可觀戰</small>';mb.addEventListener('click',()=>{home('載入連線元件中…');loadFirebase().then(()=>{if(!transport())return home('連線元件載入失敗，請確認網路後再試');home()}).catch(()=>home('連線元件載入失敗，請確認網路後再試'))})}}

/* ---------- room lifecycle ---------- */
const R=p=>`rooms/${NET.code}/${p}`;
async function createRoom(){
  const tr=transport();if(!tr)return home('連線元件未載入');
  for(let k=0;k<20;k++){const code=String(100000+Math.floor(Math.random()*900000));
    const ok=await tr.claim(`rooms/${code}/meta`,{host:NET.myId,hostRole:role,seed:(Math.random()*2**31)|0,t:tr.serverNow(),v:1});if(ok){NET.code=code;break}}
  if(!NET.code)return home('建立失敗，請再試一次');
  const meta=await tr.once(R('meta'));NET.mode='host';NET.seed=meta.seed;NET.hostRole=role;NET.guestRole=role==='h'?'v':'h';
  tr.onDisconnectRemove(`rooms/${NET.code}`);
  waiting('等待朋友加入…');
  NET.unsubs.push(tr.on(R('guest'),g=>{if(NET.mode!=='host')return;if(g&&g!==NET.guest&&state!=='menu'){NET.guest=g;F[NET.guestRole].ai=false;toast('新的挑戰者加入','#9fe0ff')}
    else if(g&&!NET.guest){NET.guest=g;waiting('朋友已加入，3 秒後開始！');setTimeout(()=>{if(NET.guest&&state==='menu')beginOnline()},3000)}
    else if(!g&&NET.guest){NET.guest=null;if(state!=='menu'){F[NET.guestRole].ai=true;toast('對手已離線，改由電腦接手','#ffb36b')}}}));
  NET.unsubs.push(tr.on(R('in'),v=>{if(v){NET.remoteIn=v;NET.lastHeard=performance.now()}}));
  NET.unsubs.push(tr.on(R('spect'),v=>{NET.spect=v?Object.keys(v).length:0}));
}
async function joinRoom(code,as='play'){
  if(busy||NET.mode)return;const tr=transport();if(!tr)return pad('連線元件未載入');
  busy=true;try{
  pad('連線中…');NET.code=code;const meta=await tr.once(R('meta'));
  if(!meta){NET.code=null;entry='';return pad('找不到這個房號')}
  NET.seed=meta.seed;NET.hostRole=meta.hostRole;NET.guestRole=meta.hostRole==='h'?'v':'h';
  if(as==='play'){
    const g=await tr.once(R('guest')),gt=await tr.once(R('gt'));
    let ok;if(g&&g!==NET.myId&&!fresh(gt)){await tr.set(R('guest'),NET.myId);ok=true}   // previous player is gone (no heartbeat)
    else ok=await tr.claim(R('guest'),NET.myId);
    if(!ok){NET.code=null;return choose(code,meta,true,'剛剛有人搶先成為玩家，可以改選觀戰')}
    NET.mode='guest';await tr.set(R('gt'),tr.serverNow());tr.onDisconnectRemove(R('guest'));tr.onDisconnectRemove(R('gt'))}
  else{NET.mode='spect';await tr.set(R('spect/'+NET.myId),1);tr.onDisconnectRemove(R('spect/'+NET.myId))}
  }finally{busy=false}
  pad(NET.mode==='guest'?`加入成功，你是 ${roleName(NET.guestRole)}，等待房主開始…`:'已用觀戰身分加入，等待比賽開始…');
  NET.unsubs.push(tr.on(R('s'),s=>{if(s){NET.snap=s;NET.lastHeard=performance.now();if(state==='menu'||state==='over')beginOnline()}}));
  NET.unsubs.push(tr.on(R('o'),o=>{NET.offStr=o||''}));
  NET.unsubs.push(tr.on(R('meta'),m=>{if(!m&&NET.mode){const was=state;leave();if(was!=='menu'){toMenu();home('房主已離開，房間關閉')}}}));
  NET.unsubs.push(tr.on(R('msgs'),m=>{if(!m||!Array.isArray(m))return;for(const x of m){if(!x||x.i<=NET.lastMsg)continue;NET.lastMsg=x.i;(x.k==='b'?banner0:toast0)(x.a,x.b)}}));
}
function leave(){for(const u of NET.unsubs)try{u()}catch(e){}NET.unsubs=[];const tr=NET.tr;
  if(tr&&NET.code){if(NET.mode==='host')tr.set(`rooms/${NET.code}`,null);else if(NET.mode==='guest'){tr.set(R('guest'),null);tr.set(R('gt'),null)}else if(NET.mode==='spect')tr.set(R('spect/'+NET.myId),null)}
  Object.assign(NET,{mode:null,code:null,guest:null,snap:null,remoteIn:null,round:0,lastMsg:-1});tag.hidden=true;F.h.ai=role!=='h';F.v.ai=role!=='v'}
function toMenu(){state='menu';for(const id of['hud','ctl','lookZone','radar','chan'])$(id)&&($(id).hidden=true);$('end').hidden=true;$('menu').hidden=false;$('banner').style.display='none'}

/* ---------- start: same seed on every phone ---------- */
const startMatch0=startMatch,startRound0=startRound,toast0=toast,banner0=banner;
startMatch=function(){if(NET.mode)return withSeed(NET.seed,()=>startMatch0());return startMatch0()};
startRound=function(){if(NET.mode)return withSeed(NET.seed+round*7919,()=>startRound0());return startRound0()};
function beginOnline(){
  P.hidden=true;const keep=role;
  if(NET.mode==='host')role=NET.hostRole;else if(NET.mode==='guest')role=NET.guestRole;else role='h';
  startMatch();if(NET.mode==='spect'){role=keep}
  F.h.ai=F.v.ai=false;if(NET.mode==='host')player=F[NET.hostRole];else if(NET.mode==='guest')player=F[NET.guestRole];else player=F.h;
  if(NET.mode==='spect')for(const id of['ctl'])$(id).hidden=true;
  NET.staticCols=cols.length;NET.offBits='';NET.round=round;
  tag.hidden=false;tag.textContent=`好友房 ${NET.code}・${NET.mode==='host'?'房主':NET.mode==='guest'?'挑戰者':'觀戰'}`;
}
// host forwards its banners / toasts to the room
toast=function(t,c){toast0(t,c);if(NET.mode==='host')pushMsg('t',t,c)};
banner=function(h,ms){banner0(h,ms);if(NET.mode==='host')pushMsg('b',h,ms)};
function pushMsg(k,a,b){NET.msgs.push({i:NET.msgSeq++,k,a:String(a),b:b??null});if(NET.msgs.length>8)NET.msgs.shift();NET.tr.set(R('msgs'),NET.msgs)}

/* ---------- guest: send controls (edges as counters so a tap is never lost) ---------- */
const readPlayer0=readPlayer;
readPlayer=function(){readPlayer0();if(NET.mode!=='guest')return;const i=player.inp;
  for(const k of['dodge','jump','ult','spec','ctx','cx'])if(i[k])NET.edges[k]=(NET.edges[k]||0)+1;
  const msg={x:+i.x.toFixed(3),z:+i.z.toFixed(3),atk:!!i.atk,guard:!!i.guard,sprint:!!i.sprint,e:NET.edges,y:+yaw.toFixed(3),lg:NET.liftCmd||null};
  const now=performance.now(),js=JSON.stringify(msg);if(js!==NET.lastSent||now-(NET.sentAt||0)>250){if(now-(NET.sentAt||0)>45){NET.lastSent=js;NET.sentAt=now;NET.tr.set(R('in'),msg)}}};
// host: feed the remote fighter's input before it moves
const liftGo0=liftGo;
liftGo=function(k,y){if(NET.mode==='guest'){const n=((NET.liftCmd&&NET.liftCmd.n)||0)+1;NET.liftCmd={k:cores.indexOf(k),y,n};return}if(NET.mode==='spect')return;return liftGo0(k,y)};
const runAI0=runAI;
runAI=function(f,dt){if(NET.mode==='host'&&NET.guest&&f===F[NET.guestRole])return;return runAI0(f,dt)};
const updFighter0=updFighter;
updFighter=function(f,dt){
  if(NET.mode==='guest'||NET.mode==='spect'){netFighter(f,dt);return}
  if(NET.mode==='host'&&NET.guest&&f===F[NET.guestRole]){const v=NET.remoteIn||{},i=f.inp,seen=NET.seenEdges||(NET.seenEdges={});
    i.x=v.x||0;i.z=v.z||0;i.atk=!!v.atk;i.guard=!!v.guard;i.sprint=!!v.sprint;
    for(const k of['dodge','jump','ult','spec','ctx','cx']){const n=(v.e&&v.e[k])||0;i[k]=n>(seen[k]||0);seen[k]=n}
    if(v.lg&&v.lg.n>(seen.lg||0)){seen.lg=v.lg.n;const k=cores[v.lg.k];if(k)liftGo0(k,v.lg.y)}}
  return updFighter0(f,dt)};

/* ---------- host: broadcast snapshots ~10 per second ---------- */
const ST=['walk','panic','danger','call','rescued','hurt','dead','gone','coerced','held'];
const r2=v=>Math.round(v*100)/100;
let sendT=0;
function snapshot(){
  const fs={};for(const k of['h','v']){const f=F[k],p=f.g.position;fs[k]=[r2(p.x),r2(p.y),r2(p.z),r2(f.g.rotation.y),Math.round(f.hp*10)/10,Math.round(f.gauge*10)/10,f.guard?1:0,r2(f.swing||0),f.swingK||0,f.onGround?1:0,r2(f.dashT||0),r2(Math.hypot(f.vx||0,f.vz||0)),f.chan?f.chan.kind:0,f.chan?r2(f.chan.t/f.chan.dur):0,r2(f.stun||0),f.ride?1:0,r2(f.freezeT||0)]}
  const cv=civs.map(c=>{const p=c.g.position;return[r2(p.x),r2(p.z),r2(c.g.rotation.y),ST.indexOf(c.st),c.inj?1:0]});
  const bs=blds.map(b=>(b.dead?1:0)|(b.frame?2:0)|(b.falling?4:0)|(b.unstable?8:0)|((b.pil?b.pil.reduce((s,q,i)=>s|(q.dead?16<<i:0),0):0))).join(',');
  const ks=cores.map(k=>{const L=k.lift||{};return[r2(k.carY),L.lv||0,r2(L.door||0),L.st||'',k.elevOK?1:0,k.ruined?1:0,k.ruinPending?1:0,L.dest??null]});
  const ev=events.map(e=>[e.type,r2(e.x),r2(e.z)]),evt=events.map(e=>Math.round(e.t||0));
  return {t:NET.tr.serverNow(),st:state,rd:round,w:[wins.h,wins.v],tm:Math.round(timer*10)/10,f:fs,c:cv,b:bs,k:ks,ev,evt,
    cube:cube?[r2(cube.x),r2(cube.z),r2(cube.y),cube.phase]:null,zone:zoneM?[r2(zoneM.position.x),r2(zoneM.position.z),r2(zoneR)]:null,
    rally:rally?[r2(rally.x),r2(rally.z)]:null,sp:NET.spect,cas:casualties,fled,pg:INTEL.pings.map(p=>[p.id,p.kind,r2(p.x),r2(p.y),r2(p.z),r2(p.t),p.label]),
    dm:(window.__dmg&&window.__dmg.out())||null, // DMG: recent building-damage marks (epoch, [seq,...]) for guests
    rs:(window.__rest&&window.__rest.out&&window.__rest.out())||null, // REST: restaurant local-destruction events + moved furniture
    tf:(window.__traf&&window.__traf.out())||null}; // TRAF: demo traffic [s,v] per moving vehicle (guests follow the host)
}

/* ---------- 通用情境鍵：同步疏散/威脅冷卻給客機 HUD（2026-12-22）----------
   客機按情境鍵只送 cx 計數，由房主用房主狀態依優先順序判定（ctxPick）；這裡只補客機 HUD 用的冷卻與集合點。 */
const snapshotCtx0=snapshot;
snapshot=function(){const s=snapshotCtx0();s.sc=[r2(Math.max(0,F.h.specCd||0)),r2(Math.max(0,F.v.specCd||0))];return s};
const applySnapCtx0=applySnap;
applySnap=function(dt){const s=NET.snap;if(s&&s.sc){F.h.specCd=s.sc[0];F.v.specCd=s.sc[1]}if(s)ctxRemoteRally=s.rally?{x:s.rally[0],z:s.rally[1]}:null;return applySnapCtx0(dt)};
/* ---------- guest / spectator: apply snapshots ---------- */
function netFighter(f,dt){
  const s=NET.snap;if(!s||!s.f)return;const a=s.f[f.team];if(!a)return;const p=f.g.position,k=Math.min(1,dt*14);
  if(p.distanceTo(new T.Vector3(a[0],a[1],a[2]))>6)p.set(a[0],a[1],a[2]);else{p.x+=(a[0]-p.x)*k;p.y+=(a[1]-p.y)*k;p.z+=(a[2]-p.z)*k}
  let dr=((a[3]-f.g.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI;f.g.rotation.y+=dr*k;f.face=a[3];
  f.hp=a[4];f.gauge=a[5];f.guard=!!a[6];f.swing=a[7];f.swingK=a[8];f.onGround=!!a[9];f.dashT=a[10];
  const sp=a[11];f.vx=Math.sin(a[3])*sp;f.vz=Math.cos(a[3])*sp;if(f!==player){f.inp.x=f.vx/12;f.inp.z=f.vz/12}
  f.chan=a[12]?{kind:a[12],t:a[13],dur:1}:null;f.stun=a[14];f.ride=a[15]?(f.ride||{k:cores[0],net:1}):null;f.freezeT=a[16];
  // simple leg swing for the placeholder body (art model uses the mixer)
  if(f.lL){const mv=sp>.6&&f.onGround;f.walk=(f.walk||0)+dt*(mv?13:0);const sw=mv?Math.sin(f.walk)*.8:0;f.lL.rotation.x=f.onGround?sw:-.6;f.lR.rotation.x=f.onGround?-sw:.3}
}
function applySnap(dt){
  const s=NET.snap;if(!s)return;
  // round / phase
  if(s.rd!==round&&s.st!=='over'){for(let i=0;i<(s.k||[]).length;i++)if(cores[i]&&s.k[i][6])cores[i].ruinPending=true;round=s.rd;startRound();NET.round=round}
  timer=s.tm;wins={h:s.w[0],v:s.w[1]};casualties=s.cas||0;fled=s.fled||0;
  if(s.st!==state){if(s.st==='over')showEnd();state=s.st}
  // buildings
  const bs=(s.b||'').split(',');blds.forEach((b,i)=>{const v=+bs[i]||0;if(!b)return;
    if(b.pil)b.pil.forEach((q,j)=>{if(v&(16<<j))q.dead=true});
    if((v&4)&&!b.falling&&!b.dead&&typeof startFall==='function')startFall(b,null);
    else if((v&3)&&!b.dead&&!b.frame&&!b.falling&&typeof collapse==='function')collapse(b,null);
    b.unstable=!!(v&8)});
  // static colliders broken on the host (glass, pillars, floor tiles, lift buttons…)
  const o=NET.offStr||'';for(let i=0;i<o.length&&i<cols.length;i++){const c=cols[i],on=o.charCodeAt(i)===49;if(on===!!c.off)continue;
    if(on){if((c.kind==='glass'||c.kind==='rail')&&c.m&&typeof breakCol==='function')breakCol(c,null);else{c.off=true;if(c.m&&!c.core)c.m.visible=false}}else c.off=false}
  // lifts
  (s.k||[]).forEach((a,i)=>{const k=cores[i];if(!k||!k.lift)return;const L=k.lift;k.carY=a[0];L.lv=a[1];L.door=a[2];L.st=a[3];k.elevOK=!!a[4];if(a[5]&&!k.ruined)k.ruinPending=true;L.dest=a[7]});
  // civilians (same order as the host within a round)
  if(s.rd===round&&Array.isArray(s.c)){
    while(civs.length<s.c.length){const a=s.c[civs.length];makeCiv(a[0],a[1])}
    s.c.forEach((a,i)=>{const c=civs[i];if(!c)return;const st=ST[a[3]]||'walk',p=c.g.position;
      if(st!==c.st){if(st==='gone'){scene.remove(c.g)}else if(st==='hurt'||st==='dead'){if(ALIVE.has(c.st)){const ps=c.st;try{c.st='walk';setCiv(c,'hurt');c.bod.rotation.x=Math.PI/2;c.bod.position.y=.22;const pool=new T.Mesh(bloodGeo,bloodMat);pool.rotation.x=-Math.PI/2;pool.position.set(a[0],.04,a[1]);pool.scale.setScalar(.6);scene.add(pool);decals.push(pool)}catch(e){}}c.st=st}
        else{if(c.st==='hurt'||c.st==='held'||c.st==='danger')standUp(c);setCiv(c,st,p.x,p.z);if(st==='held'){c.bod.rotation.x=.45;c.bod.position.y=-.15}}}
      if(a[4]&&!c.inj){c.inj=true;if(typeof bleedDrop==='function')bleedDrop(c)}c.inj=!!a[4];if(c.inj&&ALIVE.has(c.st)){c.dripT=(c.dripT||0)-dt;if(c.dripT<=0){c.dripT=.45;if(typeof bleedDrop==='function')bleedDrop(c)}}
      const k=Math.min(1,dt*10);if(Math.hypot(a[0]-p.x,a[1]-p.z)>5){p.x=a[0];p.z=a[1]}else{p.x+=(a[0]-p.x)*k;p.z+=(a[1]-p.z)*k}c.g.rotation.y=a[2];
      if(c.mk&&c.mk.visible)c.mk.position.y=1.8+Math.sin(performance.now()/160)*.1});
  }
  netEvents(s);netCube(s);
  if(window.__dmg)try{window.__dmg.inp(s.dm)}catch(e){console.warn('DMG net',e)} // DMG: draw host's new damage marks by sequence
  if(window.__rest&&s.rs)try{window.__rest.inp(s.rs)}catch(e){console.warn('REST net',e)} // REST: replay host's restaurant destruction + furniture
  if(window.__traf)try{window.__traf.inp(s.tf)}catch(e){console.warn('TRAF net',e)} // TRAF: host's demo traffic positions
  // crime pings from the host: new ones raise the warning toast / exposure frame here too
  if(Array.isArray(s.pg)){const seen=NET.pgSeen||(NET.pgSeen=new Set());INTEL.pings=s.pg.map(a=>({id:a[0],kind:a[1],x:a[2],y:a[3],z:a[4],t:a[5],label:a[6]}));
    for(const p of INTEL.pings)if(!seen.has(p.id)){seen.add(p.id);if(player.team==='h'&&NET.mode==='guest')toast0('警報：'+p.label,'#ff6b5a');if(player.team==='v')INTEL.exposedT=3}}
  // events on the guest: give them a running timer for the beacon countdown
  events=(s.ev||[]).map(([type,x,z],i)=>({type,x,z,t:(s.evt&&s.evt[i])||0,ms:[],trapped:[]}));
}
// disaster / cube / zone / rally markers on the guest
const evMs=new Map();
function netEvents(s){const want=new Set();for(const[e,x,z]of s.ev||[]){const key=e+x.toFixed(1)+z.toFixed(1);want.add(key);if(evMs.has(key))continue;const g=new T.Group();
  if(e==='fire')for(let i=0;i<6;i++){const m=new T.Mesh(new T.ConeGeometry(1.2,3,6),fireM);m.position.set(rnd(-2,2),rnd(1,6),rnd(-3,3));g.add(m)}
  else{for(const[o,r,c]of[[-1.6,.5,0x3a6ea8],[1.6,-.4,0xb03a3a]]){const m=new T.Mesh(carGeo,new T.MeshLambertMaterial({color:c}));m.position.set(o,.65,0);m.rotation.y=r;g.add(m)}for(let i=0;i<3;i++){const m=new T.Mesh(new T.SphereGeometry(1,8,6),smokeM);m.position.set(rnd(-1,1),2+i*1.4,0);g.add(m)}}
  g.position.set(x,0,z);scene.add(g);evMs.set(key,g)}
  for(const[key,g]of evMs)if(!want.has(key)){scene.remove(g);evMs.delete(key)}else for(const m of g.children)if(m.material===fireM)m.scale.y=.8+Math.random()*.5}
let nCube=null,nZone=null,nRally=null;
function netCube(s){
  if(s.cube){if(!nCube){const pl=new T.Mesh(new T.CylinderGeometry(1.6,1.6,120,16,1,true),pillarMat),m=new T.Mesh(new T.BoxGeometry(1.4,1.4,1.4),cubeMat);scene.add(pl,m);nCube={pl,m}}
    const[x,z,y,ph]=s.cube;nCube.pl.position.set(x,60,z);nCube.m.visible=ph==='live';nCube.m.position.set(x,y+1.4+Math.sin(performance.now()/330)*.2,z);nCube.m.rotation.y+=.02;nCube.m.rotation.x+=.015;cube={x,z,y,phase:ph,m:nCube.m,pillar:nCube.pl,net:1}}
  else if(nCube){scene.remove(nCube.pl,nCube.m);nCube=null;cube=null}
  if(s.zone){if(!nZone){nZone=new T.Mesh(new T.CylinderGeometry(1,1,40,64,1,true),new T.MeshBasicMaterial({color:0xff3b6b,transparent:true,opacity:.25,side:T.DoubleSide}));nZone.position.y=20;scene.add(nZone)}
    nZone.position.x=s.zone[0];nZone.position.z=s.zone[1];nZone.scale.set(s.zone[2],1,s.zone[2])}else if(nZone){scene.remove(nZone);nZone=null}
  if(s.rally){if(!nRally){nRally=new T.Mesh(new T.RingGeometry(9,10,48),new T.MeshBasicMaterial({color:0xff3b3b,transparent:true,opacity:.5,side:T.DoubleSide}));nRally.rotation.x=-Math.PI/2;nRally.position.y=.06;scene.add(nRally)}nRally.position.set(s.rally[0],.06,s.rally[1])}
  else if(nRally){scene.remove(nRally);nRally=null}
}
function showEnd(){
  $('banner').style.display='none';for(const id of['hud','ctl','lookZone','radar','chan'])$(id).hidden=true;
  const win=wins.h>wins.v?'h':'v',me=NET.mode==='spect'?null:(NET.mode==='host'?NET.hostRole:NET.guestRole);
  $('endT').textContent=me?(win===me?'勝利':'落敗'):'比賽結束';$('endT').style.color=win==='h'?'var(--hero)':'var(--vil)';
  $('endS').textContent=`${win==='h'?'熾光':'鏽王'} 以 ${wins.h} : ${wins.v} 獲勝`;$('end').hidden=false}

// guest/spectator: the host owns the simulation — freeze local rules, keep visuals
const updCivs0=updCivs,timeline0=timeline,updLifts0=updLifts,updCores0=updCores,separate0=separateBodies,endRound0=endRound;
updCivs=function(dt){if(NET.mode==='guest'||NET.mode==='spect'){applySnap(dt);if(typeof updFalls==='function')updFalls(dt);return}return updCivs0(dt)};
timeline=function(dt){if(NET.mode==='guest'||NET.mode==='spect')return;return timeline0(dt)};
endRound=function(w,how){if(NET.mode==='guest'||NET.mode==='spect')return;return endRound0(w,how)};
separateBodies=function(){if(NET.mode==='guest'||NET.mode==='spect')return;return separate0()};
updCores=function(dt){if(NET.mode==='guest'||NET.mode==='spect'){for(const k of cores)if(k.car){k.car.y0=k.carY-.3;k.car.y1=k.carY;if(k.car.m)k.car.m.position.y=k.carY-.15}return}return updCores0(dt)};
updLifts=function(dt){if(NET.mode!=='guest'&&NET.mode!=='spect')return updLifts0(dt);
  for(const k of cores){const L=k.lift;if(!L||!L.G)continue;if(k.ruined){L.G.visible=false;continue}
    for(const d of L.doors)d.off=d.lv===L.lv&&L.door>.8&&L.st!=='moving';
    const o=L.door*1.1;for(const{y,lf}of L.leaves){const a=y===L.lv&&L.st!=='moving'?o:0;lf[0].position.x=-.6-a;lf[1].position.x=.6+a}
    L.carLf[0].position.x=-.6-(L.st!=='moving'?o:0);L.carLf[1].position.x=.6+(L.st!=='moving'?o:0);L.C.position.y=k.carY}};
// guests cannot start/stop rounds themselves
const gain0=gain;gain=function(f,n,l,t){if(NET.mode==='guest'||NET.mode==='spect')return;return gain0(f,n,l,t)};

/* ---------- per-frame network tick (piggybacks on the render loop) ---------- */
let lastT=performance.now();
let hbT=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.1,(now-lastT)/1000);lastT=now;if(!NET.mode||!NET.tr)return;
  if(NET.mode==='guest'){hbT-=dt;if(hbT<=0){hbT=2;NET.tr.set(R('gt'),NET.tr.serverNow())}}
  if(NET.mode==='host'&&state!=='menu'){sendT-=dt;if(sendT<=0&&(NET.guest||NET.spect)){sendT=.1;NET.tr.set(R('s'),snapshot());
    NET.offT=(NET.offT||0)-1;if(NET.offT<=0){NET.offT=4;let off='';for(let i=0;i<NET.staticCols&&i<cols.length;i++)off+=cols[i].off?'1':'0';if(off!==NET.offBits){NET.offBits=off;NET.tr.set(R('o'),off)}}}}
  if(state!=='menu'&&NET.mode!=='host'){const age=(performance.now()-NET.lastHeard)/1000;tag.textContent=`好友房 ${NET.code}・${NET.mode==='guest'?'挑戰者':'觀戰'}${age>3?'・連線不穩…':''}`}
  if(NET.mode==='host'&&state!=='menu')tag.textContent=`好友房 ${NET.code}・房主${NET.guest?'':'・對手離線'}${NET.spect?`・觀戰 ${NET.spect}`:''}`;
}
requestAnimationFrame(tick);
// leaving the end screen ends the room
$('again')&&$('again').addEventListener('click',()=>{if(NET.mode){leave();home('比賽結束')}});
window.__net={withSeed,snapshot:()=>NET.mode==='host'?snapshot():null,leave,createRoom,joinRoom,beginOnline,toMenu};
/* ---------- INC：事故視覺同步 — host adds recent event outcomes (ix: [type,x,z,'clear'|'boom']) to the snapshot; guests feed them and
   the placeholder groups (evMs) to INC, which builds the same wrecks / fire / vehicles locally. Extra field only; older clients ignore it. ---------- */
{const snap0=snapshot;snapshot=function(){const s=snap0();try{s.ix=INC.outs()}catch(e){}return s};
 const ne0=netEvents;netEvents=function(s){ne0(s);try{INC.netIn(s.ix);INC.guestOrig(evMs)}catch(e){console.warn('INC net',e)}}}
})();

/* ===== 退出遊戲：暫停鈕 + 確認視窗（單人會暫停；連線不暫停） ===== */
{
const css=document.createElement('style');css.textContent=`
#bPause{position:fixed;right:14px;top:100px;z-index:45;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:rgba(9,18,25,.78);color:#fff;font:900 15px/1 system-ui;letter-spacing:-1px;padding:0;touch-action:manipulation}
#bPause[hidden]{display:none}
#pauseP{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:rgba(6,10,16,.72);backdrop-filter:blur(3px)}
#pauseP[hidden]{display:none!important}
#pauseP .pc{width:min(420px,92%);background:rgba(16,22,30,.96);border:1px solid var(--line);border-radius:16px;padding:16px 18px;color:#fff;text-align:center}
#pauseP h2{margin:0 0 6px;font-size:22px}#pauseP p{margin:0 0 12px;font-size:13px;opacity:.8;line-height:1.5}
#pauseP .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#pauseP button{min-height:46px;border-radius:12px;font-size:16px;font-weight:800;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff}
#pauseP button.quit{background:#c0392b;border-color:#e0675a}`;
document.head.appendChild(css);
const host=$('app')||document.body;
const pb=document.createElement('button');pb.id='bPause';pb.textContent='❚❚';pb.hidden=true;pb.setAttribute('aria-label','暫停／離開');host.appendChild(pb);
const pp=document.createElement('div');pp.id='pauseP';pp.hidden=true;
pp.innerHTML='<div class="pc"><h2 id="pauseT">暫停</h2><p id="pauseS"></p><div class="row"><button id="pauseGo">繼續遊戲</button><button class="quit" id="pauseQuit">離開對戰</button></div></div>';
host.appendChild(pp);
let before=null;
const NETo=()=>window.URBAN_NET||{};
const inMatch=()=>state==='play'||state==='intro'||state==='between'||state==='paused';
function openPause(){
  if(!inMatch()||!pp.hidden)return;
  const m=NETo().mode;
  $('pauseT').textContent=m?'離開對戰？':'暫停';
  $('pauseS').textContent=m==='host'?'連線對戰不會暫停。你是房主，離開後房間會關閉，對手會回到主選單。'
    :m==='guest'?'連線對戰不會暫停。離開後你的角色改由電腦接手，對手可以繼續打完。'
    :m==='spect'?'離開後停止觀戰，回到主選單。'
    :'遊戲已暫停。離開後這場比賽不會保留。';
  if(!m&&state!=='between'){before=state;state='paused'}
  pp.hidden=false;
}
function resume(){
  pp.hidden=true;
  if(state==='paused'){state=before==='intro'?'play':before;before=null}
}
function quit(){
  pp.hidden=true;before=null;
  for(const f of[F.h,F.v])f.chan=null;
  const N=window.__net;
  if(NETo().mode&&N)N.leave();
  if(N&&N.toMenu)N.toMenu();else{state='menu';for(const id of['hud','ctl','lookZone','radar','chan'])$(id).hidden=true;$('end').hidden=true;$('menu').hidden=false;$('banner').style.display='none'}
  for(const d of document.querySelectorAll('.imk'))d.style.display='none';
  const fr=$('intelF');if(fr)fr.style.opacity=0;
  const lp=$('liftP');if(lp)lp.hidden=true;
  $('toast').innerHTML='';
  pb.hidden=true;
}
pb.addEventListener('click',e=>{e.stopPropagation();openPause()});
$('pauseGo').addEventListener('click',resume);
$('pauseQuit').addEventListener('click',quit);
addEventListener('keydown',e=>{if(e.code!=='Escape'&&e.code!=='KeyP')return;if(!pp.hidden)resume();else openPause()});
/* button shows only while a match is on screen */
setInterval(()=>{const on=inMatch()&&!$('hud').hidden;pb.hidden=!on;if(!on&&!pp.hidden&&!inMatch())pp.hidden=true},250);
}

}
