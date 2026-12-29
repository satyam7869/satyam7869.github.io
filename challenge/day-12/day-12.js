(()=>{
const pick=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const theme=pick('#theme')
function sync(){const dark=document.documentElement.dataset.theme==='dark';theme.textContent=dark?'☀':'☾';theme.ariaLabel='Switch to '+(dark?'light':'dark')+' mode'}
theme.onclick=()=>{const root=document.documentElement;root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch{}sync()};sync()
const buttons=all('.choices button'),bars=all('.bar'),steps=all('.route strong')
buttons.forEach(b=>b.onclick=()=>{
buttons.forEach(a=>a.setAttribute('aria-pressed',a===b))
if(bars.length){let sizes=b.dataset.flow.split(',').map(Number);bars.forEach((row,i)=>{let bar=row.querySelector('i');bar.style.width=sizes[i]+'%';bar.className=sizes[i]>25?'hot':'';row.querySelector('b').textContent=sizes[i]+' GB'})}
else b.dataset.flow.split(' → ').forEach((v,i)=>steps[i].textContent=v)
pick('.result').textContent=b.dataset.reason
})
buttons[bars.length?1:0].click()
const answers=all('.answers button')
answers.forEach(b=>b.onclick=()=>{answers.forEach(a=>a.setAttribute('aria-pressed',a===b));pick('.reaction').textContent=b.dataset.correct==='yes'?'Correct. '+pick('.answers').dataset.why:'Try again. Compare the choices with the example above.'})
})()
