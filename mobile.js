/* Touch conveniences. Original game state and progression remain authoritative. */
(() => {
 const touch = matchMedia('(pointer:coarse)').matches || innerWidth <= 900;
 if (!touch) return;
 const page = document.documentElement.dataset.page;
 const base = 'index.html?skipIntro=1';
 // A visible pause/back action replaces keyboard-only Escape on a phone.
 const nav = document.createElement('nav');
 nav.className = 'mobile-menu'; nav.setAttribute('aria-label','게임 메뉴');
 if(page === 'index') {
  const pause=document.createElement('button');pause.textContent='잠시 멈추기';
  pause.onclick=()=>{if(typeof togglePauseMenu==='function')togglePauseMenu()};nav.append(pause);
  document.querySelector('.side')?.prepend(nav);
  const places=document.createElement('details');places.className='mobile-destinations';
  places.innerHTML='<summary>장소 선택</summary><p>지도 속 건물을 터치하거나 아래 장소 이름을 눌러 이동하세요.</p><div class="place-list"></div>';
  if(typeof mapDestinations!=='undefined') for(const p of mapDestinations){
   const b=document.createElement('button');b.type='button';b.textContent=p.name;b.dataset.place=p.id;
   b.onclick=()=>{driveToDestination(p);places.querySelectorAll('button').forEach(el=>el.removeAttribute('aria-current'));b.setAttribute('aria-current','location');places.open=false;document.querySelector('.action-row')?.scrollIntoView({block:'center',behavior:'smooth'})};
   places.querySelector('.place-list').append(b);
  }
  document.querySelector('.game-wrap')?.append(places);
  for(const section of document.querySelectorAll('.side>.fold-section'))if(!section.querySelector('#taskText'))section.classList.add('collapsed');
 } else if(page !== 'star') {
  const back=document.createElement('a');back.href=base;back.textContent='체험 지도로 돌아가기';nav.append(back);
  if(page === 'chickensoup'){
   const pause=document.createElement('button');pause.textContent='잠시 멈추기';pause.onclick=()=>{if(typeof togglePause==='function')togglePause()};nav.append(pause);
   document.querySelector('.side')?.prepend(nav);
   const solo=document.querySelector('#intro .modes button:last-child');
   if(solo){solo.textContent='혼자 체험 · AI와 협동';solo.parentElement.prepend(solo)}
   let activePlayer=0;
   const selector=document.createElement('div');selector.className='touch-player-selector';selector.hidden=true;
   const mapping=[['w','a','s','d'],['ArrowUp','ArrowLeft','ArrowDown','ArrowRight']];
   const directions=['.move-up','.move-left','.move-down','.move-right'];
   for(let i=0;i<2;i++){
    const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'P 조작';b.setAttribute('aria-pressed',String(i===0));
    b.onclick=()=>{keys.clear();activePlayer=i;selector.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));directions.forEach((sel,j)=>document.querySelector(sel).dataset.move=mapping[i][j]);renderInteractionHint()};selector.append(b);
   }
   document.querySelector('.kitchen-controls')?.prepend(selector);
   document.querySelectorAll('#intro .modes button').forEach(b=>b.addEventListener('click',()=>{selector.hidden=mode!=='duo'}));
   document.getElementById('mAct').textContent='들기 / 사용';
   document.getElementById('mAct').onclick=()=>{if(playing)interact(players[activePlayer])};
   document.getElementById('p1Drop').textContent='내려놓기';
   document.getElementById('p1Drop').onclick=()=>{if(playing)drop(players[activePlayer])};
   renderInteractionHint=()=>{
    const p=players[activePlayer],station=nearest(p),b=document.getElementById('mAct');b.disabled=!playing||!station;
    document.getElementById('interactionHint').textContent=(activePlayer+1)+'P '+(p.hold?items[p.hold].name+' 들고 있음 · ':'')+(station?(station.name||'전달대')+' 근처':'재료나 조리대 가까이 이동하세요.');
   };
  } else if(page === 'tycoon') {
   // Place this outside the control pad and away from crop actions.
   nav.style.cssText='position:fixed;right:8px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:65;margin:0;max-width:calc(100vw - 182px)';
   if(innerWidth>innerHeight)nav.style.bottom='72px';
   document.body.append(nav);
  } else document.querySelector('.content,.wrap,.container,main')?.prepend(nav);
 }
 // Clear held movement whenever a phone gesture or interruption ends the interaction.
 function release(){
  if(typeof keys==='undefined')return;
  if(keys instanceof Set)keys.clear();else for(const k of Object.keys(keys))keys[k]=false;
 }
 window.addEventListener('blur',release);window.addEventListener('pagehide',release);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
 window.addEventListener('pointercancel',release);
 if(page==='star')document.querySelectorAll('.controls [data-key]').forEach(b=>b.setAttribute('aria-label',({ArrowUp:'위로 이동',ArrowDown:'아래로 이동',ArrowLeft:'왼쪽으로 이동',ArrowRight:'오른쪽으로 이동'})[b.dataset.key]));
})();
