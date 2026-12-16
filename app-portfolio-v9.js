const skills=[["Programming & databases",[["Python","hands"],["SQL","hands"],["MySQL","hands"]]],["Distributed processing",[["PySpark","hands"],["Spark SQL","hands"],["Databricks","hands"],["Apache Spark","hands"]]],["Cloud & storage",[["AWS S3","hands"],["AWS IAM","hands"],["EC2","learning"],["Athena","learning"],["Glue","learning"],["Delta Lake","hands"]]],["Warehousing & modelling",[["Snowflake","learning"],["dbt","learning"],["Microsoft Fabric","planned"]]],["Orchestration & streaming",[["Airflow","learning"],["Kafka","learning"],["Spark Structured Streaming","planned"]]],["Analytics & engineering tools",[["Pandas","hands"],["NumPy","hands"],["Power BI","hands"],["Git","hands"],["Docker","learning"],["CI/CD","planned"]]]];
const projects=[{name:"E-Commerce Sales ETL",projectPage:"sales-etl",state:"completed",desc:"Distributed ETL for customer, order and payment datasets, with reusable cleaning and validation.",stack:["PySpark","Spark SQL","Parquet"],flow:["CSV","Bronze","Silver","Gold"],detail:"Schema-driven ingestion, null and duplicate handling, joins, window functions, caching and repartitioning. Outputs support sales analytics.",url:"https://github.com/satyam7869/Ecommerce-ETL-Project"},{name:"Dirty Café Data Cleaning",id:"dirty-cafe",projectPage:"dirty-cafe",state:"completed",desc:"A practical data quality exercise in cleaning and profiling messy café sales records.",stack:["Python","Pandas","ETL"],flow:["Raw CSV","Profile","Clean"],detail:"Standardized inconsistent text, handled missing values, examined negatives and removed exact duplicate records."},{name:"E-Commerce Data Lakehouse",id:"ecommerce-lakehouse",projectPage:"lakehouse",state:"ongoing",desc:"End-to-end lakehouse project focused on reproducible ingestion, cloud storage and data modelling.",stack:["AWS S3","PySpark","Databricks","Delta Lake"],flow:["Source","S3","Delta","Analytics"],detail:"Current focus: ingestion, metadata validation, S3 access and customer profiling. Snowflake, dbt and Airflow are planned integrations.",url:"https://github.com/satyam7869/ecommerce-lakehouse"},{name:"Real-time Streaming Pipeline",state:"upcoming",desc:"Planned hands-on project for processing streaming events and building a dependable event-driven system.",stack:["Kafka","Spark Streaming"],flow:["Events","Kafka","Spark"],detail:"Proposed scope: event ingestion, checkpointing, event-time handling and streaming aggregations."},{name:"Cloud Data Warehouse Pipeline",state:"upcoming",desc:"Planned analytics engineering project to develop transformations and scheduling in a modern warehouse.",stack:["Snowflake","dbt","Airflow"],flow:["Stage","Warehouse","dbt"],detail:"Proposed scope: incremental models, data quality tests and scheduled orchestration."}];
const brandIcons = {
 "Python":"logos:python","MySQL":"logos:mysql-icon","Apache Spark":"logos:apache-spark",
 "AWS S3":"logos:aws-s3","AWS IAM":"logos:aws-iam","EC2":"logos:aws-ec2","Athena":"logos:aws-athena","Glue":"logos:aws-glue","Delta Lake":"https://raw.githubusercontent.com/delta-io/delta/master/docs/src/assets/delta-lake-logo-light.svg",
 "Snowflake":"logos:snowflake-icon","dbt":"logos:dbt-icon","Microsoft Fabric":"https://raw.githubusercontent.com/DamoBird365/microsoft-cloud-icons/master/icons/fabric/fabric.svg","Airflow":"logos:airflow-icon","Kafka":"logos:kafka-icon",
 "Pandas":"logos:pandas-icon","NumPy":"logos:numpy","Power BI":"logos:microsoft-power-bi","Git":"logos:git-icon","Docker":"logos:docker-icon"
};
const brandAlternates={"Delta Lake":"logos:delta-lake","Microsoft Fabric":"simple-icons:microsoftfabric","Snowflake":"logos:snowflake","Airflow":"logos:apache-airflow","Kafka":"simple-icons:apachekafka","Pandas":"devicon:pandas","Power BI":"simple-icons:powerbi","NumPy":"devicon:numpy"};
const genericIcons={
 "Databricks":'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 7 18 10-18 10L6 17 24 7Zm18 18L24 35 6 25m36 8L24 43 6 33" fill="none" stroke="#ff624f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 'PySpark':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="10" fill="#163a62"/><path d="m15 16-7 8 7 8m18-16 7 8-7 8" fill="none" stroke="#82caff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="28" text-anchor="middle" fill="#ffdb77" font-family="system-ui,sans-serif" font-size="12" font-weight="750">Py</text></svg>',
 'Spark SQL':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="10" fill="#443374"/><rect x="11" y="12" width="26" height="24" rx="3" fill="none" stroke="#efe6ff" stroke-width="2.4"/><path d="M11 20h26M11 28h26M23 20v16" fill="none" stroke="#cfb7ff" stroke-width="2.4"/></svg>',
 'Spark Structured Streaming':'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="10" fill="#075451"/><path d="M10 25h7l4-10 5 19 5-11h7m-4-5 5 5-5 5" fill="none" stroke="#a7f3df" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 "SQL":'<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="12" rx="15" ry="7" fill="#3b82f6"/><path d="M9 12v24c0 4 7 7 15 7s15-3 15-7V12M9 24c0 4 7 7 15 7s15-3 15-7" fill="none" stroke="#3b82f6" stroke-width="3"/></svg>',
 "CI/CD":'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 24c-5-8-9-11-14-8-9 5-7 19 2 19 6 0 10-6 12-11 5-8 9-11 14-8 9 5 7 19-2 19-6 0-10-6-12-11z" fill="none" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round"/></svg>'
};
function iconUrl(id){return id.startsWith("https://")?id:"https://api.iconify.design/"+id.replace(":","/")+".svg"}
function renderSkills(f="hands"){
 document.querySelector("#skillGrid").innerHTML=skills.map(([name,tags])=>{
  const visible=tags.filter(t=>t[1]===f);
  return visible.length?'<article class="skill"><h3>'+name+'</h3><ul class="skill-icons">'+visible.map(([t,status])=>{
   const icon=brandIcons[t];
   const content=icon?'<img class="tech-logo" src="'+iconUrl(icon)+'" alt="" data-tech="'+t+'" loading="eager"><span class="tech-fallback" aria-hidden="true" hidden>'+t.match(/\b\w/g).slice(0,3).join('').toUpperCase()+'</span>':genericIcons[t];
   return '<li class="tech-tile '+status+'" data-tech-name="'+t+'"><span class="tech-mark" aria-hidden="true">'+content+'</span><span class="tech-label">'+t+'</span></li>'
  }).join("")+'</ul></article>':""
 }).join("");
 document.querySelectorAll(".tech-logo").forEach(img=>{
  const t=img.dataset.tech;
  function fallback(){img.hidden=true;img.nextElementSibling.hidden=false}
  img.addEventListener("error",()=>{if(brandAlternates[t]&&!img.dataset.retried){img.dataset.retried="1";img.src=iconUrl(brandAlternates[t])}else fallback()});
  if(img.complete&&!img.naturalWidth){if(brandAlternates[t]){img.dataset.retried="1";img.src=iconUrl(brandAlternates[t])}else fallback()}
 });
}
function renderProjects(f="all"){
  document.querySelector("#projectGrid").innerHTML=projects.filter(p=>f==="all"||p.state===f).map(p=>
    '<article class="project"'+(p.id?' id="'+p.id+'"':'')+'><span class="status '+p.state+'">'+p.state[0].toUpperCase()+p.state.slice(1)+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="architecture">'+p.flow.map(t=>'<b>'+t+'</b>').join(" · ")+'</div><div class="tags">'+p.stack.map(t=>'<span class="tag">'+t+'</span>').join("")+'</div>'+
    (p.projectPage
      ? '<a class="project-page-link" href="project-details.html?project='+p.projectPage+'" target="_blank" rel="noopener" aria-label="Project details: '+p.name+' (opens in a new tab)">Project details</a>'
      : '<details><summary>Project details</summary><p>'+p.detail+'</p></details>')+
    '</article>'
  ).join("");
}
function filter(id,render){document.querySelector(id).addEventListener("click",e=>{if(!e.target.matches("button"))return;document.querySelectorAll(id+" button").forEach(b=>{b.classList.toggle("active",b===e.target);b.setAttribute("aria-pressed",b===e.target)});render(e.target.dataset.filter)})}renderSkills();renderProjects();filter("#skillFilters",renderSkills);filter("#projectFilters",renderProjects);
const theme=document.querySelector("#theme");function applyTheme(t){document.documentElement.dataset.theme=t;theme.textContent=t==="dark"?"☀":"☾";theme.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");localStorage.setItem("theme",t)}applyTheme(localStorage.getItem("theme")||"dark");theme.onclick=()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
const menu=document.querySelector("#menu"), nav=document.querySelector(".navlinks");menu.onclick=()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",nav.classList.contains("open"))};nav.onclick=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")};
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector("#progress").style.width=(max>0?scrollY/max*100:0)+"%"}addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const guide=document.querySelector("#guide"),panel=document.querySelector("#guidePanel"),mascot=document.querySelector("#mascot"),pause=document.querySelector("#pauseGuide");let paused=matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("guidePause")==="true";function setPause(){guide.classList.toggle("paused",paused);pause.textContent=paused?"Resume animation":"Pause animation";if(paused)mascot.classList.remove("waving")}setPause();function openGuide(open){panel.hidden=!open;mascot.setAttribute("aria-expanded",open);mascot.querySelector(".mascot-bubble").textContent=open?"Close":"Hi!";if(open)wave()}mascot.onclick=()=>openGuide(panel.hidden);document.querySelector("#closeGuide").onclick=()=>openGuide(false);pause.onclick=()=>{paused=!paused;localStorage.setItem("guidePause",paused);setPause()};panel.querySelectorAll("a").forEach(a=>a.onclick=()=>openGuide(false));const messages={"about":"Let's get to know my background.","skills":"Explore my hands-on skills and what I'm learning.","projects":"Filter projects by their current status.","experience":"Here's my professional journey.","writing":"Read my data engineering blog.","contact":"Let's connect!"};let last="";const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){last=e.target.id;document.querySelector("#guideMessage").textContent=messages[last]||"Explore my work!"}}},{rootMargin:"-20% 0px -50% 0px"});Object.keys(messages).forEach(id=>observer.observe(document.getElementById(id)));
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
let waveTimeout;
function wave(){
  if(paused||reducedMotion.matches||document.hidden)return;
  clearTimeout(waveTimeout);
  mascot.classList.remove("waving");
  void mascot.offsetWidth;
  mascot.classList.add("waving");
  waveTimeout=setTimeout(()=>mascot.classList.remove("waving"),1700);
}
mascot.addEventListener("pointerenter",wave);
setTimeout(wave,1200);
setInterval(()=>{if(panel.hidden)wave()},14000);
// Only switch from the visible fallback to the animated sprite after it loads.
const waveImage=new Image();
waveImage.onload=()=>mascot.classList.add("sprite-ready");
waveImage.onerror=()=>mascot.classList.remove("sprite-ready");
waveImage.src="assets/avatar-wave.png";

// Connect popover: click toggle, outside click, Escape and selection dismiss it.
const connectToggle=document.querySelector("#connectToggle");
const connectMenu=document.querySelector("#connectMenu");
function setConnect(open){connectMenu.hidden=!open;connectToggle.setAttribute("aria-expanded",String(open))}
connectToggle.addEventListener("click",()=>setConnect(connectMenu.hidden));
document.addEventListener("click",e=>{if(!e.target.closest(".connect-wrap"))setConnect(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!connectMenu.hidden){setConnect(false);connectToggle.focus()}});
connectMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setConnect(false)));
