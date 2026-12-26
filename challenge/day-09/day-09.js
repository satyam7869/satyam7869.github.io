
const el=id=>document.getElementById(id),counts=[120,80,150,50];let timer;
el('theme').onclick=()=>{let d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';el('theme').textContent=d.theme==='light'?'☾':'☀';try{localStorage.setItem('theme',d.theme)}catch{};el('theme').ariaLabel='Switch theme'};
function draw(n,k){el('grid').innerHTML=counts.map((v,i)=>'<div class="'+(i>=n&&i<n+k?'active':'')+'">Partition '+(i+1)+'<b>'+(i<n?v:i<n+k?'Counting':'Ready')+'</b></div>').join('')}
function reset(){clearTimeout(timer);draw(0,0);el('msg').textContent='';el('run').disabled=false}
reset();el('cores').onchange=reset;
el('run').onclick=()=>{reset();let n=0,k=+el('cores').value;el('run').disabled=true;function tick(){draw(n,k);if(n>=4){el('msg').textContent='120 + 80 + 150 + 50 = 400 orders. Spark returns 400 to the driver.';el('run').disabled=false;return}let busy=Math.min(k,4-n);el('msg').textContent=busy+' running · '+(k-busy)+' idle cores · '+n+' completed';n+=busy;timer=setTimeout(tick,1500)}tick()};
el('quiz').onclick=e=>{if(e.target.tagName==='BUTTON')el('feedback').textContent=e.target.textContent==='4'?'Correct. Four tasks use four cores. The other 28 stay idle unless another workload can use them.':'Try again. Each running task uses one core. How many tasks are available?'};
