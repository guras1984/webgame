/** Original flat comic bowl artwork. Pure strings/data: no renderer or DOM needed. */
export const BOWL_TIERS=Object.freeze([
  Object.freeze({id:'paper',name:'종이그릇',minLevel:1,color:'#d4b58a'}),
  Object.freeze({id:'tin',name:'양은 대접',minLevel:5,color:'#b4cad0'}),
  Object.freeze({id:'brass',name:'놋그릇',minLevel:12,color:'#cb9847'}),
  Object.freeze({id:'gold',name:'황금 밥그릇',minLevel:25,color:'#f4c44e'}),
  Object.freeze({id:'crown',name:'왕관 보물솥',minLevel:50,color:'#e9af34'}),
  Object.freeze({id:'cosmic',name:'우주 항아리',minLevel:100,color:'#6159bb'}),
]);

export function bowlTier(level=1){
  const parsed=Number(level),value=Number.isFinite(parsed)?Math.max(1,Math.floor(parsed)):1;
  for(let i=BOWL_TIERS.length-1;i>=0;i--)if(value>=BOWL_TIERS[i].minLevel)return BOWL_TIERS[i];
  return BOWL_TIERS[0];
}

const INK='#29251f';
const path=(d,fill,stroke=INK,width=2.8,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dot=(x,y,r,fill,stroke=INK,width=1.7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const star=(x,y,size,fill,stroke=INK)=>{
  const points=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?size*.43:size;points.push(`${(x+Math.cos(a)*r).toFixed(2)},${(y+Math.sin(a)*r).toFixed(2)}`);}
  return `<polygon points="${points.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>`;
};

/** Returns an accessible 80×64 SVG in the same tier vocabulary as bowlTier(). */
export function bowlSvg(level=1,{golden=false}={}){
  const tier=bowlTier(level),body=golden?'#ffe07a':tier.color;
  const shadow=golden?'#c89631':({paper:'#ac8d68',tin:'#7895a1',brass:'#a0702f',gold:'#bd872b',crown:'#a97621',cosmic:'#434378'})[tier.id];
  const light=golden?'#fff0a5':({paper:'#e8d8b8',tin:'#e2eeee',brass:'#f1cf84',gold:'#ffe58b',crown:'#ffdc76',cosmic:'#c1b7ee'})[tier.id];
  const cavity=golden?'#b17a27':({paper:'#927b61',tin:'#627f89',brass:'#8d632b',gold:'#a16e20',crown:'#96651c',cosmic:'#343658'})[tier.id];
  let drawing='';
  if(tier.id==='paper'){
    drawing=
      path('M12 25 18 24 23 27 38 25 45 27 59 24 69 25 64 39 60 41 56 49 40 52 24 48 16 38Z',body)+
      path('m13 27 6 12 8 5 15 5-2 3-16-4-8-10Z',shadow,'none')+
      path('M10 24 16 19 25 18 31 16 40 18 47 16 56 19 64 18 70 23 66 27 56 29 45 28 38 31 26 28 17 29Z',light)+
      path('m18 23 9-3 13 1 8-1 14 3-6 3-12-1-7 2-12-3Z',cavity,INK,1.8)+
      path('m20 33 11 2-2 8-10-2Z','#c5a078',INK,1.2)+
      path('m22 33-2 8m6-7-2 8m26-7 2 9m-1-4 10-2','none',INK,1.2)+
      path('m42 32-3 6 3 7m19-16-4 7','none','#947759',1.5);
  }else if(tier.id==='tin'){
    drawing=
      path('M8 24 16 23 25 26 38 24 55 26 72 22 69 33 63 37 62 42 55 48 39 51 23 47 16 40 15 34Z',body)+
      path('m9 25 8 9 1 6 8 6 14 3 15-2 7-5-1 5-6 3-16 3-16-4-7-7-1-6Z',shadow,'none')+
      path('M8 24 13 18 25 17 36 15 49 17 60 16 70 20 72 24 62 28 48 29 37 28 23 30 13 27Z',light)+
      path('m17 22 10-2 13-1 12 2 10-1 3 4-14 2-13-1-13 2Z',cavity,INK,1.8)+
      path('M20 35 31 39 45 40 59 35m-38 4 6 4m22-10 9-2m-4 11 5-3','none',INK,1.4)+
      path('m28 33 8 2m9 1 5-1','none','#f6ffff',2.1)+dot(16,31,1.7,light)+dot(65,30,1.7,light);
  }else if(tier.id==='brass'){
    drawing=
      path('M13 27 7 23 3 26 3 34 9 39 16 36M67 27l6-4 4 3v8l-6 5-7-3','none',INK,5)+
      path('M13 27 7 25 5 27v6l5 3 5-2M67 27l6-2 2 2v6l-5 3-5-2','none',shadow,2.6)+
      path('M10 24 18 23 32 25 48 24 61 24 70 23 64 40 55 48 40 51 25 48 16 40Z',body)+
      path('m11 26 7 12 10 7 13 4 14-3 8-6-8 9-15 3-15-4-9-8Z',shadow,'none')+
      path('m28 49-3 6h30l-3-6',shadow)+
      path('M10 23 17 18 29 16 44 17 57 16 67 20 70 24 60 28 44 29 28 28 17 29Z',light)+
      path('m19 23 12-3 15 1 13-1 4 4-17 2-16-1-10 1Z',cavity,INK,1.8)+
      path('M21 36 33 40 47 41 60 36','none',light,2.3)+
      path('m25 33 3 1m25 0 3-1','none',INK,1.6);
  }else if(tier.id==='gold'){
    drawing=
      path('M8 24 20 24 36 26 53 23 72 24 66 40 55 49 40 52 25 49 14 39Z',body)+
      path('m8 25 12 13 11 8 10 3 14-1-15 5-15-4-11-10Z',shadow,'none')+
      path('m27 50-4 6 17 2 17-2-4-6',shadow)+
      path('M8 23 16 17 31 15 48 16 62 17 72 23 66 28 52 30 38 29 23 30 13 27Z',light)+
      path('m18 23 12-3 17 1 13-1 4 4-14 2-19-1-12 2Z',cavity,INK,1.9)+
      star(40,39,9.5,light)+
      path('m20 35 4-3 4 4-4 4Zm32 1 4-4 4 3-4 5Z','#62a689',INK,1.6)+
      path('m31 31-7 1m32-1 6-2','none',light,1.8);
  }else if(tier.id==='crown'){
    drawing=
      path('m18 44-2 13 8-1 3-10m26 0 3 10 8 1-2-13',shadow)+
      path('M9 24 17 25 30 23 43 25 58 23 71 24 69 39 62 48 48 52 32 52 19 47 12 37Z',body)+
      path('m10 26 4 12 8 8 12 4 14 1-16 2-13-6-7-10Z',shadow,'none')+
      path('M9 25 10 10 20 19 28 7 37 19 43 6 52 19 62 8 69 20 71 24Z',body)+
      dot(10,9,2.2,light)+dot(28,6,2.2,light)+dot(43,5,2.2,light)+dot(62,7,2.2,light)+
      path('M10 24 18 20 30 19 45 20 59 19 71 24 62 29 45 31 31 30 18 29Z',light)+
      path('m20 24 11-2 14 1 13-1 4 3-16 3-13-1-10 1Z',cavity,INK,1.8)+
      path('m18 36 5-4 5 5-5 5Zm16 4 6-5 6 5-6 6Zm18-3 5-5 5 4-5 6Z','#d96157',INK,1.8)+
      path('M17 44 30 48 47 49 63 43','none',light,2);
  }else{
    drawing=
      path('M7 40c0-8 15-16 34-17 17-1 30 1 33 6','none',INK,4)+
      path('M7 40c0-8 15-16 34-17 17-1 30 1 33 6','none','#85ceca',1.8)+
      path('M21 20 21 28 12 36 11 43 18 51 30 55 51 55 64 50 70 42 67 34 59 28 59 20Z',body)+
      path('m22 27-7 12 5 10 12 4h16l-18 2-12-4-7-8 1-7Z',shadow,'none')+
      path('m29 54-5 4 16 3 17-3-6-4',shadow)+
      path('M19 20 24 15 36 13 48 14 58 15 62 21 55 25 41 27 29 25Z',light)+
      path('m27 20 10-3 10 1 7 2-12 3-12-1Z',cavity,INK,1.9)+
      star(41,39,10.5,'#ffe89c')+star(58,34,3.7,'#85ceca')+dot(23,42,2.2,'#85ceca')+
      path('M7 40c6 7 22 7 40 2 15-4 26-10 27-13','none',INK,4.3)+
      path('M7 40c6 7 22 7 40 2 15-4 26-10 27-13','none','#85ceca',2)+
      dot(71,31,3.4,'#f5d46d')+
      path('m64 14 1 4m-4-2 6 1','none',INK,1.8);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 64" role="img" aria-label="${tier.name}" data-bowl-tier="${tier.id}" data-golden="${golden?'true':'false'}"><ellipse cx="40" cy="59" rx="29" ry="2.5" fill="#29251f" opacity=".15"/>${drawing}</svg>`;
}
