import * as THREE from './vendor/three.module.js';
import {createActor,animateActor} from './cast3d.js?v=1.2';
import {createStreet,animateStreet} from './street3d.js?v=1.2';
import {createBowl,bowlTier} from './bowls.js?v=1.2';
import {createBustle,animateBustle} from './bustle3d.js?v=1.2';
import {createScene as createFlatScene} from './scene.js?v=1.2';
export {portraitSvg} from './scene.js?v=1.2';

const IDS=['paper','philosopher','pigeon','rapper','programmer','knight','chef','wizard','broker','astronaut','dragon','alien'];
const COLORS=[0xffd169,0xefb1dd,0x99e4d5,0xf8a578];

/** Local WebGL diorama. All geometry is original; economy remains in engine.js. */
export function createScene(canvas,options={}) {
  let renderer;
  try {renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});}
  catch {canvas.dataset.renderer='2d';return createFlatScene(canvas,options);}
  canvas.dataset.renderer='3d';
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xbcdaca);
  const camera=new THREE.OrthographicCamera(-5.8,5.8,5.8,-5.8,.1,70);
  const hemi=new THREE.HemisphereLight(0xfff5dc,0x597477,1.55);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xffe6c1,2.45);sun.position.set(-6,10,8);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});sun.shadow.bias=-.001;sun.shadow.normalBias=.025;scene.add(sun);
  const rim=new THREE.DirectionalLight(0xc4e6ff,1.5);rim.position.set(4,6,-6);scene.add(rim);
  const crowd=new THREE.Group();scene.add(crowd);
  const boss=createActor('boss');boss.position.set(0,0,3.05);boss.scale.setScalar(1.37);scene.add(boss);
  if(boss.userData.rig?.bowl)boss.userData.rig.bowl.visible=false;
  const bowlRoot=new THREE.Group();bowlRoot.position.set(.06,.02,4.35);scene.add(bowlRoot);
  const actors=new Map(),actorTimes=new Map(),coins=[],emissionTimes=new Map(),solos=new Map(),waves=[];
  const bustle=createBustle(THREE);scene.add(bustle);
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),tapPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-1),hitPoint=new THREE.Vector3();
  const coinGeo=new THREE.CylinderGeometry(.085,.085,.035,9),coinMat=new THREE.MeshStandardMaterial({color:0xffce45,metalness:.65,roughness:.3});
  const sparkGeo=new THREE.OctahedronGeometry(.09),fxMaterials=COLORS.map(color=>new THREE.MeshBasicMaterial({color}));
  const shadowGeo=new THREE.CircleGeometry(.58,18),shadowMat=new THREE.MeshBasicMaterial({color:0x334d46,transparent:true,opacity:.17,depthWrite:false});
  const steamMat=new THREE.MeshBasicMaterial({color:0xfff8dd,transparent:true,opacity:.7,depthWrite:false}),steamGeo=new THREE.SphereGeometry(.12,7,5);
  const zigzag=new THREE.Shape();[[-.02,.45],[-.3,-.03],[-.04,-.03],[-.12,-.45],[.32,.1],[.07,.1]].forEach(([x,y],i)=>i?zigzag.lineTo(x,y):zigzag.moveTo(x,y));zigzag.closePath();
  const lightningGeo=new THREE.ShapeGeometry(zigzag),lightningMat=new THREE.MeshBasicMaterial({color:0xffe15b,side:THREE.DoubleSide});
  const noteCanvas=document.createElement('canvas');noteCanvas.width=96;noteCanvas.height=96;const nc=noteCanvas.getContext('2d');nc.font='bold 78px Arial';nc.textAlign='center';nc.textBaseline='middle';nc.strokeStyle='#fff1bf';nc.lineWidth=7;nc.strokeText('♪',48,47);nc.fillStyle='#6b407f';nc.fillText('♪',48,47);const noteTexture=new THREE.CanvasTexture(noteCanvas),noteMat=new THREE.SpriteMaterial({map:noteTexture,transparent:true,depthWrite:false});
  const halo=new THREE.Mesh(new THREE.RingGeometry(.85,1.12,40),new THREE.MeshBasicMaterial({color:0xffc444,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));halo.rotation.x=-Math.PI/2;halo.position.set(0,.035,3);scene.add(halo);
  let state={district:0,workers:{},powerLevel:1,wealth:0,combo:0,fever:false,relics:[],effects:{},reducedMotion:!!options.reducedMotion};
  let street=null,levelKey='',district=-1,clock=0,previous=performance.now(),lastRender=0,frame=0,disposed=false,tapAt=-10,nextBonus=25,bonus=null,lastStats=0,frames=0,fxUntil=0,fxId='',initialized=false;

  function resize(){const r=canvas.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height);renderer.setSize(w,h,false);const span=10.2,aspect=w/h;camera.left=-span/2;camera.right=span/2;camera.top=span/aspect/2;camera.bottom=-span/aspect/2;camera.updateProjectionMatrix();}
  function placeCamera(){const calm=state.reducedMotion?0:Math.sin(clock*.15)*.16;camera.position.set(calm,7.8,13);camera.lookAt(0,1.1,.35);}
  function disposeGroup(group){if(!group)return;const geometries=new Set(),materials=new Set(),textures=new Set();group.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of o.material?Array.isArray(o.material)?o.material:[o.material]:[]){materials.add(m);if(m.map)textures.add(m.map)}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
  function rebuildBowl(){const key=bowlTier(state.powerLevel).id+':'+state.relics.includes('goldcan');if(key===levelKey)return;levelKey=key;for(const child of [...bowlRoot.children]){bowlRoot.remove(child);disposeGroup(child)}bowlRoot.add(createBowl(state.powerLevel,{golden:state.relics.includes('goldcan')}));}
  function blob(actor){const shadow=new THREE.Mesh(shadowGeo,shadowMat);shadow.rotation.x=-Math.PI/2;shadow.position.y=.015;shadow.scale.set(1,.7,1);actor.add(shadow);}
  blob(boss);
  function syncWorkers(){
    for(const id of IDS){const owned=(state.workers[id]||0)>0;if(owned&&!actors.has(id)){const actor=createActor(id);actor.userData.id=id;actor.traverse(o=>{if(o.isMesh)o.castShadow=false});blob(actor);crowd.add(actor);actors.set(id,actor);actorTimes.set(id,initialized?clock:-10)}else if(!owned&&actors.has(id)){const actor=actors.get(id);crowd.remove(actor);actors.delete(id);actorTimes.delete(id);emissionTimes.delete(id);/* Shared cast geometry stays cached. */}}
    const owned=IDS.filter(id=>actors.has(id));
    const slots=[[-2.1,2.2],[2.1,2.15],[-3.65,.65],[3.3,.65],[-1.15,.1],[1.15,.1],[-4.4,-1.3],[4.4,-1.3],[-2.35,-1.75],[2.35,-1.75],[-.8,-2.5],[.8,-2.5]];
    owned.forEach((id,i)=>{const actor=actors.get(id),[x,z]=slots[i];actor.position.set(x,0,z);actor.rotation.y=x<0?.13:-.13;actor.scale.setScalar(i>=6?.95:1.02);actor.userData.home={x,z,scale:actor.scale.x};});
    canvas.dataset.cast=owned.join(',');canvas.dataset.castCount=String(owned.length);
  }
  function spawn(position,count=12,kind='coin',target=null){
    if(state.reducedMotion)count=Math.min(3,count);
    for(let i=0;i<count&&coins.length<95;i++){
      const mesh=kind==='note'?new THREE.Sprite(noteMat):new THREE.Mesh(kind==='coin'?coinGeo:kind==='steam'?steamGeo:kind==='lightning'?lightningGeo:sparkGeo,kind==='coin'?coinMat:kind==='steam'?steamMat:kind==='lightning'?lightningMat:fxMaterials[i%fxMaterials.length]);mesh.position.copy(position);scene.add(mesh);
      const angle=(i/count*Math.PI*2)+Math.random()*.6,speed=target?.8:1.4+Math.random()*1.7;
      coins.push({mesh,kind,start:position.clone(),target:target?.clone(),life:0,duration:target?.65:1+Math.random()*.7,vx:Math.cos(angle)*speed*(kind==='steam'?.15:1),vy:kind==='steam'?.8:2.8+Math.random()*2.5,vz:Math.sin(angle)*speed*(kind==='steam'?.15:1),spin:Math.random()*5});
    }
  }
  function burst({x,y,client=false,critical=false}={}){
    tapAt=clock;let origin=new THREE.Vector3(0,1.35,3.3);
    if(client&&Number.isFinite(x)&&Number.isFinite(y)){const r=canvas.getBoundingClientRect();pointer.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);if(raycaster.ray.intersectPlane(tapPlane,hitPoint))origin.copy(hitPoint);origin.x=THREE.MathUtils.clamp(origin.x,-4.6,4.6);origin.z=THREE.MathUtils.clamp(origin.z,-2,4.5)}
    spawn(origin,critical?16:5,critical?'spark':'coin',new THREE.Vector3(.06,.6,4.35));
    if(critical)fxUntil=Math.max(fxUntil,clock+.55);
  }
  function celebrateHire(id){actorTimes.set(id,clock);const actor=actors.get(id);if(actor)spawn(actor.position.clone().add(new THREE.Vector3(0,1.9,0)),18,'spark');}
  function playEffect(id){fxId=id;fxUntil=clock+3;const p=new THREE.Vector3(0,1.3,3.3);
    if(id==='shower'||id==='fever'){p.y=4.8;spawn(p,id==='fever'?50:32,'coin');}
    else if(id==='snack'){p.set(.06,.7,4.3);spawn(p,14,'steam');spawn(p,10,'spark');}
    else if(id==='overtime'){spawn(p,8,'lightning');for(const actor of actors.values())spawn(actor.position.clone().add(new THREE.Vector3(0,1.9,0)),1,'lightning');}
    else if(id==='speech'){spawn(p,10,'note');for(let i=0;i<4;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.035,5,24),new THREE.MeshBasicMaterial({color:0xe78fb9,transparent:true,opacity:.85,depthWrite:false}));ring.position.set(0,2.2,3.8);scene.add(ring);waves.push({mesh:ring,life:-i*.18});}}
    else if(id==='rush'){spawn(p,18,'lightning');}
    else spawn(p,24,'spark');
  }
  function makeBonus(){const group=new THREE.Group(),ball=new THREE.Mesh(new THREE.SphereGeometry(.36,12,8),new THREE.MeshToonMaterial({color:0xf4b853}));ball.scale.y=1.2;ball.position.y=.6;group.add(ball);const box=new THREE.Mesh(new THREE.BoxGeometry(.4,.36,.35),new THREE.MeshToonMaterial({color:0xe8959b}));group.add(box);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.05,0),new THREE.Vector3(0,.4,0)]),new THREE.LineBasicMaterial({color:0x554843}));group.add(line);group.userData.bonus=true;group.position.set(4.5,3,-.4);scene.add(group);bonus={group,started:clock};}
  function pointerDown(event){if(event.button!==undefined&&event.button!==0)return;event.preventDefault();const r=canvas.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);const targets=[...actors.values(),boss,...(bonus?[bonus.group]:[])],intersections=raycaster.intersectObjects(targets,true);let hit=intersections[0]?.object;while(hit&&hit.parent!==scene&&hit.parent!==crowd)hit=hit.parent;
    if(hit?.userData.bonus&&bonus){scene.remove(bonus.group);disposeGroup(bonus.group);bonus=null;nextBonus=clock+35;options.onBonus?.();return}
    if(hit?.userData.id&&hit.userData.id!=='boss'){solos.set(hit.userData.id,clock+3);spawn(hit.position.clone().add(new THREE.Vector3(0,2,0)),8,'spark');options.onWorker?.(hit.userData.id);}
    options.onTap?.(event);
  }
  function setState(next){const old=state;state={...state,...next,relics:next.relics||state.relics,effects:next.effects||state.effects};if(state.district!==district){district=state.district;if(street){scene.remove(street);disposeGroup(street)}street=createStreet(THREE,district);scene.add(street);scene.background.set(district===3?0x68617e:district===2?0x94bec7:0xb6d3c5)}syncWorkers();rebuildBowl();if(initialized&&!old.fever&&state.fever)playEffect('fever');initialized=true;canvas.dataset.bowl=bowlTier(state.powerLevel).id;}
  function animate(now){if(disposed||document.hidden)return;frame=requestAnimationFrame(animate);if(now-lastRender<32)return;const delta=Math.min(.065,(now-previous)/1000);previous=now;lastRender=now;clock+=delta;frames++;placeCamera();
    animateActor(boss,clock,{fever:state.fever,boosted:state.boosted,tap:Math.max(0,1-(clock-tapAt)/.38),reducedMotion:state.reducedMotion});
    for(const [id,actor]of actors){const index=IDS.indexOf(id),age=clock-(actorTimes.get(id)??-10),solo=(solos.get(id)||0)>clock;animateActor(actor,clock+index*.74,{fever:state.fever||solo,boosted:state.boosted,tap:age<1?1-age:0,reducedMotion:state.reducedMotion});const h=actor.userData.home;actor.position.set(h.x+(state.reducedMotion?0:Math.sin(clock*(1.3+index*.13)+index)*.12),state.reducedMotion?0:age<.7?Math.abs(Math.sin(age/.7*Math.PI))*.9:0,h.z);actor.scale.setScalar(h.scale*(solo?1.25:1)*(age<.45?.65+age/.45*.35:1));if(!state.reducedMotion&&clock>(emissionTimes.get(id)||0)){emissionTimes.set(id,clock+(state.fever?.7:1.3)+Math.random()*1.2);spawn(actor.position.clone().add(new THREE.Vector3(0,1,0)),1,'coin',new THREE.Vector3(.06,.65,4.35))}}
    animateStreet?.(street,state.reducedMotion?0:clock);
    animateBustle(bustle,clock,{fever:state.fever,reducedMotion:state.reducedMotion,crowdCount:actors.size});
    halo.material.opacity=state.fever?.55:fxUntil>clock?.18:0;halo.scale.setScalar(state.reducedMotion?1:1+Math.sin(clock*6)*.06);halo.material.color.set(state.fever?0xffc444:fxId==='overtime'?0x71e6ea:0xf2a4cf);
    rim.color.set(state.fever?0xf5a3d4:district===3?0xaea2ff:0xc4e6ff);rim.intensity=state.fever?2.8:1.5;
    bowlRoot.rotation.y=state.reducedMotion?0:Math.sin(clock*.8)*.025;bowlRoot.position.y=state.fever&&!state.reducedMotion?Math.abs(Math.sin(clock*7))*.09:.02;
    if(state.fever&&!state.reducedMotion&&Math.random()<delta*9)spawn(new THREE.Vector3((Math.random()-.5)*8,4.6,(Math.random()-.5)*4),1,'coin');
    if(!state.reducedMotion&&(actors.has('rapper')||actors.has('wizard'))&&Math.random()<delta*1.8){const source=actors.get(actors.has('rapper')?'rapper':'wizard');spawn(source.position.clone().add(new THREE.Vector3(0,2.1,0)),1,'note');}
    for(let i=coins.length-1;i>=0;i--){const p=coins[i];p.life+=delta;const f=Math.min(1,p.life/p.duration);if(p.target){p.mesh.position.lerpVectors(p.start,p.target,f);p.mesh.position.y+=Math.sin(f*Math.PI)*1.8}else{p.mesh.position.x+=p.vx*delta;p.mesh.position.z+=p.vz*delta;p.mesh.position.y+=p.vy*delta;if(p.kind!=='steam'&&p.kind!=='note')p.vy-=7*delta}if(p.kind==='note')p.mesh.material.rotation=Math.sin(p.life*3)*.2;else p.mesh.rotation.set(p.life*4,p.life*7+p.spin,p.life*2);p.mesh.scale.setScalar((p.kind==='note'?.4:1)*(f>.75?Math.max(0,(1-f)/.25):1));if(f>=1){scene.remove(p.mesh);coins.splice(i,1)}}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.life+=delta;w.mesh.visible=w.life>=0;if(w.life>=0){w.mesh.scale.setScalar(1+w.life*3);w.mesh.position.z=3.8+w.life*2;w.mesh.material.opacity=Math.max(0,.85-w.life*.65);}if(w.life>1.3){scene.remove(w.mesh);w.mesh.geometry.dispose();w.mesh.material.dispose();waves.splice(i,1)}}
    if(!bonus&&clock>nextBonus)makeBonus();if(bonus){bonus.group.position.y=3+(state.reducedMotion?0:Math.sin(clock*1.8)*.15);bonus.group.rotation.y=state.reducedMotion?0:Math.sin(clock)*.2;if(clock-bonus.started>15){scene.remove(bonus.group);disposeGroup(bonus.group);bonus=null;nextBonus=clock+35}}
    renderer.render(scene,camera);if(now-lastStats>1500){canvas.dataset.fps=String(Math.round(frames*1000/(now-lastStats)));canvas.dataset.drawCalls=String(renderer.info.render.calls);frames=0;lastStats=now;}
  }
  function visibility(){cancelAnimationFrame(frame);if(!document.hidden){previous=performance.now();lastRender=0;frame=requestAnimationFrame(animate)}}
  const observer=new ResizeObserver(resize);observer.observe(canvas);canvas.addEventListener('pointerdown',pointerDown);document.addEventListener('visibilitychange',visibility);
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(frame);});canvas.addEventListener('webglcontextrestored',visibility);
  resize();placeCamera();frame=requestAnimationFrame(animate);
  return {setState,burst,celebrateHire,playEffect,destroy(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();canvas.removeEventListener('pointerdown',pointerDown);document.removeEventListener('visibilitychange',visibility);disposeGroup(street);renderer.dispose();}};
}
