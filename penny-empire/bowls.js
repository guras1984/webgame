import * as THREE from './vendor/three.module.js';

/** Original, progressively larger hollow bowls. No textures or external models. */
export const BOWL_TIERS = Object.freeze([
  Object.freeze({id:'paper',name:'종이그릇',minLevel:1,color:'#d4b58a'}),
  Object.freeze({id:'tin',name:'양은 대접',minLevel:5,color:'#b4cad0'}),
  Object.freeze({id:'brass',name:'놋그릇',minLevel:12,color:'#cb9847'}),
  Object.freeze({id:'gold',name:'황금 밥그릇',minLevel:25,color:'#f4c44e'}),
  Object.freeze({id:'crown',name:'왕관 보물솥',minLevel:50,color:'#e9af34'}),
  Object.freeze({id:'cosmic',name:'우주 항아리',minLevel:100,color:'#6159bb'}),
]);

export function bowlTier(level=1){
  const parsed=Number(level),value=Number.isFinite(parsed)?Math.max(1,Math.floor(parsed)):1;
  return [...BOWL_TIERS].reverse().find(tier=>value>=tier.minLevel);
}

const DIMENSIONS = {
  paper:{radius:.55,height:.30,base:.025,roughness:.96,metalness:0},
  tin:{radius:.60,height:.35,base:.035,roughness:.42,metalness:.34},
  brass:{radius:.65,height:.39,base:.055,roughness:.34,metalness:.42},
  gold:{radius:.69,height:.43,base:.075,roughness:.28,metalness:.46},
  crown:{radius:.74,height:.54,base:.13,roughness:.32,metalness:.45},
  cosmic:{radius:.78,height:.73,base:.10,roughness:.38,metalness:.28},
};

function material(color,roughness=.5,metalness=.2,extra={}){
  return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
}
function attach(group,geometry,mat,position,name){
  const mesh=new THREE.Mesh(geometry,mat);mesh.position.set(...position);mesh.name=name;
  mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
}
function ring(group,radius,tube,y,mat,name='bowl-ring',segments=24){
  const mesh=attach(group,new THREE.TorusGeometry(radius,tube,6,segments),mat,[0,y,0],name);
  mesh.rotation.x=Math.PI/2;return mesh;
}
function cylinder(group,top,bottom,height,y,mat,name){
  return attach(group,new THREE.CylinderGeometry(top,bottom,height,24),mat,[0,y,0],name);
}
function starGeometry(radius=.09){
  const shape=new THREE.Shape();
  for(let i=0;i<10;i++){
    const angle=Math.PI/2+i*Math.PI/5,r=i%2?radius*.43:radius;
    if(i===0)shape.moveTo(Math.cos(angle)*r,Math.sin(angle)*r);
    else shape.lineTo(Math.cos(angle)*r,Math.sin(angle)*r);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape,{depth:.018,bevelEnabled:false,curveSegments:1});
}

export function createBowl(level=1,{golden=false}={}){
  const tier=bowlTier(level),d=DIMENSIONS[tier.id],group=new THREE.Group();
  group.name=`bowl-${tier.id}`;
  group.userData={tier:tier.id,name:tier.name,minLevel:tier.minLevel,level:Number(level)||1,golden,
    radius:d.radius,openingRadius:d.radius*(tier.id==='cosmic' ? .64 : .89),rimHeight:d.base+d.height,
    floorHeight:d.base+d.height*(tier.id==='cosmic' ? .07 : .10)};
  const color=golden?'#ffd668':tier.color,r=d.radius,h=d.height,base=d.base;
  const rimMat=material(golden?'#fff1b0':tier.id==='cosmic'?'#d5c7ff':tier.id==='paper'?'#e8d3b1':tier.id==='tin'?'#e8f4f4':'#ffe19a',.28,tier.id==='paper'?.04:.38);
  const darkMat=material(tier.id==='cosmic'?'#383978':tier.id==='tin'?'#708f99':tier.id==='paper'?'#aa8b67':'#9c6725',.54,.24);
  const trimMat=material(golden?'#ffc742':tier.id==='cosmic'?'#8ce5e7':'#f8d473',.3,.34);

  // This closed cross-section travels from the interior floor up the inner
  // wall, over a thick lip, then down the exterior to the foot. It leaves the
  // whole mouth open, so coins can visibly land below the rim.
  const normalized=tier.id==='cosmic'?
    [[0,.07],[.20,.07],[.48,.11],[.72,.24],[.86,.43],[.79,.65],[.64,.94],[.65,1],[.73,1],[.74,.94],[.87,.70],[1,.44],[.88,.20],[.51,.035],[.20,0],[0,0]]:
    [[0,.10],[.20,.10],[.39,.14],[.60,.30],[.78,.59],[.88,.88],[.89,1],[1,1],[.99,.88],[.89,.56],[.69,.24],[.40,.035],[.19,0],[0,0]];
  const profile=normalized.map(([x,y])=>new THREE.Vector2(x*r,y*h));
  const geometry=new THREE.LatheGeometry(profile,24),positions=geometry.attributes.position;
  // The profile runs from the inner floor towards the rim, opposite to the
  // usual exterior-only Lathe profile. Reverse its winding so the inner floor
  // faces up and the outside wall faces out under normal backface culling.
  const indices=geometry.getIndex();
  for(let i=0;i<indices.count;i+=3){const b=indices.getX(i+1);indices.setX(i+1,indices.getX(i+2));indices.setX(i+2,b);}
  const outer=new THREE.Color(color),inner=new THREE.Color(tier.id==='cosmic'?'#9293d8':tier.id==='paper'?'#e9d8b9':tier.id==='tin'?'#d5e4e5':golden?'#ffe6a1':'#ecd087');
  const colors=new Float32Array(positions.count*3);
  for(let i=0;i<positions.count;i++){
    const point=i%profile.length,inside=point<7;
    const shade=(inside?inner:outer).clone();
    const x=positions.getX(i),z=positions.getZ(i),angle=Math.atan2(x,z);
    if(tier.id==='paper'){
      const crease=1+Math.sin(angle*5+.4)*.027+Math.sin(angle*9)*.014;
      positions.setX(i,x*crease);positions.setZ(i,z*crease);
      shade.multiplyScalar(.95+.05*Math.cos(angle*5));
    }else shade.multiplyScalar(.96+.04*Math.cos(angle-1.1));
    colors[i*3]=shade.r;colors[i*3+1]=shade.g;colors[i*3+2]=shade.b;
  }
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));geometry.computeVertexNormals();
  const bodyMat=material('#ffffff',d.roughness,golden?.45:d.metalness,{vertexColors:true,flatShading:tier.id==='paper',emissive:golden?'#5a3810':tier.id==='cosmic'?'#151538':'#000000',emissiveIntensity:.10});
  attach(group,geometry,bodyMat,[0,base,0],'bowl-body');
  ring(group,r*(tier.id==='cosmic'?.69:.946),tier.id==='paper'?.018:.028,base+h,rimMat,'bowl-rim');

  if(tier.id==='paper'){
    cylinder(group,.19,.20,base,base/2,darkMat,'bowl-foot');
    const patchMat=material('#c7a27c',.98,0);
    for(const [x,y,z,rotation] of [[-.17,base+.12,.40,-.22],[.22,base+.16,.40,.20]]){
      const patch=attach(group,new THREE.BoxGeometry(.15,.07,.015),patchMat,[x,y,z],'paper-patch');patch.rotation.z=rotation;
      for(const sign of [-1,1]){const stitch=attach(group,new THREE.BoxGeometry(.008,.092,.016),darkMat,[x+sign*.04,y,z+.009],'paper-patch-stitch');stitch.rotation.z=rotation;}
    }
  }else if(tier.id==='tin'){
    cylinder(group,.23,.25,base,base/2,darkMat,'bowl-foot');
    ring(group,r*.75,.012,base+h*.33,darkMat,'tin-pressed-groove');
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      attach(group,new THREE.SphereGeometry(.022,8,6),rimMat,[Math.sin(a)*r*.91,base+h*.72,Math.cos(a)*r*.91],'tin-rivet');
    }
  }else if(tier.id==='brass'){
    cylinder(group,.26,.28,base,base/2,darkMat,'bowl-foot');
    ring(group,r*.76,.015,base+h*.35,trimMat,'brass-band');
    for(const sign of [-1,1]){
      const handle=attach(group,new THREE.TorusGeometry(.105,.025,6,16),darkMat,[sign*r*.99,base+h*.63,0],'brass-handle');handle.scale.x=.82;
      attach(group,new THREE.SphereGeometry(.046,8,6),trimMat,[sign*r*.86,base+h*.61,0],'brass-handle-pin');
    }
  }else if(tier.id==='gold'){
    cylinder(group,.27,.30,base,base/2,darkMat,'bowl-pedestal');
    ring(group,.28,.026,.027,trimMat,'gold-base-trim');
    ring(group,r*.80,.017,base+h*.40,trimMat,'gold-etched-band');
    attach(group,starGeometry(.095),trimMat,[0,base+h*.56,r*.88],'gold-star-badge');
    for(const sign of [-1,1]){
      const gem=attach(group,new THREE.OctahedronGeometry(.039),material('#68b99a',.25,.1),[sign*.25,base+h*.48,r*.72],'gold-green-jewel');gem.rotation.z=Math.PI/4;
    }
  }else if(tier.id==='crown'){
    for(let i=0;i<3;i++){
      const a=Math.PI/6+i*Math.PI*2/3;
      attach(group,new THREE.CylinderGeometry(.050,.075,base,8),darkMat,[Math.cos(a)*.34,base/2,Math.sin(a)*.34],'crown-pot-foot');
    }
    ring(group,r*.81,.023,base+h*.38,darkMat,'crown-lower-band');
    const red=material('#d86b66',.32,.12),blue=material('#6cadd2',.30,.12);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      attach(group,new THREE.ConeGeometry(.056,.13,4),trimMat,[Math.sin(a)*r*.93,base+h+.063,Math.cos(a)*r*.93],'crown-rim-point');
      attach(group,new THREE.SphereGeometry(.026,8,6),rimMat,[Math.sin(a)*r*.93,base+h+.133,Math.cos(a)*r*.93],'crown-point-bead');
      const jewel=attach(group,new THREE.OctahedronGeometry(.049),i%2?red:blue,[Math.sin(a)*r*.89,base+h*.63,Math.cos(a)*r*.89],'crown-gem');jewel.rotation.y=a;
    }
    attach(group,starGeometry(.10),trimMat,[0,base+h*.40,r*.77],'crown-crest');
  }else{
    cylinder(group,.23,.27,base,base/2,darkMat,'cosmic-foot');
    ring(group,.25,.022,.034,trimMat,'cosmic-footlight');
    const orbit=ring(group,.81,.018,base+h*.46,trimMat,'cosmic-orbit');orbit.rotation.z=.18;
    const emissiveMat=material('#f6df8b',.32,.14,{emissive:'#b88732',emissiveIntensity:.23});
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      attach(group,new THREE.OctahedronGeometry(i%2?.032:.042),i%2?trimMat:emissiveMat,[Math.sin(a)*r*.79,base+h*(.40+(i%3)*.09),Math.cos(a)*r*.79],'cosmic-constellation');
    }
    attach(group,starGeometry(.115),emissiveMat,[0,base+h*.49,r*.97],'cosmic-star');
    attach(group,new THREE.SphereGeometry(.047,10,8),trimMat,[.68,base+h*.66,.39],'cosmic-moon');
  }
  return group;
}

/** Matching small UI artwork. Same visual milestones as the 3D model. */
export function bowlSvg(level=1,{golden=false}={}){
  const tier=bowlTier(level),id=tier.id,color=golden?'#ffcf4c':tier.color;
  const rim=id==='paper'?'#eee0c4':id==='tin'?'#e5f1f3':id==='cosmic'?'#c0c8ff':'#ffe4a0';
  const belly=id==='cosmic'?'M14 22C13 29 7 31 11 41C15 55 64 55 69 41C73 31 66 29 66 22Z':'M9 24C12 44 22 53 40 53S68 44 71 24Z';
  const decorations=id==='paper'?'<path d="m17 35 12 3-1 6-11-2zm37 1 10-1-1 7-10 1" fill="#b4906b"/><path d="m21 35-1 9m5-8-1 8m33-9v8m4-9v8" stroke="#927454" stroke-width="1"/>':
    id==='tin'?'<path d="M14 35q26 17 52 0" fill="none" stroke="#7895a1" stroke-width="2"/><circle cx="20" cy="33" r="1.5" fill="#f9ffff"/><circle cx="60" cy="33" r="1.5" fill="#f9ffff"/>':
    id==='brass'?'<path d="M12 27C-1 18-1 40 16 37M68 27c13-9 13 13-4 10" fill="none" stroke="#8b6328" stroke-width="4"/><path d="M16 38q24 13 48 0" fill="none" stroke="#f3ce77" stroke-width="2"/>':
    id==='gold'?'<path d="m40 30 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffe7a1" stroke="#b58b32" stroke-width="1.1"/><path d="m22 37 3-3 3 3-3 4zm30 0 3-3 3 3-3 4Z" fill="#66ae8c"/>':
    id==='crown'?'<path d="m10 25 1-12 8 8 8-12 7 11 7-13 7 13 8-11 7 12 7-8 1 12" fill="#f3c350" stroke="#a77526" stroke-width="2"/><path d="m20 35 4-4 4 4-4 5zm16 4 4-4 4 4-4 5zm16-4 4-4 4 4-4 5Z" fill="#d76460" stroke="#976c2c" stroke-width="1"/>':
    '<ellipse cx="40" cy="36" rx="36" ry="8" fill="none" stroke="#8fdddd" stroke-width="2.4" transform="rotate(-12 40 36)"/><path d="m40 28 3 6 7 2-5 4 1 7-6-3-6 3 1-7-5-4 7-2Z" fill="#ffe59c"/><circle cx="62" cy="30" r="3" fill="#8fdddd"/>';
  const feet=id==='crown'?'<path d="M21 47v10m38-10v10" stroke="#986622" stroke-width="6" stroke-linecap="round"/>':id==='cosmic'?'<ellipse cx="40" cy="54" rx="15" ry="4" fill="#454c8e" stroke="#90d7d9" stroke-width="2"/>':'<ellipse cx="40" cy="53" rx="16" ry="3.4" fill="'+(id==='paper'?'#aa8b67':id==='tin'?'#7895a1':'#a47528')+'"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 64" role="img" aria-label="${tier.name}"><defs><linearGradient id="bowl-${id}-shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="${id==='cosmic'?'#42498a':id==='tin'?'#829da7':id==='paper'?'#b99b75':'#bb8428'}"/></linearGradient></defs><ellipse cx="40" cy="58" rx="28" ry="3" fill="#263b3a" opacity=".13"/>${feet}<path d="${belly}" fill="url(#bowl-${id}-shade)" stroke="#614f3b" stroke-width="2"/>${decorations}<ellipse cx="40" cy="24" rx="${id==='cosmic'?25:31}" ry="9" fill="${rim}" stroke="${id==='cosmic'?'#5f68a7':'#8f7957'}" stroke-width="2"/><ellipse cx="40" cy="24" rx="${id==='cosmic'?20:26}" ry="5.6" fill="${id==='cosmic'?'#3f477e':id==='tin'?'#7895a1':id==='paper'?'#b6a184':'#9d732e'}"/><path d="M${id==='cosmic'?23:15} 23q25-8 ${id==='cosmic'?34:50} 0" stroke="#fff8de" stroke-width="1.6" fill="none" opacity=".7"/></svg>`;
}
