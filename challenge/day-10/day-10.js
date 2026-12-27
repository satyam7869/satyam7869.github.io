
const el=id=>document.getElementById(id);
el('theme').onclick=()=>{let d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';el('theme').textContent=d.theme==='light'?'☾':'☀';try{localStorage.setItem('theme',d.theme)}catch{};el('theme').ariaLabel='Switch theme'};
function update(){
const c=Number(el('cores').value),p=Number(el('parts').value),n=Math.min(c,p),b=Math.ceil(p/c);
el('readout').textContent=n+' active  ·  '+(c-n)+' idle  ·  '+(100*n/c)+'% occupied';
el('chips').innerHTML=Array.from({length:c},(_,i)=>'<i class="'+(i<n?'busy':'')+'">'+(i+1)+'</i>').join('');
el('stats').textContent=(500/p>=1?500/p+' GB':500000/p+' MB')+' per partition  ·  '+b+(b===1?' batch':' batches');
el('hint').textContent=p<c?'This stage has fewer tasks than cores. Adding cores alone cannot help.':p===c?'Every core can take one task. Check whether each task has enough memory.':'All cores can be busy in the first batch. Smaller tasks may reduce spills, but more tasks add scheduling overhead.';
}
el('cores').onchange=el('parts').onchange=update;update();
el('quiz').onclick=e=>{if(e.target.tagName==='BUTTON')el('feedback').textContent=e.target.textContent==='0'?'Correct. All 32 tasks already have a core. The extra 32 cores would be idle.':'Try again. How many tasks are waiting after the first 32 start?'};
