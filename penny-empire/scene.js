/* Original comic street and cast for 한푼제국. Canvas art is drawn locally. */
const INK = '#302d36';
const CAST = {
  paper: { color: '#eeb358', skin: '#f5c394', hair: '#644b3e', kind: 'paper' },
  philosopher: { color: '#51afa4', skin: '#e6b382', hair: '#34323d', kind: 'philosopher', female: true },
  pigeon: { color: '#748fb0', skin: '#a5b4ca', hair: '#65758b', kind: 'pigeon' },
  rapper: { color: '#a47acb', skin: '#bc815d', hair: '#382f39', kind: 'rapper' },
  programmer: { color: '#75ae71', skin: '#eed0b1', hair: '#303744', kind: 'programmer', female: true },
  knight: { color: '#b3a69b', skin: '#e6b17f', hair: '#a96542', kind: 'knight', female: true },
  chef: { color: '#f2d69e', skin: '#e6a56d', hair: '#55413a', kind: 'chef' },
  wizard: { color: '#9d7bb9', skin: '#f1ccac', hair: '#d8d5cb', kind: 'wizard' },
  broker: { color: '#c5a16d', skin: '#c98d58', hair: '#9f6b48', kind: 'broker' },
  astronaut: { color: '#d8e5df', skin: '#bc865e', hair: '#6c4937', kind: 'astronaut', female: true },
  dragon: { color: '#84ad67', skin: '#86b16f', hair: '#d4dca0', kind: 'dragon' },
  alien: { color: '#dfa2b4', skin: '#d6a6bf', hair: '#af748f', kind: 'alien' },
};

/** Small original vector portraits, also used by the worker cards. */
export function portraitSvg(id) {
  const c = CAST[id] || CAST.paper;
  const base = `fill="${c.skin}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`;
  let head = `<path d="M15 35c0-14 34-14 34 0v8c0 14-34 14-34 0Z" ${base}/><path d="M17 31c0-15 31-15 31 0l-8-5-6 5-8-6Z" fill="${c.hair}" stroke="${INK}" stroke-width="2"/>`;
  let accessory = '';
  let face = `<ellipse cx="23" cy="36" rx="5" ry="6" fill="#fff8e1" stroke="${INK}" stroke-width="1.8"/><circle cx="24" cy="37" r="2" fill="${INK}"/><circle cx="41" cy="38" r="2.8" fill="${INK}"/><path d="m31 36 8 8-9 1m-6 6 15-2" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M31 49v4h5v-5" fill="#fff6d5" stroke="${INK}" stroke-width="1"/>`;
  if (id === 'boss') { head = `<path d="M13 31c0-18 35-18 37 0l1 14-9 12-20-3-10-12Z" fill="#e7b27f" stroke="${INK}" stroke-width="2.2"/><path d="m15 34-5-12 9-3-1-8 10 4 5-11 6 11 11-4-1 11 7 2-6 13-9-9-8 4-8-5Z" fill="#4d4037" stroke="${INK}" stroke-width="2.1"/><path d="m14 41 7 14 10 4 13-6 7-13-10 5-8-5-7 5-6-5Z" fill="#72513e" stroke="${INK}" stroke-width="1.7"/>`;face = `<ellipse cx="23" cy="35" rx="5" ry="6" fill="#fff5d8" stroke="${INK}" stroke-width="1.8"/><circle cx="24" cy="36" r="2" fill="${INK}"/><circle cx="41" cy="37" r="2.8" fill="${INK}"/><path d="m19 28 10-2m8 3 9 4m-13 1 12 11-14 1m-6 6 16-3" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><rect x="31" y="50" width="5" height="5" fill="#fff5d8" stroke="${INK}" stroke-width="1"/>`; }
  if (id === 'paper') accessory = `<path d="m11 22 9-12 22 2 9 13-18-5Z" fill="#e5bd81" stroke="${INK}" stroke-width="2.2"/><path d="m23 15 12 1m-7 4 15 1" stroke="#aa865b" stroke-width="1.5"/>`;
  if (id === 'philosopher') { accessory = `<path d="M13 25h40l-4 9H17Z" fill="#e4564b" stroke="${INK}" stroke-width="2"/><path d="m23 24 3-8m9 7 1-9m7 9 3-6" stroke="#f1cc78" stroke-width="2.4"/><path d="M27 18q-5-4 0-9m9 8q-5-5 1-9" fill="none" stroke="#b8beb8" stroke-width="1.5"/>`;face = `<path d="m22 39 6-1m10 0 6 1m-17 7h9" stroke="${INK}" fill="none" stroke-width="2" stroke-linecap="round"/>`; }
  if (id === 'pigeon') { head = `<path d="M17 37c-3-18 31-24 32-4 6 4 1 17-9 19-13 4-25-4-23-15Z" ${base}/><path d="m34 41 20-4-14 11Z" fill="#efb75a" stroke="${INK}" stroke-width="2"/>`;face = `<circle cx="32" cy="33" r="4" fill="#fff9df" stroke="${INK}" stroke-width="1.6"/><circle cx="33" cy="33" r="1.7" fill="${INK}"/><path d="m27 25 12 2" stroke="${INK}" stroke-width="2.5"/>`; }
  if (id === 'rapper') accessory = `<path d="M12 38V27c0-20 40-20 40 0v11" fill="none" stroke="${INK}" stroke-width="5"/><path d="M13 30v15m38-15v15" stroke="#cfacdf" stroke-width="8" stroke-linecap="round"/><path d="m19 15 25-3 8 12-39 3Z" fill="#a779c4" stroke="${INK}" stroke-width="2"/>`;
  if (id === 'programmer') accessory = `<path d="M17 34h13v10H17Zm18 0h13v10H35Zm-5 3h5" fill="#c6e8de" fill-opacity=".2" stroke="${INK}" stroke-width="2.2"/><path d="m21 37 5 4m13-4 5 4" stroke="white" stroke-width="2"/>`;
  if (id === 'knight') { accessory = `<path d="M13 35V24c0-24 38-24 38 0v13l-13-6-5 6-7-6Z" fill="#b4b9b8" stroke="${INK}" stroke-width="2.2"/><path d="M33 9v22m-12-8h23" stroke="#768381" stroke-width="2"/><path d="m15 19 9-4m17 12 7-3" stroke="#be7e57" stroke-width="4"/>`; }
  if (id === 'chef') accessory = `<path d="M15 28v-9c-12-3-4-17 6-12 2-12 19-10 21 0 11-4 19 10 8 14v7Z" fill="#fff8df" stroke="${INK}" stroke-width="2.2"/><path d="M16 22h32m-23-7v7m15-6v6" stroke="#cbc3ab" fill="none" stroke-width="1.5"/>`;
  if (id === 'wizard') accessory = `<path d="m32 2 20 29H10Z" fill="#8e6bb2" stroke="${INK}" stroke-width="2.2"/><path d="m16 24 30-1 8 7H9Z" fill="#c3a3ce" stroke="${INK}" stroke-width="2"/><path d="m31 11 1 4 4 1-4 1-1 4-1-4-4-1 4-1" fill="#f2cf79"/><path d="m17 43 6 15 10-5 9 5 7-15-9 7-8-3-7 3Z" fill="#e5dfd0" stroke="${INK}" stroke-width="2"/>`;
  if (id === 'broker') { head = `<circle cx="17" cy="27" r="9" ${base}/><circle cx="47" cy="27" r="9" ${base}/><ellipse cx="32" cy="39" rx="21" ry="18" ${base}/><ellipse cx="32" cy="45" rx="13" ry="9" fill="#f0d7aa"/>`;face = `<circle cx="23" cy="37" r="2" fill="${INK}"/><circle cx="41" cy="37" r="2" fill="${INK}"/><path d="m29 43 3 3 3-3" stroke="${INK}" fill="none" stroke-width="2"/><rect x="30" y="48" width="5" height="5" fill="#fff4d7" stroke="${INK}" stroke-width="1"/>`;accessory = `<path d="m31 32 14-2 3 10-13 2Z" fill="none" stroke="${INK}" stroke-width="2"/>`; }
  if (id === 'astronaut') accessory = `<circle cx="32" cy="34" r="26" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="32" cy="34" r="25" fill="none" stroke="#e1e8d9" stroke-width="5"/><path d="m15 23 7-7" stroke="white" stroke-width="3.5" stroke-linecap="round"/>`;
  if (id === 'dragon') { head = `<path d="m15 30-2-16 13 9 15-2 11-8-1 20c12 11 1 25-18 25-23 0-28-17-18-28Z" ${base}/><path d="m19 25 2-12 8 12m10-2 7-12 1 16" fill="#e6d98b" stroke="${INK}" stroke-width="2"/>`;face = `<path d="m21 35 7 2m13-2-6 2" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/><ellipse cx="32" cy="45" rx="14" ry="7" fill="#adc28a"/><path d="M27 43h1m9 0h1m-10 7h9" stroke="${INK}" stroke-width="2"/>`; }
  if (id === 'alien') { head = `<path d="M13 32c-7-27 45-27 38 0-4 23-15 25-19 25S17 53 13 32Z" ${base}/><path d="M24 14 20 5m20 10 4-10" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="20" cy="5" r="3" fill="#f0ce7f" stroke="${INK}"/><circle cx="44" cy="5" r="3" fill="#f0ce7f" stroke="${INK}"/>`;face = `<ellipse cx="23" cy="33" rx="6" ry="8" fill="${INK}" transform="rotate(-24 23 33)"/><ellipse cx="41" cy="33" rx="6" ry="8" fill="${INK}" transform="rotate(24 41 33)"/><path d="m28 48 8-1" fill="none" stroke="${INK}" stroke-width="2"/>`; }
  let backHair='';
  if(c.female){
    const femaleHeads={
      philosopher:`<path d="m16 23-8 7 3 31 11-8 6 5 5-6 11 8 10-4-3-31-13-11Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.4"/>`,
      programmer:`<path d="M10 44V26c2-20 43-20 45 0l-2 23-13 5-4-17-12 15Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.4"/>`,
      knight:`<path d="m44 28 11 4-4 11 5 5-6 8 4 7-12-2 2-10-4-8Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.1"/>`,
      astronaut:`<path d="M12 34C2 23 13 10 23 14c6-11 19-8 22 0 14-1 18 14 9 23l-8 19-28-1Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.4"/>`
    };
    backHair=femaleHeads[id];
    head=`<path d="M15 30c1-14 32-14 34 1l1 14-11 11-15-2-11-12Z" ${base}/>`;
    if(id==='philosopher')head+=`<path d="m14 31 2-11 10-5 17 4 8 14-17-7-8 8-3-9Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.1"/><path d="m21 54 9 9 15-8-8 1-4-5Z" fill="#d38c59" stroke="${INK}" stroke-width="1.7"/>`;
    if(id==='programmer')head+=`<path d="m12 35 1-16 18-8 21 12 1 14-11-9-18 1-7 12Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.3"/><path d="m37 20 10 4" stroke="#d6bd50" stroke-width="3"/>`;
    if(id==='knight')head+=`<path d="m15 30 3-13 27-1 5 15-8-5-10 6-7-8Z" fill="${c.hair}" stroke="${INK}" stroke-width="2.1"/>`;
    if(id==='astronaut')head+=`<path d="m14 33-3-9 7-8 6 3 9-5 10 4 8 9-3 8-10-8-7 4-8-7Z" fill="${c.hair}" stroke="${INK}" stroke-width="2"/>`;
    face=id==='philosopher'?`<path d="m20 36 9 3m8-1 8-4m-13 4 6 8-9-1m-6 7 16-3" fill="none" stroke="${INK}" stroke-width="2.2"/>`:id==='programmer'?`<circle cx="23" cy="38" r="2.1" fill="${INK}"/><circle cx="40" cy="39" r="3" fill="${INK}"/><path d="m30 40 6 7-7 1m-5 5 16-2" fill="none" stroke="${INK}" stroke-width="1.9"/>`:id==='knight'?`<ellipse cx="23" cy="37" rx="6" ry="4" fill="#fff4d8" stroke="${INK}" stroke-width="1.8"/><circle cx="24" cy="37" r="2" fill="${INK}"/><path d="m36 36 8-2m-12 5 6 7-8-1m-7 7 17-1m-23-17 13-5" fill="none" stroke="${INK}" stroke-width="2.1"/><path d="M31 50v4h5v-4" fill="#fff2cf" stroke="${INK}"/>`:`<ellipse cx="23" cy="38" rx="4" ry="6" fill="#fff5d8" stroke="${INK}" stroke-width="1.7"/><circle cx="24" cy="39" r="2" fill="${INK}"/><path d="m36 38 8 2m-13 1 7 7-9 1m-4 5 15-3" fill="none" stroke="${INK}" stroke-width="2"/><path d="m20 46 1 0m23 0 1 0" stroke="#875842" stroke-width="2"/>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect x="1" y="1" width="62" height="62" rx="12" fill="${c.color}33"/><path d="M8 64c0-18 48-18 48 0" fill="${c.color}" stroke="${INK}" stroke-width="2.2"/><path d="m25 56 7 7 8-8" fill="#fff5d8" stroke="${INK}" stroke-width="1.5"/>${backHair}${head}${face}${accessory}</svg>`;
  return svg.replace(/stroke-width="([\d.]+)"/g,(_,n)=>`stroke-width="${Math.max(1.5,Number(n)*1.18).toFixed(2)}"`);
}

export function createScene(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { setState() {}, burst() {}, celebrateHire() {}, playEffect() {}, destroy() {} };
  let width = 700, height = 420, worldWidth = 700, dpr = 1;
  let disposed = false, frame = 0, clock = 0, previous = performance.now(), tappedAt = -10;
  let state = { district: 0, workers: {}, powerLevel: 0, wealth: 0, boosted: false, fever: false, combo: 0, relics: [], effects: {}, reducedMotion: !!options.reducedMotion };
  let particles = [], hits = [], bonus = null, nextBonus = 26, flights = [], criticalUntil = 0, bowlUntil = 0;
  let lastHire = null, initialized = false;
  const hires = new Map(), actorPositions = new Map(), emissionTimes = new Map(), effectTimes = new Map();
  let randomSeed = 571029;
  const random = () => { randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0; return randomSeed / 4294967296; };
  const stars = Array.from({ length: 60 }, () => ({ x: random(), y: random() * .52, size: .8 + random() * 1.1 }));
  const workers = Object.keys(CAST);
  const TAU = Math.PI * 2;
  const color = (fill, stroke = INK, sw = 2.2) => { ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = sw*(stroke===INK?1.18:1); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
  function path(points, fill, stroke = INK, sw = 2.2, close = true) { color(fill, stroke, sw); ctx.beginPath(); points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); if(close)ctx.closePath(); if(fill)ctx.fill(); if(stroke)ctx.stroke(); }
  function line(points, stroke = INK, sw = 2.2) { path(points,null,stroke,sw,false); }
  function ellipse(x,y,rx,ry,fill,stroke = INK,sw = 2.2) { color(fill,stroke,sw);ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);if(fill)ctx.fill();if(stroke)ctx.stroke(); }
  function circle(x,y,r,fill,stroke = INK,sw = 2.2) { ellipse(x,y,r,r,fill,stroke,sw); }
  function rect(x,y,w,h,r,fill,stroke = INK,sw = 2.2) { color(fill,stroke,sw);ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill)ctx.fill();if(stroke)ctx.stroke(); }
  function text(value,x,y,size=15,fill=INK,align='center',weight=800) { ctx.fillStyle=fill;ctx.font=`${weight} ${size}px "Malgun Gothic",system-ui,sans-serif`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(value,x,y); }
  function coin(x,y,r=6,rotation=0) { ctx.save();ctx.translate(x,y);ctx.scale(.6+Math.abs(Math.cos(rotation))*.4,1);circle(0,0,r,'#ffd86b','#aa7131',1.5);line([[0,-r*.5],[0,r*.5]],'#b87a29',1.5);ctx.restore(); }
  function cloud(x,y,s=1) { ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#fff9e4';ctx.beginPath();ctx.ellipse(0,0,33,10,0,0,TAU);ctx.ellipse(-15,-8,19,14,0,0,TAU);ctx.ellipse(9,-14,21,18,0,0,TAU);ctx.fill();ctx.restore(); }
  function tilePattern(x,y,w,h,fill) { rect(x,y,w,h,0,fill,'#aaaea2',1);for(let yy=y+14;yy<y+h;yy+=17)line([[x,yy],[x+w,yy]],'#afafa1',.6);for(let xx=x;xx<x+w;xx+=30)line([[xx,y],[xx,y+h]],'#b4b3a7',.5); }
  function drawWindow(x,y,w,h,lit=false) { rect(x,y,w,h,2,lit?'#f5dc88':'#6a9d9e','#52646a',1.6);line([[x+w*.5,y],[x+w*.5,y+h]],'#c6d5be',1.2);line([[x,y+h*.48],[x+w,y+h*.48]],'#c6d5be',1.2);line([[x+3,y+3],[x+w*.4,y+3]],'#d8ead9',1.3); }
  function hangingSign(label,x,y,w,fill,size=15) { line([[x+12,y-14],[x+12,y]],INK,2);line([[x+w-12,y-14],[x+w-12,y]],INK,2);rect(x,y,w,30,4,fill,INK,2.5);text(label,x+w/2,y+15,size); }

  function background() {
    const district=Number(state.district)||0,W=worldWidth;
    const sky=ctx.createLinearGradient(0,0,0,350);
    if(district===3){sky.addColorStop(0,'#20223d');sky.addColorStop(1,'#4d5074');}
    else if(district===2){sky.addColorStop(0,'#9bc6d3');sky.addColorStop(1,'#e8dec1');}
    else{sky.addColorStop(0,'#9ed8d3');sky.addColorStop(1,'#e6e8c8');}
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,420);
    if(district===3){
      for(const s of stars)circle(s.x*W,s.y*420,s.size,'#eae8cb',null);
      circle(W*.78,70,31,'#71adad','#d1dfba',2);path([[W*.76,44],[W*.79,57],[W*.75,68],[W*.81,79],[W*.77,92]],null,'#d0cf9d',7,false);
      circle(W*.13,54,15,'#ede1a8',null);
    }else{
      circle(W*.81,56,29,'#f3d67d',null);
      cloud(((clock*4+W*.22)%(W+140))-70,70,.95);cloud(((clock*2.6+W*.8)%(W+140))-70,105,.68);
    }
    const buildingColors=district===2?['#8faeae','#70979d','#b5c1b0']:['#a5b9af','#b9c8b4','#a8c2b7'];
    for(let i=0;i<9;i++){
      const x=i*(W/8)-15,y=110+Math.sin(i*3.5)*23+(district===2?-40:0),w=W/8+7,h=180-y;
      rect(x,y,w,h,0,buildingColors[i%3],null);
      if(district===2){for(let xx=x+8;xx<x+w-4;xx+=13)for(let yy=y+10;yy<184;yy+=18)rect(xx,yy,6,9,0,'#cce0cc',null);}
      else {rect(x+7,y-7,w*.6,8,0,buildingColors[(i+1)%3],null);for(let xx=x+10;xx<x+w-10;xx+=22)rect(xx,y+18,10,17,0,'#d2d9bf',null);}
    }
    if(district!==3){
      line([[-10,123],[W*.2,141],[W*.51,133],[W+10,116]],'#596964',1.6);
      line([[-10,130],[W*.26,147],[W*.61,143],[W+10,126]],'#64736c',1);
      ctx.save();ctx.translate(W*.64,136);ctx.rotate(-.1);pigeon(0,0,.34,false);ctx.restore();
    }
    if(district===3)moonBuildings();else streetBuildings(district);
    if(district===3){
      path([[0,276],[W*.25,265],[W*.43,280],[W*.67,267],[W,273],[W,420],[0,420]],'#b5b0bf','#747084',2);
      for(let i=0;i<12;i++){const x=(i*81+31)%W,y=298+(i*37)%108;ellipse(x,y,12+i%5*3,3+i%3,'#9a96aa','#a4a0b3',1.4);}
    }else{
      rect(0,272,W,78,0,'#b4b7a9',null);tilePattern(0,276,W,29,'#d9d4b7');
      rect(0,303,W,11,0,'#f0e8c9','#a8a894',1);line([[0,314],[W,314]],'#7a847d',2);
      rect(0,315,W,105,0,'#a1a99c',null);
      for(let x=-40;x<W+40;x+=78)path([[x,376],[x+40,376],[x+30,387],[x-10,387]],'#e0d9b4',null);
      for(let i=0;i<6;i++)line([[i*127+23,331],[i*127+37,332],[i*127+30,337]],'#828e83',1.3);
      rect(W-107,307,68,7,1,'#b6b6a1','#6b7b75',1);for(let i=0;i<9;i++)line([[W-103+i*7,308],[W-108+i*7,313]],'#687b78',1);
    }
  }

  function streetBuildings(district) {
    const W=worldWidth,cx=W/2;
    const shopW=Math.max(145,W*.27);
    rect(-12,133,shopW+12,140,3,'#d3b890',INK,2.2);
    tilePattern(-12,178,shopW+12,95,'#dac4a0');
    rect(-12,142,shopW+15,42,2,'#f6f0d2',INK,2.5);
    rect(-12,145,shopW+15,8,0,'#568d74',null);
    text(district===2?'한푼 BANK':'외상불가',shopW/2-3,166,Math.min(17,shopW/8),'#3f6c60');
    rect(16,194,50,76,1,'#527b76',INK,2);rect(21,200,39,52,0,'#a8cfbc',null);
    line([[42,198],[42,268]],'#dde1c0',2);circle(55,237,2,'#e9c473',null);
    rect(77,195,shopW-85,56,0,'#e5e6c8','#6c7b69',2);
    for(let i=0;i<3;i++){const x=82+i*18;if(x<shopW-8){rect(x,222,12,22,1,['#df7e5f','#83b294','#d2b972'][i],INK,1);rect(x+1,215,10,8,0,'#f6edcf',INK,1);}}
    if(shopW>160){rect(78,256,64,13,1,'#f3db8c',INK,1);text('OPEN',110,263,9);}
    const rx=W-shopW;
    rect(rx,135,shopW+18,138,3,district===1?'#d88260':'#c6c7a6',INK,2.2);
    drawWindow(rx+15,147,38,33);drawWindow(rx+64,147,38,33,true);
    rect(rx-7,183,shopW+30,30,3,'#e5b149',INK,2.4);
    text(district===2?'무일푼 은행':'라면 연구소',rx+shopW*.5,198,15);
    for(let x=rx-6;x<W+20;x+=27)rect(x,184,13,28,0,'#f1d271',null);
    line([[rx-7,213],[W+20,213]],INK,2.3);
    rect(rx+11,214,shopW-23,59,0,'#8d6e50',INK,2);
    rect(rx+15,216,shopW-31,37,0,'#b3bc8c',null);
    for(let i=0;i<4;i++)cup(rx+30+i*24,248,.55);
    line([[rx+6,260],[W,260]],'#533e32',4);
    if(district===1){
      line([[cx-105,143],[cx+103,145]],INK,1.7);
      for(let i=0;i<9;i++){const x=cx-100+i*25;path([[x,144],[x+19,144],[x+9,165]],['#e77c61','#f1ca62','#5eafa3'][i%3],INK,1.2);}
      rect(W-134,265,116,12,2,'#d7855c',INK,2);line([[W-125,278],[W-125,298]],INK,4);line([[W-31,278],[W-31,298]],INK,4);
    }
    if(district===2){
      rect(cx-51,131,101,117,1,'#b3cbd0',INK,2);rect(cx-39,143,76,83,0,'#739ca4',INK,1.5);
      for(let xx=cx-34;xx<cx+32;xx+=17)line([[xx,143],[xx,225]],'#bfd8d6',1);for(let yy=154;yy<225;yy+=19)line([[cx-39,yy],[cx+37,yy]],'#c6dcce',1);
      text('한푼타워',cx,238,12,'#3c5961');
    }else{
      rect(cx-70,163,140,110,0,'#bfbaa0',null);line([[cx-70,164],[cx+70,164]],'#747d70',2);
      for(let i=0;i<3;i++)drawWindow(cx-58+i*43,181,30,36,i===1);
      line([[cx-57,173],[cx-23,173]],'#6e796b',1);line([[cx+32,232],[cx+45,247],[cx+37,257]],'#9a9c88',2);
    }
    tree(W*.06,287,.79);
    if(W>530)tree(W*.91,285,.66);
    // A public notice with an appropriately ambitious message.
    rect(W-48,231,35,58,2,'#ebd7b0',INK,1.8);text('구인',W-30.5,245,12);text('₩',W-30.5,268,20,'#a37b38');
    if(W>570){
      line([[W*.77,165],[W*.77,300]],'#5b7470',5);rect(W*.77-22,161,45,22,4,'#cfe1c7',INK,2);text('버스',W*.77,172,11);rect(W*.77-5,193,10,24,1,'#d6d8bd',INK,1);
    }
  }
  function moonBuildings() {
    const W=worldWidth,cx=W/2;
    ctx.save();ctx.translate(W*.12,243);path([[-37,24],[-31,-49],[0,-87],[31,-49],[37,24]],'#e4e5d7',INK,2.5);path([[-31,-49],[0,-87],[31,-49]],'#dc7668',INK,2.5);circle(0,-35,17,'#78adb7',INK,3);circle(0,-35,11,'#bce4d9',null);path([[-31,-5],[-53,28],[-30,23]],'#e4aa65',INK,2.5);path([[31,-5],[53,28],[30,23]],'#e4aa65',INK,2.5);text('월세호',0,6,10);ctx.restore();
    rect(W-140,180,160,89,17,'#d3d6cf',INK,2.6);ellipse(W-62,180,80,18,'#e4e4d6',INK,2.2);rect(W-125,201,31,26,7,'#7faeb0',INK,2);rect(W-81,201,31,26,7,'#7faeb0',INK,2);hangingSign('대출은 지구에서',W-139,234,137,'#e6c773',12);
    line([[cx+100,110],[cx+100,280]],'#d8d5bc',4);path([[cx+103,112],[cx+153,121],[cx+103,143]],'#db7d73',INK,2);text('₩',cx+120,127,16,'#f7e6bb');
  }
  function tree(x,y,s=1) { ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(3,6,31,7,'#7c948266',null);rect(-5,-68,12,71,3,'#8d7651',INK,2);path([[-2,-38],[-16,-57],[-11,-62],[3,-48]],'#8d7651',INK,1.5);circle(-22,-75,26,'#80af82',INK,2.3);circle(20,-76,28,'#90bd83',INK,2.3);circle(-1,-98,32,'#a1c38c',INK,2.3);circle(-14,-107,12,'#bbd49c',null);ctx.restore(); }
  function cup(x,y,s=1) { ctx.save();ctx.translate(x,y);ctx.scale(s,s);path([[-11,-18],[11,-18],[8,0],[-8,0]],'#ece5c6',INK,1.7);rect(-13,-21,26,5,2,'#d4684b',INK,1.7);line([[-7,-10],[7,-10]],'#d4684b',4);ctx.restore(); }

  function headquarters() {
    const cx=worldWidth/2,wealth=Math.max(0,Number(state.wealth)||0),power=Number(state.powerLevel)||0;
    const tier=Math.min(4,Math.max(Math.floor(Math.log10(Math.max(1,wealth)))-2,Math.floor(power/14)));
    if(tier===0){
      path([[cx-94,328],[cx+60,324],[cx+91,358],[cx-84,365]],'#b68c5d',INK,2.5);line([[cx-42,329],[cx-29,362]],'#896843',1);line([[cx+31,326],[cx+43,359]],'#896843',1);line([[cx-73,335],[cx-58,334]],'#d4b180',4);
      rect(cx-66,306,73,28,3,'#d6b281',INK,2);text('임시 본사',cx-29,320,12);path([[cx-58,308],[cx-46,308],[cx-46,332],[cx-58,332]],'#ead6ac88',null);
    }else if(tier===1){
      line([[cx-87,192],[cx-87,330]],'#7b6347',5);line([[cx+83,192],[cx+83,330]],'#7b6347',5);
      path([[cx-99,219],[cx-51,176],[cx+52,179],[cx+101,222]],'#76a298',INK,2.7);path([[cx-38,178],[cx+9,179],[cx+20,220],[cx-47,220]],'#e7bf72',INK,1.5);path([[cx-99,220],[cx+100,221],[cx+97,236],[cx-95,236]],'#5b857d',INK,2.5);hangingSign('한푼상회',cx-88,232,176,'#e8c27c',16);
      rect(cx-94,329,185,31,4,'#c2a16d',INK,2.6);
    }else if(tier===2){
      rect(cx-98,196,194,137,5,'#bc9265',INK,2.8);for(let y=210;y<330;y+=22)line([[cx-96,y],[cx+94,y]],'#937247',1.5);
      path([[cx-113,200],[cx-82,169],[cx+77,169],[cx+111,201]],'#718f80',INK,2.8);hangingSign('한푼상회',cx-88,189,174,'#edce86',17);rect(cx-78,237,154,79,4,'#5a7068',INK,2.6);rect(cx-85,312,170,23,2,'#d0ac70',INK,2.5);
    }else if(tier===3){
      rect(cx-111,176,222,163,5,'#a5b4af',INK,3);rect(cx-100,183,200,42,3,'#4d7073',INK,2.7);text('한 푼 그 룹',cx,203,23,'#f0db9b');rect(cx-91,235,182,89,4,'#769795',INK,2.5);for(let x=cx-67;x<cx+80;x+=37)line([[x,238],[x,320]],'#c6d9bd',2);rect(cx-115,322,230,20,3,'#d1bc87',INK,2.6);
    }else{
      path([[cx-123,192],[cx-101,144],[cx+100,144],[cx+124,192]],'#e7bb53',INK,3);rect(cx-119,188,238,151,4,'#e6ca7e',INK,3);rect(cx-100,203,200,41,4,'#3c655b',INK,2.7);text('한 푼 제 국',cx,223,26,'#ffe4a1');rect(cx-91,254,182,77,3,'#69958e',INK,2.5);for(const x of [cx-106,cx+91]){rect(x,241,15,99,1,'#f2d98d',INK,2);rect(x-4,235,23,9,2,'#e9ba57',INK,2);}
      path([[cx-27,144],[cx-32,122],[cx-12,131],[cx,111],[cx+13,131],[cx+32,122],[cx+26,144]],'#f4cf6e',INK,2.4);circle(cx,135,5,'#dc755f',INK,1.5);
    }
  }

  function femaleHair(kind,back=false) {
    const hair=CAST[kind].hair;
    if(back){
      if(kind==='philosopher')path([[-26,-125],[-38,-109],[-37,-69],[-28,-54],[-18,-67],[-8,-59],[3,-65],[20,-54],[37,-65],[33,-114],[12,-131]],hair,INK,2.6);
      if(kind==='programmer')path([[-30,-119],[-36,-98],[-31,-63],[-20,-70],[-14,-58],[27,-66],[35,-98],[25,-121]],hair,INK,2.8);
      if(kind==='knight'){path([[25,-106],[38,-99],[31,-87],[40,-81],[32,-70],[38,-61],[24,-54],[27,-69],[20,-78],[28,-90]],hair,INK,2.4);line([[27,-88],[34,-83],[27,-77],[33,-71],[28,-64]],'#d59658',2.2);}
      if(kind==='astronaut'){for(const [x,y,r]of[[-26,-112,13],[-13,-123,13],[3,-124,12],[20,-117,14],[29,-101,12],[27,-80,12],[-28,-83,13],[-23,-67,10]])circle(x,y,r,hair,INK,2.3);}
      return;
    }
    if(kind==='philosopher')path([[-29,-101],[-26,-122],[-12,-132],[13,-126],[29,-106],[14,-112],[2,-105],[-5,-119],[-15,-109],[-18,-97]],hair,INK,2.7);
    if(kind==='programmer'){path([[-30,-104],[-27,-126],[-7,-134],[17,-126],[29,-104],[11,-116],[-14,-113],[-22,-94]],hair,INK,2.8);line([[14,-120],[25,-116]],'#dfbb4f',4);}
    if(kind==='knight')path([[-27,-105],[-20,-126],[21,-123],[30,-105],[13,-112],[3,-105],[-6,-118],[-19,-108]],hair,INK,2.6);
    if(kind==='astronaut'){path([[-27,-103],[-29,-116],[-16,-126],[-5,-120],[5,-128],[23,-120],[31,-104],[17,-112],[7,-108],[-2,-117],[-13,-107]],hair,INK,2.5);circle(-16,-120,7,hair,INK,1.4);circle(10,-123,6,hair,INK,1.4);}
  }

  function person(x,y,s=1,kind='paper',seed=0,main=false) {
    const c=CAST[kind]||CAST.paper;
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const tempo=state.fever?1.65:1,freq=kind==='rapper'?6.5:2.05+(seed%7)*.47;
    const working=state.reducedMotion?0:Math.sin(clock*freq*tempo+seed*1.83);
    const bob=state.reducedMotion?0:kind==='astronaut'?-Math.abs(working)*8:kind==='rapper'?-Math.abs(working)*(state.fever?8:4):working*(state.fever?4.8:1.6);
    ellipse(0,1,main?39:27,7,'#45534b35',null);
    ctx.translate(0,bob);if(!main)ctx.rotate(working*(kind==='rapper'?.055:.018));
    if(kind==='pigeon'){pigeon(0,0,1,true);ctx.restore();return;}
    if(kind==='broker'){hamster(0,0);ctx.restore();return;}
    if(kind==='dragon'){dragon(0,0);ctx.restore();return;}
    const shirt=main?(state.powerLevel>=30?'#d4ae59':state.powerLevel>=12?'#5d7f83':'#a5b4a1'):c.color;
    // Feet, trousers, hands, and a deliberately overconfident posture.
    line([[-13,-27],[-16,-8],[-24,-5]],'#554d48',8);line([[11,-26],[15,-8],[24,-6]],'#554d48',8);
    rect(-31,-9,23,8,4,'#786a50',INK,2);rect(8,-9,23,8,4,'#786a50',INK,2);
    path([[-20,-67],[19,-67],[29,-29],[6,-20],[-28,-28]],shirt,INK,2.6);
    const armLift=main?Math.max(0,1-(clock-tappedAt)*3.4)*33:kind==='rapper'?Math.max(0,working)*17:kind==='knight'?Math.max(0,working)*10:Math.max(0,working)*5;
    const leftLift=main?armLift*.7:kind==='paper'?Math.max(0,working)*9:0;
    path([[-17,-60],[-31,-39-leftLift],[-41,-47-leftLift]],c.skin,INK,2.2);circle(-40,-48-leftLift,7,c.skin,INK,2);
    path([[19,-59],[30,-40-armLift],[42,-45-armLift],[38,-53-armLift],[29,-51-armLift]],c.skin,INK,2.2);circle(41,-49-armLift,7,c.skin,INK,2);
    if(main){
      path([[-11,-64],[0,-53],[9,-65]],'#e3d8b9',INK,1.4);path([[-2,-53],[4,-53],[8,-31],[2,-24],[-3,-32]],'#cb745b',INK,1.6);
      rect(-20,-39,11,8,1,'#d9c3a0',INK,1.1);line([[-19,-35],[-10,-35]],'#987c59',1);line([[18,-48],[21,-42]],'#657e71',1.5);
    }else if(kind==='programmer'){rect(-21,-49,43,28,3,'#4c6571',INK,2);path([[-8,-37],[-13,-33],[-8,-29],[5,-37],[10,-33],[5,-29]],null,'#a7d6b3',1.8,false);}
    else if(kind==='philosopher'){cup(-39,-41,.74);}
    else if(kind==='rapper'){line([[-13,-61],[0,-43],[15,-61]],'#f4d16c',3);circle(0,-42,5,'#f4d16c',INK,1.3);}
    else if(kind==='knight'){line([[35,-42],[38,-88]],'#a6ada6',5);path([[32,-87],[38,-108],[44,-87]],'#c7cec1',INK,1.7);line([[28,-78],[47,-78]],'#8f6b46',4);}
    else if(kind==='chef'){path([[-17,-64],[18,-64],[22,-25],[-22,-25]],'#f4ead2',INK,1.8);for(let yy=-56;yy<-28;yy+=12)circle(0,yy,2,'#6d6660',null);}
    else if(kind==='wizard'){line([[35,-40],[38,-111]],'#806744',5);circle(38,-110,8,'#edc97d',INK,1.6);}
    else if(kind==='astronaut'){rect(-20,-63,40,40,7,'#e9e8d4',INK,2);rect(-12,-54,24,18,2,'#9ab6b0',INK,1.4);circle(6,-46,3,'#d77d64',null);}
    if(c.female&&kind==='philosopher'){path([[-21,-66],[-9,-59],[7,-66],[25,-59],[9,-48],[-16,-48]],'#d19265',INK,2.1);path([[-11,-48],[-10,-27],[-21,-32],[-19,-50]],'#d19265',INK,1.6);}
    if(c.female&&kind==='programmer'){path([[-20,-65],[-7,-55],[10,-64],[20,-55],[10,-45],[-10,-46]],'#d5d8b7',INK,1.9);line([[-6,-50],[-6,-39]],'#477c56',2);line([[8,-51],[8,-40]],'#477c56',2);}
    if(c.female&&kind==='knight'){path([[-22,-63],[-9,-52],[11,-63],[24,-48],[17,-27],[-17,-26],[-27,-45]],'#a8b1a7',INK,2.8);path([[-5,-55],[4,-55],[6,-33],[-7,-33]],'#c3c8b7',INK,1.7);rect(-32,-63,18,16,3,'#a5aaa1',INK,2.5);rect(15,-62,19,17,3,'#a5aaa1',INK,2.5);}
    if(kind==='alien'){
      path([[-25,-98],[-12,-121],[14,-121],[27,-98],[14,-66],[0,-62],[-14,-66]],c.skin,INK,2.7);
      ellipse(-10,-91,6,10,INK,null);ellipse(10,-91,6,10,INK,null);line([[-5,-75],[5,-76]],INK,2);
      line([[-12,-117],[-18,-132]],INK,2);circle(-19,-134,4,'#e9c46d',INK,1.6);line([[13,-117],[18,-132]],INK,2);circle(19,-134,4,'#e9c46d',INK,1.6);
    }else{
      const skin=main?'#e7b27f':c.skin;
      if(c.female)femaleHair(kind,true);
      circle(-28,-88,8,skin,INK,2.4);circle(27,-85,6,skin,INK,2.2);
      path([[-27,-112],[-19,-125],[16,-124],[28,-109],[29,-83],[17,-65],[-9,-62],[-29,-77]],skin,INK,3);
      if(main){
        path([[-26,-101],[-32,-115],[-22,-118],[-24,-131],[-11,-126],[-5,-137],[4,-127],[17,-132],[17,-122],[29,-120],[26,-100],[15,-109],[8,-104],[-2,-112],[-14,-105]],'#4d4037',INK,2.4);
        path([[-25,-89],[-20,-73],[-9,-62],[0,-67],[10,-63],[24,-78],[27,-92],[15,-85],[8,-91],[0,-86],[-11,-91],[-17,-84]],'#72513e',INK,1.8);
        ellipse(-11,-83,5,2,'#b67957',null);ellipse(14,-83,5,2,'#b67957',null);
        if(state.powerLevel>=25){path([[-25,-122],[-30,-143],[-14,-135],[-1,-151],[11,-135],[28,-144],[25,-121]],'#f3cc62',INK,2.5);circle(0,-133,4,'#dc7560',INK,1.2);}
        else if(state.powerLevel>=8){path([[-29,-121],[-17,-139],[15,-137],[27,-121]],'#d29262',INK,2.3);rect(-30,-122,65,8,3,'#d9a375',INK,2);text('CEO',0,-130,9,INK);}
      }else if(c.female){femaleHair(kind,false);}else{
        path([[-26,-103],[-28,-118],[-14,-129],[5,-125],[20,-129],[28,-111],[23,-103],[15,-113],[7,-109],[0,-115],[-13,-107]],c.hair,INK,2.2);
      }
      const blink=!state.reducedMotion&&Math.sin(clock*.7+seed)>.994;
      if(kind==='philosopher'){line([[-20,-100],[-5,-94]],INK,2.7);circle(12,-98,3.3,INK,null);line([[5,-106],[18,-110]],INK,2.8);}
      else if(blink){line([[-16,-97],[-8,-97]],INK,2.2);line([[8,-97],[16,-97]],INK,2.2);}
      else if(main&&(clock<criticalUntil||state.fever)){text('✦',-11,-97,15,'#f4c44d');text('✦',12,-94,12,'#efae3f');}
      else if(kind==='knight'){ellipse(-12,-98,7,5,'#fff0cf',INK,1.9);circle(-10,-98,2.7,INK,null);line([[5,-97],[19,-101]],INK,2.8);}
      else if(kind==='astronaut'){ellipse(-12,-98,5,8,'#f6e9d0',INK,1.9);circle(-10,-96,2.8,INK,null);line([[5,-96],[18,-92]],INK,3);line([[-20,-109],[-7,-112]],INK,2.7);}
      else{ellipse(-12,-99,6,8,'#fff1d6',INK,1.9);circle(-10,-97,2.8,INK,null);circle(12,-95,3.2,INK,null);}
      path([[-1,-99],[13,-84],[-1,-82]],skin,INK,2.1,false);
      if(main){
        const happy=clock-tappedAt<.5;
        if(happy||state.fever){ellipse(1,-75,12,8,'#f5ead1',INK,1.8);rect(-2,-80,5,7,0,'#615040',null);line([[-8,-72],[9,-72]],'#d5b795',1);}
        else line([[-6,-78],[2,-75],[9,-79]],'#2d2b31',1.8);
        line([[-18,-104],[-7,-106]],'#4d4037',2.1);line([[7,-106],[18,-103]],'#4d4037',2.1);
      }else {line([[-8,-74],[10,-77]],INK,2);if(kind==='knight'||kind==='paper'){rect(0,-76,6,6,0,'#fff0ce',INK,1.2);}if(kind==='astronaut'){circle(-17,-85,1.6,'#81523e',null);circle(18,-82,1.6,'#81523e',null);}}
      // Each worker gets a silhouette readable at phone scale.
      if(kind==='paper'){
        path([[-32,-120],[-19,-145],[16,-142],[30,-122],[1,-129]],'#cfaa78',INK,2.4);line([[-12,-139],[9,-136]],'#9b7f57',1.5);
        rect(-48,-24,18,23,2,'#c9ad7e',INK,1.8);line([[-46,-15],[-32,-15]],'#9b7f57',1.2);
      }
      if(kind==='philosopher'){cup(0,-127,1.15);line([[-8,-155],[-5,-164]],'#b9c5ad',1.6);line([[6,-156],[10,-167]],'#b9c5ad',1.6);}
      if(kind==='rapper'){line([[-31,-96],[-31,-115],[-17,-135],[15,-135],[31,-115],[31,-96]],'#473c54',6);rect(-35,-109,10,25,4,'#b393d1',INK,1.8);rect(25,-109,10,25,4,'#b393d1',INK,1.8);}
      if(kind==='programmer'){rect(-25,-108,22,20,3,'#c2ded033',INK,2.6);rect(4,-105,22,18,3,'#c2ded033',INK,2.6);line([[-3,-101],[4,-100]],INK,2.4);line([[-19,-103],[-13,-95]],'#edf5d9',2.5);line([[10,-101],[16,-94]],'#edf5d9',2.5);}
      if(kind==='knight'){path([[-30,-103],[-29,-121],[-15,-139],[16,-139],[30,-122],[30,-104],[10,-112],[0,-102],[-12,-112]],'#aab4b0',INK,2.5);line([[0,-137],[0,-110]],'#71817c',2);line([[-20,-123],[-9,-127]],'#b67653',4);}
      if(kind==='chef'){path([[-29,-119],[-28,-137],[-39,-141],[-33,-158],[-19,-156],[-16,-167],[1,-170],[17,-162],[30,-163],[39,-151],[31,-137],[29,-119]],'#f8f0db',INK,2.4);line([[-27,-130],[28,-130]],'#d0c8ac',2);}
      if(kind==='wizard'){path([[-32,-117],[0,-165],[31,-117]],'#8d6aaf',INK,2.4);rect(-37,-121,75,9,4,'#b997ca',INK,2.2);path([[0,-147],[3,-139],[10,-138],[4,-133],[5,-125],[0,-129],[-6,-125],[-5,-133],[-11,-138],[-3,-139]],'#f0cd75',INK,1);path([[-25,-85],[-18,-61],[0,-49],[18,-61],[25,-85],[10,-76],[0,-80],[-10,-76]],'#dfdcca',INK,1.8);}
      if(kind==='astronaut'){circle(0,-94,41,'#b5d9d52b',INK,7);circle(0,-94,40,null,'#e8ead6',4.5);line([[-28,-109],[-20,-120]],'#f8f4dc',4);}
    }
    ctx.restore();
  }

  function pigeon(x,y,s=1,suit=true) { ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(0,0,26,6,'#47554f33',null);line([[-9,-11],[-11,-2],[-18,-2]],'#ca8e48',3);line([[9,-11],[10,-1],[17,-1]],'#ca8e48',3);ellipse(0,-35,25,31,suit?'#596f87':'#a6b6b9',INK,2.5);path([[0,-61],[-9,-44],[0,-31],[10,-45]],'#e7e7d4',INK,1.5);path([[-2,-43],[3,-43],[6,-28],[1,-22],[-4,-29]],'#d18a6a',INK,1.4);ellipse(-1,-73,22,25,'#a4b5bd',INK,2.5);path([[7,-72],[32,-66],[9,-60]],'#e7b159',INK,2);circle(5,-79,5.5,'#fff6d7',INK,1.5);circle(6,-79,2,INK,null);line([[-4,-88],[12,-86]],INK,3);path([[-23,-48],[-32,-25],[-14,-33]],'#8098a4',INK,2);rect(19,-30,28,22,3,'#9a7654',INK,2);rect(27,-36,12,7,2,null,INK,2);rect(30,-21,5,5,1,'#e4c581',INK,1);line([[-8,-97],[0,-102],[5,-97]],INK,2.5);ctx.restore(); }
  function hamster(x,y) { ctx.save();ctx.translate(x,y);line([[-13,-20],[-17,-2]],INK,8);line([[13,-20],[17,-2]],INK,8);path([[-24,-64],[24,-64],[29,-20],[-28,-20]],'#927b65',INK,2.5);path([[-12,-62],[0,-44],[13,-62]],'#f2e5c8',INK,1.5);path([[0,-48],[5,-28],[-3,-23],[-7,-29],[-4,-48]],'#b46c59',INK,1.5);circle(-24,-111,14,'#c48a59',INK,2.5);circle(24,-111,14,'#c48a59',INK,2.5);ellipse(0,-87,34,31,'#c48a59',INK,2.6);ellipse(0,-77,22,15,'#e8cca0',null);circle(-13,-93,3,INK,null);circle(13,-93,3,INK,null);path([[-5,-83],[0,-79],[5,-83]],'#6c4d3d',INK,1.5);rect(-3,-73,7,8,1,'#fff2cc',INK,1);rect(4,-103,22,18,3,null,INK,2);rect(-49,-42,26,19,2,'#e8d6a8',INK,1.8);text('계약',-36,-32,8);ctx.restore(); }
  function dragon(x,y) { ctx.save();ctx.translate(x,y);path([[20,-32],[43,-21],[51,-44],[38,-39],[33,-57]],'#7ea565',INK,2.5);line([[-13,-22],[-17,-3],[-27,-3]],INK,7);line([[12,-22],[18,-3],[28,-3]],INK,7);ellipse(0,-44,28,32,'#87af6e',INK,2.5);ellipse(0,-41,15,24,'#c0ca8e',INK,1.7);path([[-2,-67],[4,-66],[6,-45],[0,-38],[-5,-46]],'#c67b62',INK,1.7);path([[-29,-98],[-31,-128],[-11,-111],[14,-112],[31,-130],[30,-96],[35,-81],[17,-65],[-20,-68],[-36,-82]],'#87af6e',INK,2.6);path([[-25,-112],[-22,-134],[-10,-114]],'#e7d287',INK,1.8);path([[15,-114],[24,-135],[26,-110]],'#e7d287',INK,1.8);line([[-20,-98],[-10,-94]],INK,3);line([[20,-98],[10,-94]],INK,3);ellipse(0,-80,25,12,'#b6c38a',INK,1.7);circle(-10,-83,2,INK,null);circle(10,-83,2,INK,null);line([[-11,-74],[10,-74]],INK,1.8);rect(-48,-43,29,20,2,'#e7dba9',INK,1.8);for(let yy=-39;yy<-24;yy+=5)line([[-44,yy],[-24,yy]],'#a09a7a',1);ctx.restore(); }

  function workerProp(id,x,y,s,seed) {
    const t=state.reducedMotion?0:clock,work=Math.sin(t*4+seed);
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    if(id==='paper'){
      rect(-42,-5,81,7,2,'#786a4b',INK,2);circle(-30,5,6,'#777d6d',INK,1.8);circle(29,5,6,'#777d6d',INK,1.8);
      for(let j=0;j<3;j++){const xx=-31+j*19,yy=-16-j%2*15-work*(j===2?3:0);rect(xx,yy,27,17,2,['#d0b37d','#bea474','#e3c78d'][j],INK,1.6);line([[xx+9,yy+1],[xx+9,yy+15]],'#927447',1);}
    }
    if(id==='philosopher'){
      for(let j=0;j<3;j++){const wave=Math.sin(t*3+j)*4;line([[-45+j*8,-62],[-48+j*8+wave,-70],[-44+j*8,-80]],'#f6e9c7cc',2);}
      if(work>.4){path([[-34,-53],[-21,-82]],null,'#ae8051',2,false);path([[-29,-54],[-17,-82]],null,'#ae8051',2,false);}
    }
    if(id==='pigeon'){
      const flap=Math.sin(t*6+seed)*8;path([[-22,-49],[-40,-34-flap],[-25,-22]],'#7b95a1',INK,2);rect(21,-30,28,22,3,'#9a7654',INK,2);rect(27,-36,12,7,2,null,INK,2);
      if(work>.4){rect(24,-39,17,11,1,'#d7dfae',INK,1.3);text('₩',32,-33,9,'#5b8053');}
    }
    if(id==='rapper'){
      line([[36,-50],[39,-65]],INK,3);circle(40,-69,7,'#57505f',INK,1.5);
      for(let j=0;j<2;j++){ctx.globalAlpha=.65+work*.2;text('♪',-45+j*83,-95-((t*19+j*23)%45),18,'#9d62c0');ctx.globalAlpha=1;}
    }
    if(id==='programmer'){
      rect(-21,-48,43,27,3,'#405665',INK,2);path([[-8,-38],[-13,-34],[-8,-30],[5,-38],[10,-34],[5,-30]],null,'#a4e2bd',2,false);
      circle(-13,-24-work*2,4,'#e8c9a2',INK,1.2);circle(12,-24+work*2,4,'#e8c9a2',INK,1.2);line([[-27,-18],[27,-18]],'#7b8990',3);
      if(work>.5){line([[25,-46],[31,-52]],'#9ac994',1.6);line([[27,-39],[35,-39]],'#9ac994',1.6);}
    }
    if(id==='knight'){
      const tilt=work*.22;ctx.save();ctx.translate(38,-73);ctx.rotate(tilt);line([[0,12],[0,-24]],'#a6ada6',5);path([[-6,-24],[0,-46],[6,-24]],'#d5dbcc',INK,1.6);line([[-10,-15],[10,-15]],'#98794b',4);ctx.restore();
      if(work>.6)line([[45,-100],[52,-108]],'#e5dbb1',2);
    }
    if(id==='chef'){
      line([[22,-35],[57,-35]],'#6b6a55',5);ellipse(57,-34,14,4,'#626c61',INK,1.7);
      const lift=Math.max(0,work)*15;path([[47,-40-lift],[57,-59-lift],[68,-40-lift]],'#fff5db',INK,1.8);path([[53,-41-lift],[57,-48-lift],[61,-41-lift]],'#38685c',INK,1);
    }
    if(id==='wizard'){
      const orb=6+Math.sin(t*6)*1.5;circle(38,-112,orb+6,'#e6d27b22',null);circle(38,-112,orb,'#f4d77d',INK,1.6);
      for(let j=0;j<3;j++){const a=t*2+j*2.1;text('✦',38+Math.cos(a)*18,-112+Math.sin(a)*16,9,'#d9b955');}
    }
    if(id==='broker'){
      const z=(t*.6+seed*.2)%1;ctx.globalAlpha=Math.sin(z*Math.PI);ctx.save();ctx.translate(39+z*8,-57-z*36);ctx.rotate(z*.6);rect(-9,-10,18,22,1,'#eee3b8',INK,1.4);line([[-5,-5],[5,-5]],'#9ba179',1);line([[-5,0],[5,0]],'#9ba179',1);ctx.restore();ctx.globalAlpha=1;
    }
    if(id==='astronaut'){
      circle(-31,-75,9,'#829791',INK,1.5);line([[-35,-78],[-31,-73],[-27,-77]],'#dbe1c9',1.2);
      const a=t*.8+seed;circle(Math.cos(a)*39,-107+Math.sin(a)*16,4,'#b4b9a0',INK,1);circle(18,-48,2,work>0?'#d4a354':'#c77c69',null);
    }
    if(id==='dragon'&&work>.24){
      const length=15+(work-.24)*30;
      path([[27,-82],[39,-89],[34+length,-85],[39+length,-92],[33+length,-76],[45,-72]],'#eb9a46',INK,1.3);
      path([[30,-81],[44,-84],[31+length,-81],[43,-77]],'#f7d66d',null);
      if(work>.7){rect(54,-55,15,18,1,'#c9b78a',INK,1.2);path([[54,-54],[59,-61],[61,-53],[65,-58],[69,-51]],'#e8a246',null);}
    }
    if(id==='alien'){
      const a=t*1.8+seed;ellipse(0,-143,31,7,'#8d75935c',null);ellipse(0,-143,23,4,'#e9cf78',INK,1.8);circle(Math.cos(a)*26,-143+Math.sin(a)*6,3,'#99c9b2',INK,1);rect(29,-42,21,25,2,'#b99b8e',INK,1.8);text('₩',39,-29,13,'#f2dda3');
    }
    ctx.restore();
  }

  function protagonist() {
    const cx=worldWidth/2;
    const tapAge=clock-tappedAt,tapJump=state.reducedMotion?0:Math.max(0,Math.sin(Math.min(1,tapAge/.32)*Math.PI));
    const tilt=state.reducedMotion?0:Math.sin(clock*1.5)*.012;
    ctx.save();ctx.translate(cx,357-tapJump*15);ctx.rotate(tilt-tapJump*.035);ctx.scale(1-tapJump*.09,1+tapJump*.13);
    const scale=worldWidth<400?1.03:worldWidth<540?1.02:1.04;
    person(0,0,scale,'paper',1,true);
    if(Number(state.district)===3){circle(0,-98*scale,45*scale,'#b0dad418','#d3e1d0',4);line([[-29,-117],[-20,-129]],'#f5f5dc',3);}
    ctx.restore();
    // Broad pot is intentionally too big for its current takings.
    ellipse(cx+49,366,34,8,'#5263583b',null);
    ctx.save();ctx.translate(cx+50,349);ctx.rotate(clock<bowlUntil&&!state.reducedMotion?Math.sin(clock*31)*.07:0);ctx.translate(-cx-50,-343);
    path([[cx+18,343],[cx+82,343],[cx+74,365],[cx+29,365]],'#839fa3',INK,2.6);ellipse(cx+50,343,32,8,'#b2c4b8',INK,2.5);ellipse(cx+50,343,25,4,'#647d7e',null);line([[cx+32,354],[cx+46,358]],'#bed1bf',2);
    const wealth=Number(state.wealth)||0;
    const coins=Math.min(9,Math.floor(Math.log10(Math.max(1,wealth)))*2);
    for(let i=0;i<coins;i++)coin(cx+35+(i*13)%31,342-Math.floor(i/3)*2,3.4,i);
    ctx.restore();
    // A tiny pigeon is always nearby; the suited executive arrives on hire.
    if(!state.workers.pigeon)pigeon(Math.min(worldWidth-28,cx+140),365,.37,false);
    cat(worldWidth*.13,391,.43);
  }
  function cat(x,y,s) { ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(0,1,30,5,'#606d553b',null);path([[15,-15],[28,-31],[37,-21],[29,-7],[12,-4]],'#c09b68',INK,3);ellipse(0,-13,25,14,'#d2ac77',INK,2.5);path([[-23,-18],[-27,-44],[-13,-34],[6,-34],[18,-45],[21,-19]],'#d2ac77',INK,2.5);line([[-15,-24],[-8,-24]],INK,2);line([[6,-24],[13,-24]],INK,2);path([[-5,-17],[0,-14],[4,-18]],'#b57d62',INK,1.5);line([[-30,-19],[-16,-17]],INK,1.4);line([[16,-18],[28,-21]],INK,1.4);ctx.restore(); }

  function companions() {
    const active=workers.filter(id=>Number(state.workers[id])>0),W=worldWidth,cx=W/2;
    hits=[];actorPositions.clear();
    const desktop=W>=580,available=desktop?12:W<380?4:6;
    const start=active.length>available?Math.floor(clock/11)*2%active.length:0;
    const visible=Array.from({length:Math.min(active.length,available)},(_,i)=>active[(start+i)%active.length]);
    if(lastHire&&clock-lastHire.at<5&&active.includes(lastHire.id)&&!visible.includes(lastHire.id))visible[visible.length-1]=lastHire.id;
    const positions=desktop?
      [[-109,357,.61],[110,356,.61],[-190,353,.59],[192,359,.59],[-270,356,.57],[270,353,.57],[-107,283,.44],[109,281,.44],[-190,281,.43],[193,282,.43],[-268,280,.42],[269,282,.42]]:
      [[-94,354,.58],[105,353,.58],[-159,353,.54],[164,359,.54],[-94,282,.43],[102,283,.43]];
    const actors=visible.map((id,i)=>{const [xx,y,s]=positions[i];return{id,x:cx+xx*(W<400?.78:1),y,s,seed:workers.indexOf(id)+2};});
    for(const id of active){const index=workers.indexOf(id);actorPositions.set(id,{x:index%2?W-12:12,y:295+(index%3)*12,s:.3,visible:false});}
    actors.sort((a,b)=>a.y-b.y).forEach(actor=>{
      const {id,s,seed}=actor,hire=hires.get(id),age=hire?clock-hire:-1;
      const entering=age>=0&&age<.65&&!state.reducedMotion,offset=entering?(1-age/.65)**2*(actor.x<cx?-60:60):0;
      const jump=entering?Math.sin(age/.65*Math.PI)*13:0,x=actor.x+offset,y=actor.y-jump;
      actorPositions.set(id,{x,y,s,visible:true});
      if(age>=0&&age<1.1){ctx.save();ctx.globalAlpha=(1-age/1.1)*.55;circle(x,y-63*s,61*s+age*20,'#ffe485',null);ctx.restore();}
      person(x,y,s,id,seed);workerProp(id,x,y,s,seed);
      hits.push({id,x,y:y-72*s,r:66*s+6});
      if(Number(state.workers[id])>=10){ctx.save();ctx.translate(x+20*s,y-162*s);ctx.rotate(state.reducedMotion?0:Math.sin(clock+seed)*.15);text('★',0,0,11,'#f2bd49');ctx.restore();}
      if(age>=0&&age<1.1){for(let j=0;j<4;j++){const a=j*TAU/4+age*1.5;ctx.globalAlpha=1-age/1.1;text('✦',x+Math.cos(a)*(24+age*20),y-55*s+Math.sin(a)*(24+age*20),12,'#d6a038');ctx.globalAlpha=1;}}
    });
  }

  function pedestrians() {
    if(Number(state.district)===3)return;
    const W=worldWidth;
    for(let i=0;i<3;i++){
      const travel=((clock*(i===1?-19:15)+i*W*.46)%(W+160)+W+160)%(W+160)-80;
      const direction=i===1?-1:1;
      const y=292+i%2*9,bob=state.reducedMotion?0:Math.abs(Math.sin(clock*5+i))*2;
      ctx.save();ctx.translate(travel,y-bob);ctx.scale(direction*.43,.43);
      line([[-8,-17],[-14+Math.sin(clock*5+i)*6,-2]],'#5c655d',6);line([[8,-17],[14-Math.sin(clock*5+i)*6,-2]],'#5c655d',6);
      path([[-18,-54],[17,-54],[23,-17],[-22,-17]],['#d5806b','#6a8ca0','#a9af73'][i],INK,2.7);circle(0,-70,19,['#e8bd92','#bb8d6e','#e3c59d'][i],INK,2.3);
      path([[-19,-72],[-18,-84],[-5,-94],[12,-87],[20,-76],[3,-80]],['#67564b','#4b4949','#b5b2a0'][i],INK,2.2);circle(9,-71,2,INK,null);line([[9,-62],[15,-63]],INK,1.5);
      path([[17,-49],[29,-34],[36,-37]],null,INK,5,false);rect(24,-32,22,25,2,['#e4c66f','#b8c7b0','#e5a473'][i],INK,2);
      ctx.restore();
      const donorKey='donor-'+i;
      if(Math.abs(travel-W/2)<35&&Object.values(state.workers).some(v=>Number(v)>0)&&clock-(emissionTimes.get(donorKey)??-10)>6){launchCoin(travel+12,y-29,true);emissionTimes.set(donorKey,clock);}
    }
    // An irresponsibly small delivery scooter.
    if(clock%31>21&&clock%31<29){const x=(clock%31-21)/8*(W+180)-90;ctx.save();ctx.translate(x,309);circle(-16,0,8,'#5d6865',INK,2);circle(24,0,8,'#5d6865',INK,2);path([[-20,-8],[12,-8],[22,-30],[28,-30],[31,-8],[-18,-8]],'#d5a75d',INK,2.5);line([[6,-12],[0,-28],[9,-39]],INK,5);circle(6,-48,10,'#cbd5b7',INK,2);rect(-36,-29,29,21,3,'#b9c6a5',INK,2);text('빚',-22,-18,10);ctx.restore();}
  }

  function launchCoin(x,y,large=false) {
    if(state.reducedMotion)return;
    flights.push({fromX:x,fromY:y,toX:worldWidth/2+50,toY:349,born:clock,duration:.55+random()*.22,height:32+random()*38,r:large?6:3.8+random()*1.4});
    if(flights.length>100)flights.splice(0,flights.length-100);
  }
  function floatingMoney() {
    for(const id of workers){
      const level=Number(state.workers[id])||0;if(!level)continue;
      const actor=actorPositions.get(id);if(!actor)continue;
      const period=Math.max(.65,2.35-Math.log2(level+1)*.18)/(state.boosted?1.8:1);
      const last=emissionTimes.get(id)??(-workers.indexOf(id)*.16);
      if(clock-last>=period){launchCoin(actor.x+23*actor.s,actor.y-53*actor.s,level>=10);emissionTimes.set(id,clock);}
    }
    const next=[];
    for(const p of flights){const t=(clock-p.born)/p.duration;if(t>=1){bowlUntil=clock+.17;continue;}const x=p.fromX+(p.toX-p.fromX)*t,y=p.fromY+(p.toY-p.fromY)*t-Math.sin(t*Math.PI)*p.height;ctx.globalAlpha=Math.min(1,t*7+0.2,(1-t)*8);coin(x,y,p.r,clock*8);ctx.globalAlpha=1;next.push(p);}
    flights=next;
  }
  function bonusDraw() {
    if(!bonus)return;
    const x=worldWidth*(.13+bonus.progress*.74),y=79+Math.sin(clock*2)*5;
    bonus.x=x;bonus.y=y;
    line([[x,y+12],[x,y+47]],'#82694d',1.4);
    ellipse(x,y-7,20,26,'#efb77a',INK,2.5);path([[x-5,y+19],[x+5,y+19],[x,y+26]],'#d78368',INK,1.7);
    rect(x-17,y+43,34,29,7,'#e9c264',INK,2.4);path([[x-17,y+50],[x+17,y+50]],null,'#977447',1.4,false);text('₩',x,y+58,18);text('톡!',x+30,y+27,13,'#69513b');
  }

  function drawParticles(dt) {
    const next=[];
    for(const p of particles){p.life-=dt;if(p.life<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=190*dt;ctx.globalAlpha=Math.min(1,p.life*2.2);if(p.star){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.life*5);text('✦',0,0,p.r*2,p.color);ctx.restore();}else coin(p.x,p.y,p.r,p.life*8);ctx.globalAlpha=1;next.push(p);}
    particles=next;
  }
  function boostEffect() {
    if(!state.boosted)return;
    ctx.save();ctx.globalAlpha=.11+Math.sin(clock*4)*.025;const g=ctx.createRadialGradient(worldWidth/2,275,15,worldWidth/2,275,180);g.addColorStop(0,'#ffe380');g.addColorStop(1,'#ffe38000');ctx.fillStyle=g;ctx.fillRect(0,0,worldWidth,420);ctx.restore();
    for(let i=0;i<7;i++){const phase=(clock*.42+i*.17)%1,x=worldWidth/2+Math.sin(i*2.4)*86,y=315-phase*160;ctx.globalAlpha=Math.sin(phase*Math.PI)*.8;text('✦',x,y,10,'#dcb443');ctx.globalAlpha=1;}
  }

  function resize(){const bounds=canvas.getBoundingClientRect();width=Math.max(1,bounds.width);height=Math.max(1,bounds.height);dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);worldWidth=420*width/height;}
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;observer?.observe(canvas);window.addEventListener('resize',resize);resize();
  function render(now){if(disposed||document.hidden){frame=0;return}const dt=Math.min(.05,Math.max(0,(now-previous)/1000));previous=now;clock+=dt;
    ctx.setTransform(canvas.width/worldWidth,0,0,canvas.height/420,0,0);
    background();headquarters();pedestrians();companions();boostEffect();protagonist();floatingMoney();
    if(!bonus&&clock>=nextBonus){bonus={born:clock,progress:0};nextBonus=clock+39+random()*14;}if(bonus){bonus.progress=(clock-bonus.born)/13;if(bonus.progress>1)bonus=null;}
    bonusDraw();drawParticles(dt);frame=requestAnimationFrame(render);
  }
  function burst(config={}){const bounds=canvas.getBoundingClientRect();let x=worldWidth/2+50,y=340;if(Number.isFinite(config.x)){x=config.x;y=Number.isFinite(config.y)?config.y:y;if(config.client){x=(config.x-bounds.left)/bounds.width*worldWidth;y=(config.y-bounds.top)/bounds.height*420;}}tappedAt=clock;if(config.critical)criticalUntil=clock+.65;
    for(let i=0;i<(config.critical?6:3);i++)launchCoin(x+(random()-.5)*19,y+(random()-.5)*12,!!config.critical);
    const count=state.reducedMotion?0:config.critical?20:9;for(let i=0;i<count;i++)particles.push({x,y,vx:(random()-.5)*155,vy:-90-random()*130,r:3+random()*4,life:.55+random()*.6,star:i%4===0,color:config.critical?'#e87c5e':'#eed06c'});
  }
  function celebrateHire(id){
    if(!CAST[id])return;
    hires.set(id,clock);lastHire={id,at:clock};tappedAt=clock;criticalUntil=clock+.8;
    const actor=actorPositions.get(id);if(actor?.visible){for(let i=0;i<6;i++)launchCoin(actor.x+(random()-.5)*30,actor.y-60*actor.s,true);}
  }
  function pointer(event){const bounds=canvas.getBoundingClientRect(),x=(event.clientX-bounds.left)/bounds.width*worldWidth,y=(event.clientY-bounds.top)/bounds.height*420;
    if(bonus&&Math.abs(x-bonus.x)<35&&y>bonus.y-39&&y<bonus.y+80){bonus=null;burst({x,y,critical:true});options.onBonus?.();return;}
    for(const hit of hits){if(Math.hypot(x-hit.x,y-hit.y)<hit.r){tappedAt=clock;options.onWorker?.(hit.id);options.onTap?.(event);return;}}
    tappedAt=clock;options.onTap?.(event);
  }
  canvas.addEventListener('pointerdown',pointer);
  function visibility(){if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;}else if(!disposed&&!frame){previous=performance.now();frame=requestAnimationFrame(render);}}
  document.addEventListener('visibilitychange',visibility);frame=requestAnimationFrame(render);
  return {
    setState(next){if(next.workers){if(initialized){for(const id of workers)if(Number(next.workers[id])>Number(state.workers[id]||0))celebrateHire(id);}state={...state,...next,workers:{...next.workers}};}else state={...state,...next};initialized=true;},
    burst,
    celebrateHire,
    destroy(){disposed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('pointerdown',pointer);particles=[];flights=[];hires.clear();actorPositions.clear();emissionTimes.clear();},
  };
}
