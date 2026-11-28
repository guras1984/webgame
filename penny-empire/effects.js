import {assetArt} from './art.js?v=1.2';

/** Compact feedback for real economy effects. No rewards or timers are owned here. */
export function createEffects(container) {
  const meter=document.createElement('div');
  meter.className='fever-meter';
  meter.setAttribute('role','progressbar');
  meter.setAttribute('aria-label','피버 게이지. 화면을 60번 터치하면 20초간 터치와 자동 수입 3배. 접속 중에만 적용');
  meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax','100');
  meter.innerHTML='<span class="fever-spark" aria-hidden="true">ϟ</span><div class="fever-track"><i class="fever-fill"></i></div><b class="fever-label">FEVER</b><span class="fever-time">0%</span>';
  const chips=document.createElement('div');chips.className='effect-chips';
  container.append(meter,chips);
  const fill=meter.querySelector('.fever-fill'),label=meter.querySelector('.fever-label'),time=meter.querySelector('.fever-time');
  let chipKey='',burstTimer;
  function update(stats,state) {
    container.classList.toggle('reduced-motion',state.settings.reducedMotion);
    const active=stats.feverRemaining>0,charge=active?stats.feverRemaining/20*100:stats.feverCharge||0;
    container.classList.toggle('fever-active',active);meter.dataset.active=String(active);
    fill.style.width=Math.max(0,Math.min(100,charge))+'%';
    label.textContent=active?'FEVER ×3':'FEVER';time.textContent=active?Math.ceil(stats.feverRemaining)+'s':Math.floor(charge)+'%';
    meter.setAttribute('aria-valuenow',String(Math.floor(charge)));
    meter.setAttribute('aria-valuetext',active?`피버 ${Math.ceil(stats.feverRemaining)}초 남음. 수입 3배`:`${Math.floor(charge)}퍼센트 충전`);
    const effects=[];
    if(stats.speechRemaining>0)effects.push(['skill','speech','터치 ×3',Math.ceil(stats.speechRemaining)+'s']);
    if(stats.boostRemaining>0)effects.push(['skill','rush','자동 ×2',Math.ceil(stats.boostRemaining)+'s']);
    if(state.relics.includes('goldcan'))effects.push(['relic','goldcan','자동 ×1.25','영구']);
    if(state.relics.includes('businesscard'))effects.push(['relic','businesscard','터치 ×1.5','영구']);
    const key=JSON.stringify(effects);
    if(key!==chipKey){chips.innerHTML=effects.map(([kind,id,effect,duration])=>`<span class="effect-chip" data-effect="${id}" title="${effect} · ${duration}"><span class="effect-icon">${assetArt(kind,id)}</span><b>${effect}</b><small>${duration}</small></span>`).join('');chipKey=key;}
  }
  function play(id,message,art) {
    clearTimeout(burstTimer);container.querySelector('.item-burst')?.remove();
    const kind=['speech','rush','shower'].includes(id)?'skill':['snack','overtime'].includes(id)?'supply':'relic';
    const burst=document.createElement('div');burst.className='item-burst';burst.dataset.effect=id;burst.setAttribute('role','status');
    const picture=document.createElement('span');picture.innerHTML=art||(id==='fever'?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M37 3 10 37h18l-3 24 29-36H36Z" fill="#ffcb35" stroke="#562f58" stroke-width="4"/></svg>':assetArt(kind,id));
    const text=document.createElement('b');text.textContent=message;burst.append(picture,text);container.append(burst);
    burstTimer=setTimeout(()=>burst.remove(),2400);
  }
  return {update,play};
}
