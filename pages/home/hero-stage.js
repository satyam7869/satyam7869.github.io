(() => {
  const stage = document.querySelector('.hero-stage');
  if (!stage) return;
  const scenes = [...stage.querySelectorAll('[data-scene-index]')];
  const names = ['Satyam Prajapati', 'Mini Satyam · Wave', 'Mini Satyam · Coding', 'Mini Satyam · Laptop', 'Mini Satyam · Data flow'];
  const keys = ['portrait','wave','coding','laptop','pipeline'];
  const space = stage.querySelector('.stage-space');
  const controls = stage.querySelector('.stage-controls');
  const status = stage.querySelector('.stage-status');
  const prev = space.querySelector('[data-prev]');
  const next = space.querySelector('[data-next]');
  const toggle = stage.querySelector('[data-rotate]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer, playing = !reduced.matches, inView = true;
  stage.querySelectorAll('[data-motion-src]').forEach(item => {
    const sprite = new Image();
    sprite.onload = () => {
      if (sprite.naturalWidth === 2880 && sprite.naturalHeight === 624) {
        item.style.backgroundImage = 'url("' + item.dataset.motionSrc + '")';
        item.parentElement.classList.add('gesture-ready');
      }
    };
    sprite.src = item.dataset.motionSrc;
  });
  function go(next, announce = false) {
    index = (next + scenes.length) % scenes.length;
    scenes.forEach((node, i) => {
      const current = i === index;
      node.classList.toggle('is-current', current);
      node.setAttribute('aria-hidden', String(!current));
    });
    stage.dataset.scene = keys[index];
    if (announce) status.textContent = names[index] + ', scene ' + (index + 1) + ' of ' + scenes.length;
  }
  function schedule() {
    clearTimeout(timer);
    stage.classList.toggle('is-paused', !playing || document.hidden || !inView);
    const label = playing ? 'Pause motion' : 'Play motion';
    toggle.setAttribute('aria-label',label);
    toggle.title = label;
    toggle.textContent = playing ? 'Ⅱ' : '▶';
    if (playing && inView && !document.hidden) timer = setTimeout(() => {
      go(index+1);
      schedule();
    },6500);
  }
  const change = delta => {go(index+delta,true);schedule();};
  let gesture=null, skipClick=false;
  [prev,next].forEach((button,i)=>{
    button.hidden=false;
    button.addEventListener('click',event=>{
      if(event.detail!==0&&skipClick) return;
      change(i===0?-1:1);
    });
  });
  space.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||gesture)return;
    const button=event.target.closest('.stage-hit');
    if(!button)return;
    skipClick=false;
    gesture={id:event.pointerId,x:event.clientX,y:event.clientY};
    button.setPointerCapture(event.pointerId);
    clearTimeout(timer);
  });
  space.addEventListener('pointerup',event=>{
    if(!gesture||gesture.id!==event.pointerId)return;
    const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
    gesture=null;
    skipClick=Math.abs(dx)>12||Math.abs(dy)>12;
    if(Math.abs(dx)>=34&&Math.abs(dx)>Math.abs(dy)*1.25) change(dx<0?1:-1);
    else schedule();
  });
  const cancelGesture=event=>{
    if(gesture?.id!==event.pointerId)return;
    gesture=null;
    skipClick=true;
    schedule();
  };
  space.addEventListener('pointercancel',cancelGesture);
  space.addEventListener('lostpointercapture',cancelGesture);
  toggle.addEventListener('click',() => {playing = !playing;schedule();});
  stage.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    change(event.key === 'ArrowRight' ? 1 : -1);
  });
  reduced.addEventListener('change', event => {if(event.matches) {playing = false;schedule();}});
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }, {threshold: 0.1});
    watch.observe(stage.querySelector('.stage-space'));
  }
  controls.hidden = false;
  go(0);
  schedule();
})();
