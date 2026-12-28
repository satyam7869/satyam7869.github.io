(()=>{const el=id=>document.getElementById(id);
el('theme').onclick=()=>{let d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';el('theme').textContent=d.theme==='light'?'☾':'☀';el('theme').ariaLabel='Switch theme'};

const names=['Delhi','Mumbai','Bengaluru'], rows=[[[0,20],[0,30],[1,40]],[[2,60],[1,20],[1,50]],[[0,40],[2,30],[2,10]],[[1,10],[0,50],[0,10]]];
let stage=0;
function draw(){
const skew=el('skew').checked, data=rows.map(a=>a.slice());
if(skew)data[0].push([0,60]);
const groups=Array.from({length:stage<2?4:3},()=>[]),before=new Map();
el('board').querySelectorAll('span').forEach(n=>before.set(n.id,n.getBoundingClientRect()));
let remote=0;
data.forEach((a,w)=>{
const sums={};
a.forEach(([k,v],i)=>{sums[k]=(sums[k]||0)+v;if(!stage)groups[w].push([k,v,'raw'+w+i,skew&&i===3?'60 × ₹1':''])});
if(stage)Object.entries(sums).forEach(([key,v])=>{const k=+key;if(stage>=2&&k!==w)remote++;groups[stage>=2?k:w].push([k,v,'pkt'+w+k,''])});
});
if(stage===3)groups.forEach((g,k)=>groups[k]=[[k,g.reduce((t,x)=>t+x[1],0),'total'+k,'']]);
el('board').innerHTML=groups.map((g,i)=>'<div><b>'+(stage<2?'Worker '+(i+1):'P'+(i+1)+' · W'+(i+1))+'</b>'+g.map(([k,v,id,label])=>'<span class="c'+k+'" id="'+id+'">'+names[k]+' '+(label||'₹'+v)+'</span>').join('')+'</div>').join('');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el('board').querySelectorAll('span').forEach(n=>{let b=before.get(n.id),a=n.getBoundingClientRect();n.animate([{transform:b?'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)':'scale(.85)',opacity:b?1:0},{transform:'none',opacity:1}],{duration:650,easing:'ease-in-out'})});
el('stats').textContent=[(skew?72:12)+' sales','8 subtotals','8 subtotals · 3 local','3 city totals'][stage]+' · '+remote+' remote subtotals';
el('hint').textContent=[skew?'Worker 1 now handles 63 rows. Each other worker handles only 3.':'Spot the two Delhi receipts on worker 1.',skew?'The extra 60 Delhi sales fit into the same subtotal. Local aggregation reduces what travels.':'Delhi now has three subtotals. Which can stay on worker 1?','The Delhi subtotal from worker 1 stays local. The other two arrive from workers 3 and 4.',(skew?'₹110':'₹50')+' + ₹40 + ₹60 = ₹'+(skew?210:150)+' for Delhi.'][stage];
el('step').textContent=['Combine locally','Shuffle by city','Add subtotals','Replay'][stage];
}
el('step').onclick=()=>{stage=(stage+1)%4;draw()};
el('reset').onclick=el('skew').onchange=()=>{stage=0;draw()};draw();
el('quiz').onclick=e=>{if(e.target.tagName==='BUTTON')el('feedback').textContent=e.target.dataset.right?'Correct. Counts for the same city must come together.':'Try again. Can each worker do this independently?'};
})();