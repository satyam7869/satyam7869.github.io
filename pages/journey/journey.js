(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const story = document.querySelector('.story'), ticks = [...document.querySelectorAll('.ticks i')];
  const next = $('next'), back = $('back'), avatar = $('avatar'), analytics = $('analytics');
  const currency = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
  const format = amount => currency.format(amount);
  const sum = rows => rows.reduce((total,row)=>total+row.amount,0);
  const noMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const path = pose => 'assets/journey/journey-'+pose+'.webp';
  const poses = ['carry','feed','silver','gold','toss'];
  for (const pose of poses.slice(1)) { const img = new Image(); img.src = path(pose); }

  let previous = [];
  try { const saved = JSON.parse(sessionStorage.getItem('etl-demo-amounts') || '[]'); if (Array.isArray(saved)) previous = saved; } catch {}
  function makeBatch() {
    const amounts = Array.from({length:6},(_,i)=>{
      // Pick uniformly from the allowed amounts, excluding the corresponding previous value.
      const choices = Array.from({length:24},(_,j)=>60+10*j).filter(a=>a!==previous[i]);
      return choices[Math.floor(Math.random()*choices.length)];
    });
    previous = amounts;
    try { sessionStorage.setItem('etl-demo-amounts',JSON.stringify(amounts)); } catch {}
    const orders = amounts.map((amount,i)=>({id:String(1042+i),amount}));
    const raw = [...orders,{...orders[0]}]; // A retry sent another copy, not another sale.
    const clean = [...new Map(raw.map(row=>[row.id,row])).values()];
    return {raw,clean};
  }

  const list = (label,rows,flagIndex=-1) => '<div class="order-panel"><p class="order-label">'+label+'</p><ul class="order-list">'+rows.map((row,i)=>'<li class="'+(i===flagIndex?' duplicate':'')+'"><span>#'+row.id+(i===flagIndex?' · extra copy':'')+'</span><strong>'+format(row.amount)+'</strong></li>').join('')+'</ul></div>';
  const totalCard = (label,amount) => '<div class="result"><span>'+label+'</span><strong>'+format(amount)+'</strong></div>';
  const sourceVisual = '<div class="source-flow" aria-hidden="true"><span>Store checkout</span><i></i><span>Data pipeline</span></div><p id="extraction" class="extraction" role="status">Ready to extract</p>';
  function graphs(clean,raw){
    const correct=sum(clean), inflated=sum(raw), peak=Math.max(...clean.map(row=>row.amount));
    const amountBars=clean.map(({id,amount})=>'<div class="order-bar"><strong>'+format(amount)+'</strong><span class="column-track" aria-hidden="true"><i style="--height:'+100*amount/peak+'%"></i></span><span>#'+id+'</span></div>').join('');
    const comparison = [['Raw data',inflated],['Clean data',correct]].map(([label,value],i)=>'<div class="compare-row"><span>'+label+'</span><strong>'+format(value)+'</strong><span class="compare-track" aria-hidden="true"><i class="'+(i===0?'raw-bar':'')+'" style="--width:'+100*value/inflated+'%"></i></span></div>').join('');
    return '<figure class="viz"><figcaption>Sales by order</figcaption><div class="order-chart">'+amountBars+'</div></figure><figure class="viz"><figcaption>Before and after cleaning</figcaption>'+comparison+'<p>The duplicate inflated sales by <strong>'+format(inflated-correct)+'</strong>.</p></figure>';
  }
  function scenes({raw,clean}) {
    return [
      ['Source','Extract data from checkout.','I’ll pull the raw order feed from the store.','Extract order data',sourceVisual],
      ['Bronze','We received seven records.','Checkout sent order #1042 twice after a retry, so I save both copies as received.','Remove the duplicate',list('7 records saved',raw,raw.length-1)],
      ['Silver','Six orders again.','I remove the extra copy of #1042 so that sale counts only once.','Calculate total sales',list('6 unique orders',clean)],
      ['Gold','Add up the six clean orders.','I add the six order amounts to get one reliable sales total.','Show the dashboard',totalCard('Total sales · 6 orders',sum(clean))],
      ['Dashboard','Sales overview','One checkout retry would have inflated sales. Here’s what changed after cleaning.','Run again with new orders',totalCard('Total sales · 6 orders',sum(clean))]
    ];
  }

  const toolIcons = {
    api:['#60ceff','<rect x="2" y="3" width="20" height="18" rx="5" fill="#2557ad"/><path d="m7 8-4 4 4 4m10-8 4 4-4 4" stroke="#92ebff" stroke-width="2"/><path d="m14 7-4 10" stroke="#fc96e9" stroke-width="2"/>'],
    s3:['#abef65','<path d="M4 7h16l-2 12c0 3-12 3-12 0L4 7Z" fill="#4b9e3d"/><path d="M12 8h8l-2 11c0 2-3 3-6 3V8Z" fill="#30792c"/><ellipse cx="12" cy="7" rx="8" ry="3.5" fill="#b7ef77"/><path d="M7 12c3 2 8 2 11 0" stroke="#d8ff98" stroke-width="1.5"/>'],
    pyspark:['#ff9c59','<circle cx="7" cy="17" r="5" fill="#408bd2"/><circle cx="10" cy="19" r="2.5" fill="#ffdc6a"/><path d="m13 2 2.2 6 6.3.2-4.8 4 1.7 6.3-5.4-3.6-5.4 3.6 1.7-6.3-4.8-4 6.3-.2Z" fill="#ff8f3c" stroke="#ffcc73" stroke-width="1"/>'],
    delta:['#5ee8ef','<path d="M12 2 22 21H2Z" fill="#168bc4"/><path d="m12 2 5 10H7Z" fill="#9af7e6"/><path d="M7 12h10l2.5 5H4.5Z" fill="#3ee3cf"/><path d="M4.5 17h15l2.5 4H2Z" fill="#61b2ff"/>'],
    sql:['#c9a6ff','<rect x="2" y="3" width="20" height="18" rx="4" fill="#7950bf"/><path d="M2 7a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v3H2Z" fill="#e7a1ff"/><path d="M7 13h3v2H7zm7 0h3v2h-3zm-7 4h3v2H7zm7 0h3v2h-3z" fill="#9feeff"/>'],
    bi:['#ffcd4c','<rect x="14" y="2" width="7" height="20" rx="2" fill="#f9a31a"/><rect x="8" y="7" width="7" height="15" rx="2" fill="#ffcd32"/><rect x="2" y="12" width="7" height="10" rx="2" fill="#fff083"/>']
  };
  const toolNames = {api:'Checkout API',s3:'Amazon S3',pyspark:'PySpark',delta:'Delta Lake',sql:'Spark SQL',bi:'Power BI'};
  const workSteps = [
    ['Extracting and saving raw records',['api','s3']],
    ['Checking order IDs and dropping the duplicate',['pyspark','delta']],
    ['Adding up the six clean orders',['sql']],
    ['Building the sales charts',['bi']]
  ];
  const bubble = key => {
    const [color,shape]=toolIcons[key];
    return '<span class="tool-bubble" style="--tool:'+color+'"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg></span>';
  };
  let batch=makeBatch(), phases=scenes(batch), index=0, busy=false;
  function clearWork(){
    story.classList.remove('working','launching'); $('work').hidden=true; $('work').textContent='';
    $('bubbles').innerHTML='';
  }
  function draw(moveFocus=false){
    clearWork();
    const [label,title,guide,action,example]=phases[index];
    story.dataset.phase=label.toLowerCase();
    $('layer').textContent=label; $('step').textContent='Step '+(index+1)+' of '+phases.length;
    $('title').textContent=title; $('guide').textContent=guide;
    avatar.src=path(poses[index]); $('example').innerHTML=example;
    analytics.hidden=index!==4;
    analytics.innerHTML=index===4?graphs(batch.clean,batch.raw):'';
    ticks.forEach((tick,i)=>tick.classList.toggle('fill',i<=index));
    back.hidden=index===0; back.disabled=false; next.disabled=false; next.textContent=action;
    story.classList.remove('enter'); void story.offsetWidth; story.classList.add('enter');
    if(moveFocus) $('title').focus({preventScroll:index!==0});
  }
  function advance(){busy=false; index++; draw(true);if(index===4)window.portfolioEngagement?.record("demo_complete","etl-story");}
  function doWork(){
    const [task,tools] = workSteps[index];
    busy=true; next.disabled=back.disabled=true; next.textContent='Mini Satyam is working…';
    $('work').hidden=false;
    $('work').innerHTML='<strong>'+task+'…</strong><span class="work-tools">Example tools: '+tools.map(key=>'<b style="--tool:'+toolIcons[key][0]+'">'+toolNames[key]+'</b>').join(' · ')+'</span>';
    $('bubbles').innerHTML=tools.map(bubble).join('');
    story.classList.add('working');
    setTimeout(()=>{
      if(index!==3){advance();return;}
      clearWork(); avatar.src=path('toss'); story.classList.add('launching');
      setTimeout(advance,530);
    },2500);
  }
  next.addEventListener('click',()=>{
    if(busy)return;
    if(index===4){batch=makeBatch(); phases=scenes(batch); index=0; draw(true); return;}
    if(noMotion.matches){advance(); return;}
    doWork();
  });
  back.addEventListener('click',()=>{if(!busy&&index>0){index--;draw(true);}});
  draw();
})();
