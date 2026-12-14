(() => {
  const stage = document.querySelector('.hero-stage');
  if (!stage) return;
  const scenes = [...stage.querySelectorAll('[data-scene-index]')];
  const names = ['Satyam Prajapati', 'Mini Satyam · Wave', 'Mini Satyam · Coding', 'Mini Satyam · Laptop', 'Mini Satyam · Data flow'];
  const keys = ['portrait','wave','coding','laptop','pipeline'];
  const controls = stage.querySelector('.stage-controls');
  const count = stage.querySelector('.stage-count');
  const status = stage.querySelector('.stage-status');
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
    document.getElementById('stage-caption').textContent = names[index];
    count.textContent = (index+1) + ' / ' + scenes.length;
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
  controls.querySelector('[data-prev]').addEventListener('click',() => {go(index-1,true);schedule();});
  controls.querySelector('[data-next]').addEventListener('click',() => {go(index+1,true);schedule();});
  toggle.addEventListener('click',() => {playing = !playing;schedule();});
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(index + (event.key === 'ArrowRight' ? 1 : -1), true);
    schedule();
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
