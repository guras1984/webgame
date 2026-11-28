/** Original small comic street cast. Shared geometry; no textures or external models. */
export function createBustle(THREE) {
  if (!THREE?.Group) throw new Error('createBustle requires the THREE namespace.');
  const group = new THREE.Group(); group.name = 'penny-street-bustle';
  const resources = new Set(), own = value => { resources.add(value); return value; };
  const geometries = {
    box: own(new THREE.BoxGeometry(1, 1, 1)),
    ball: own(new THREE.SphereGeometry(1, 10, 7)),
    rod: own(new THREE.CylinderGeometry(1, 1, 1, 9)),
    cone: own(new THREE.ConeGeometry(1, 1, 7)),
    paper: own(new THREE.PlaneGeometry(1, 1)),
  };
  const materials = new Map();
  function material(color, options = {}) {
    const key = color + JSON.stringify(options);
    if (!materials.has(key)) materials.set(key, own(new THREE.MeshToonMaterial({ color, ...options })));
    return materials.get(key);
  }
  function part(parent, geometry, color, x, y, z, sx, sy, sz, rotation) {
    const mesh = new THREE.Mesh(geometries[geometry], typeof color === 'string' ? material(color) : color);
    mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); if (rotation) mesh.rotation.set(...rotation);
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }
  const box = (parent, color, x, y, z, sx, sy, sz, rotation) => part(parent, 'box', color, x, y, z, sx, sy, sz, rotation);
  const ball = (parent, color, x, y, z, sx, sy, sz) => part(parent, 'ball', color, x, y, z, sx, sy, sz);
  function pivot(parent, x, y, z) { const node = new THREE.Group(); node.position.set(x, y, z); parent.add(node); return node; }
  function limb(parent, x, y, color, length = .38, width = .12) {
    const node = pivot(parent, x, y, 0); box(node, color, 0, -length / 2, 0, width, length, width); return node;
  }

  // A tiny delivery rider leans nearly horizontal when the scooter accelerates.
  const scooter = new THREE.Group(); group.add(scooter);
  const scooterRig = pivot(scooter, 0, .04, 0);
  box(scooterRig, '#77a98f', 0, .4, 0, 1.05, .3, .28);
  box(scooterRig, '#e5b856', .48, .55, 0, .17, .55, .25, [0, 0, -.12]);
  box(scooterRig, '#3d4f48', -.15, .65, 0, .58, .11, .27);
  box(scooterRig, '#d49b61', -.51, .83, 0, .4, .4, .39);
  box(scooterRig, '#f1d09b', -.51, 1.035, 0, .08, .015, .4);
  box(scooterRig, '#f1d09b', -.51, .83, .204, .08, .39, .012);
  const wheels = [];
  for (const x of [-.48, .46]) {
    const wheel = pivot(scooterRig, x, .2, 0);
    part(wheel, 'rod', '#344541', 0, 0, 0, .2, .09, .2, [Math.PI / 2, 0, 0]);
    wheels.push(wheel);
    part(wheel, 'rod', '#d9c6a4', 0, 0, .055, .085, .015, .085, [Math.PI / 2, 0, 0]);
  }
  const rider = pivot(scooterRig, -.03, .68, 0);
  box(rider, '#e4a36c', 0, .17, 0, .28, .4, .24, [0, 0, -.2]);
  const riderHead = pivot(rider, .09, .56, 0);
  ball(riderHead, '#e9b68e', 0, 0, 0, .29, .28, .24);
  ball(riderHead, '#6e8d73', -.02, .09, -.02, .31, .22, .25);
  box(riderHead, '#375a50', .17, .06, .11, .29, .07, .21);
  ball(riderHead, '#303d35', .16, -.025, .2, .025, .045, .018);
  ball(riderHead, '#303d35', .3, -.025, .1, .025, .045, .018);
  box(rider, '#b28261', .3, .15, .07, .43, .09, .09, [0, 0, -.12]);
  box(scooterRig, '#4c5d4c', .47, .85, 0, .08, .08, .55);
  box(rider, '#3b6b64', -.07, -.18, .08, .23, .3, .14, [0, 0, -.65]);
  box(rider, '#3b6b64', -.07, -.18, -.08, .23, .3, .14, [0, 0, -.65]);
  box(rider, '#566255', .06, -.32, .08, .25, .08, .15);
  box(rider, '#566255', .06, -.32, -.08, .25, .08, .15);

  function pedestrian(female) {
    const actor = new THREE.Group(); group.add(actor);
    const body = pivot(actor, 0, .59, 0);
    const head = pivot(body, 0, .63, .035);
    const skin = female ? '#dba280' : '#dbb18e', shirt = female ? '#c482a3' : '#719a9a';
    box(body, shirt, 0, .09, 0, .45, .47, .28);
    if (female) {
      part(body, 'cone', '#765e85', 0, -.24, 0, .34, .4, .27, [0, 0, 0]);
    } else box(body, '#596b71', 0, -.2, 0, .39, .17, .28);
    ball(head, skin, 0, .015, .015, .37, .4, .3);
    ball(head, female ? '#54413b' : '#665444', -.035, .18, -.08, .4, .3, .28);
    box(head, female ? '#695044' : '#77604c', .09, .29, .19, .5, .16, .16, [0, 0, female ? -.15 : .08]);
    for (const x of [-.13, .13]) ball(head, '#333e36', x, .035, .294, .027, .05, .018);
    ball(head, skin, 0, -.04, .325, .08, .065, .085);
    box(head, '#774c42', .025, -.16, .282, .14, .025, .017, [0, 0, -.08]);
    const leftArm = limb(body, -.29, .28, shirt, .42, .14), rightArm = limb(body, .29, .28, shirt, .42, .14);
    const leftLeg = limb(actor, -.16, .52, female ? '#cca18b' : '#4e6471', .42, .13);
    const rightLeg = limb(actor, .16, .52, female ? '#cca18b' : '#4e6471', .42, .13);
    box(leftLeg, female ? '#704d53' : '#424c48', 0, -.45, .055, .2, .1, .31);
    box(rightLeg, female ? '#704d53' : '#424c48', 0, -.45, .055, .2, .1, .31);
    const bag = pivot(rightArm, 0, -.45, .03);
    box(bag, female ? '#e3b466' : '#a48052', 0, -.12, 0, female ? .36 : .43, female ? .34 : .29, .18);
    return { actor, body, head, leftArm, rightArm, leftLeg, rightLeg, bag, female };
  }
  const shopper = pedestrian(true), clerk = pedestrian(false);

  // Front-left pigeon never crosses the central collection bowl.
  const pigeon = new THREE.Group(); group.add(pigeon);
  const pigeonBody = pivot(pigeon, 0, .19, 0);
  ball(pigeonBody, '#9ba9ae', 0, .08, 0, .22, .22, .3);
  const pigeonNeck = pivot(pigeonBody, .13, .26, .04);
  ball(pigeonNeck, '#789a91', 0, 0, 0, .15, .17, .15);
  part(pigeonNeck, 'cone', '#d4a45b', .18, -.02, 0, .085, .18, .07, [0, 0, -Math.PI / 2]);
  ball(pigeonNeck, '#303c37', .05, .05, .129, .025, .032, .018);
  const leftWing = ball(pigeonBody, '#7b8d98', -.02, .07, .23, .16, .17, .05);
  const rightWing = ball(pigeonBody, '#7b8d98', -.02, .07, -.23, .16, .17, .05);
  const pigeonFootL = box(pigeon, '#bd8e68', -.08, .055, .13, .18, .04, .06);
  const pigeonFootR = box(pigeon, '#bd8e68', .1, .055, -.1, .18, .04, .06);
  box(pigeonBody, '#6a7a85', -.2, .09, -.05, .21, .075, .24, [0, 0, -.35]);

  const cat = new THREE.Group(); group.add(cat);
  const catBody = ball(cat, '#63716a', 0, .25, 0, .26, .25, .41);
  const catHead = pivot(cat, -.01, .56, .18);
  ball(catHead, '#718076', 0, 0, 0, .23, .22, .21);
  for (const x of [-.15, .15]) part(catHead, 'cone', '#66756c', x, .2, 0, .09, .24, .075, [0, 0, x < 0 ? .2 : -.2]);
  for (const x of [-.085, .085]) ball(catHead, '#d2d994', x, .02, .19, .035, .047, .013);
  ball(catHead, '#d4988c', 0, -.05, .215, .033, .025, .021);
  const catTail = pivot(cat, 0, .25, -.31);
  const catTailA = part(catTail, 'rod', '#66756c', 0, .2, -.08, .055, .46, .055, [-.35, 0, 0]);
  const catTailB = ball(catTail, '#66756c', 0, .43, -.14, .06, .1, .06);
  box(cat, '#758277', -.14, .055, .21, .16, .1, .24);
  box(cat, '#758277', .14, .055, .21, .16, .1, .24);

  const flyers = [];
  for (let i = 0; i < 4; i++) {
    const flyer = new THREE.Group(); group.add(flyer);
    const sheet = part(flyer, 'paper', material(i % 2 ? '#efe0ad' : '#e7e5ce', { side: THREE.DoubleSide }), 0, 0, 0, .28, .35, 1);
    sheet.castShadow = false;
    box(flyer, i % 2 ? '#bb8f63' : '#9aa89a', 0, .04, .008, .18, .025, .012);
    box(flyer, i % 2 ? '#bb8f63' : '#9aa89a', -.03, -.035, .008, .12, .02, .012);
    flyers.push(flyer);
  }
  const dust = [];
  const dustMaterial = material('#d8c8a1', { transparent: true, opacity: .45, depthWrite: false });
  for (let i = 0; i < 3; i++) { const puff = ball(group, dustMaterial, -6, .06, -2.7, .15, .06, .12); puff.castShadow = false; dust.push(puff); }

  group.userData.rigs = { scooter, scooterRig, rider, riderHead, wheels, shopper, clerk, pigeon, pigeonBody, pigeonNeck, pigeonFootL, pigeonFootR, leftWing, rightWing, cat, catBody, catHead, catTail, catTailA, catTailB, flyers, dust };
  group.userData.dispose = () => { for (const resource of resources) resource.dispose?.(); resources.clear(); };
  animateBustle(group, 0, { reducedMotion: true });
  return group;
}

const positiveMod = (value, base) => (value % base + base) % base;
function resetPedestrian(rig, x, z) {
  rig.actor.position.set(x, 0, z); rig.actor.rotation.set(0, 0, 0); rig.body.rotation.set(0, 0, 0); rig.head.rotation.set(0, 0, 0);
  rig.leftArm.rotation.set(0, 0, -.12); rig.rightArm.rotation.set(0, 0, .12); rig.leftLeg.rotation.set(0, 0, 0); rig.rightLeg.rotation.set(0, 0, 0); rig.bag.rotation.set(0, 0, 0);
}
function strut(rig, t, offset, cycle, active, lane, direction) {
  const stage = positiveMod(t + offset, cycle), lap = Math.floor((t + offset) / cycle), dir = lap % 2 ? -direction : direction;
  const moving = stage < active, progress = Math.min(1, stage / active), stride = Math.sin(stage * 18), squash = Math.abs(stride);
  rig.actor.visible = moving;
  rig.actor.position.set((progress * 12 - 6) * dir, moving ? squash * .17 : 0, lane + Math.sin(stage * 2) * .035);
  rig.actor.rotation.set(0, dir * -.35, -dir * .13 + Math.cos(stage * 9) * .035);
  rig.body.rotation.z = stride * .11; rig.body.position.y = .59;
  rig.head.rotation.set(Math.sin(stage * 9) * .08, Math.sin(stage * 6) * .17, -stride * .22);
  rig.leftArm.rotation.z = -.32 + stride * 1.1; rig.rightArm.rotation.z = .32 - stride * 1.1;
  rig.leftArm.rotation.x = Math.cos(stage * 18) * .45; rig.rightArm.rotation.x = -Math.cos(stage * 18) * .45;
  rig.leftLeg.rotation.z = -stride * .72; rig.rightLeg.rotation.z = stride * .72;
  rig.leftLeg.rotation.x = Math.cos(stage * 18) * .25; rig.rightLeg.rotation.x = -Math.cos(stage * 18) * .25;
  rig.bag.rotation.z = -stride * .65;
}

export function animateBustle(group, t, { fever = false, reducedMotion = false, crowdCount = 0 } = {}) {
  const r = group?.userData?.rigs; if (!r) return;
  t = Number.isFinite(t) ? Math.max(0, t) : 0;
  if (reducedMotion) {
    r.scooter.visible = true; r.scooter.position.set(-5.55, 0, -2.75); r.scooter.rotation.set(0, 0, 0); r.scooterRig.rotation.set(0, 0, 0); r.rider.rotation.set(0, 0, 0); r.riderHead.rotation.set(0, 0, 0); for (const wheel of r.wheels) wheel.rotation.set(0, 0, 0);
    resetPedestrian(r.shopper, -5.15, -3.05); resetPedestrian(r.clerk, 5.15, -3.16); r.shopper.actor.visible = true; r.clerk.actor.visible = true;
    r.pigeon.position.set(-3.65, 0, 4.9); r.pigeon.rotation.set(0, 0, 0); r.pigeonBody.rotation.set(0, 0, 0); r.pigeonBody.position.y = .19; r.pigeonNeck.rotation.set(0, 0, 0);
    r.leftWing.rotation.set(0, 0, 0); r.rightWing.rotation.set(0, 0, 0); r.pigeonFootL.position.y = r.pigeonFootR.position.y = .055;
    r.cat.position.set(5.16, 0, 3.5); r.catBody.scale.set(.26, .25, .41); r.catHead.rotation.set(0, 0, 0); r.catTail.rotation.set(0, 0, 0);
    for (const flyer of r.flyers) flyer.visible = false; for (const puff of r.dust) puff.visible = false;
    return;
  }
  const clock = t * (fever ? 1.36 : 1), crowd = Math.max(0, Math.min(12, Number(crowdCount) || 0));
  const scooterCycle = fever ? 5.8 : 8.5, driveTime = fever ? 2.2 : 3.05;
  const scooterPhase = positiveMod(clock + .7, scooterCycle), lap = Math.floor((clock + .7) / scooterCycle), scooterDirection = lap % 2 ? -1 : 1;
  const driving = scooterPhase < driveTime, drive = Math.min(1, scooterPhase / driveTime);
  r.scooter.visible = driving;
  r.scooter.position.set((drive * 13 - 6.5) * scooterDirection, Math.abs(Math.sin(clock * 21)) * .025, -2.76);
  r.scooter.rotation.y = scooterDirection < 0 ? Math.PI : 0;
  r.scooterRig.rotation.z = Math.sin(clock * 14) * .025;
  r.rider.rotation.z = -.3 + Math.sin(clock * 11) * .06; r.riderHead.rotation.z = .22 + Math.cos(clock * 16) * .1;
  for (const wheel of r.wheels) wheel.rotation.z = clock * 14;
  for (let i = 0; i < r.dust.length; i++) {
    const puff = r.dust[i], pulse = positiveMod(clock * 5 + i * .33, 1);
    puff.visible = driving;
    puff.position.set(r.scooter.position.x - scooterDirection * (.65 + pulse * .52), .07 + pulse * .05, -2.76 + (i - 1) * .07);
    puff.scale.set(.08 + pulse * .1, .04 + pulse * .04, .08 + pulse * .08);
  }
  strut(r.shopper, clock, 1.6 + crowd * .037, 6.6, 3.75, -3.03, 1);
  strut(r.clerk, clock, 4.1 + crowd * .053, 7.5, 3.85, -3.3, -1);
  const scale = 1 - crowd * .006; r.shopper.actor.scale.setScalar(scale); r.clerk.actor.scale.setScalar(scale);

  // A pigeon does a frantic short dash, freezes, then pecks dramatically.
  const birdCycle = positiveMod(clock + 1.1, 5.4), birdLap = Math.floor((clock + 1.1) / 5.4), birdDir = birdLap % 2 ? -1 : 1;
  const birdMoving = birdCycle < 1.3, birdProgress = Math.min(1, birdCycle / 1.3);
  r.pigeon.position.set(birdDir > 0 ? -4.65 + birdProgress * 3.15 : -1.5 - birdProgress * 3.15, birdMoving ? Math.abs(Math.sin(clock * 30)) * .08 : 0, 4.9);
  r.pigeon.rotation.y = birdDir > 0 ? -.12 : Math.PI - .12;
  r.pigeonBody.rotation.z = birdMoving ? -.25 : Math.sin(clock * 2) * .025;
  r.pigeonBody.position.y = .19;
  r.pigeonNeck.rotation.z = birdMoving ? Math.sin(clock * 24) * .3 : Math.max(0, Math.sin((birdCycle - 2) * 7)) * .9;
  r.leftWing.rotation.x = birdMoving ? Math.sin(clock * 31) * .35 : 0; r.rightWing.rotation.x = -r.leftWing.rotation.x;
  r.pigeonFootL.position.y = .055 + (birdMoving ? Math.max(0, Math.sin(clock * 30)) * .08 : 0);
  r.pigeonFootR.position.y = .055 + (birdMoving ? Math.max(0, -Math.sin(clock * 30)) * .08 : 0);

  r.cat.position.set(5.16, 0, 3.5);
  const stretch = Math.max(0, Math.sin(clock * .9 - 1.2));
  r.catBody.scale.set(.26, .25 - stretch * .025, .41 + stretch * .045);
  r.catHead.rotation.set(Math.sin(clock * 1.4) * .09, Math.sin(clock * .8) * .4, Math.sin(clock * 2.1) * .12);
  r.catTail.rotation.z = Math.sin(clock * (fever ? 9 : 4.1)) * .55;
  r.catTail.rotation.x = -.25 + Math.sin(clock * 2.5) * .15;
  for (let i = 0; i < r.flyers.length; i++) {
    const flyer = r.flyers[i], flight = positiveMod(clock * (.25 + i * .025) + i * .28, 1);
    flyer.visible = true;
    flyer.position.set(-5.7 + flight * 11.4, 2.8 + Math.sin(flight * Math.PI) * .7 + Math.cos(clock * 3 + i) * .11, -3.55 + Math.sin(clock * .9 + i) * .17);
    flyer.rotation.set(Math.sin(clock * 5 + i) * .4, Math.sin(clock * 4 + i) * .9, Math.sin(clock * 6 + i) * .45);
  }
}
