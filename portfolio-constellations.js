(() => {
  const selector='.stats > div,.skill,.tech-tile,.project,.timeline > article,.writing-body,.blog,.contact,.pipe-shell,.pipe-node,[data-stage-constellation]';
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=new Map(), visible=new Set();
  let frameId=0,last=0;
  const palette={
    dark:{rgb:'138, 201, 244',line:.20,dot:.39},
    light:{rgb:'65, 120, 166',line:.15,dot:.30}
  };

  const stagePalette={
    dark:{rgb:'138, 201, 244',line:.30,dot:.49},
    light:{rgb:'65, 120, 166',line:.25,dot:.40}
  };

  function size(tile){
    const {canvas,ctx}=tile;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h||w===tile.w&&h===tile.h)return;
    tile.w=w;tile.h=h;
    const dpr=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    tile.limit=Math.max(26,Math.min(110,Math.hypot(w,h)*.4));
    const compact=w<155||h<92;
    const cols=compact?Math.max(2,Math.min(6,Math.round(w/35))):Math.max(3,Math.min(9,Math.round(w/68)));
    const rows=compact?2:Math.max(2,Math.min(4,Math.round(h/64)));
    const speed=compact?8:15;
    tile.stars=Array.from({length:cols*rows},(_,i)=>({
      x:(i%cols+.12+Math.random()*.76)*w/cols,
      y:(Math.floor(i/cols)+.12+Math.random()*.76)*h/rows,
      vx:(Math.random()-.5)*speed,vy:(Math.random()-.5)*speed,r:.55+Math.random()*.70
    }));
  }
  function draw(tile,dt){
    size(tile);
    const {ctx,w,h,stars,limit}=tile;
    if(!stars)return;
    const tone=(tile.stage?stagePalette:palette)[root.dataset.theme==='light'?'light':'dark'];
    ctx.clearRect(0,0,w,h);
    for(const s of stars){
      s.x+=s.vx*dt;s.y+=s.vy*dt;
      if(s.x<0||s.x>w){s.x=Math.max(0,Math.min(w,s.x));s.vx*=-1;}
      if(s.y<0||s.y>h){s.y=Math.max(0,Math.min(h,s.y));s.vy*=-1;}
    }
    ctx.lineWidth=.72;
    const limit2=limit*limit;
    for(let i=0;i<stars.length;i++){
      const a=stars[i];
      for(let j=i+1;j<stars.length;j++){
        const b=stars[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;
        if(d2>=limit2)continue;
        ctx.strokeStyle='rgba('+tone.rgb+','+tone.line*(1-Math.sqrt(d2)/limit)+')';
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
    ctx.fillStyle='rgba('+tone.rgb+','+tone.dot+')';
    ctx.beginPath();
    for(const s of stars){ctx.moveTo(s.x+s.r,s.y);ctx.arc(s.x,s.y,s.r,0,Math.PI*2);}
    ctx.fill();
  }
  function frame(now){
    frameId=0;
    if(document.hidden||reduced.matches||!visible.size)return;
    if(now-last>=36){
      const dt=last?Math.min((now-last)/1000,.065):0;
      last=now;for(const tile of visible)draw(tile,dt);
    }
    frameId=requestAnimationFrame(frame);
  }
  function sync(){
    if(frameId)cancelAnimationFrame(frameId);
    frameId=0;last=0;
    if(document.hidden)return;
    for(const tile of visible)draw(tile,0);
    if(!reduced.matches&&visible.size)frameId=requestAnimationFrame(frame);
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const tile=cards.get(entry.target);
      if(!tile)continue;
      if(entry.isIntersecting)visible.add(tile);else visible.delete(tile);
    }
    sync();
  });
  function mount(){
    for(const [el,tile] of cards){
      if(el.isConnected)continue;
      visible.delete(tile);cards.delete(el);observer.unobserve(el);
    }
    for(const el of document.querySelectorAll(selector)){
      if(cards.has(el)||el.closest('#engineering-journey'))continue;
      const canvas=document.createElement('canvas');
      const ctx=canvas.getContext('2d');
      if(!ctx)continue;
      canvas.className='tile-constellation';
      canvas.setAttribute('aria-hidden','true');
      el.classList.add('has-tile-constellation');
      el.prepend(canvas);
      cards.set(el,{canvas,ctx,stage:el.hasAttribute('data-stage-constellation')});
      observer.observe(el);
    }
  }
  mount();
  const dynamic=new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&!n.matches('.tile-constellation'))))mount();
  });
  for(const id of ['skillGrid','projectGrid']){
    const target=document.getElementById(id);
    if(target)dynamic.observe(target,{childList:true,subtree:true});
  }
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  window.addEventListener('resize',sync,{passive:true});
})();
