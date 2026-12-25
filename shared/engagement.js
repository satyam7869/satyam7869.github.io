/* Anonymous first-party interactions. No cookies, names, emails, IPs, raw URLs,
   search terms, or browser/visitor identifiers sent to the event store. */
(()=>{'use strict';
 let projectPopup=false;
 try{projectPopup=window.parent!==window&&window.parent.location.origin===window.location.origin&&!!document.body.dataset.project}catch{}
 const key='satyam-engagement-v1', queueKey='satyam-engagement-queue-v1', path=location.pathname;
 const day=path.match(/\/challenge\/day-(\d\d)\//)?.[1];
 const allowed={
 page_view:/^(portfolio|challenge|journey|certifications|projects|lab|project-(sales-etl|dirty-cafe|lakehouse)|day-(0[1-9]|1[0-9]|2[01]))$/,
 resume_download:/^portfolio$/, project_open:/^(sales-etl|dirty-cafe|lakehouse)$/, demo_complete:/^etl-story$/,
 lesson_complete:/^day-(0[1-9]|1[0-9]|2[01])$/, return_visit:/^portfolio$/,
 exercise_complete:/^(sql-filter|sql-duplicates|sql-revenue|sql-quality|weekly)$/};
 // Worker serving this private preview handles /api/engagement/event. This
 // same script on static GitHub Pages does NOT send events anywhere by default.
 const enabled=false; // No remote event endpoint until production collector is authorized and verified.
 function read(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
 function save(data){try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
 let busy=false,memoryQueue=[];
 function readQueue(){try{return JSON.parse(localStorage.getItem(queueKey)||'[]')}catch{return memoryQueue}}
 function writeQueue(q){memoryQueue=q.slice(-100);try{localStorage.setItem(queueKey,JSON.stringify(memoryQueue))}catch{}}
 function send(payload){if(!enabled)return;const q=readQueue();q.push(payload);writeQueue(q);void flush()}
 async function flush(){
   if(!enabled||busy)return;busy=true;
   try {
    for(let i=0;i<100;i++){const payload=readQueue()[0];if(!payload)break;
     let result;try{result=await fetch('/api/engagement/event',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),keepalive:true,credentials:'same-origin',cache:'no-store'});}catch{break}
     if(result.ok||result.status===400||result.status===413||result.status===415){
       writeQueue(readQueue().filter(x=>x.id!==payload.id));
     }else break;
    }
   }finally{busy=false}
 }
 function record(name,subject='portfolio'){
   if(!Object.hasOwn(allowed,name)||!allowed[name].test(subject))return;
   const d=read();d.counts=d.counts||{};const label=name+':'+subject;d.counts[label]=(d.counts[label]||0)+1;save(d);
   if(enabled&&globalThis.crypto?.randomUUID)send({id:crypto.randomUUID(),name,subject});
   window.dispatchEvent(new CustomEvent('portfolio:engagement',{detail:{name,subject}}));
 }
 function pageLabel(){
   if(day)return 'day-'+day;
   if(document.body.dataset.project)return 'project-'+document.body.dataset.project;
   if(path.includes('/challenge/'))return 'challenge';
   if(path.includes('/journey/'))return 'journey';
   if(path.includes('/certifications/'))return 'certifications';
   if(path.includes('/projects/'))return 'projects';
   if(path.includes('/lab/')||path.includes('/data-lab/'))return 'lab';
   return 'portfolio';
 }
 if(!projectPopup){record('page_view',pageLabel());
   const date=new Date().toISOString().slice(0,10),d=read();
   if(d.lastVisit!==date){if(d.lastVisit)record('return_visit');const next=read();next.lastVisit=date;save(next)}
 }
 if(document.body.dataset.project)record('project_open',document.body.dataset.project);
 document.addEventListener('click',e=>{
   const a=e.target.closest('a.resume-download');if(a)record('resume_download');
 });
 // The learner explicitly marks completion; this is completion rather than just an answered quiz.
 window.addEventListener('learning:completed',e=>{
  if(!day||e.detail?.day!==day)return;
  const state=read();state.lessons=state.lessons||{};if(state.lessons[day])return;state.lessons[day]=true;save(state);record('lesson_complete','day-'+day)
 });
 window.addEventListener('online',flush);
 void flush();
 window.portfolioEngagement={record,counts:()=>({...read().counts})};
})();
