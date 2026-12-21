(() => {
'use strict';
const by = id => document.getElementById(id);
const routes = {
 lake: ['Data lake', 'All 4 raw records are retained. Prepare the receipt files before using them for a reliable sales report.'],
 warehouse: ['Data warehouse', '2 cleaned receipts are loaded into the sales table. SQL sales total: ₹650. The JSON footfall event and JPG are not part of this reporting feed.'],
 lakehouse: ['Lakehouse', 'All 4 raw records are retained in this design. A transactional sales table contains 2 cleaned receipts for SQL reporting: ₹650.']
};
const choices = [...by('routes').querySelectorAll('button')];
const output = by('mall-result');
let selected='lake';
function show(sent){
 const [title,detail] = routes[selected];
 output.className = 'mall-output '+selected;
 output.querySelector('strong').textContent = title+(sent ? ' result' : ' selected');
 output.querySelector('p').textContent = sent ? detail : 'Send the feed to inspect the result.';
 choices.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.mode===selected)));
}
choices.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.mode;show(false);}));
by('send').addEventListener('click',()=>show(true));
by('reset').addEventListener('click',()=>{selected='lake';show(false);});
const reasons={
 lake:'A lake can retain those raw files, but files alone do not give you transactional updates to the sales table.',
 warehouse:'A warehouse is a good choice for reporting, but the scenario specifically asks to keep raw files and manage the table on object storage.',
 lakehouse:'Correct. For example, use Delta Lake tables on object storage and update receipts by ID, while retaining raw inputs separately.'
};
const answers=[...by('quiz').querySelectorAll('button')];
answers.forEach(b=>b.addEventListener('click',()=>{answers.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));by('answer').hidden=false;by('answer').textContent=reasons[b.dataset.answer];}));
const theme=by('theme'), root=document.documentElement;
function sync(){const light=root.dataset.theme==='light';theme.textContent=light?'☾':'☀';theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');}
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch{}sync();});sync();
})();
