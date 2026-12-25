(()=>{
'use strict';
const $=id=>document.getElementById(id);
const orders=[
 {time:'12:00',id:'O101',value:240,label:'O101 arrives: ₹240.'},
 {time:'12:01',id:'O102',value:160,label:'O102 arrives: ₹160.'},
 {time:'12:02',id:'O102',value:160,label:'O102 is retried: both dashboards count it only once.'},
 {time:'12:03',id:'O103',value:310,label:'O103 arrives: ₹310.'}
];
const rupees=n=>'₹'+n.toLocaleString('en-IN');
let step=0;
function render(){
 const seen=new Map(orders.slice(0,step).map(e=>[e.id,e.value]));
 const total=[...seen.values()].reduce((a,b)=>a+b,0);
 const done=step===orders.length+1, order=orders[step-1];
 $('clock').textContent=done?'12:05':order?.time||'11:59';
 $('event').textContent=done?'The scheduled batch processes all four events and keeps three distinct orders.':order?.label||'The lunch feed is ready. No orders have arrived yet.';
 $('batch-total').textContent=rupees(done?total:0);
 $('stream-total').textContent=rupees(total);
 $('batch-info').textContent=done?seen.size+' orders included':step?step+' '+(step===1?'event':'events')+' waiting for 12:05':'Waiting for the 12:05 run';
 $('stream-info').textContent=step?seen.size+' distinct '+(seen.size===1?'order':'orders')+' counted':'Listening for new orders';
 $('next').textContent=done?'Replay complete':step===orders.length?'Run the 12:05 batch':'Send next event';
 $('next').disabled=done;
 $('takeaway').hidden=!done;
}
$('next').addEventListener('click',()=>{if(step<=orders.length){step++;render();}});
$('reset').addEventListener('click',()=>{step=0;render();});
function updateTheme(){const light=document.documentElement.dataset.theme==='light';$('theme').textContent=light?'☾':'☀';$('theme').setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');}
$('theme').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;try{localStorage.setItem('theme',next)}catch{}updateTheme();});
document.querySelectorAll('.answers button').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.answers button').forEach(b=>{b.classList.remove('right','wrong');b.setAttribute('aria-pressed',String(b===btn));});
 const correct=btn.dataset.correct==='yes';btn.classList.add(correct?'right':'wrong');
 const out=$('quiz-feedback');out.hidden=false;out.textContent=correct?'Correct. Kitchen staff need fresh events to act. Closing sales can wait for one batch.':'Not quite. The kitchen needs the faster updates; the closing report can wait.';
}));
updateTheme();render();
})();