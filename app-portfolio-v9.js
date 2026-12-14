const projects=[{name:"E-Commerce Sales ETL",state:"completed",desc:"Distributed ETL for customer, order and payment datasets, with reusable cleaning and validation.",stack:["PySpark","Spark SQL","Parquet"],flow:["CSV","Bronze","Silver","Gold"],detail:"Schema-driven ingestion, null and duplicate handling, joins, window functions, caching and repartitioning. Outputs support sales analytics.",url:"https://github.com/satyam7869/Ecommerce-ETL-Project"},{name:"Dirty Café Data Cleaning",state:"completed",desc:"A practical data quality exercise in cleaning and profiling messy café sales records.",stack:["Python","Pandas","ETL"],flow:["Raw CSV","Profile","Clean"],detail:"Standardized inconsistent text, handled missing values, examined negatives and removed exact duplicate records."},{name:"E-Commerce Data Lakehouse",state:"ongoing",desc:"End-to-end lakehouse project focused on reproducible ingestion, cloud storage and data modelling.",stack:["AWS S3","PySpark","Databricks","Delta Lake"],flow:["Source","S3","Delta","Analytics"],detail:"Current focus: ingestion, metadata validation, S3 access and customer profiling. Snowflake, dbt and Airflow are planned integrations.",url:"https://github.com/satyam7869/ecommerce-lakehouse"},{name:"Real-time Streaming Pipeline",state:"upcoming",desc:"Planned hands-on project for processing streaming events and building a dependable event-driven system.",stack:["Kafka","Spark Streaming"],flow:["Events","Kafka","Spark"],detail:"Proposed scope: event ingestion, checkpointing, event-time handling and streaming aggregations."},{name:"Cloud Data Warehouse Pipeline",state:"upcoming",desc:"Planned analytics engineering project to develop transformations and scheduling in a modern warehouse.",stack:["Snowflake","dbt","Airflow"],flow:["Stage","Warehouse","dbt"],detail:"Proposed scope: incremental models, data quality tests and scheduled orchestration."}];
function renderProjects(f="all"){document.querySelector("#projectGrid").innerHTML=projects.filter(p=>f==="all"||p.state===f).map(p=>'<article class="project"><span class="status '+p.state+'">'+p.state[0].toUpperCase()+p.state.slice(1)+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="architecture">'+p.flow.map(t=>'<b>'+t+'</b>').join(" · ")+'</div><div class="tags">'+p.stack.map(t=>'<span class="tag">'+t+'</span>').join("")+'</div><details><summary>Project details</summary><p>'+p.detail+'</p>'+(p.url?'<a href="'+p.url+'" target="_blank" rel="noopener">View GitHub repository</a>':'')+'</details></article>').join("")}
function filter(id,render){document.querySelector(id).addEventListener("click",e=>{if(!e.target.matches("button"))return;document.querySelectorAll(id+" button").forEach(b=>{b.classList.toggle("active",b===e.target);b.setAttribute("aria-pressed",b===e.target)});render(e.target.dataset.filter)})}renderProjects();filter("#projectFilters",renderProjects);
const theme=document.querySelector("#theme");function applyTheme(t){document.documentElement.dataset.theme=t;theme.textContent=t==="dark"?"☀":"☾";theme.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");localStorage.setItem("theme",t)}applyTheme(localStorage.getItem("theme")||"dark");theme.onclick=()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
const menu=document.querySelector("#menu"), nav=document.querySelector(".navlinks");menu.onclick=()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",nav.classList.contains("open"))};nav.onclick=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")};
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector("#progress").style.width=(max>0?scrollY/max*100:0)+"%"}addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const guide=document.querySelector("#guide"),panel=document.querySelector("#guidePanel"),mascot=document.querySelector("#mascot"),pause=document.querySelector("#pauseGuide");let paused=matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("guidePause")==="true";function setPause(){guide.classList.toggle("paused",paused);pause.textContent=paused?"Resume animation":"Pause animation";if(paused)mascot.classList.remove("waving")}setPause();function openGuide(open){panel.hidden=!open;mascot.setAttribute("aria-expanded",open);mascot.querySelector(".mascot-bubble").textContent=open?"Close":"Hi!";if(open)wave()}mascot.onclick=()=>openGuide(panel.hidden);document.querySelector("#closeGuide").onclick=()=>openGuide(false);pause.onclick=()=>{paused=!paused;localStorage.setItem("guidePause",paused);setPause()};panel.querySelectorAll("a").forEach(a=>a.onclick=()=>openGuide(false));const messages={"about":"Let's get to know my background.","projects":"Filter projects by their current status.","experience":"Here's my professional journey.","writing":"Read my data engineering blog.","contact":"Let's connect!"};let last="";const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){last=e.target.id;document.querySelector("#guideMessage").textContent=messages[last]||"Explore my work!"}}},{rootMargin:"-20% 0px -50% 0px"});Object.keys(messages).forEach(id=>observer.observe(document.getElementById(id)));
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
