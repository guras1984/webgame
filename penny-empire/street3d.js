/** Original low-poly street diorama. Pass the application's THREE namespace. */
export function createStreet(THREE, district = 0) {
  if (!THREE?.Group) throw new Error('createStreet requires the THREE namespace.');
  const ids = { alley: 0, market: 1, gangnam: 2, moon: 3 };
  district = typeof district === 'string' ? ids[district] ?? 0 : Math.max(0, Math.min(3, Math.floor(district)));
  const palettes = [
    { ground: '#b4c4a9', road: '#aaa99a', wall: '#c8d5b7', left: '#ecc5ad', right: '#d6b17e', roof: '#b98068', awning: '#dd8e73', trim: '#81ae99', glass: '#94bcc1' },
    { ground: '#cbb88d', road: '#baa98d', wall: '#e9d4a1', left: '#efd6aa', right: '#d2bc8c', roof: '#bd795b', awning: '#d36e56', trim: '#e5b440', glass: '#a9c7b9' },
    { ground: '#acbdbc', road: '#949c9e', wall: '#bdcece', left: '#9ebac4', right: '#bbc5cb', roof: '#688f9c', awning: '#6ba69a', trim: '#c1a0cd', glass: '#6f9fae' },
    { ground: '#b7aec8', road: '#a69eb8', wall: '#bab1d0', left: '#acbfd4', right: '#baa7cc', roof: '#8a78a8', awning: '#c795bf', trim: '#86bbbd', glass: '#9dd3d6' },
  ];
  const p = palettes[district], root = new THREE.Group();
  root.name = 'penny-street-environment';
  root.userData.district = district;
  root.userData.animated = [];
  const resources = new Set(), materials = new Map();
  const own = resource => { resources.add(resource); return resource; };
  function material(color, options = {}) {
    const key = `${color}|${JSON.stringify(options)}`;
    if (!materials.has(key)) materials.set(key, own(new THREE.MeshToonMaterial({ color, ...options })));
    return materials.get(key);
  }
  const ink = own(new THREE.LineBasicMaterial({ color: '#35433d', transparent: true, opacity: .82 }));
  function outline(object, angle = 30) {
    const edge = new THREE.LineSegments(own(new THREE.EdgesGeometry(object.geometry, angle)), ink);
    edge.renderOrder = 1; object.add(edge); return object;
  }
  function mesh(geometry, color, position, parent = root, edges = false, options = {}) {
    const object = new THREE.Mesh(own(geometry), typeof color === 'string' ? material(color, options) : color);
    if (position) object.position.set(...position);
    object.castShadow = true; object.receiveShadow = true;
    if (edges) outline(object);
    parent.add(object); return object;
  }
  function box(w, h, d, color, x, y, z, parent = root, edges = true) {
    return mesh(new THREE.BoxGeometry(w, h, d), color, [x, y, z], parent, edges);
  }
  function cylinder(top, bottom, h, color, x, y, z, parent = root, segments = 12) {
    return mesh(new THREE.CylinderGeometry(top, bottom, h, segments), color, [x, y, z], parent, false);
  }
  function sphere(r, color, x, y, z, parent = root, width = 12, height = 8) {
    return mesh(new THREE.SphereGeometry(r, width, height), color, [x, y, z], parent, false);
  }
  function curve(points, color = '#46544b', radius = .018, parent = root) {
    const spline = new THREE.CatmullRomCurve3(points.map(v => new THREE.Vector3(...v)));
    const object = mesh(new THREE.TubeGeometry(spline, 22, radius, 5, false), color, null, parent);
    object.castShadow = false; return object;
  }
  function windowPanel(x, y, z, w = .62, h = .72, parent = root, glow = false) {
    box(w + .13, h + .13, .12, p.roof, x, y, z, parent);
    const glass = mesh(new THREE.BoxGeometry(w, h, .035), p.glass, [x, y, z + .075], parent, false,
      glow ? { emissive: district === 2 ? '#bda3de' : '#e7cf8d', emissiveIntensity: .25 } : {});
    box(.045, h, .045, '#5c776b', x, y, z + .105, parent, false);
    box(w, .04, .045, '#5c776b', x, y, z + .105, parent, false);
    return glass;
  }
  function crate(x, z, size = .64, height = .58, parent = root) {
    const group = new THREE.Group(); parent.add(group); group.position.set(x, 0, z);
    box(size, height, size * .83, '#bd9568', 0, height / 2, 0, group);
    box(size * .18, .018, size * .84, '#e8cfa4', 0, height + .01, 0, group, false);
    box(size * .18, height, .016, '#e8cfa4', 0, height / 2, size * .42, group, false);
    box(size * .58, .05, .02, '#a87f53', -.07, height * .32, size * .43, group, false);
    return group;
  }
  function potTree(x, z, scale = 1) {
    const group = new THREE.Group(); group.position.set(x, 0, z); group.scale.setScalar(scale); root.add(group);
    cylinder(.31, .24, .42, '#c48f72', 0, .21, 0, group);
    cylinder(.045, .06, .78, '#886e50', 0, .74, 0, group, 7);
    sphere(.37, '#78a17b', -.15, 1.17, 0, group, 7, 5);
    sphere(.42, '#8eb38c', .12, 1.34, .02, group, 7, 5);
    sphere(.26, '#a8c39b', -.05, 1.6, -.01, group, 7, 5);
    return group;
  }
  function signCrown(x, y, z, scale = 1) {
    const shape = new THREE.Shape();
    [[-.47, -.17], [-.57, .25], [-.23, .07], [0, .42], [.24, .07], [.57, .25], [.47, -.17]].forEach(([sx, sy], i) => i ? shape.lineTo(sx, sy) : shape.moveTo(sx, sy));
    shape.closePath();
    const crown = mesh(new THREE.ExtrudeGeometry(shape, { depth: .055, bevelEnabled: false }), '#f0c351', [x, y, z]);
    crown.scale.setScalar(scale); outline(crown); return crown;
  }

  // The only foreground plane. Central x ±4.5, z -.9..3.5 stays clear for the cast.
  const slab = box(12.3, .32, 10, '#7d9584', 0, -.24, .5);
  slab.castShadow = false;
  const ground = box(12.1, .08, 9.8, p.ground, 0, -.04, .5, root, false); ground.castShadow = false;
  const road = box(12.1, .018, 1.35, p.road, 0, .012, 4.75, root, false); road.castShadow = false;
  box(12.1, .11, .16, '#e4d7b4', 0, .03, 4.02, root, false);
  for (let x = -5.2; x <= 5.2; x += 1.8) box(.82, .014, .1, '#e4d9ab', x, .029, 4.86, root, false).castShadow = false;
  const sidewalk = box(12, .12, 1.5, district === 3 ? '#c2b6d3' : '#d8d0b0', 0, .035, -3.45, root, false); sidewalk.castShadow = false;
  box(12, .13, .13, p.roof, 0, .075, -2.67, root, false);
  box(12.15, 2.65, .2, p.wall, 0, 1.29, -4.25);
  box(12.3, .16, .3, district === 3 ? '#9485ae' : '#a3b28e', 0, 2.66, -4.25);
  for (let x = -5.6; x < 6; x += 1.17) box(.023, .6, .018, '#a4b292', x, .32, -4.135, root, false);
  for (let x = -5.35; x < 6; x += 1.17) box(.45, .025, .02, '#a4b292', x, .46, -4.13, root, false);

  if (district === 3) {
    // Lunar shops use domed geometry, leaving the same playable floor.
    for (const x of [-4.15, 4.15]) {
      cylinder(1.3, 1.4, .65, p.trim, x, .43, -3.3, root, 16);
      mesh(new THREE.SphereGeometry(1.31, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), p.glass, [x, .75, -3.3]);
      cylinder(1.38, 1.38, .12, p.roof, x, .8, -3.3, root, 20);
      box(.65, 1.05, .16, '#e1dbe4', x, .65, -1.95);
      box(.43, .75, .06, '#718b9d', x, .63, -1.84);
      for (const dx of [-.8, .8]) sphere(.11, '#efc577', x + dx, .98, -2.23);
      cylinder(.035, .035, .9, '#7c6f91', x + .7, 2.05, -3.45, root, 6);
      sphere(.11, '#d49bc1', x + .7, 2.52, -3.45);
    }
    signCrown(4.15, 1.61, -2.16, .6);
    for (const [x, z, radius] of [[-5.25, 1.25, .37], [5.35, 2.2, .45], [-4.9, 3.6, .3], [5.1, -1.45, .31]]) {
      const rim = mesh(new THREE.TorusGeometry(radius, .045, 5, 14), '#968ba8', [x, .035, z]); rim.rotation.x = Math.PI / 2; rim.castShadow = false;
      const depression = cylinder(radius * .8, radius * .8, .012, '#a49bb5', x, .017, z); depression.castShadow = false;
    }
    const flag = new THREE.Group(); root.add(flag); flag.position.set(-5.35, 0, -.4);
    cylinder(.027, .035, 2.25, '#596f75', 0, 1.13, 0, flag, 7);
    const cloth = mesh(new THREE.PlaneGeometry(.78, .45, 4, 2), '#eac365', [.4, 2.02, 0], flag, false, { side: THREE.DoubleSide });
    root.userData.animated.push({ object: cloth, type: 'flag', phase: 0 });
  } else {
    // Left shop, with chunky striped awning and a geometric noodle-bowl sign.
    box(3.05, 2.55, 1.27, p.left, -4.13, 1.32, -3.48);
    box(3.27, .18, 1.52, p.roof, -4.13, 2.68, -3.46);
    windowPanel(-4.65, 1.37, -2.79, .84, .99, root, true);
    box(.77, 1.8, .12, p.trim, -3.38, .97, -2.77);
    box(.54, 1.15, .045, p.glass, -3.38, 1.18, -2.68, root, false);
    sphere(.045, '#e4c26a', -3.13, .93, -2.61, root, 7, 5);
    for (let i = 0; i < 12; i++) {
      const x = -5.77 + i * .298;
      const color = i % 2 ? '#f7e8c6' : p.awning;
      const strip = box(.296, .075, 1.14, color, x, 2.32, -2.33, root, false); strip.rotation.x = -.18;
      box(.29, .25, .075, color, x, 2.11, -1.77, root, false);
    }
    box(3.64, .055, .07, p.roof, -4.13, 2.24, -1.76, root, false);
    const noodleBowl = new THREE.Group(); root.add(noodleBowl); noodleBowl.position.set(-4.25, 2.84, -3.4);
    cylinder(.57, .36, .3, '#f3e1b9', 0, .12, 0, noodleBowl, 14);
    const rim = mesh(new THREE.TorusGeometry(.53, .045, 6, 16), '#b17b56', [0, .28, 0], noodleBowl); rim.rotation.x = Math.PI / 2;
    cylinder(.49, .49, .018, '#d6aa60', 0, .28, 0, noodleBowl, 14);
    for (let i = 0; i < 3; i++) curve([[-.28 + i * .22, .3, -.15], [-.38 + i * .22, .38, 0], [-.2 + i * .22, .31, .17]], '#f6d77d', .026, noodleBowl);
    const stick = cylinder(.018, .018, .84, '#765d45', .32, .47, -.14, noodleBowl, 5); stick.rotation.z = -.8;
    const stick2 = cylinder(.018, .018, .84, '#765d45', .42, .47, -.06, noodleBowl, 5); stick2.rotation.z = -.8;

    // Right headquarters remains behind all crew positions.
    box(2.95, 2.08, 1.22, p.right, 4.2, 1.08, -3.49);
    box(3.16, .15, 1.4, p.roof, 4.2, 2.18, -3.5);
    box(.59, 1.32, .12, '#887254', 4.01, .73, -2.81);
    windowPanel(4.95, 1.18, -2.81, .58, .63, root, true);
    box(.19, 2.02, .03, '#e5cda2', 3.1, 1.1, -2.86, root, false);
    const patch = box(.71, .43, .04, '#edcf9a', 4.75, 1.86, -2.83); patch.rotation.z = -.12;
    for (const dx of [-.22, .22]) box(.035, .11, .02, '#805b3c', 4.75 + dx, 2.09, -2.8, root, false);
    box(1.56, .5, .11, '#e9d6aa', 3.92, 2.5, -3.07);
    signCrown(3.92, 2.5, -2.97, .52);
    for (let i = 0; i < 2; i++) box(.87, .14, .27, '#b89b73', 4.02, .1 + i * .13, -2.56 - i * .18, root, false);

    // Laundry is safely behind the cast, high against the rear wall.
    curve([[-5.7, 3.68, -3.8], [-2.8, 3.3, -3.82], [.2, 3.15, -3.85], [3.2, 3.3, -3.8], [5.7, 3.65, -3.8]], '#576355', .018);
    for (const [x, y, color, index] of [[-1.8, 3.21, '#eab39b', 0], [.3, 3.12, '#bad1b3', 1], [2.05, 3.2, '#dbcc9a', 2]]) {
      const shirt = new THREE.Group(); shirt.position.set(x, y - .28, -3.79); root.add(shirt);
      box(.43, .59, .04, color, 0, -.16, 0, shirt, false);
      const left = box(.24, .27, .04, color, -.27, -.015, 0, shirt, false); left.rotation.z = -.52;
      const right = box(.24, .27, .04, color, .27, -.015, 0, shirt, false); right.rotation.z = .52;
      box(.055, .12, .07, '#85735b', -.13, .17, 0, shirt, false);
      box(.055, .12, .07, '#85735b', .13, .17, 0, shirt, false);
      root.userData.animated.push({ object: shirt, type: 'sway', base: 0, phase: index * 1.9, amount: .045 });
    }
  }

  // Edge props give depth without intersecting any of the playable character slots.
  const lamp = new THREE.Group(); root.add(lamp); lamp.position.set(-5.68, 0, 1.05);
  cylinder(.2, .28, .15, '#657c6b', 0, .075, 0, lamp);
  cylinder(.047, .075, 3.15, '#6d816e', 0, 1.66, 0, lamp, 8);
  curve([[0, 3.21, 0], [.04, 3.48, 0], [.4, 3.49, 0], [.52, 3.25, 0]], '#596d61', .042, lamp);
  cylinder(.32, .15, .15, '#63806b', .52, 3.2, 0, lamp);
  sphere(.13, '#fff0ad', .52, 3.07, 0, lamp, 10, 6);
  const bulb = new THREE.PointLight(district === 2 ? '#d3b8ff' : '#fff0b0', .65, 4, 2);
  bulb.position.set(.52, 3.02, .1); lamp.add(bulb);

  const bin = new THREE.Group(); root.add(bin); bin.position.set(5.5, 0, 1.3);
  cylinder(.29, .25, .7, p.trim, 0, .36, 0, bin);
  cylinder(.34, .34, .09, '#5d8c78', 0, .75, 0, bin);
  box(.18, .06, .06, '#465d50', 0, .84, 0, bin, false);
  for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; cylinder(.009, .009, .48, '#83a68d', Math.cos(a) * .278, .38, Math.sin(a) * .278, bin, 4); }
  const box1 = crate(5.17, -.75, .7, .63); box1.rotation.y = -.16;
  const box2 = crate(5.49, -.28, .48, .41); box2.rotation.y = .26;
  for (let i = 0; i < 2; i++) {
    const tire = mesh(new THREE.TorusGeometry(.29, .105, 7, 14), '#58605a', [-5.42, .17 + i * .2, -.71]); tire.rotation.x = Math.PI / 2;
    const hub = cylinder(.16, .16, .075, '#92a08b', -5.42, .18 + i * .2, -.71, root, 8); hub.castShadow = false;
  }
  const papers = box(.45, .035, .39, '#ece1bf', -5.19, .05, 2.55, root, false); papers.rotation.y = -.21;
  for (let i = 0; i < 4; i++) box(.29, .006, .018, '#9b9f8b', -5.19, .072, 2.43 + i * .062, root, false);
  potTree(5.63, 3.22, .82); potTree(-5.55, 3.23, .73);

  if (district === 1) {
    for (const x of [-5.5, 5.3]) {
      const produce = crate(x, -1.9, .72, .44);
      for (let i = 0; i < 4; i++) sphere(.12, i % 2 ? '#d9ac4e' : '#c67e58', (i % 2 ? .15 : -.15), .52, i < 2 ? -.12 : .12, produce, 7, 5);
    }
    for (let i = 0; i < 9; i++) {
      const shape = new THREE.Shape(); shape.moveTo(-.13, .13); shape.lineTo(.13, .13); shape.lineTo(0, -.22); shape.closePath();
      const pennant = mesh(new THREE.ShapeGeometry(shape), ['#d97e62', '#edc25b', '#7db096'][i % 3], [-3.15 + i * .78, 3.39 - Math.sin(i / 8 * Math.PI) * .25, -3.68], root, false, { side: THREE.DoubleSide });
      root.userData.animated.push({ object: pennant, type: 'sway', base: 0, phase: i, amount: .055 });
    }
  }
  if (district === 2) {
    for (const [x, height] of [[-5.35, 3.6], [-3.35, 3.2], [3.4, 3.7], [5.35, 4.15]]) {
      box(.88, height, .72, x < 0 ? '#9cb6bc' : '#b4b4c9', x, height / 2, -4.15);
      for (let row = 0; row < 5; row++) {
        const light = mesh(new THREE.BoxGeometry(.5, .19, .027), row % 2 ? '#c6d7bd' : '#d7b5db', [x, .43 + row * .6, -3.77], root, false, { emissive: row % 2 ? '#92b99c' : '#ad72bc', emissiveIntensity: .3 });
        root.userData.animated.push({ object: light, type: 'pulse', phase: row + x, base: .3, amount: .1 });
      }
    }
    const neon1 = box(.12, 1.09, .07, '#e7a3c3', -5.69, 1.69, -2.73, root, false);
    const neon2 = box(.12, 1.09, .07, '#acd5d1', -2.57, 1.69, -2.73, root, false);
    neon1.material = material('#e7a3c3', { emissive: '#c86a9f', emissiveIntensity: .45 });
    neon2.material = material('#acd5d1', { emissive: '#69aaa9', emissiveIntensity: .45 });
  }
  root.userData.dispose = () => { for (const resource of resources) resource.dispose?.(); resources.clear(); };
  return root;
}

/** t is elapsed seconds. Deliberately slow environmental animation. */
export function animateStreet(group, t = 0) {
  if (!group?.userData?.animated) return;
  for (const item of group.userData.animated) {
    if (item.type === 'sway') item.object.rotation.z = item.base + Math.sin(t * 1.1 + item.phase) * item.amount;
    else if (item.type === 'pulse' && item.object.material) item.object.material.emissiveIntensity = item.base + Math.sin(t * .8 + item.phase) * item.amount;
    else if (item.type === 'flag') {
      const position = item.object.geometry.attributes.position;
      for (let i = 0; i < position.count; i++) position.setZ(i, Math.sin(position.getX(i) * 5 + t * 2.2) * .055);
      position.needsUpdate = true;
    }
  }
}
