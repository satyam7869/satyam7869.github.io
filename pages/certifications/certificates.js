(()=>{
'use strict';
const entries=[
 [
  "Introduction to Modern Data Engineering with Snowflake",
  "Snowflake via Coursera",
  "19 Dec 2026",
  "Data Engineering",
  "assets/certificates/19.webp",
  "https://coursera.org/verify/Z64WNFKYYMO3",
  "verified"
 ],
 [
  "Intro to Snowflake for Devs, Data Scientists, Data Engineers",
  "Snowflake via Coursera",
  "14 Dec 2026",
  "Data Engineering",
  "assets/certificates/20.webp",
  "https://coursera.org/verify/0FTIY641S3V7",
  "verified"
 ],
 [
  "Knowledge Check: Get Started with Databricks for Data Engineering",
  "Databricks Academy",
  "27 Oct 2026",
  "Data Engineering",
  "assets/certificates/07.webp",
  null,
  null
 ],
 [
  "SQL (Intermediate)",
  "HackerRank",
  "17 Jun 2022",
  "SQL",
  "assets/certificates/01.webp",
  null,
  null
 ],
 [
  "SQL (Basic)",
  "HackerRank",
  "17 Jun 2022",
  "SQL",
  "assets/certificates/02.webp",
  null,
  null
 ],
 [
  "Advanced SQL: Learn SQL Functions and Formulas",
  "upGrad",
  "2 Dec 2022",
  "SQL",
  "assets/certificates/17.webp",
  null,
  null
 ],
 [
  "Learn Database Design with MySQL: Introduction",
  "upGrad",
  "29 Nov 2022",
  "SQL",
  "assets/certificates/16.webp",
  null,
  null
 ],
 [
  "Learn Basic Python Programming",
  "upGrad",
  "25 Jul 2022",
  "Python",
  "assets/certificates/08.webp",
  null,
  null
 ],
 [
  "Exploratory Data Analysis In Excel",
  "upGrad",
  "17 Aug 2022",
  "Excel",
  "assets/certificates/09.webp",
  null,
  null
 ],
 [
  "Introduction To Data Analysis Using Excel",
  "upGrad",
  "6 Jul 2022",
  "Excel",
  "assets/certificates/04.webp",
  null,
  null
 ],
 [
  "The Complete Google Sheets Course - Google Spreadsheet Tips",
  "Udemy",
  "13 Jul 2022",
  "Spreadsheets",
  "assets/certificates/05.webp",
  "https://ude.my/UC-02cd271a-f3b1-4241-85d2-47c62c561b1e",
  "printed"
 ],
 [
  "Analysing Patterns In Data And Storytelling",
  "upGrad",
  "30 Sep 2022",
  "Analytics",
  "assets/certificates/11.webp",
  null,
  null
 ],
 [
  "Basics of Inferential Statistics",
  "upGrad",
  "21 Nov 2022",
  "Statistics",
  "assets/certificates/15.webp",
  null,
  null
 ],
 [
  "Linear Algebra for Analysis",
  "upGrad",
  "12 Dec 2022",
  "Mathematics",
  "assets/certificates/18.webp",
  null,
  null
 ],
 [
  "Artificial Intelligence In The Real World",
  "upGrad",
  "17 Oct 2022",
  "AI",
  "assets/certificates/14.webp",
  null,
  null
 ],
 [
  "Getting Influencer Marketing Right",
  "upGrad",
  "26 Sep 2022",
  "Marketing",
  "assets/certificates/10.webp",
  null,
  null
 ],
 [
  "Fundamentals Of Marketing",
  "upGrad",
  "30 Sep 2022",
  "Marketing",
  "assets/certificates/12.webp",
  null,
  null
 ],
 [
  "How Do Brands Leverage User Generated Content?",
  "upGrad",
  "30 Sep 2022",
  "Marketing",
  "assets/certificates/13.webp",
  null,
  null
 ],
 [
  "Mindset makeover - from distraction to action",
  "Udemy",
  "14 Jul 2022",
  "Professional Development",
  "assets/certificates/06.webp",
  "https://ude.my/UC-161b80fd-f58b-4e27-92ae-c63090744b40",
  "printed"
 ],
 [
  "EXL - Certified Business Intelligence Developer",
  "EduBridge Learning Pvt. Ltd.",
  "Jun 2022",
  "Business Intelligence",
  null,
  null,
  null
 ],
 [
  "Building ML Pipelines",
  "Scaler",
  "Jun 2022",
  "Machine Learning",
  null,
  null,
  null
 ],
 [
  "Cryptocurrency:Learn to Make Money Online",
  "Udemy",
  "May 2021",
  "Other",
  null,
  null,
  null
 ]
];
const $=id=>document.getElementById(id), div=(tag,cl,value)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(value)e.textContent=value;return e;};
const gallery=$('certificate-list'),modal=$('credential-image');
for(const [name,issuer,when,category,image,verify,linkState] of entries){
 const card=div('article','credential-card'),meta=div('div','credential-meta');
 if(image){
  const button=div('button','credential-media'),img=div('img');button.type='button';button.setAttribute('aria-label','Enlarge certificate: '+name);img.alt='';img.src=image;img.loading='lazy';button.append(img);
  button.addEventListener('click',()=>{$('credential-image-title').textContent=name;const full=modal.querySelector('img');full.src=image;full.alt='Certificate: '+name;modal.showModal();});card.append(button);
 }else card.append(div('p','credential-media','Certificate image not available'));
 meta.append(div('span','credential-tag',category),div('h3','',name),div('p','',[issuer,when].filter(Boolean).join(' · ')));
 if(verify){const link=div('a','credential-verify',linkState==='verified'?'Verify credential':'Issuer link (from certificate)');link.href=verify;link.target='_blank';link.rel='noopener noreferrer';meta.append(link);}
 card.dataset.category=category;card.append(meta);gallery.append(card);
}
const filter=$('credential-filter');for(const c of [...new Set(entries.map(x=>x[3]))].sort()){const op=div('option','',c);op.value=c;filter.append(op)}filter.addEventListener('change',()=>{let count=0;for(const card of gallery.children){card.hidden=filter.value!=='all'&&card.dataset.category!==filter.value;if(!card.hidden)count++}$('credential-count').textContent=count+' credential'+(count===1?'':'s')});
const b=$('theme'),root=document.documentElement;
function sync(){const light=root.dataset.theme==='light';b.textContent=light?'☾':'☀';b.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');}
b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch{}sync();});sync();
})();