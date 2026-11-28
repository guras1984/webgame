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

/** A crowded ink cartoon. The cast, rather than the scenery, fills the screen. */
export function createScene(canvas,options={}){
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)return{setState(){},burst(){},celebrateHire(){},playEffect(){},destroy(){}};
  if(canvas.dataset)canvas.dataset.renderer='2d';
  let W=410,H=420,dpr=1,frame=0,disposed=false,clock=0,last=performance.now(),tapAt=-10,criticalUntil=0,bowlHitUntil=0;
  let state={district:0,workers:{},powerLevel:1,wealth:0,combo:0,boosted:false,fever:false,relics:[],effects:{},reducedMotion:!!options.reducedMotion};
  const ids=Object.keys(CAST),hits=[],positions=new Map(),hireTimes=new Map(),emission=new Map(),effects=new Map();
  let particles=[],flights=[],rain=[],bonus=null,nextBonus=25,initialized=false;
  const TAU=Math.PI*2,BLACK='#29252a';
  const palette={paper:'#eeb256',philosopher:'#49a79a',pigeon:'#667f9c',rapper:'#a16bb9',programmer:'#84a95d',knight:'#a3a9a5',chef:'#eadab1',wizard:'#9b6bb4',broker:'#b79366',astronaut:'#e6e7cf',dragon:'#83a75c',alien:'#cea0b6'};
  function polygon(points,fill,stroke=BLACK,width=3.6){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineJoin='miter';ctx.miterLimit=3;ctx.stroke();}}
  function line(points,color=BLACK,width=3){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='square';ctx.lineJoin='miter';ctx.stroke();}
  function rect(x,y,w,h,fill,stroke=BLACK,width=3){polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,stroke,width);}
  function oval(x,y,rx,ry,fill,stroke=BLACK,width=3){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
  function circle(x,y,r,fill,stroke=BLACK,width=3){oval(x,y,r,r,fill,stroke,width);}
  function star(x,y,r,fill='#f8d451'){const p=[];for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.25:r;p.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr]);}polygon(p,fill,BLACK,1.4);}
  function coin(x,y,r=6,angle=0){ctx.save();ctx.translate(x,y);ctx.scale(.45+Math.abs(Math.cos(angle))*.55,1);oval(0,0,r,r,'#ffda57','#9b692f',1.7);line([[0,-r*.45],[0,r*.45]],'#9b692f',1.7);ctx.restore();}
  function label(t,x,y,size=14,color=BLACK){ctx.fillStyle=color;ctx.font=`900 ${size}px Gaegu,"Malgun Gothic",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y);}
  function activeEffect(id){const e=effects.get(id);return !!e&&clock-e.at<e.duration;}
  function pose(id,seed){
    if(state.reducedMotion)return{p:0,s:0,c:0,o:0,j:0,a:1};
    const frequency={boss:6.8,paper:5.4,philosopher:7.1,pigeon:9.7,rapper:8.3,programmer:10.4,knight:6.5,chef:7.7,wizard:4.9,broker:6.1,astronaut:3.5,dragon:5.8,alien:8.9}[id]||6;
    const p=clock*frequency*(state.fever?1.55:state.boosted?1.13:1)+seed*2.17,s=Math.sin(p),c=Math.cos(p),o=Math.sin(p*1.57+.5);
    return{p,s,c,o,j:Math.max(0,s),a:state.fever?1.38:1};
  }
  function ground(){
    const d=Number(state.district)||0,sky=['#c7d8bf','#e0cba2','#bbcdd0','#817a99'][d],wall=['#d9cfac','#dfc39c','#bfc6bb','#a99fb6'][d];
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    // Low-contrast hints of the street. The faces own the foreground.
    ctx.fillStyle=d===3?'#b4abc2':'#e5d8b5';ctx.fillRect(0,58,W,238);
    polygon([[-5,101],[W*.23,86],[W*.23,291],[-5,300]],wall,'#a4a38b',2);
    polygon([[W*.78,91],[W+5,109],[W+5,300],[W*.78,288]],wall,'#a4a38b',2);
    rect(W*.24,122,W*.52,152,d===3?'#aaa0b4':'#cec6a8','#b0ac93',2);
    for(let i=0;i<3;i++){rect(W*.28+i*W*.16,142,W*.11,35,d===2?'#90a7a7':'#b5c3a9','#a3ac98',2);}
    line([[0,63],[W*.3,79],[W*.7,76],[W,61]],d===3?'#69627a':'#8e9c85',2);
    if(d===3){circle(W*.8,47,22,'#e1d39e',null);for(let i=0;i<13;i++)star((i*73+13)%W,18+i%3*15,2,'#f2e6ba');}
    else{rect(0,102,W*.23,22,'#baac85','#aaa184',1.5);label('외상불가',W*.115,114,11,'#8c8068');rect(W*.78,99,W*.23,24,'#c7ad78','#aaa184',1.5);label('한푼상회',W*.895,112,11,'#8c8068');}
    polygon([[0,282],[W,278],[W,420],[0,420]],d===3?'#bcb1c4':'#b8b49c','#a4a38d',2);
    for(let i=0;i<8;i++)line([[i*W/7,287],[i*W/7-22,420]],'#a8aa92',1);
    for(const y of[318,364,414])line([[0,y],[W,y-5]],'#a8aa92',1);
    if(state.fever){ctx.globalAlpha=.13;ctx.fillStyle='#ffd155';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;}
    // Silhouettes run behind the crowd, carrying receipts and coins.
    if(!state.reducedMotion)for(let i=0;i<3;i++){
      const x=((clock*(i%2?-57:47)+i*W*.41)%(W+110)+W+110)%(W+110)-55,y=277+i%2*12;
      ctx.save();ctx.translate(x,y);ctx.scale(.34,.34);const p=pose('programmer',i);line([[-7,-25],[-15+p.s*13,0]],'#959d89',9);line([[7,-25],[15-p.s*13,0]],'#959d89',9);polygon([[-19,-66],[20,-65],[25,-22],[-23,-22]],'#a1ab94','#8e9986',3);polygon([[-18,-97],[14,-100],[22,-78],[6,-62],[-20,-73]],'#b4b69a','#8e9986',3);ctx.restore();
    }
  }
  function legs(p,id,skin){
    let left=p.s*.28,right=-p.s*.28,spread=17;
    if(id==='rapper'){left=p.c*.65;right=-p.c*.65;spread=24;}
    if(id==='astronaut'){left=.35+p.s*.4;right=-.35+p.c*.4;}
    if(id==='boss'){
      line([[-11,-28],[-35,-18],[-49,-3]],BLACK,14);line([[11,-28],[37,-19],[52,-3]],BLACK,14);
      line([[-11,-28],[-35,-18],[-49,-3]],'#76634d',8);line([[11,-28],[37,-19],[52,-3]],'#76634d',8);
      polygon([[-40,-24],[-31,-22],[-30,-12],[-42,-14]],skin,BLACK,2);polygon([[32,-25],[42,-21],[42,-12],[31,-15]],skin,BLACK,2);
      polygon([[-61,-8],[-40,-9],[-35,1],[-62,3]],'#8e7754');polygon([[40,-8],[61,-7],[64,3],[35,2]],'#8e7754');return;
    }
    for(const side of[-1,1]){const a=side<0?left:right;ctx.save();ctx.translate(side*13,-30);ctx.rotate(a);line([[0,0],[side*5,17],[side*spread,29]],BLACK,11);line([[0,0],[side*5,17],[side*spread,29]],id==='astronaut'?'#d6d8bf':'#635a4d',5);polygon([[side*spread-9,23],[side*spread+9,23],[side*spread+14,32],[side*spread-12,32]],id==='astronaut'?'#d6d8bf':'#756248',BLACK,2.7);ctx.restore();}
  }
  function hand(x,y,skin){polygon([[x-7,y-7],[x-9,y-14],[x-4,y-16],[x-1,y-8],[x+1,y-17],[x+5,y-16],[x+5,y-7],[x+9,y-10],[x+13,y-7],[x+8,y+6],[x-3,y+8],[x-10,y+1]],skin,BLACK,2.7);}
  function arm(side,angle,skin,shirt,prop){ctx.save();ctx.translate(side*21,-69);ctx.rotate(angle);line([[0,0],[side*7,25],[0,52]],BLACK,11);line([[0,0],[side*7,25],[0,52]],skin,5);line([[0,0],[side*3,10]],shirt,10);hand(0,53,skin);if(prop){ctx.save();ctx.translate(0,55);prop();ctx.restore();}ctx.restore();}
  function carton(){polygon([[-21,-17],[18,-22],[27,6],[-15,12]],'#c9a06e');line([[-5,-20],[3,10]],'#ead5a0',6);line([[-17,-6],[23,-10]],'#9e794f',1.5);}
  function noodleCup(){polygon([[-12,-15],[14,-15],[10,8],[-8,8]],'#e4d5ad');rect(-14,-19,30,6,'#c8654d',BLACK,2);line([[-5,-14],[-12,-36]],'#95733f',2);line([[2,-15],[-5,-37]],'#95733f',2);}
  function laptop(){polygon([[-26,-17],[25,-13],[22,11],[-25,7]],'#415c61');polygon([[-21,-12],[20,-9],[17,5],[-21,2]],'#84bc93',BLACK,1.8);polygon([[-25,7],[22,11],[32,21],[-30,16]],'#637a74');line([[-7,-8],[-13,-4],[-7,0]],'#e0eac6',2);line([[6,-7],[12,-3],[6,1]],'#e0eac6',2);}
  function sword(p){ctx.rotate(p.s*.5);polygon([[-4,5],[-5,-52],[0,-68],[6,-52],[5,5]],'#b9c1b3');rect(-13,-3,27,7,'#a27c4a',BLACK,2);rect(-4,5,9,18,'#9e7648',BLACK,2);}
  function pan(p){line([[0,0],[29,0]],'#474f45',6);oval(37,0,19,5,'#586253',BLACK,2);const h=Math.abs(p.s)*31;ctx.save();ctx.translate(37,-14-h);ctx.rotate(p.p);polygon([[-12,0],[0,-21],[14,0]],'#fff0d0',BLACK,2);rect(-4,-9,10,11,'#345a47',BLACK,1.5);ctx.restore();}
  function wand(p){line([[0,28],[0,-69]],'#896641',6);star(0,-74,12,'#f5d46b');for(let i=0;i<2;i++)star(Math.sin(p.p+i*3)*16,-74+Math.cos(p.p+i)*16,3,'#f5d46b');}
  function contract(){polygon([[-16,-25],[14,-22],[19,12],[-15,9]],'#efe0af');for(let i=0;i<3;i++)line([[-9,-15+i*7],[10,-13+i*7]],'#8b8b66',2);}
  function briefcase(){rect(-18,-12,37,28,'#a17c53');line([[-7,-12],[-7,-20],[7,-20],[7,-12]],BLACK,3);rect(-3,-3,8,7,'#e9c76d',BLACK,1.5);}
  function microphone(){line([[0,11],[0,-13]],'#4b4350',6);polygon([[-8,-15],[-7,-27],[6,-29],[11,-20],[7,-12]],'#716577',BLACK,2.7);}
  function hair(kind,back=false){
    const color=CAST[kind]?.hair||'#4a362e';
    if(back){
      if(kind==='philosopher')polygon([[-29,-30],[-40,-9],[-36,43],[-23,51],[-13,36],[0,43],[20,51],[37,39],[32,-24]],color);
      if(kind==='programmer')polygon([[-30,-25],[-38,4],[-30,40],[-19,36],[-9,47],[30,39],[36,-14],[20,-32]],color);
      if(kind==='knight')polygon([[21,-20],[38,-7],[31,5],[40,14],[31,23],[37,35],[23,46],[24,28],[16,17],[25,5]],color);
      if(kind==='astronaut')polygon([[-32,-17],[-38,-30],[-24,-36],[-17,-44],[-3,-38],[9,-43],[22,-34],[34,-35],[37,-20],[44,-6],[35,7],[37,26],[26,40],[-19,40],[-35,26],[-41,9]],color);
      return;
    }
    if(kind==='philosopher')polygon([[-32,-10],[-26,-33],[-10,-43],[15,-35],[32,-12],[14,-21],[2,-12],[-6,-28],[-16,-17],[-20,-4]],color);
    else if(kind==='programmer'){polygon([[-34,-4],[-27,-35],[-8,-43],[19,-34],[32,-8],[11,-23],[-13,-20],[-24,2]],color);line([[14,-29],[26,-24]],'#dab443',4);}
    else if(kind==='knight')polygon([[-29,-8],[-20,-33],[24,-30],[34,-7],[13,-17],[2,-7],[-8,-25],[-21,-12]],color);
    else if(kind==='astronaut')polygon([[-31,-5],[-31,-26],[-17,-37],[-5,-29],[5,-40],[24,-29],[35,-7],[16,-20],[7,-14],[-3,-28],[-15,-14]],color);
    else polygon([[-33,-9],[-37,-28],[-23,-26],[-26,-41],[-11,-35],[-3,-49],[7,-36],[22,-42],[22,-28],[36,-26],[32,-5],[19,-20],[8,-12],[-5,-24],[-20,-12]],color);
  }
  function humanHead(kind,p,main=false){
    const skin=main?'#e2a46f':CAST[kind].skin,female=!!CAST[kind].female;
    ctx.save();ctx.translate(0,-113);ctx.rotate((main?p.o*.13:kind==='philosopher'?p.s*.31:p.o*.22)*p.a);
    if(female)hair(kind,true);
    polygon([[-30,-18],[-20,-34],[16,-33],[32,-17],[33,8],[17,31],[-10,34],[-33,16]],skin,BLACK,4.2);
    polygon([[-33,-2],[-42,-8],[-42,8],[-31,13]],skin,BLACK,3);polygon([[31,0],[39,-4],[38,12],[31,13]],skin,BLACK,3);
    hair(kind,false);
    if(main){polygon([[-29,9],[-19,15],[-12,8],[0,15],[9,8],[21,16],[33,8],[28,26],[16,37],[4,31],[-7,38],[-24,30]],'#6a4835');line([[-24,20],[-18,28]],'#31282a',2);line([[17,22],[12,31]],'#31282a',2);}
    // The eyes and tooth are intentionally unequal, blunt and a little unhinged.
    if(kind==='philosopher'){line([[-22,-9],[-8,-3]],BLACK,4);oval(14,-7,5,7,'#fff3d5',BLACK,2.6);circle(15,-6,2.4,BLACK,null);line([[7,-19],[22,-24]],BLACK,4);}
    else if(kind==='knight'){polygon([[-22,-12],[-7,-14],[-4,-3],[-23,-2]],'#fff0cf',BLACK,2.6);circle(-12,-7,3,BLACK,null);line([[6,-7],[24,-13]],BLACK,4);}
    else if((main&&(clock<criticalUntil||state.fever))){star(-14,-9,9,'#ffd748');star(14,-4,7,'#ffd748');}
    else{oval(-14,-9,7,10,'#fff1d1',BLACK,2.7);circle(-12,-6,3.3,BLACK,null);oval(15,-4,5,6,'#fff1d1',BLACK,2.7);circle(16,-3,2.7,BLACK,null);}
    line([[-26,-23],[-7,-19]],BLACK,4);if(kind!=='philosopher')line([[6,-19],[24,-13]],BLACK,4);
    polygon([[-1,-8],[21,9],[0,13]],skin,BLACK,3);
    const wide=main?clock-tapAt<.4||state.fever:kind==='rapper'||p.j>.7;
    polygon([[-10,21],[14,18],[18,wide?33:27],[-6,wide?35:29]],wide?'#42302c':'#efdfb7',BLACK,3);
    rect(-1,21,8,wide?10:8,'#fff0cb',BLACK,1.8);
    line([[-23,5],[-17,9]],'#a56b4b',2);line([[21,13],[27,11]],'#a56b4b',2);
    if(main){line([[-17,14],[-12,17]],BLACK,1.5);line([[21,23],[17,27]],BLACK,1.5);}
    if(kind==='paper'){polygon([[-36,-27],[-21,-57],[20,-54],[37,-28],[1,-36]],'#c9a16d');line([[-14,-48],[10,-44]],'#8f7049',2.2);}
    if(kind==='philosopher'){polygon([[-27,-34],[29,-34],[23,-19],[-22,-20]],'#c35f4c');line([[-28,-35],[30,-35]],BLACK,4);for(let i=0;i<4;i++)line([[-18+i*12,-36],[-23+i*12,-48-i%2*5]],'#efd077',3);}
    if(kind==='programmer'){polygon([[-27,-16],[-3,-15],[-2,7],[-27,6]],'#c3debf33',BLACK,4);polygon([[5,-13],[29,-10],[27,9],[5,7]],'#c3debf33',BLACK,4);line([[-3,-10],[5,-9]],BLACK,3);}
    if(kind==='rapper'){polygon([[-31,-29],[-21,-48],[18,-52],[35,-29]],'#9f6eb7');rect(-37,-23,12,33,'#c29ad2');rect(27,-20,12,33,'#c29ad2');line([[-32,-22],[-34,-39],[-18,-54],[20,-54],[34,-39],[34,-20]],BLACK,6);}
    if(kind==='knight'){polygon([[-35,-12],[-32,-34],[-16,-53],[20,-52],[35,-30],[36,-10],[11,-22],[1,-9],[-13,-23]],'#a4b1a9');line([[0,-50],[0,-19]],'#707f76',4);line([[-25,-32],[-11,-39]],'#a46c46',5);}
    if(kind==='chef'){polygon([[-31,-29],[-32,-49],[-39,-54],[-31,-72],[-16,-66],[-12,-80],[5,-82],[19,-69],[34,-71],[40,-57],[32,-47],[32,-29]],'#efe7ca');line([[-30,-42],[30,-42]],'#c7c7ac',2);}
    if(kind==='wizard'){polygon([[-39,-29],[-3,-95],[20,-57],[37,-30]],'#8d65a5');polygon([[-43,-31],[40,-33],[44,-21],[-44,-22]],'#b08bc3');star(0,-56,9,'#edd075');polygon([[-29,12],[-19,40],[0,57],[18,38],[31,12],[14,20],[1,14],[-12,22]],'#dad7bd');}
    if(kind==='astronaut'){polygon([[-46,-21],[-30,-46],[22,-48],[46,-24],[48,16],[27,42],[-27,42],[-48,16]],'#b9d7cf22','#d7ddc6',7);polygon([[-46,-21],[-30,-46],[22,-48],[46,-24],[48,16],[27,42],[-27,42],[-48,16]],null,BLACK,3);line([[-32,-23],[-22,-35]],'#f1edd0',4);}
    ctx.restore();
  }
  function animalHead(kind,p){
    const skin=CAST[kind].skin;
    ctx.save();ctx.translate(0,-111);ctx.rotate(p.o*.25*p.a);
    if(kind==='pigeon'){
      polygon([[-27,-24],[-8,-39],[23,-27],[31,-3],[22,29],[-12,34],[-31,7]],skin);polygon([[5,0],[50,9],[8,23]],'#e9ab4c');oval(-8,-10,10,13,'#fff0c8');circle(-5,-8,4,BLACK,null);circle(20,-4,3,BLACK,null);line([[-21,-29],[0,-23]],BLACK,5);polygon([[-7,-36],[-15,-48],[0,-44],[8,-37]],'#647c90');
    }else if(kind==='broker'){
      polygon([[-28,-21],[-38,-41],[-20,-47],[-8,-30],[13,-33],[29,-49],[42,-32],[31,-15],[37,13],[21,34],[-18,33],[-37,13]],skin);polygon([[-33,3],[-16,-1],[0,8],[17,0],[35,7],[22,28],[-21,27]],'#e2bb83',BLACK,2.6);oval(-14,-11,6,8,'#fff0c8',BLACK,2);circle(-12,-10,3,BLACK,null);circle(17,-8,4,BLACK,null);polygon([[-6,5],[4,4],[8,11],[0,15]],'#6d4932',BLACK,2);rect(-7,20,9,12,'#fff1c9',BLACK,2);rect(3,20,8,14,'#fff1c9',BLACK,2);polygon([[5,-22],[28,-20],[30,0],[7,1]],null,BLACK,3);
    }else if(kind==='dragon'){
      polygon([[-27,-24],[-33,-53],[-10,-35],[12,-35],[33,-55],[29,-17],[36,1],[27,25],[-27,29],[-38,8]],skin);polygon([[-21,-34],[-18,-57],[-7,-34]],'#d9c884',BLACK,2);polygon([[13,-35],[26,-57],[26,-30]],'#d9c884',BLACK,2);polygon([[-36,3],[-20,-3],[26,-1],[41,16],[25,31],[-26,31]],'#b0bf7d');line([[-25,-15],[-8,-8]],BLACK,5);line([[8,-10],[25,-17]],BLACK,5);circle(-12,10,2.5,BLACK,null);circle(16,11,2.5,BLACK,null);line([[-16,23],[23,22]],BLACK,3);
      const sneeze=Math.max(0,Math.sin(p.p*.63))**5;if(sneeze>.4&&!state.reducedMotion){polygon([[33,15],[50,4],[63,12],[79,2],[71,18],[93,18],[77,34],[49,29]],'#e69142',BLACK,2);polygon([[37,18],[57,13],[71,23],[49,26]],'#f5d26a',null);}
    }else{
      polygon([[-31,-29],[-12,-43],[19,-38],[34,-18],[22,18],[4,37],[-15,24]],skin);polygon([[-25,-12],[-11,-17],[-5,7],[-18,8]],'#3d2c42');polygon([[7,-17],[23,-11],[16,10],[4,6]],'#3d2c42');line([[-13,-38],[-24,-61]],BLACK,3);line([[17,-36],[28,-59]],BLACK,3);star(-25,-63,5,'#e8c467');star(29,-62,5,'#e8c467');line([[-6,23],[10,22]],BLACK,3);
    }
    ctx.restore();
  }
  function actor(id,x,y,scale,seed,main=false){
    const p=pose(main?'boss':id,seed),skin=main?'#e2a46f':CAST[id].skin,shirt=main?'#96a175':palette[id];
    let jump=0,tilt=0,squash=0;
    if(!state.reducedMotion){jump=(id==='astronaut'?(p.s+1)*14:id==='wizard'?Math.abs(p.s)*27:id==='rapper'?Math.abs(p.s)*23:id==='pigeon'?Math.abs(p.s)*19:Math.abs(p.s)*11)*p.a;tilt=(main?p.s*.11:id==='programmer'?p.o*.16:p.s*.14)*p.a;squash=(id==='paper'?p.j*.11:p.s*.035)*p.a;}
    if(main)jump=state.reducedMotion?0:Math.max(0,Math.sin(Math.min(1,(clock-tapAt)/.3)*Math.PI))*20;
    const hire=hireTimes.get(id),age=hire===undefined?9:clock-hire,entry=age<.6&&!state.reducedMotion?(1-age/.6)*45:0;
    const stableHeadX=Math.sin(tilt)*113*scale*(1-squash);
    ctx.save();ctx.translate(x-stableHeadX+(x<W/2?-entry:entry),y-jump);ctx.rotate(tilt);ctx.scale(scale*(1+squash),scale*(1-squash));
    if(main){polygon([[-74,-2],[-62,-31],[64,-30],[77,0]],'#c8a46e');line([[-53,-18],[53,-18]],'#9f7e4e',2);}
    legs(p,main?'boss':id,skin);
    polygon([[-23,-75],[19,-75],[31,-30],[12,-23],[-29,-29]],shirt,BLACK,4.2);
    if(main){polygon([[-17,-75],[-2,-61],[11,-74],[18,-64],[3,-53],[-15,-60]],'#d4c8a1',BLACK,2);polygon([[-2,-61],[5,-61],[11,-34],[3,-24],[-5,-33]],'#b9644b',BLACK,2.3);rect(-24,-48,14,12,'#c7ab7b',BLACK,2);line([[15,-45],[24,-40]],'#526b4a',2);}
    else if(id==='philosopher'){polygon([[-22,-76],[-5,-65],[12,-77],[27,-66],[8,-54],[-20,-58]],'#c7865c');polygon([[-11,-56],[-10,-28],[-23,-35],[-19,-59]],'#c7865c',BLACK,2);}
    else if(id==='knight'){polygon([[-25,-74],[-11,-65],[10,-75],[28,-61],[20,-29],[-20,-29],[-31,-52]],'#aab2a7');line([[0,-64],[0,-32]],'#6c7971',4);}
    else if(id==='astronaut'){rect(-20,-69,41,39,'#dbe0c9');rect(-13,-59,26,14,'#97b6a6',BLACK,2);rect(5,-39,7,5,'#d9a153',BLACK,1);}
    else if(id==='chef'){polygon([[-17,-74],[18,-74],[22,-27],[-22,-28]],'#f1e5bf');for(let i=0;i<3;i++)rect(-2,-65+i*12,4,4,BLACK,null);}
    else if(id==='wizard'){polygon([[-24,-76],[22,-76],[39,-11],[-40,-13]],'#976bb2');}
    else if(['pigeon','broker','alien','dragon'].includes(id)){polygon([[-19,-73],[0,-58],[18,-74],[11,-50],[-11,-51]],'#e7dcb6',BLACK,2);polygon([[-3,-58],[4,-58],[10,-34],[1,-26],[-7,-36]],'#b86651',BLACK,2);}
    let la=-.45+p.s*.75*p.a,ra=.45+p.c*.75*p.a;
    if(main){la=-.35+p.c*.18;ra=1.35+p.s*1.0*p.a;}
    if(id==='rapper'){la=-1.2+p.s*1.4*p.a;ra=1.2+p.c*1.4*p.a;}
    if(id==='pigeon'){la=-1.3-p.s*1.2*p.a;ra=1.3+p.s*1.2*p.a;}
    if(id==='philosopher'){la=-1.0+p.s*1.0*p.a;ra=.9+p.o*.8*p.a;}
    if(id==='programmer'){la=-.25+Math.max(0,p.s)*1.3;ra=.35-Math.max(0,-p.s)*1.1;}
    if(id==='astronaut'){la=-1.2+p.s*.9;ra=1.2+p.c*.9;}
    const leftProp=id==='paper'?carton:id==='philosopher'?noodleCup:id==='programmer'?laptop:id==='broker'?contract:null;
    const rightProp=id==='pigeon'||id==='alien'?briefcase:id==='rapper'?microphone:id==='knight'?()=>{ctx.rotate(p.p*.65);sword(p);}:id==='chef'?()=>pan(p):id==='wizard'?()=>{ctx.rotate(p.p*.5);wand(p);}:id==='dragon'?contract:null;
    arm(-1,la,skin,shirt,leftProp);arm(1,ra,skin,shirt,rightProp);
    if(['pigeon','broker','dragon','alien'].includes(id))animalHead(id,p);else humanHead(id,p,main);
    if(id==='rapper'){line([[-12,-73],[1,-52],[16,-75]],'#e6c04f',4);star(1,-51,7,'#e9c955');}
    if(id==='broker'){ctx.save();ctx.translate(-41,-4);ctx.rotate(p.p*.6);oval(0,0,22,23,null,'#997c55',3);line([[-20,0],[20,0]],'#997c55',2);line([[0,-21],[0,21]],'#997c55',2);ctx.restore();}
    if(age<1.2){for(let i=0;i<4;i++){const a=i*TAU/4+(state.reducedMotion?0:age);ctx.globalAlpha=1-age/1.2;star(Math.cos(a)*53,-90+Math.sin(a)*48,8,'#ffd050');ctx.globalAlpha=1;}}
    ctx.restore();
    if(!main){hits.push({id,x,y:y-jump-111*scale,r:33*scale+5});positions.set(id,{x,y:y-jump-53*scale,visible:true});}
  }
  function crowd(){
    hits.length=0;positions.clear();const active=ids.filter(id=>state.workers[id]>0),mobile=W<560;
    let slots;
    if(mobile){const front=.86,middle=.79,rear=.73;slots=[[.14,405,front],[.86,403,front],[.30,397,front],[.70,400,front],[.14,310,middle],[.86,312,middle],[.30,306,middle],[.70,310,middle],[.14,218,rear],[.86,219,rear],[.30,215,rear],[.70,217,rear]];}
    else{slots=[[.11,401,.98],[.89,402,.98],[.25,399,.97],[.75,403,.97],[.37,400,.92],[.63,399,.92],[.1,260,.86],[.9,262,.86],[.25,261,.86],[.75,262,.86],[.38,259,.82],[.62,260,.82]];}
    const drawing=active.map((id,i)=>({id,index:i,slot:slots[i]}));
    drawing.sort((a,b)=>a.slot[1]-b.slot[1]).forEach(({id,index,slot})=>{
      let [fx,y,s]=slot;
      if(active.length<=2){fx=index===0?.19:.81;y=377;s=mobile?.99:1.1;}
      actor(id,W*fx,y,s,index+2);
    });
    // The boss is seated in a deliberately ridiculous, large foreground pose.
    actor('paper',W/2,410,W<370?1.22:mobile?1.35:1.48,1,true);
  }
  function bowl(){
    const tier=state.powerLevel>=100?5:state.powerLevel>=50?4:state.powerLevel>=25?3:state.powerLevel>=12?2:state.powerLevel>=5?1:0,golden=state.relics.includes('goldcan'),x=W/2,y=390;
    ctx.save();ctx.translate(x,y);ctx.rotate(clock<bowlHitUntil&&!state.reducedMotion?Math.sin(clock*34)*.07:0);
    const colors=golden?['#d2ac4e','#d4ae4c','#d6af48','#e6bc4b','#f0c44b','#d6ab59']:['#c9ae7e','#9caaa4','#b99c4b','#e7ba42','#edc347','#8062ad'];
    if(tier===0){polygon([[-35,-12],[33,-16],[39,12],[-29,17]],colors[tier]);polygon([[-35,-12],[-23,-22],[42,-20],[33,-16]],'#e8d3a4');line([[-8,-16],[-2,15]],'#af9160',2);}
    else if(tier===1){polygon([[-39,-17],[38,-17],[29,14],[-26,17]],colors[tier]);oval(0,-17,39,9,golden?'#f6dc83':'#cad0b8',BLACK,3);oval(0,-17,31,4,golden?'#a57b2f':'#6e8178',null);line([[-28,-4],[-11,6]],golden?'#ffe9a5':'#d8dfc5',3);}
    else if(tier===2){polygon([[-39,-17],[40,-17],[25,17],[-25,17]],colors[tier]);oval(0,-17,40,9,golden?'#f5db80':'#d6c478');oval(0,-17,31,4,golden?'#a57b2f':'#8d7a42',null);rect(-19,16,40,6,'#ac8736');}
    else if(tier===3){polygon([[-42,-21],[42,-21],[27,18],[-26,18]],colors[tier]);oval(0,-21,43,10,'#f7d665');oval(0,-21,33,5,'#a97e27',null);star(0,1,11,'#ffe17b');line([[-28,-8],[-18,7]],'#fff2a3',4);}
    else if(tier===4){polygon([[-41,9],[-46,-31],[-24,-15],[-5,-42],[15,-15],[43,-34],[38,9]],colors[tier]);rect(-39,7,79,11,'#c89630');for(const[xx,yy]of[[-28,-5],[0,-15],[27,-7]])polygon([[xx-5,yy],[xx,yy-7],[xx+5,yy],[xx,yy+7]],'#bf665d',BLACK,1.5);}
    else{polygon([[-29,-35],[-19,-46],[18,-46],[29,-35],[37,-2],[23,20],[-21,20],[-38,-3]],colors[tier]);oval(0,-44,25,7,'#d1acd8');oval(0,-44,17,3,'#57406c',null);line([[-29,-16],[29,4]],'#afc3b8',5);for(const[xx,yy]of[[-16,-18],[13,-29],[15,8]])star(xx,yy,5,'#f4db76');}
    const n=Math.min(9,Math.floor(Math.log10(Math.max(1,state.wealth)))*2);for(let i=0;i<n;i++)coin(-14+i%4*9,-17-Math.floor(i/4)*3,4,i);
    if(golden||state.relics.includes('businesscard')){const p=state.reducedMotion?0:clock*2;star(Math.cos(p)*47,-18+Math.sin(p)*24,5,'#ffdc5b');}
    ctx.restore();
  }
  function launch(fromX,fromY,count=1,large=false){if(state.reducedMotion)return;for(let i=0;i<count;i++)flights.push({x:fromX+(Math.random()-.5)*12,y:fromY+(Math.random()-.5)*10,born:clock,duration:.45+Math.random()*.3,arc:25+Math.random()*60,r:large?8:5});if(flights.length>90)flights.splice(0,flights.length-90);}
  function moneyFlow(){
    for(const id of ids){if(!state.workers[id])continue;const pos=positions.get(id);if(!pos)continue;const period=(state.fever?.48:state.boosted?.72:1.2)+ids.indexOf(id)%3*.12;if(clock-(emission.get(id)??-99)>period){emission.set(id,clock);launch(pos.x,pos.y,1,state.workers[id]>=10);}}
    const next=[];for(const p of flights){const t=(clock-p.born)/p.duration;if(t>=1){bowlHitUntil=clock+.18;continue;}const x=p.x+(W/2-p.x)*t,y=p.y+(373-p.y)*t-Math.sin(t*Math.PI)*p.arc;coin(x,y,p.r,clock*9);next.push(p);}flights=next;
  }
  function drawEffects(dt){
    const fever=state.fever,shower=activeEffect('shower'),snack=activeEffect('snack'),energy=activeEffect('overtime'),speech=activeEffect('speech'),rush=activeEffect('rush');
    if(!state.reducedMotion&&(fever||shower)&&Math.random()<(fever?.55:.34)){rain.push({x:Math.random()*W,y:-15,vy:180+Math.random()*110,born:clock});}
    const rnext=[];for(const p of rain){p.y+=p.vy*dt;coin(p.x,p.y,fever?7:6,clock*7);if(p.y<440)rnext.push(p);}rain=rnext;
    if(energy){const t=clock-effects.get('overtime').at,alpha=Math.max(0,1-t/3);ctx.globalAlpha=alpha;for(let i=0;i<4;i++){const x=W*(.12+i*.25);polygon([[x,120],[x+18,146],[x+3,146],[x+20,174],[x-9,141],[x+3,141]],'#a4e9d4',BLACK,2);}ctx.globalAlpha=1;}
    if(snack){const t=clock-effects.get('snack').at;ctx.save();ctx.translate(W/2,190-(state.reducedMotion?0:Math.min(1,t)*30));ctx.rotate(state.reducedMotion?0:Math.sin(t*7)*.2);ctx.scale(1.6,1.6);polygon([[-24,-12],[21,-16],[29,9],[-19,14]],'#d6a56f');rect(-15,-9,19,17,'#efe1ad',BLACK,2);polygon([[8,-9],[19,-9],[22,5],[8,6]],'#8ba765',BLACK,2);ctx.restore();}
    if(speech){const t=clock-effects.get('speech').at;for(let i=0;i<7;i++){const a=i/7*TAU+t*.3;line([[W/2+Math.cos(a)*78,250+Math.sin(a)*55],[W/2+Math.cos(a)*100,250+Math.sin(a)*78]],'#db9a35',4);}}
    if(rush&&!state.reducedMotion)for(let i=0;i<7;i++){const y=130+i*34,x=(clock*130+i*63)%W;line([[x,y],[x+27,y-5]],'#e7e5c1',5);}
    const next=[];for(const p of particles){const age=clock-p.born;if(age>p.life)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;ctx.globalAlpha=Math.max(0,1-age/p.life);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(age*8);rect(-3,-3,7,7,p.color,BLACK,1);ctx.restore();ctx.globalAlpha=1;next.push(p);}particles=next;
    for(const[id,e]of effects)if(clock-e.at>e.duration)effects.delete(id);
  }
  function drawBonus(){if(!bonus)return;const t=(clock-bonus.at)/14;if(t>=1){bonus=null;return;}bonus.x=state.reducedMotion?W*.84:W*(.1+t*.8);bonus.y=72+(state.reducedMotion?0:Math.sin(clock*3)*7);ctx.save();ctx.translate(bonus.x,bonus.y);polygon([[-19,-25],[4,-31],[22,-11],[13,11],[-10,15],[-23,-5]],'#e5a85f');line([[0,15],[0,42]],BLACK,2);rect(-16,40,34,29,'#e6c15d');label('₩',1,55,21);ctx.restore();}
  function render(now){if(disposed||document.hidden){frame=0;return;}const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;clock+=dt;ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);ground();crowd();bowl();moneyFlow();drawEffects(dt);if(!bonus&&clock>=nextBonus){bonus={at:clock,x:W*.1,y:72};nextBonus=clock+42;}drawBonus();frame=requestAnimationFrame(render);}
  function resize(){const b=canvas.getBoundingClientRect();const width=Math.max(1,b.width),height=Math.max(1,b.height);dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);W=H*width/height;}
  function burst({x,y,client=false,critical=false}={}){const b=canvas.getBoundingClientRect();let xx=W/2,yy=270;if(Number.isFinite(x)){xx=client?(x-b.left)/b.width*W:x;yy=Number.isFinite(y)?client?(y-b.top)/b.height*H:y:yy;}tapAt=clock;if(critical)criticalUntil=clock+.7;launch(xx,yy,critical?7:3,critical);bowlHitUntil=clock+.3;if(!state.reducedMotion)for(let i=0;i<(critical?17:7);i++)particles.push({x:xx,y:yy,vx:(Math.random()-.5)*155,vy:-50-Math.random()*150,born:clock,life:.6+Math.random()*.5,color:['#f3ce62','#a7c6a0','#cc91aa'][i%3]});}
  function celebrateHire(id){if(!CAST[id])return;hireTimes.set(id,clock);criticalUntil=clock+.7;const p=positions.get(id);if(p)launch(p.x,p.y,5,true);}
  function playEffect(id){effects.set(id,{at:clock,duration:id==='fever'?4:3});if(id==='fever'||id==='goldcan'||id==='bowl'||id==='businesscard')burst({x:W/2,y:370,critical:true});}
  function pointer(event){if(event.button!==undefined&&event.button!==0)return;event.preventDefault?.();const b=canvas.getBoundingClientRect(),x=(event.clientX-b.left)/b.width*W,y=(event.clientY-b.top)/b.height*H;if(bonus&&Math.abs(x-bonus.x)<33&&y>bonus.y-37&&y<bonus.y+75){bonus=null;nextBonus=clock+38;playEffect('shower');options.onBonus?.();return;}for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(Math.hypot(x-h.x,y-h.y)<h.r){options.onWorker?.(h.id);break;}}tapAt=clock;options.onTap?.(event);}
  function visibility(){if(frame)cancelAnimationFrame(frame);frame=0;if(!document.hidden&&!disposed){last=performance.now();frame=requestAnimationFrame(render);}}
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(resize);observer?.observe(canvas);window.addEventListener('resize',resize);canvas.addEventListener('pointerdown',pointer);document.addEventListener('visibilitychange',visibility);resize();frame=requestAnimationFrame(render);
  return{setState(next){if(next.workers){if(initialized)for(const id of ids)if(Number(next.workers[id])>Number(state.workers[id]||0))celebrateHire(id);next={...next,workers:{...next.workers}};}if(next.reducedMotion){particles=[];flights=[];rain=[];}const wasFever=state.fever;state={...state,...next,relics:next.relics||state.relics,effects:next.effects||state.effects};if(initialized&&!wasFever&&state.fever)playEffect('fever');initialized=true;if(canvas.dataset){const active=ids.filter(id=>state.workers[id]>0);canvas.dataset.castCount=String(active.length);canvas.dataset.cast=active.join(',');canvas.dataset.bowl=['paper','tin','brass','gold','crown','cosmic'][state.powerLevel>=100?5:state.powerLevel>=50?4:state.powerLevel>=25?3:state.powerLevel>=12?2:state.powerLevel>=5?1:0];}},burst,celebrateHire,playEffect,destroy(){disposed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',resize);canvas.removeEventListener('pointerdown',pointer);document.removeEventListener('visibilitychange',visibility);particles=[];flights=[];rain=[];}};
}
