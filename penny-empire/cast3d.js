/* Original low-poly cast. No characters or assets are taken from another game. */
import * as THREE from './vendor/three.module.js';

const C={ink:0x302b31,skin:0xe6ac78,paper:0xd4aa6e,green:0x91a77c,gold:0xf6c64b};
const MAT=new Map(),GEO=new Map();
const material=(color,extra={})=>{const key=String(color)+JSON.stringify(extra);if(!MAT.has(key))MAT.set(key,new THREE.MeshStandardMaterial({color,roughness:.92,metalness:0,flatShading:true,...extra}));return MAT.get(key);};
function geometry(id){if(!GEO.has(id)){const g={sphere:()=>new THREE.SphereGeometry(1,14,10),eye:()=>new THREE.SphereGeometry(1,18,12),box:()=>new THREE.BoxGeometry(1,1,1),cylinder:()=>new THREE.CylinderGeometry(1,1,1,10),cone:()=>new THREE.ConeGeometry(1,1,10),torus:()=>new THREE.TorusGeometry(1,.16,7,20),hemisphere:()=>new THREE.SphereGeometry(1,16,10,Math.PI,Math.PI),glass:()=>new THREE.SphereGeometry(1,18,12,0,Math.PI)}[id];GEO.set(id,g());}return GEO.get(id);}
function mesh(parent,id,color,pos=[0,0,0],scale=[1,1,1],rotation=[0,0,0],extra={}){const m=new THREE.Mesh(geometry(id),material(color,extra));m.position.set(...pos);m.scale.set(...scale);m.rotation.set(...rotation);m.castShadow=!extra.transparent;m.receiveShadow=true;parent.add(m);return m;}
const ball=(p,c,x,y,z,sx,sy=sx,sz=sx,extra={})=>mesh(p,'sphere',c,[x,y,z],[sx,sy,sz],[0,0,0],extra);
const box=(p,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>mesh(p,'box',c,[x,y,z],[sx,sy,sz],[rx,ry,rz]);
const cone=(p,c,x,y,z,r,h,rx=0,rz=0)=>mesh(p,'cone',c,[x,y,z],[r,h,r],[rx,0,rz]);
function group(parent,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;}
function rod(parent,color,a,b,r=.055){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),d=end.clone().sub(start);const m=mesh(parent,'cylinder',color,start.clone().add(end).multiplyScalar(.5).toArray(),[r,d.length(),r]);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;}
function flatShape(parent,points,color,z=.03){const s=new THREE.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:z,bevelEnabled:false}),material(color));m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function ring(parent,color,x,y,z,sx,sy,sz=.08,rz=0){return mesh(parent,'torus',color,[x,y,z],[sx,sy,sz],[0,0,rz]);}
function paper(parent,x,y,z,s=.2){const p=group(parent,x,y,z);box(p,0xf0e1b1,0,0,0,s,s*1.3,.025,0,0,-.08);for(let i=0;i<3;i++)box(p,0x8d986d,0,.25*s-i*.26*s,.018,s*.67,.018,.008);return p;}
function coin(parent,x,y,z,s=.12){const p=mesh(parent,'cylinder',C.gold,[x,y,z],[s,.035,s],[Math.PI/2,0,0],{metalness:.25});ring(p,0xd29a29,0,.6,0,.8,.8,.12);return p;}
function cardboardCrown(head){const crown=group(head,0,.48,0);crown.rotation.z=-.14;mesh(crown,'cylinder',C.paper,[0,0,0],[.45,.23,.39]);const front=flatShape(crown,[[-.45,-.1],[-.48,.26],[-.25,.13],[-.08,.39],[.1,.12],[.36,.3],[.45,-.1]],C.paper,.07);front.position.z=.34;box(crown,0xe0bd82,-.15,0,.43,.15,.18,.012,0,0,-.09);ball(crown,0xbc6148,.15,.04,.43,.055,.08,.018);return crown;}

const SPEC={
 boss:{skin:0xe6ac78,shirt:0x8d9f75,hair:0x4a352a,kind:'boss'},
 paper:{skin:0xe6af7f,shirt:0xe6af51,hair:0x6b4c37,kind:'paper'},
 philosopher:{skin:0xdfa777,shirt:0x3b9c92,hair:0x252b32,female:true,kind:'philosopher'},
 pigeon:{skin:0x9baabd,shirt:0x4d6687,hair:0x6c7d91,kind:'pigeon'},
 rapper:{skin:0xae7250,shirt:0x9c6ec0,hair:0x2e2630,kind:'rapper'},
 programmer:{skin:0xebc4a2,shirt:0x88ac61,hair:0x23362e,female:true,kind:'programmer'},
 knight:{skin:0xe5aa79,shirt:0xa4aca7,hair:0xb36c39,female:true,kind:'knight'},
 chef:{skin:0xd99a6b,shirt:0xf2e5bb,hair:0x584137,kind:'chef'},
 wizard:{skin:0xe6bd96,shirt:0x8f67ae,hair:0xe1d6ba,kind:'wizard'},
 broker:{skin:0xc68c57,shirt:0x8d7460,hair:0x8c6046,kind:'broker'},
 astronaut:{skin:0xad7654,shirt:0xe5e8d8,hair:0x573928,female:true,kind:'astronaut'},
 dragon:{skin:0x81a662,shirt:0x647e55,hair:0xc5bd77,kind:'dragon'},
 alien:{skin:0xd4a0bb,shirt:0x71657b,hair:0x9e758b,kind:'alien'},
};

function humanoid(model,spec,rig){
  const {skin,shirt,hair,kind,female}=spec;
  const body=rig.body=group(model,0,kind==='boss'?.67:.97,0);
  ball(body,shirt,0,0,0,.39,.43,.24);
  box(body,0x52654c,-.18,-.11,.222,.15,.14,.025,0,0,.08);
  for(let i=0;i<3;i++)rod(body,0xc3c5a0,[-.24+i*.04,-.08,.24],[-.21+i*.04,-.14,.25],.009);
  if(kind==='boss'||kind==='paper'){ball(body,skin,-.1,-.35,.17,.13,.075,.08);box(body,0xc8b07e,-.23,.03,.23,.16,.11,.025,0,0,-.12);}
  if(kind==='boss'){flatShape(body,[[-.21,.31],[0,.12],[.19,.31],[.11,.03],[-.13,.01]],0xd3cfad,.03).position.z=.23;flatShape(body,[[-.04,.12],[.04,.12],[.1,-.2],[0,-.32],[-.08,-.19]],0xb96752,.03).position.z=.27;}
  const hips=rig.hips=group(model,0,kind==='boss'?.34:.66,0);
  box(hips,kind==='boss'?0x645644:0x536054,0,-.04,0,.48,.22,.29);
  for(const [side,x]of[[-1,-.18],[1,.18]]){
    const leg=group(hips,x,-.08,0);rig[side<0?'leftLeg':'rightLeg']=leg;
    if(kind==='boss'){
      rod(leg,0x665c4b,[0,0,0],[side*.38,-.03,.32],.12);rod(leg,0x665c4b,[side*.38,-.03,.32],[side*.52,-.14,.64],.095);
      ball(leg,skin,side*.38,-.02,.36,.13,.085,.12);box(leg,0xc1a67c,side*.29,.015,.22,.15,.055,.18,0,0,side*.25);
      ball(leg,0x82704d,side*.56,-.16,.72,.22,.085,.27);
    }
    else{rod(leg,0x4f5850,[0,0,0],[0,-.46,0],.078);ball(leg,kind==='astronaut'?0xd3d9cd:0x6a5746,side*.03,-.49,.1,.15,.1,.22);}
  }
  const head=rig.head=group(model,0,kind==='boss'?1.53:1.91,.02);if(kind==='boss')head.scale.setScalar(1.15);
  if(female)hairBack(head,kind,hair);
  ball(head,skin,0,0,0,.5,.52,.39);
  ball(head,skin,-.47,-.02,0,.13,.18,.11);ball(head,skin,.47,-.06,0,.11,.14,.1);
  // Deliberately mismatched eyes and an unapologetically long nose.
  const leftEye=ball(head,0xfff3d5,-.19,.1,.355,.17,.21,.105);
  leftEye.rotation.z=-.13;
  ball(head,C.ink,-.15,.07,.446,.057,.08,.032);
  ball(head,0xfff3d5,.2,.035,.36,.12,.145,.09);
  ball(head,C.ink,.22,.025,.438,.042,.059,.028);
  rod(head,hair,[-.36,.35,.34],[-.07,.29,.4],.049);
  rod(head,hair,[.1,.29,.4],[.35,.19,.34],.048);
  const nose=ball(head,skin,.05,-.075,.47,.15,.14,.25);nose.rotation.x=-.22;nose.rotation.z=-.24;
  ball(head,0xb27455,.12,-.13,.66,.028,.019,.014);
  const mouth=rig.mouth=ball(head,0x513d35,.04,-.29,.333,.23,.095,.09);mouth.rotation.z=.09;
  box(head,0xffeed2,-.025,-.258,.425,.09,.115,.035,0,0,-.03);box(head,0xffeed2,.12,-.28,.412,.075,.083,.025);
  ball(head,0xbe7657,-.31,-.17,.3,.075,.035,.018);ball(head,0xbe7657,.32,-.19,.29,.06,.03,.015);
  if(kind==='boss'){
    for(let i=0;i<9;i++){const angle=Math.PI+(i/8)*Math.PI;ball(head,hair,Math.cos(angle)*.34,-.15+Math.sin(angle)*.3,.15+Math.sin(i)*.04,.13,.17,.16);}
    for(const[x,y,z,s]of[[-.3,.4,.1,.2],[-.1,.5,0,.21],[.12,.48,0,.2],[.33,.34,.02,.2],[-.37,.2,-.04,.16]]){const h=cone(head,hair,x,y,z,s,.34,0,-.3+x);h.rotation.x=.15;}
    cardboardCrown(head);
  }else if(female)hairFront(head,kind,hair);
  else if(kind!=='wizard'){
    for(let i=0;i<6;i++)ball(head,hair,-.36+i*.14,.4+Math.sin(i*1.7)*.05,-.03,.16,.15,.2);
  }
  for(const[side,x]of[[-1,-.35],[1,.35]]){
    const arm=group(body,x,.25,0);rig[side<0?'leftArm':'rightArm']=arm;
    ball(arm,shirt,0,-.09,0,.145,.2,.15);rod(arm,skin,[0,-.14,0],[side*.045,-.53,.05],.065);ball(arm,skin,side*.045,-.55,.05,.105,.11,.085);
    arm.rotation.z=side*.13;
    const hand=group(arm,side*.045,-.55,.05);rig[side<0?'leftHand':'rightHand']=hand;
    if(kind==='boss'){ball(hand,skin,0,.015,.065,.14,.055,.18);for(let finger=0;finger<4;finger++)rod(hand,skin,[-.085+finger*.052,.015,.15],[-.09+finger*.055,.035,.29-Math.abs(1.5-finger)*.035],.023);}
  }
  return head;
}
function hairBack(head,kind,color){
  if(kind==='philosopher'){
    ball(head,color,0,.06,-.09,.53,.56,.34);
    for(const side of[-1,1]){ball(head,color,side*.44,-.28,-.08,.2,.32,.19);ball(head,color,side*.48,.28,-.02,.16,.18,.16);}
  }
  if(kind==='programmer'){box(head,color,0,.01,-.12,.99,.94,.47);box(head,color,-.4,-.27,-.07,.24,.48,.3,0,0,-.07);box(head,color,.4,-.21,-.1,.2,.35,.29,0,0,.08);}
  if(kind==='knight')for(let i=0;i<5;i++){ball(head,color,.46+Math.sin(i*2)*.04,-.12-i*.15,-.08,.13,.14,.13);if(i===4)ring(head,0x6b957e,.46,-.72,-.08,.1,.06,.04);}
  if(kind==='astronaut')for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ball(head,color,Math.cos(a)*.4,Math.sin(a)*.4,-.09,.16,.16,.15);}
}
function hairFront(head,kind,color){
  if(kind==='philosopher'){for(let i=0;i<5;i++)ball(head,color,-.34+i*.17,.37+Math.cos(i)*.025,.14,.17,.16,.2);box(head,color,-.25,.29,.29,.28,.18,.1,0,0,-.3);}
  if(kind==='programmer'){box(head,color,-.11,.36,.18,.65,.24,.26,0,0,.13);box(head,color,-.37,.16,.22,.18,.45,.18,0,0,-.16);rod(head,0xd9b549,[.17,.38,.27],[.38,.31,.27],.025);}
  if(kind==='knight'){box(head,color,.1,.32,.15,.61,.2,.3,0,0,-.17);ball(head,color,-.25,.32,.1,.2,.18,.18);}
  if(kind==='astronaut')for(let i=0;i<6;i++)ball(head,color,-.35+i*.14,.36+Math.sin(i*2)*.05,.12,.12,.12,.12);
}
function eyeglasses(head,color=0x263a32){
  ring(head,color,-.19,.1,.465,.215,.24,.075,-.07);ring(head,color,.2,.035,.455,.18,.19,.075,.12);rod(head,color,[-.01,.1,.46],[.035,.075,.46],.027);rod(head,color,[-.4,.13,.44],[-.49,.1,.05],.025);rod(head,color,[.37,.075,.44],[.49,.05,.05],.025);
}
function humanProps(model,spec,rig){
  const {kind,hair}=spec,head=rig.head,body=rig.body;
  if(kind==='boss'){
    box(model,C.paper,0,.025,.02,1.45,.055,1.05,0,.07,0);box(model,0x9c7847,-.38,.065,.15,.025,.015,.9);box(model,0xdbc08c,.28,.066,.12,.17,.015,.9,0,0,-.05);
    // The environment owns the upgradeable collection bowl in front of him.
    rig.bowl=null;
  }
  if(kind==='paper'){
    const hat=group(head,0,.43,0);hat.rotation.z=.16;flatShape(hat,[[-.55,-.13],[-.28,.27],[.23,.24],[.53,-.13],[.02,-.02]],C.paper,.14).position.z=.15;
    const cart=rig.prop=group(model,-.55,.22,-.23);box(cart,0x7d725b,0,0,0,.75,.1,.5);for(const x of[-.28,.28])mesh(cart,'cylinder',0x494c45,[x,-.09,.08],[.11,.09,.11],[Math.PI/2,0,0]);
    for(let i=0;i<5;i++){box(cart,0xd5bc89,-.2+(i%3)*.18,.1+Math.floor(i/3)*.18,0,.34,.16,.31,0,i*.17,0);box(cart,0xa48756,-.2+(i%3)*.18,.19+Math.floor(i/3)*.18,.01,.025,.015,.31);}
    const carried=rig.carriedBox=group(rig.leftHand,-.08,.12,.16);box(carried,C.paper,0,0,0,.44,.35,.35);box(carried,0xebd39e,0,.18,0,.06,.012,.35);box(carried,0xebd39e,0,0,.18,.06,.35,.012);
  }
  if(kind==='philosopher'){
    ring(body,0xd28c5a,0,.3,0,.37,.19,.2,0).rotation.x=Math.PI/2;box(body,0xd28c5a,-.18,-.01,.25,.17,.6,.08,0,0,-.1);
    const noodle=rig.prop=group(head,0,.54,0);mesh(noodle,'cylinder',0xc05d47,[0,.04,0],[.35,.16,.32]);ring(noodle,0xf0d4a0,0,.12,0,.36,.34,.08).rotation.x=Math.PI/2;
    for(let i=0;i<5;i++){const n=ring(noodle,0xe9c775,-.22+i*.11,.15,.03,.07,.07,.025);n.rotation.x=Math.PI/2;n.rotation.y=i*.25;}
    const cup=group(rig.leftHand,-.1,.02,.12);mesh(cup,'cylinder',0xe3d2a2,[0,0,0],[.15,.22,.15]);ring(cup,0xb85643,0,.1,0,.16,.16,.035).rotation.x=Math.PI/2;rod(cup,0x9e713f,[.04,.1,.02],[.23,.45,.02],.014);rod(cup,0x9e713f,[.09,.1,.02],[.28,.45,.02],.014);
  }
  if(kind==='rapper'){
    const band=ring(head,0x49354f,0,.15,0,.61,.61,.16);band.rotation.x=.08;for(const side of[-1,1])ball(head,0xc39ad6,side*.53,.04,.03,.13,.24,.19);
    const cap=group(head,0,.49,0);mesh(cap,'cylinder',0x8456aa,[0,0,0],[.46,.15,.4]);box(cap,0x8456aa,-.23,-.04,-.36,.55,.06,.38,0,0,.08);
    ring(body,C.gold,0,.04,.23,.24,.24,.045);coin(body,.02,-.2,.28,.095);
    const mic=rig.prop=group(rig.rightHand,0,.1,.12);rod(mic,0x46404e,[0,0,0],[0,.23,0],.04);ball(mic,0x51515e,0,.28,0,.09,.11,.09);
  }
  if(kind==='programmer'){
    eyeglasses(head);ball(body,0xaac48d,-.22,.2,.14,.16,.16,.12);ball(body,0xaac48d,.22,.2,.14,.16,.16,.12);
    const laptop=rig.prop=group(body,0,-.18,.38);box(laptop,0x344a52,0,.13,0,.66,.4,.045,-.12);box(laptop,0x6ca687,0,.14,.03,.56,.29,.012,-.12);box(laptop,0x3e5156,0,-.09,.2,.7,.045,.43);for(let j=0;j<3;j++)for(let i=0;i<6;i++)box(laptop,0x8eaaa1,-.25+i*.1,-.061,.08+j*.1,.065,.012,.06);
    for(let i=0;i<3;i++)box(laptop,0xb5e1bd,-.13+i*.1,.16-i*.04,.043,.06,.018,.012);
  }
  if(kind==='knight'){
    mesh(head,'hemisphere',0xa5aea6,[0,.06,-.03],[.61,.63,.52]);ring(head,0x7e8c87,0,.08,.05,.6,.6,.075);
    box(head,0x9ba79f,0,.45,.12,.85,.16,.5,0,0,-.12);box(head,0x9f674a,-.22,.5,.33,.16,.07,.08,0,0,.2);rod(head,0xc4cac0,[0,.61,.04],[0,.19,.49],.035);
    for(const side of[-1,1])ball(body,0xa8b1aa,side*.4,.25,0,.23,.16,.23);box(body,0xbac1b5,0,.02,.22,.43,.49,.1);box(body,0x787f77,0,.03,.286,.055,.4,.01);
    const sword=rig.prop=group(rig.rightHand,.08,.12,.05);box(sword,0x9c774c,0,.02,0,.11,.23,.1);box(sword,0x9c774c,0,.12,0,.36,.065,.11);box(sword,0xbcc5b9,0,.47,0,.14,.66,.045);cone(sword,0xc9d0c3,0,.87,0,.09,.16);
    paper(rig.leftHand,-.07,.06,.14,.24);
  }
  if(kind==='chef'){
    box(body,0xf4e9c8,0,-.02,.2,.46,.64,.07);for(let i=0;i<3;i++)ball(body,C.ink,0,.15-i*.17,.25,.026,.026,.016);
    const hat=group(head,0,.55,0);mesh(hat,'cylinder',0xf3ecd6,[0,.01,0],[.4,.25,.36]);for(const[x,y,s]of[[-.3,.2,.23],[0,.31,.28],[.29,.2,.24]])ball(hat,0xfff7e3,x,y,0,s,s,s);
    const pan=rig.prop=group(rig.rightHand,.1,.05,.1);rod(pan,0x625c4b,[0,0,0],[.33,0,0],.035);mesh(pan,'cylinder',0x4b5751,[.45,0,0],[.2,.06,.19]);const food=rig.food=group(pan,.45,.05,-.07);flatShape(food,[[-.14,0],[0,.24],[.14,0]],0xfff0cf,.15);box(food,0x294c41,0,.03,.17,.12,.14,.025);
  }
  if(kind==='wizard'){
    cone(body,0x8862a8,0,-.19,0,.45,.92);for(let i=0;i<4;i++)ball(head,0xd8d3bf,-.26+i*.17,-.34,.24,.16,.31,.17);
    const hat=group(head,0,.5,0);mesh(hat,'cylinder',0x78549b,[0,0,0],[.67,.07,.52]);cone(hat,0x8862a8,.1,.46,0,.45,.98,0,-.14);const tip=cone(hat,0x8862a8,.28,.94,0,.12,.37,0,-.57);ball(hat,C.gold,-.05,.3,.36,.06,.08,.035);
    const wand=rig.prop=group(rig.rightHand,.03,.02,0);rod(wand,0x886944,[0,-.4,0],[0,.75,0],.038);ball(wand,0xf3ca63,0,.84,0,.14,.16,.14);rig.magicOrb=wand.children[1];
  }
  if(kind==='astronaut'){
    mesh(head,'hemisphere',0xdce3d4,[0,0,-.02],[.68,.68,.62]);mesh(head,'glass',0x99d4d1,[0,0,.02],[.68,.68,.64],[0,0,0],{transparent:true,opacity:.18,depthWrite:false,roughness:.12});ring(head,0xcddbcc,0,0,.02,.67,.67,.13);
    box(body,0xdde4d7,0,-.02,.23,.52,.46,.1);box(body,0x8db9ad,0,.06,.292,.33,.18,.025);for(let i=0;i<3;i++)ball(body,[0xd49c48,0xbf745e,0x709f8a][i],-.13+i*.13,-.11,.3,.035,.035,.016);box(body,0xb2beb2,0,.02,-.33,.47,.65,.27);
    const antenna=group(head,.46,.34,-.2);rod(antenna,0x7f9387,[0,0,0],[.09,.49,0],.023);ball(antenna,0xe1b459,.09,.53,0,.07,.07,.07);
    const moonrock=rig.prop=group(rig.leftHand,-.08,.03,.11);ball(moonrock,0x89968a,0,0,0,.17,.14,.13);ball(moonrock,0xb5bca5,-.03,.06,.08,.05,.04,.02);
  }
}

function animal(model,spec,rig){
  const {kind,skin,shirt}=spec,body=rig.body=group(model,0,.86,0),hips=rig.hips=group(model,0,.46,0);
  ball(body,shirt,0,0,0,kind==='broker'?.49:.43,.53,.34);
  for(const side of[-1,1]){const leg=group(hips,side*.18,0,0);rig[side<0?'leftLeg':'rightLeg']=leg;rod(leg,kind==='pigeon'?0xc79148:0x5a594b,[0,0,0],[0,-.35,0],.055);ball(leg,kind==='pigeon'?0xc79148:0x6f5e47,side*.03,-.36,.08,.15,.055,.18);}
  const head=rig.head=group(model,0,1.65,0);
  if(kind==='pigeon'){
    ball(head,skin,0,0,0,.4,.48,.34);cone(head,0xe4ae51,.08,-.06,.43,.18,.53,Math.PI/2);ball(head,0xfff0cc,-.15,.17,.29,.16,.19,.09);ball(head,C.ink,-.11,.16,.366,.053,.064,.027);ball(head,C.ink,.19,.09,.3,.037,.045,.026);rod(head,C.ink,[-.31,.37,.25],[-.02,.31,.34],.04);cone(head,0x687e91,-.07,.48,-.01,.15,.27,0,-.25);
  }
  if(kind==='broker'){
    ball(head,skin,0,0,0,.53,.46,.36);for(const side of[-1,1]){ball(head,skin,side*.42,.39,-.03,.19,.22,.15);ball(head,0xdfb185,side*.43,.4,.072,.1,.13,.06);ball(head,0xe7bd88,side*.3,-.17,.22,.23,.2,.17);}ball(head,0x654737,0,-.03,.4,.09,.07,.065);for(const side of[-1,1]){ball(head,0xffebc5,side*.2,.15,.3,.12,.15,.08);ball(head,C.ink,side*.18,.14,.367,.039,.05,.026);box(head,0xffedc8,side*.055,-.2,.4,.09,.16,.055);}ring(head,0x4d4b42,.21,.15,.405,.18,.19,.05,.17);
  }
  if(kind==='dragon'){
    ball(head,skin,0,.02,-.03,.5,.46,.35);ball(head,0xacc184,.01,-.16,.31,.49,.21,.31);for(const side of[-1,1]){cone(head,0xdfcf8d,side*.32,.49,-.07,.14,.53,0,side*-.3);ball(head,0xffebc5,side*.23,.15,.27,.14,.1,.07);ball(head,C.ink,side*.23,.12,.33,.035,.048,.022);ball(head,0x58734b,side*.16,-.1,.59,.036,.03,.019);rod(head,0x48683e,[side*.36,.28,.27],[side*.09,.21,.34],.043);}rod(head,0x475640,[-.27,-.25,.54],[.27,-.26,.54],.023);const tail=rig.tail=group(body,.3,-.35,-.12);rod(tail,skin,[0,0,0],[.48,-.03,-.3],.12);cone(tail,0xb2be7a,.55,.05,-.32,.14,.27,0,-.8);for(const side of[-1,1]){const wing=flatShape(body,[[0,0],[side*.6,.42],[side*.58,-.13],[side*.25,-.1]],0x73985c,.035);wing.position.set(side*.24,.08,-.25);}
    const fire=rig.fire=group(head,0,-.2,.58);cone(fire,0xeb9141,0,0,.25,.19,.7,Math.PI/2);cone(fire,0xffd96f,0,0,.32,.1,.8,Math.PI/2);ball(fire,0xecc159,.13,.08,.65,.045,.045,.055);ball(fire,0xe58441,-.14,-.06,.72,.04,.04,.05);fire.visible=false;
  }
  if(kind==='alien'){
    ball(head,skin,0,.08,0,.5,.61,.34);ball(head,skin,0,-.28,.1,.25,.24,.21);rig.antennae=[];for(const side of[-1,1]){const eye=ball(head,0x302c3c,side*.21,.13,.28,.14,.27,.08);eye.rotation.z=side*-.27;ball(head,0xe4d8e8,side*.22,.23,.34,.035,.06,.015);const antenna=group(head,side*.25,.54,-.02);rod(antenna,0x93667e,[0,0,0],[side*.14,.3,.05],.027);ball(antenna,C.gold,side*.15,.34,.05,.085,.085,.085);rig.antennae.push(antenna);}rod(head,0x75475e,[-.12,-.25,.3],[.13,-.27,.3],.025);
  }
  // Everybody gets an absurdly serious business uniform.
  const collar=flatShape(body,[[-.25,.35],[0,.1],[.25,.35],[.15,-.04],[-.14,-.04]],0xe9dfbc,.04);collar.position.z=.31;
  flatShape(body,[[-.04,.11],[.05,.11],[.11,-.2],[.01,-.29],[-.07,-.2]],kind==='alien'?0xbd8275:0xb96c55,.04).position.z=.36;
  for(const[side,x]of[[-1,-.4],[1,.4]]){const arm=group(body,x,.2,0);rig[side<0?'leftArm':'rightArm']=arm;ball(arm,kind==='pigeon'?0x839bad:skin,side*.035,-.21,0,.14,.36,.13);const hand=group(arm,side*.035,-.46,.04);rig[side<0?'leftHand':'rightHand']=hand;ball(hand,skin,0,0,0,.1,.1,.09);}
  const prop=rig.prop=group(rig.rightHand,.1,.02,.06);
  if(kind==='pigeon'||kind==='alien'){box(prop,0x98704e,0,0,0,.45,.32,.16);ring(prop,0x6e503a,0,.22,0,.11,.08,.04);box(prop,0xe7bf67,0,.03,.092,.06,.08,.017);}
  if(kind==='broker'){paper(prop,0,.07,.06,.35);paper(prop,-.08,.1,.075,.31);}
  if(kind==='dragon'){box(prop,0x645b4e,0,0,0,.35,.42,.08);box(prop,0xa5bea0,0,.1,.046,.25,.08,.012);for(let j=0;j<3;j++)for(let i=0;i<3;i++)box(prop,i===2?0xd4a358:0xb1b6a1,-.09+i*.09,-.02-j*.09,.047,.057,.05,.014);}
  return head;
}

/** Actor faces +Z. Root group origin is at its feet. Every mesh is reusable and casts a shadow. */
export function createActor(id){
  const spec=SPEC[id]||SPEC.paper,actor=new THREE.Group(),model=group(actor),rig={};
  actor.userData.id=id;actor.userData.rig=rig;
  if(['pigeon','broker','dragon','alien'].includes(id))animal(model,spec,rig);else{humanoid(model,spec,rig);humanProps(model,spec,rig);}
  const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),target=id==='boss'?2.5:id==='wizard'?1.96:id==='pigeon'?1.7:1.86,scale=target/Math.max(.01,size.y);
  model.scale.setScalar(scale);model.position.y=-bounds.min.y*scale;
  rig.model=model;rig.modelBaseY=model.position.y;rig.modelBasePosition=model.position.clone();rig.modelBaseScale=model.scale.clone();rig.seed=Object.keys(SPEC).indexOf(id)*1.713;
  rig.armRest={left:rig.leftArm?.rotation.z||0,right:rig.rightArm?.rotation.z||0};
  rig.headBase=rig.head.position.clone();rig.bodyBase=rig.body.position.clone();rig.hipsBase=rig.hips.position.clone();
  if(rig.prop)rig.propBase={position:rig.prop.position.clone(),rotation:rig.prop.rotation.clone(),scale:rig.prop.scale.clone()};
  if(rig.food)rig.foodBase=rig.food.position.clone();
  actor.traverse(object=>{if(object.isMesh){object.castShadow=!object.material.transparent;object.receiveShadow=true;}});
  return actor;
}

/** No accumulated transforms: safe to call with arbitrary timestamps or reduced motion. */
export function animateActor(actor,t,{fever=false,tap=0,boosted=false,reducedMotion=false}={}){
  const rig=actor?.userData?.rig;if(!rig)return;
  const id=actor.userData.id,seed=rig.seed;
  rig.body.position.copy(rig.bodyBase);rig.hips.position.copy(rig.hipsBase);rig.head.position.copy(rig.headBase);
  rig.model.position.copy(rig.modelBasePosition);rig.model.scale.copy(rig.modelBaseScale);rig.model.rotation.set(0,0,0);
  rig.body.rotation.set(0,0,0);rig.head.rotation.set(0,0,0);rig.hips.rotation.set(0,0,0);
  if(rig.leftArm)rig.leftArm.rotation.set(0,0,rig.armRest.left);
  if(rig.rightArm)rig.rightArm.rotation.set(0,0,rig.armRest.right);
  if(rig.leftLeg)rig.leftLeg.rotation.set(0,0,0);if(rig.rightLeg)rig.rightLeg.rotation.set(0,0,0);
  if(rig.prop&&rig.propBase){rig.prop.position.copy(rig.propBase.position);rig.prop.rotation.copy(rig.propBase.rotation);rig.prop.scale.copy(rig.propBase.scale);}
  if(rig.food){rig.food.position.copy(rig.foodBase);rig.food.rotation.set(0,0,0);}
  if(rig.carriedBox)rig.carriedBox.rotation.set(0,0,0);
  if(rig.fire){rig.fire.visible=false;rig.fire.scale.setScalar(1);}
  if(rig.tail)rig.tail.rotation.set(0,0,0);
  if(rig.antennae)rig.antennae.forEach(a=>a.rotation.set(0,0,0));
  if(rig.magicOrb){rig.magicOrb.position.y=.84;rig.magicOrb.scale.set(.14,.16,.14);}
  if(rig.mouth)rig.mouth.scale.set(.23,.095,.09);
  if(reducedMotion)return;

  // These are deliberately independent routines, not one shared idle wobble.
  const tempo={boss:3.6,paper:3.1,philosopher:4.05,pigeon:5.7,rapper:4.9,programmer:7.1,knight:3.75,chef:4.35,wizard:2.65,broker:3.3,astronaut:1.45,dragon:2.9,alien:4.65}[id]||3.4;
  const phase=t*tempo*(fever?1.65:boosted?1.14:1)+seed;
  const s=Math.sin(phase),c=Math.cos(phase),odd=Math.sin(phase*1.63+.72),beat=Math.max(0,s),bounce=Math.abs(s),A=fever?1.42:1;
  const left=rig.leftArm,right=rig.rightArm,legL=rig.leftLeg,legR=rig.rightLeg,model=rig.model,body=rig.body,head=rig.head,hips=rig.hips,prop=rig.prop;
  if(id==='boss'){
    model.rotation.z=s*.095*A;model.position.x+=s*.07;body.rotation.z=s*.12*A;body.rotation.x=.08+beat*.11;head.rotation.z=odd*.21*A;head.rotation.y=s*.2;
    right.rotation.z=1.05+s*.88*A;right.rotation.x=-.4+odd*.28;left.rotation.z=-.3+c*.17;left.rotation.x=-.72+s*.14;
    body.position.y-=bounce*.055;body.position.x+=s*.08;head.position.y-=bounce*.055;head.position.x+=odd*.07;hips.position.x+=s*.1;hips.rotation.z=-s*.12;
    if(rig.mouth)rig.mouth.scale.y=.095*(1+bounce*.7);
  }else if(id==='paper'){
    const squat=beat*.19*A;model.position.y-=squat;model.rotation.z=s*.1*A;body.rotation.x=.14+bounce*.27*A;hips.rotation.x=-beat*.17;
    head.rotation.x=-.13-bounce*.17;head.rotation.z=odd*.15;left.rotation.z=-.72+c*.45*A;right.rotation.z=.42-s*.58*A;
    legL.rotation.x=-beat*.48;legR.rotation.x=-beat*.42;legL.rotation.z=-beat*.2;legR.rotation.z=beat*.2;
    if(prop){prop.rotation.z=odd*.16;prop.position.y+=beat*.13;prop.position.x+=s*.08;}
    if(rig.carriedBox)rig.carriedBox.rotation.z=odd*.18;
  }else if(id==='philosopher'){
    model.rotation.z=odd*.14*A;body.rotation.z=s*.2*A;head.rotation.x=.08+s*.4*A;head.rotation.z=c*.23*A;
    left.rotation.z=-1.08+s*.65*A;left.rotation.x=odd*.45;right.rotation.z=.65-c*.66*A;right.rotation.x=-.4+s*.3;
    legL.rotation.z=-beat*.15;legR.rotation.z=Math.max(0,-s)*.15;model.position.y+=bounce*.04;
    if(prop){prop.rotation.z=-odd*.2;prop.rotation.x=s*.19;}
  }else if(id==='pigeon'){
    model.position.y+=bounce*.15*A;model.rotation.z=s*.18*A;body.rotation.x=odd*.18;head.position.z+=beat*.22;head.position.y+=s*.11;
    head.rotation.x=c*.24;head.rotation.y=odd*.4;left.rotation.z=-.75-s*.8*A;right.rotation.z=.75+s*.82*A;
    left.rotation.x=odd*.3;right.rotation.x=-odd*.3;legL.rotation.x=c*.48;legR.rotation.x=-c*.48;
    if(prop){prop.rotation.z=odd*.47;prop.rotation.x=s*.23;}
  }else if(id==='rapper'){
    model.position.y+=bounce*.17*A;model.rotation.y=s*.23*A;body.rotation.z=odd*.24*A;hips.rotation.z=-odd*.16;
    head.rotation.z=-odd*.28;head.rotation.x=c*.2;
    left.rotation.z=-1.25+s*1.05*A;right.rotation.z=1.25+c*1.05*A;left.rotation.x=c*.7;right.rotation.x=s*.7;
    legL.rotation.z=-.18-bounce*.35*A;legR.rotation.z=.18+bounce*.35*A;legL.rotation.x=c*.48;legR.rotation.x=-c*.48;
    if(prop)prop.rotation.x=odd*.6;
  }else if(id==='programmer'){
    model.position.y+=bounce*.105*A;model.rotation.z=s*.13;body.rotation.z=odd*.17*A;body.rotation.x=.12+beat*.13;
    head.rotation.z=.16-c*.22;head.rotation.y=odd*.16;left.rotation.z=-.38+Math.max(0,c)*.72*A;right.rotation.z=.2-Math.max(0,-c)*.55;
    left.rotation.x=-.52+odd*.28;right.rotation.x=-.42-odd*.28;legL.rotation.x=s*.67*A;legR.rotation.x=-s*.67*A;
    if(prop){prop.rotation.z=-odd*.13;prop.rotation.x=.08+s*.13;prop.position.y+=bounce*.05;}
  }else if(id==='knight'){
    const lunge=beat*.2*A;model.rotation.z=-.09+s*.2*A;model.position.z+=lunge;body.rotation.x=.08+beat*.25;
    head.rotation.z=-s*.24;head.rotation.x=-beat*.23;right.rotation.z=.95+c*.75*A;right.rotation.x=s*.7;
    left.rotation.z=-.7+odd*.53;legL.rotation.x=-.2-beat*.65*A;legR.rotation.x=.15+beat*.35;hips.rotation.y=s*.17;
    if(prop){prop.rotation.z=phase*1.5;prop.rotation.y=odd*.45;}
  }else if(id==='chef'){
    model.position.y+=bounce*.09*A;model.rotation.z=s*.14;body.rotation.x=beat*.19;head.rotation.z=-s*.2;
    right.rotation.z=.8+s*.68*A;right.rotation.x=-.4+odd*.5;left.rotation.z=-.6-c*.53;
    legL.rotation.x=beat*.55;legR.rotation.x=Math.max(0,-s)*.55;
    if(prop){prop.rotation.z=s*.45*A;prop.rotation.x=c*.4;}
    if(rig.food){const throwPhase=(phase/(Math.PI*2)%1+1)%1;rig.food.position.y+=Math.sin(throwPhase*Math.PI)*.61*A;rig.food.rotation.z=throwPhase*Math.PI*2;}
  }else if(id==='wizard'){
    model.position.y+=bounce*.25*A;model.rotation.z=s*.17*A;model.rotation.y=c*.17;body.rotation.z=odd*.15;
    head.rotation.z=-s*.25;head.rotation.x=odd*.18;right.rotation.z=.6+s*.85*A;left.rotation.z=-.9-c*.75*A;
    legL.rotation.x=c*.35;legR.rotation.x=-c*.35;
    if(prop){prop.rotation.z=phase*.9;prop.rotation.x=c*.5;}
    if(rig.magicOrb){rig.magicOrb.position.y=.84+Math.sin(phase*1.6)*.12;rig.magicOrb.scale.multiplyScalar(1+beat*.25);}
  }else if(id==='broker'){
    model.position.x+=s*.19*A;model.position.y+=bounce*.065;model.rotation.z=-s*.19*A;body.rotation.y=odd*.2;
    head.rotation.z=s*.25;head.rotation.y=c*.15;right.rotation.z=.9+s*.65*A;left.rotation.z=-.6-c*.5;
    legL.rotation.z=-c*.28;legR.rotation.z=-c*.28;legL.rotation.x=s*.38;legR.rotation.x=-s*.38;
    if(prop){prop.rotation.z=odd*.85;prop.rotation.y=s*.28;}
  }else if(id==='astronaut'){
    model.position.y+=.06+(s+1)*.15*A;model.rotation.z=s*.21*A;model.rotation.y=c*.25;body.rotation.x=.08+odd*.13;
    head.rotation.z=-s*.22;left.rotation.z=-.95+c*.55;right.rotation.z=.95+s*.58;
    left.rotation.x=odd*.35;right.rotation.x=-odd*.35;legL.rotation.x=.25+c*.4;legR.rotation.x=-.18+s*.43;
    if(prop){prop.rotation.z=-s*.42;prop.position.y+=Math.cos(phase*1.3)*.08;}
  }else if(id==='dragon'){
    const sneeze=Math.max(0,Math.sin(phase*.64-.6))**7;
    model.rotation.z=s*.2*A;model.rotation.y=odd*.22;body.rotation.z=s*.2;hips.rotation.z=-s*.2;
    head.rotation.x=-.08+sneeze*.47;head.position.z+=sneeze*.24;head.position.y-=sneeze*.09;
    left.rotation.z=-.65+c*.5;right.rotation.z=.7-s*.6;legL.rotation.x=s*.36;legR.rotation.x=-s*.36;
    if(rig.tail){rig.tail.rotation.y=s*.65;rig.tail.rotation.z=odd*.25;}
    if(rig.fire){rig.fire.visible=sneeze>.27;rig.fire.scale.setScalar(.6+sneeze*.9*A);}
    if(prop){prop.rotation.z=-odd*.38;prop.position.y+=sneeze*.08;}
  }else if(id==='alien'){
    model.position.y+=bounce*.12*A;model.rotation.z=s*.19*A;model.rotation.y=odd*.21;body.rotation.z=-odd*.16;
    head.rotation.z=c*.28;head.rotation.y=s*.23;left.rotation.z=-1.1+s*.8*A;right.rotation.z=1.1+c*.8*A;
    left.rotation.x=odd*.7;right.rotation.x=-odd*.7;legL.rotation.x=s*.48;legR.rotation.x=-s*.48;
    if(rig.antennae)rig.antennae.forEach((a,i)=>{a.rotation.z=Math.sin(phase*1.6+i*1.7)*.44;a.rotation.x=Math.cos(phase+i)*.25;});
    if(prop){prop.rotation.z=odd*.85;prop.rotation.x=s*.5;}
  }
  const tapForce=Math.max(0,Math.min(1,Number(tap)||0));
  head.rotation.x-=tapForce*.16;head.rotation.z+=tapForce*.08;
  if(right)right.rotation.z+=tapForce*.38;
  model.scale.x=rig.modelBaseScale.x*(1-tapForce*.075);model.scale.y=rig.modelBaseScale.y*(1+tapForce*.1);
  if(rig.mouth)rig.mouth.scale.y*=1+tapForce*.6+(fever?.35:0);
}
