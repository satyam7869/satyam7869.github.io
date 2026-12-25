(() => {
  if(document.getElementById('mascot')||document.querySelector('.corner-guide'))return;
  const root=document.createElement('aside');
  root.className='corner-guide';
  root.setAttribute('aria-label','Mini Satyam guide');
  root.innerHTML=`
    <div class="corner-panel" id="corner-guide-panel" hidden>
      <button type="button" class="corner-close" aria-label="Close Mini Satyam guide">×</button>
      <strong>Mini Satyam</strong>
      <p class="corner-message">Hey! Want a quick tour?</p>
      <div class="corner-lesson" aria-live="polite" hidden><strong></strong><p></p></div>
      <div class="corner-stages" role="group" aria-label="ETL walkthrough">
        <button type="button" data-layer="bronze" aria-pressed="false">Bronze</button>
        <button type="button" data-layer="silver" aria-pressed="false">Silver</button>
        <button type="button" data-layer="gold" aria-pressed="false">Gold</button>
      </div>
      <div class="corner-links"><a href="./#skills">Skills</a><a href="./#projects">Projects</a><a href="./#contact">Connect</a></div>
      <button type="button" class="corner-pause">Pause animation</button>
    </div>
    <button type="button" class="corner-toggle" aria-label="Open Mini Satyam guide" aria-controls="corner-guide-panel" aria-expanded="false">
      <span class="corner-art" aria-hidden="true"></span><span class="corner-bubble" aria-hidden="true">Hi!</span>
    </button>`;
  document.body.classList.add('has-corner-guide');
  document.body.append(root);
  const $=sel=>root.querySelector(sel), panel=$('.corner-panel'), toggle=$('.corner-toggle'), bubble=$('.corner-bubble'),
    art=$('.corner-art'), pause=$('.corner-pause'), close=$('.corner-close'), message=$('.corner-message'), lesson=$('.corner-lesson'),
    stages=[...root.querySelectorAll('[data-layer]')];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false, timer;
  try{paused=localStorage.getItem('guidePause')==='true';}catch{}
  function updatePause(){
    pause.textContent=paused||motion.matches?'Resume animation':'Pause animation';
    pause.disabled=motion.matches;
    if(paused||motion.matches){clearTimeout(timer);art.classList.remove('waving');}
  }
  function wave(){
    if(paused||motion.matches||art.classList.contains('fallback')||art.classList.contains('waving'))return;
    art.classList.add('waving');
    timer=setTimeout(()=>art.classList.remove('waving'),1650);
  }
  function open(set,restore=false){
    panel.hidden=!set;
    toggle.setAttribute('aria-expanded',String(set));
    toggle.setAttribute('aria-label',(set?'Close':'Open')+' Mini Satyam guide');
    bubble.textContent=set?'Close':'Hi!';
    if(set){wave();close.focus({preventScroll:true});}
    else{
      lesson.hidden=true;message.hidden=false;
      stages.forEach(b=>b.setAttribute('aria-pressed','false'));
      if(restore)toggle.focus({preventScroll:true});
    }
  }
  const copy={
    bronze:['Bronze · Ingest','I bring the raw customers, orders and payments CSVs into the pipeline without changing them.'],
    silver:['Silver · Clean & join','I validate schemas, handle missing values and duplicates, then join the cleaned datasets.'],
    gold:['Gold · Serve','I prepare sales and order reports, then export the results as CSV and Parquet.']
  };
  stages.forEach(btn=>btn.addEventListener('click',()=>{
    const selected=copy[btn.dataset.layer];
    if(!selected)return;
    [lesson.firstElementChild.textContent,lesson.lastElementChild.textContent]=selected;
    lesson.hidden=false;message.hidden=true;stages.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  }));
  const sprite=new Image();
  sprite.onerror=()=>art.classList.add('fallback');
  sprite.src='./assets/mascot/avatar-wave.png';
  toggle.addEventListener('click',()=>open(panel.hidden));
  close.addEventListener('click',()=>open(false,true));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false,true);});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target))open(false);});
  pause.addEventListener('click',()=>{
    paused=!paused;
    try{localStorage.setItem('guidePause',String(paused));}catch{}
    updatePause();
  });
  motion.addEventListener('change',updatePause);
  updatePause();
})();
