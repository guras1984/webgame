/** Original Canvas 2D artwork for Moonpost. No downloaded artwork or runtime dependencies. */
export function createScene(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { setState() {}, burst() {}, destroy() {} };
  let w = 700, h = 400, dpr = 1, frame = 0, disposed = false;
  let state = { levels: {}, totalRate: 0, boosted: false, reducedMotion: !!options.reducedMotion };
  let clock = 0, last = performance.now(), nextComet = 18, comet = null;
  let particles = [];
  let seed = 71237;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const stars = Array.from({ length: 74 }, () => ({ x: random(), y: random(), r: .45 + random() * 1.25, phase: random() * Math.PI * 2 }));
  const grass = Array.from({ length: 68 }, () => ({ x: 142 + random() * 414, y: 242 + random() * 70, k: random() }));
  const windows = [0, 1, 2, 3];
  const TAU = Math.PI * 2;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    w = Math.max(1, bounds.width); h = Math.max(1, bounds.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  observer?.observe(canvas);
  window.addEventListener('resize', resize);
  resize();

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath(); points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function ellipse(x,y,rx,ry,fill,stroke,width=1) {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,TAU);
    if (fill) { ctx.fillStyle=fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(); }
  }
  function line(points, color, width=1) {
    ctx.beginPath(); points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke();
  }
  function roundRect(x,y,width,height,radius,fill,stroke) {
    ctx.beginPath(); ctx.roundRect(x,y,width,height,radius);
    if(fill){ctx.fillStyle=fill;ctx.fill();} if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
  }
  function glow(x,y,r,color) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,color); g.addColorStop(1,'rgba(255,205,123,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function star(x,y,r,color) {
    ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+r*.2,y-r*.18,x+r,y);
    ctx.quadraticCurveTo(x+r*.2,y+r*.18,x,y+r);ctx.quadraticCurveTo(x-r*.2,y+r*.18,x-r,y);
    ctx.quadraticCurveTo(x-r*.2,y-r*.18,x,y-r);ctx.fillStyle=color;ctx.fill();
  }
  function envelope(x,y,size=12,rotation=0,color='#fff0ca') {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
    roundRect(-size/2,-size*.32,size,size*.64,1.5,color);
    line([[-size/2,-size*.3],[0,size*.06],[size/2,-size*.3]],'#d79b7f',.8);
    line([[-size/2,size*.3],[-size*.13,-size*.02]],'#dab59a',.5);
    line([[size/2,size*.3],[size*.13,-size*.02]],'#dab59a',.5);
    ctx.fillStyle='#c76d63';ctx.fillRect(size*.29,-size*.22,size*.12,size*.15);ctx.restore();
  }
  function tree(x,y,size=1,pine=false) {
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    ellipse(0,2,19,6,'#102b35aa');
    line([[0,0],[0,-38]],'#ac9a75',5);
    line([[0,-20],[-10,-32]],'#ac9a75',2.5);
    if(pine){
      poly([[-24,-17],[0,-55],[24,-17]],'#386b68');poly([[-20,-30],[0,-66],[20,-30]],'#4a8b7d');
      poly([[-15,-44],[0,-76],[15,-44]],'#66a58d');line([[0,-70],[0,-22]],'#82b99a44',1);
    }else{
      ellipse(-12,-34,16,18,'#28645f');ellipse(10,-37,19,22,'#397d70');ellipse(-3,-50,20,21,'#5c9a7c');
      ellipse(-8,-57,13,10,'#76ae88');ellipse(16,-43,8,13,'#478d73');
      line([[-10,-50],[-5,-42]],'#98c29c',1.5);
    }
    ctx.restore();
  }
  function shrub(x,y,size=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);ellipse(0,2,15,5,'#173b40');
    ellipse(-8,-3,8,9,'#397f71');ellipse(3,-7,10,11,'#5b9a7e');ellipse(11,-2,7,7,'#73a888');
    ellipse(-1,-11,4,2,'#94bb91');ctx.restore();
  }
  function box(x,y,size=15,color='#b9906d') {
    poly([[x,y],[x+size*.7,y+size*.28],[x+size*.7,y+size*1.05],[x,y+size*.76]],color);
    poly([[x+size*.7,y+size*.28],[x+size*1.23,y],[x+size*1.23,y+size*.75],[x+size*.7,y+size*1.05]],'#886b59');
    poly([[x,y],[x+size*.53,y-size*.23],[x+size*1.23,y],[x+size*.7,y+size*.28]],'#d8b78a');
    poly([[x+size*.45,y+size*.18],[x+size*.7,y+size*.28],[x+size*.7,y+size*1.05],[x+size*.45,y+size*.95]],'#e8cf9b');
    line([[x+size*.25,y-size*.1],[x+size*.96,y+size*.12]],'#f7dba3',2);
  }
  function lamp(x,y,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ellipse(0,1,9,3,'#15333c');line([[0,0],[0,-55]],'#afad8c',3);
    line([[0,-53],[8,-59]],'#afad8c',3);glow(8,-54,38,'rgba(255,211,133,.18)');
    roundRect(2,-62,13,17,3,'#31535b','#c0b28a');roundRect(4,-59,9,11,1,'#ffdf9e');
    poly([[0,-62],[8.5,-68],[17,-62]],'#55766d');line([[2,-45],[15,-45]],'#c1a977',2);
    ctx.restore();
  }
  function miniIsland(x,y,size=1,variant=0) {
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    poly([[-49,0],[47,0],[30,35],[4,49],[-31,32]],'#223d50');
    poly([[-31,15],[-8,43],[4,49],[10,12]],'#2a4b58');
    ellipse(0,0,49,16,'#426c67');ellipse(-4,-3,43,12,'#548779');
    if(variant===0){tree(-8,-7,.53,true);shrub(22,2,.7);}
    else {roundRect(-14,-26,26,22,3,'#b1bbac');poly([[-20,-25],[0,-44],[19,-25]],'#bc7c70');roundRect(-3,-21,7,15,2,'#f9d8a0');shrub(-26,-3,.65);}
    line([[28,11],[26,34],[21,39]],'#689a79',2);ellipse(25,26,3,6,'#5d9d7d');
    ctx.restore();
  }
  function drawShip(t) {
    const x=115+((t*.009)%1)*530, y=99+Math.sin(t*.4)*6;
    ctx.save();ctx.translate(x,y);ctx.scale(.78,.78);
    ctx.globalAlpha=.9;
    line([[-20,-8],[-12,13]],'#b7c0aa',1.2);line([[27,-8],[15,13]],'#b7c0aa',1.2);
    const hull=ctx.createLinearGradient(0,-37,0,3);hull.addColorStop(0,'#d0c8a3');hull.addColorStop(.5,'#9db7aa');hull.addColorStop(1,'#648b8b');
    ellipse(0,-17,49,22,hull);ellipse(-3,-18,40,18,null,'#e1d7b444',1);
    line([[-43,-17],[44,-17]],'#dce1bd66',1);
    poly([[-37,-23],[-53,-32],[-51,-11],[-36,-9]],'#a2b7a0');
    poly([[-25,-35],[-34,-45],[-15,-38]],'#96b0a0');
    roundRect(-18,9,40,13,4,'#ab7b62');poly([[-18,10],[22,10],[15,5],[-12,5]],'#c9aa7b');
    [0,1,2].forEach(i=>roundRect(-12+i*11,12,6,5,1,'#f6dca0'));
    ellipse(-23,13,3,7,'#d7c9a3');
    if(!state.reducedMotion){line([[-26,8],[-26+Math.sin(t*22)*3,18]],'#f8db9a',1.7);}
    envelope(3,-17,18,-.03,'#f6dfb6');ctx.restore();
  }
  function drawIsland(t) {
    // A deep cutaway silhouette, then individually lit rock facets.
    ellipse(350,373,155,18,'#07152055');
    const rock=ctx.createLinearGradient(0,274,0,385);rock.addColorStop(0,'#355664');rock.addColorStop(.5,'#244151');rock.addColorStop(1,'#172c40');
    ctx.beginPath();ctx.moveTo(116,273);ctx.bezierCurveTo(123,321,172,340,208,353);
    ctx.lineTo(243,375);ctx.lineTo(288,363);ctx.lineTo(338,388);ctx.lineTo(377,365);ctx.lineTo(425,372);
    ctx.lineTo(462,348);ctx.bezierCurveTo(531,337,576,314,584,275);ctx.closePath();ctx.fillStyle=rock;ctx.fill();
    poly([[153,299],[188,317],[208,353],[243,375],[229,316]],'#355763');
    poly([[229,316],[266,328],[288,363],[263,353]],'#2a4858');
    poly([[300,333],[338,388],[359,337]],'#20394c');
    poly([[370,336],[377,365],[425,372],[443,324]],'#2d4c58');
    poly([[462,319],[462,348],[511,328],[533,308]],'#385963');
    line([[147,311],[171,320],[187,319]],'#52717a',1.2);line([[484,332],[507,323]],'#50727a',1);
    ellipse(350,279,234,69,'#719c86');
    const ground=ctx.createLinearGradient(200,223,400,336);ground.addColorStop(0,'#46796f');ground.addColorStop(.5,'#3a6a66');ground.addColorStop(1,'#2c5359');
    ellipse(350,274,231,65,ground);ellipse(350,270,222,57,null,'#91af8a22',1);
    // Grass tufts, moss patches, pebbles and a warm path into the post office.
    ellipse(190,274,35,13,'#54827466');ellipse(482,275,54,19,'#4c7e6b66');
    grass.forEach(p=>{
      const nx=(p.x-350)/218, ny=(p.y-274)/57;
      if(nx*nx+ny*ny<.94){line([[p.x-2,p.y],[p.x,p.y-3-p.k*2],[p.x+1,p.y]],p.k>.6?'#82a17e':'#60917c',.7);}
    });
    ctx.beginPath();ctx.moveTo(327,239);ctx.bezierCurveTo(313,270,371,282,346,299);ctx.bezierCurveTo(323,314,284,307,258,330);
    ctx.strokeStyle='#b4a786';ctx.lineWidth=22;ctx.lineCap='round';ctx.stroke();
    ctx.strokeStyle='#c7b997';ctx.lineWidth=17;ctx.stroke();
    [[328,257,0],[334,269,.2],[347,281,.15],[348,293,-.1],[330,304,-.2],[308,309,-.1],[285,316,-.15],[266,326,-.3]].forEach(([x,y,a])=>{
      ctx.save();ctx.translate(x,y);ctx.rotate(a);roundRect(-7,-2,14,5,2,'#ded0ac66');ctx.restore();
    });
    // Vines soften the edge and connect the floating island to the sky below it.
    [[169,307,39],[208,323,23],[487,318,35],[531,300,29]].forEach(([x,y,len],i)=>{
      ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-7,y+len*.4,x+4,y+len*.7,x-5,y+len);
      ctx.strokeStyle='#598a72';ctx.lineWidth=2;ctx.stroke();
      for(let j=0;j<3;j++){ellipse(x+(j%2?1:-4),y+8+j*9,4,2.5,j%2?'#75a484':'#659c7e');}
    });
  }
  function drawHouse(t) {
    ellipse(365,250,103,24,'#17383f77');
    // Side and front walls, with a substantial plinth.
    poly([[381,172],[448,141],[448,222],[381,255]],'#a9b6a3');
    poly([[279,172],[381,172],[381,255],[279,239]],'#e6d9b4');
    poly([[279,233],[381,249],[448,217],[448,228],[381,262],[279,245]],'#7b8f81');
    poly([[284,176],[376,176],[376,244],[284,230]],'#f5e4bb');
    // Fine siding and stonework.
    [192,208,224].forEach(y=>line([[284,y],[376,y+4]],'#c8b89966',.8));
    line([[389,185],[442,160]],'#748d7c66',1);line([[389,204],[442,179]],'#748d7c66',1);line([[389,224],[442,198]],'#748d7c66',1);
    poly([[264,178],[330,116],[397,178]],'#d98979');
    const roof=ctx.createLinearGradient(330,111,440,174);roof.addColorStop(0,'#efaa89');roof.addColorStop(.5,'#d98274');roof.addColorStop(1,'#b86163');
    poly([[330,116],[398,84],[463,144],[397,178]],roof);
    line([[264,178],[330,116],[398,84]],'#ffd3a7',3);
    line([[264,181],[397,181],[463,147]],'#8b5454',5);
    line([[331,118],[397,177],[461,145]],'#f2ad8c',2);
    // Roof tile seams follow the perspective of the pitch.
    for(let i=1;i<5;i++){const q=i/5;line([[330+68*q,116-32*q],[397+66*q,178-34*q]],'#a9555c55',1.2);}
    for(let i=1;i<6;i++){const q=i/6;line([[330+67*q,116+62*q],[398+65*q,84+60*q]],'#ffd1a04a',1);}
    // Chimney and wisps of smoke.
    poly([[413,121],[425,115],[425,83],[413,88]],'#9d7070');poly([[401,115],[413,121],[413,88],[401,83]],'#ca9483');
    poly([[398,82],[411,76],[428,83],[414,90]],'#e7ad90');ellipse(413,83,6,2,'#555267');
    for(let i=0;i<4;i++){const p=((t*.22+i*.26)%1);ctx.globalAlpha=(1-p)*.21;ellipse(412+p*15,72-p*37,4+p*8,3+p*6,'#dde1d2');}ctx.globalAlpha=1;
    // A little post-office plaque set into the front gable.
    roundRect(308,150,46,17,4,'#714f51','#f5bd92');
    ctx.fillStyle='#fff0cc';ctx.font='700 10px ui-sans-serif, system-ui, sans-serif';ctx.textAlign='center';ctx.fillText('POST',331,162);
    // Door, glowing windows, awning and entrance steps.
    roundRect(320,199,28,47,12,'#446a69');roundRect(324,203,20,38,8,'#244a52');
    roundRect(327,207,14,20,6,'#f9d39a');line([[334,207],[334,227]],'#9b987c',1.2);
    ellipse(341,234,1.5,1.5,'#f5cd90');
    roundRect(288,194,22,24,3,'#64877a');roundRect(291,197,16,17,1,'#ffdfaa');
    line([[299,197],[299,214]],'#bdab87',1.5);line([[291,205],[307,205]],'#bdab87',1.5);
    roundRect(356,195,16,25,3,'#64877a');roundRect(359,198,10,18,1,'#fbd6a0');line([[364,198],[364,216]],'#b5a380',1);
    glow(334,226,36,'rgba(255,217,151,.12)');
    poly([[312,245],[350,245],[358,251],[316,253]],'#c5bd9b');poly([[316,253],[358,251],[358,257],[316,260]],'#8da38e');
    poly([[314,191],[352,191],[357,201],[309,201]],'#6e9990');
    [0,1,2,3].forEach(i=>poly([[314+i*9.5,191],[318+i*9.5,191],[322+i*9.5,201],[309+i*9.5,201]],'#d0d3ad'));
    line([[309,201],[357,201]],'#547a75',2);
    // Side windows are parallelograms rather than flat squares.
    windows.slice(0,2).forEach(i=>{const x=394+i*25,y=184-i*12;
      poly([[x,y],[x+16,y-7],[x+16,y+15],[x,y+23]],'#4c7771');
      poly([[x+3,y+1],[x+13,y-3],[x+13,y+13],[x+3,y+18]],'#f6d49b');line([[x+8,y-1],[x+8,y+16]],'#a8a082',1);
    });
    // Brass weather vane, lantern, letterbox and a hanging postal pennant.
    line([[328,117],[328,98]],'#d2b687',1.5);poly([[328,99],[344,102],[328,106]],'#edd4a1');
    line([[285,177],[285,184]],'#68595b',1.3);roundRect(281,184,8,11,2,'#6a7970');roundRect(283,187,4,6,1,'#ffe1a0');
    line([[441,211],[457,204],[457,225]],'#977e69',2);poly([[443,213],[454,209],[454,221],[443,225]],'#d69077');envelope(449,217,7,-.3);
    shrub(280,243,.8);shrub(445,230,.9);
  }
  function mailbox(x,y) {
    ellipse(x+4,y+18,18,5,'#193d43');line([[x,y+13],[x,y-11]],'#b6a681',5);
    roundRect(x-12,y-29,27,28,8,'#db8579');roundRect(x-10,y-28,19,23,7,'#edac8d');
    roundRect(x-7,y-19,14,3,1,'#89585c');roundRect(x-8,y-11,16,7,2,'#f8d3a0');
    line([[x+14,y-17],[x+14,y-37]],'#e7c597',2);poly([[x+14,y-37],[x+27,y-37],[x+27,y-29],[x+14,y-29]],'#f0c899');
    ellipse(x+14,y-17,2,2,'#f5ddb1');
  }
  function courier(x,y,t) {
    const bob=state.reducedMotion?0:Math.sin(t*7)*1.4;
    ctx.save();ctx.translate(x,y+bob);ellipse(0,12,13,4,'#153b44aa');
    line([[-5,7],[-7,12]],'#d4ceb0',3);line([[5,7],[8,12]],'#d4ceb0',3);
    roundRect(-9,-10,18,20,6,'#dfc8a1');roundRect(-12,-7,5,14,2,'#c58d74');
    roundRect(-9,-27,20,19,7,'#efe0bc');poly([[-9,-23],[-8,-32],[-2,-26]],'#efe0bc');poly([[4,-26],[11,-32],[10,-22]],'#efe0bc');
    roundRect(-7,-21,16,9,4,'#476d70');ellipse(-2,-17,1.5,1.5,'#a8ead1');ellipse(5,-17,1.5,1.5,'#a8ead1');
    poly([[-12,-25],[-8,-31],[8,-31],[14,-25]],'#668b83');roundRect(-12,-25,26,3,1,'#d29a7a');
    envelope(11,1,12,.2);line([[8,-4],[14,0]],'#e4d4b1',3);roundRect(-8,-5,15,4,1,'#cc8d74');
    ctx.restore();
  }
  function foreground(t) {
    tree(209,242,.95,true);tree(504,250,.9,false);tree(547,275,.57,true);
    tree(168,279,.65,false);shrub(180,295,.8);shrub(476,303,1.1);shrub(438,321,.7);
    lamp(263,291,1);lamp(472,268,.85);
    mailbox(238,284);
    box(399,273,19);box(420,265,16);box(410,253,14);envelope(411,250,12,.35);
    ellipse(460,294,17,5,'#183f45');roundRect(449,277,22,14,3,'#8d9e87');roundRect(453,274,14,5,2,'#b3b79a');
    envelope(460,280,12,-.1);
    // Parcel cart and a tiny brass telescope aimed at the next destination.
    ellipse(189,302,6,6,'#234852');ellipse(214,309,6,6,'#234852');ellipse(189,302,2.2,2.2,'#b0b499');ellipse(214,309,2.2,2.2,'#b0b499');
    poly([[177,285],[203,279],[224,290],[197,299]],'#bba477');poly([[177,285],[197,295],[197,303],[177,294]],'#8b8d71');
    line([[222,291],[230,278],[235,280]],'#b7ac85',2.5);box(187,278,15);
    line([[524,292],[520,278],[531,272]],'#b8b795',2);line([[520,278],[513,290]],'#b8b795',2);
    ctx.save();ctx.translate(527,271);ctx.rotate(-.43);roundRect(-12,-4,24,8,2,'#c8ba8e');roundRect(7,-6,5,12,2,'#e3cca2');ellipse(12,0,2,5,'#527f82');ctx.restore();
    // Warm ground lights are visibly linked to production, without changing the artwork's clarity.
    const speed=state.reducedMotion?0:t;
    const p=(Math.sin(speed*.4)+1)/2;
    courier(301+p*53,294+Math.sin(p*Math.PI)*6,t);
    const active=Object.values(state.levels||{}).filter(v=>Number(v)>0).length;
    for(let i=0;i<Math.min(6,active+1);i++){
      const progress=(speed*(.07+i*.006)+i*.17)%1;
      const x=378+progress*170,y=223-progress*105-Math.sin(progress*Math.PI)*43;
      ctx.globalAlpha=Math.sin(progress*Math.PI)*.8;envelope(x,y,9+progress*3,-.3+Math.sin(speed+i)*.2);ctx.globalAlpha=1;
    }
    [0,1,2,3,4].forEach(i=>{const a=speed*.4+i*1.7;const x=180+i*68+Math.sin(a)*8,y=281+Math.sin(a*1.3)*23;glow(x,y,8,'rgba(199,236,156,.13)');ellipse(x,y,1.5,1.5,'#d7e7a1');});
  }
  function paintBackground(t) {
    const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#122139');sky.addColorStop(.65,'#1b3548');sky.addColorStop(1,'#23494e');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    const haze=ctx.createRadialGradient(w*.52,h*.57,0,w*.52,h*.57,w*.65);haze.addColorStop(0,'#59847923');haze.addColorStop(1,'#25364f00');ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
    stars.forEach(s=>{const alpha=.3+(state.reducedMotion?.4:(Math.sin(t*.6+s.phase)+1)*.28);ctx.globalAlpha=alpha;ellipse(s.x*w,s.y*h*.81,s.r,s.r,'#ecdfb7');});ctx.globalAlpha=1;
    // Small soft bands keep the sky alive while maintaining generous negative space.
    ctx.strokeStyle='#6ba6a00b';ctx.lineWidth=27;ctx.beginPath();ctx.ellipse(w*.6,h*.7,w*.7,h*.31,-.3,Math.PI,TAU);ctx.stroke();
  }
  function worldTransform() {
    const scale=Math.min(w/555,h/399);
    return {scale,x:w/2-350*scale,y:h/2-211*scale};
  }
  function draw(t) {
    ctx.setTransform(dpr,0,0,dpr,0,0);paintBackground(t);
    const tr=worldTransform();ctx.save();ctx.translate(tr.x,tr.y);ctx.scale(tr.scale,tr.scale);
    // Moon, orbital arcs and background islands.
    glow(527,64,52,'rgba(255,224,164,.065)');ellipse(527,64,24,24,'#eee0b7');ellipse(537,56,23,23,'#172940');
    star(490,42,3.5,'#d9d7ba');star(559,96,3,'#c9d9c5');star(224,81,2.5,'#e3d5ad');
    ctx.save();ctx.globalAlpha=.22;ctx.setLineDash([2,6]);ctx.beginPath();ctx.ellipse(350,217,255,112,-.14,Math.PI*1.08,Math.PI*1.96);ctx.strokeStyle='#a0b8a2';ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);ctx.restore();
    miniIsland(168,159+Math.sin(t*.45)*3,.75,0);miniIsland(549,184+Math.sin(t*.37+2)*4,.58,1);
    miniIsland(106,231+Math.sin(t*.32+1)*3,.28,0);
    drawShip(t);drawIsland(t);drawHouse(t);foreground(t);
    if(state.boosted){
      ctx.globalAlpha=.5;ctx.beginPath();ctx.ellipse(350,278,248,77,0,0,TAU);ctx.strokeStyle='#ffd79a';ctx.lineWidth=1.4;ctx.setLineDash([3,8]);ctx.lineDashOffset=-t*12;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
      for(let i=0;i<7;i++){const p=((t*.35+i*.14)%1);star(222+i*42+Math.sin(i*4)*9,296-p*150,2.5,'#ffd99c'+Math.floor((1-p)*170).toString(16).padStart(2,'0'));}
    }
    ctx.restore();
    if(comet){
      const x=comet.x*w,y=comet.y*h,phase=clock-comet.start;
      glow(x,y,35,'rgba(255,223,151,.18)');
      const tail=ctx.createLinearGradient(x-58,y+17,x,y);tail.addColorStop(0,'#f9d2a000');tail.addColorStop(1,'#f9d2a090');
      line([[x-58,y+17],[x,y]],tail,3);star(x,y,9+Math.sin(phase*5)*1.3,'#ffe7aa');
      ctx.strokeStyle='#ffe9b15c';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,21+Math.sin(phase*4)*2,0,TAU);ctx.stroke();
    }
    particles.forEach(p=>{ctx.globalAlpha=Math.min(1,p.life*1.6);if(p.star)star(p.x,p.y,p.size,'#ffdfa1');else envelope(p.x,p.y,p.size,p.angle);});ctx.globalAlpha=1;
  }
  function burst(x=w*.5,y=h*.59) {
    for(let i=0;i<13;i++){const a=random()*TAU,s=20+random()*64;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,life:.55+random()*.55,size:2+random()*3,angle:a,star:true});}
  }
  function pointer(event) {
    const b=canvas.getBoundingClientRect(),x=event.clientX-b.left,y=event.clientY-b.top;
    if(comet&&Math.hypot(x-comet.x*w,y-comet.y*h)<34){comet=null;nextComet=clock+26;burst(x,y);options.onComet?.();}
    else {burst(x,y);options.onTap?.(event);}
  }
  canvas.addEventListener('pointerdown',pointer);
  function animate(now) {
    if(disposed)return;
    if(document.hidden){frame=0;return;}
    const dt=Math.min((now-last)/1000,.08);last=now;
    clock+=dt;
    if(clock>=nextComet&&!comet){comet={x:.3+random()*.42,y:.16+random()*.18,start:clock};nextComet=clock+34;}
    if(comet&&clock-comet.start>9){comet=null;nextComet=clock+24;}
    particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=28*dt;});
    draw(state.reducedMotion?0:clock);
    frame=requestAnimationFrame(animate);
  }
  function visibility() {
    cancelAnimationFrame(frame);frame=0;
    if(!disposed&&!document.hidden){last=performance.now();frame=requestAnimationFrame(animate);}
  }
  document.addEventListener('visibilitychange',visibility);
  if(!document.hidden)frame=requestAnimationFrame(animate);
  return {
    setState(next={}) { state={...state,...next}; },
    burst,
    destroy() {disposed=true;cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('pointerdown',pointer);particles=[];}
  };
}
