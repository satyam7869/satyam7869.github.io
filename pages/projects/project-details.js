(() => {
  const sites={
    'sales-etl':{
      title:'E-Commerce Sales ETL', label:'COMPLETED PROJECT', anchor:'ecommerce-etl',
      summary:'A PySpark pipeline that turns customer, order and payment CSVs into validated data and sales analytics.',
      repo:'https://github.com/satyam7869/Ecommerce-ETL-Project',
      stack:['Python','PySpark','CSV','Parquet','GitHub'],
      brief:[
        ['Problem','Raw sales tables contain imperfect records and are stored separately. Reporting needs clean inputs and the right relationships between customers, orders and payments.'],
        ['What I built','Defined schemas, generated deliberately dirty test data, cleaned and joined the three datasets, then applied business transformations and wrote CSV and Parquet outputs.'],
        ['What it produces','Revenue and order KPIs, monthly trends, payment analysis and customer rankings. Cloud storage, Airflow and a BI dashboard were listed as future enhancements, not part of this run.']
      ],
      desc:['Follow the sources, Spark processing stages and analytical outputs.','Walk through dirty test data, schema checks, joins, business fields and KPI calculations.'],
      alt:['Flow from customer, order and payment CSVs through PySpark to analytical files.','Detailed ETL flow from validation and dirty-data testing to joins, business transformations and output.']
    },
    'dirty-cafe':{
      title:'Dirty Café Data Cleaning', label:'DATA QUALITY CASE STUDY', anchor:'dirty-cafe',
      summary:'A cleaning exercise on messy café sales data, focused on making the rules visible and the output trustworthy.',
      stack:['Python','Pandas','Data profiling','Data quality'],
      brief:[
        ['Problem','The source contains inconsistent labels, missing values, invalid quantities or prices, and repeated records. Those issues can distort sales totals.'],
        ['What I built','Profiled types, missing values and suspect records. Standardized text, represented missing labels consistently, filtered invalid numeric rows, and checked for exact duplicates.'],
        ['Interview talking point','Explain why quantities and unit prices must be positive for this exercise. Re-check the cleaned rows and avoid claiming a final count unless it comes from the final run.']
      ],
      desc:['Follow one retail dataset from raw CSV through profiling, cleaning and validation.','See the checks, the numeric filters, and the distinction between an exact duplicate and a valid repeated sale.'],
      alt:['Café sales CSV passes through profiling, cleaning rules and validation.','Detailed café cleaning flow with nulls, numeric validity and exact duplicate handling.']
    },
    'lakehouse':{
      title:'E-Commerce Data Lakehouse', label:'IN PROGRESS', anchor:'ecommerce-lakehouse',
      summary:'An e-commerce lakehouse built around repeatable ingestion, secure S3 access and distributed data processing.',
      repo:'https://github.com/satyam7869/ecommerce-lakehouse',
      stack:['Python','Boto3','AWS S3','Databricks','PySpark','Delta Lake'],
      brief:[
        ['Problem','Seven related e-commerce tables need a reliable path from source files to business-ready datasets. The source has about 14.3 million records, not a claim of an end-to-end processing run.'],
        ['Implemented','Python/Boto3 ingestion and file checks, AWS S3 raw storage, secure Databricks access through IAM and Unity Catalog, and PySpark profiling.'],
        ['In progress and planned','Bronze Delta table verification is in progress. Silver and Gold, Snowflake, dbt, Airflow and CI/CD are planned. See the status legend on each diagram.']
      ],
      desc:['Follow the data from source to storage, processing and analytics.','Walk through ingestion, file validation, retries, secure access and data quality checks.'],
      alt:['High-level Lakehouse design from Hugging Face through S3, Databricks and Delta Lake, with planned integrations labeled.','Low-level Lakehouse design with validation, checksum comparison, retries, secure access and profiling.']
    }
  };
  const $=id=>document.getElementById(id);
  const requested=document.body.dataset.project||new URLSearchParams(location.search).get('project');
  const key=Object.hasOwn(sites,requested)?requested:'lakehouse';
  const page=sites[key], viewport=$('viewport'), image=$('diagram'), diagrams=$('diagrams'), full=$('fullscreen');
  const root=document.documentElement, themeButton=$('project-theme');
  function applyTheme(value){
    const light=value==='light', label=light?'Switch to dark mode':'Switch to light mode';
    root.dataset.theme=light?'light':'dark';
    themeButton.textContent=light?'☾':'☀';
    themeButton.setAttribute('aria-label',label);
    themeButton.title=label;
  }
  applyTheme(root.dataset.theme);
  themeButton.addEventListener('click',()=>{
    applyTheme(root.dataset.theme==='light'?'dark':'light');
    try{localStorage.setItem('theme',root.dataset.theme);}catch{}
  });
  addEventListener('storage',event=>{
    if(event.key==='theme')applyTheme(event.newValue);
  });
  document.title=page.title+' | Satyam Prajapati';
  $('title').textContent=page.title; $('summary').textContent=page.summary; $('status').textContent=page.label;
  $('back').href='./#'+page.anchor;
  if(page.repo){$('repo').href=page.repo;$('repo').hidden=false;}else $('no-repo').hidden=false;
  const create=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el;};
  for(const [title,body] of page.brief){
    const a=create('article');a.append(create('h2',title),create('p',body));$('brief').append(a);
  }
  if(key==='sales-etl')$('brief').insertAdjacentHTML('beforeend',"<div class=\"evidence\"><h2>Repository evidence</h2><p>Audit of committed CSV files at commit <a href=\"https://github.com/satyam7869/Ecommerce-ETL-Project/tree/8247a58\" target=\"_blank\" rel=\"noopener\">8247a58</a>. Counts exclude headers; duplicate counts compare complete CSV rows. These are checks of saved artifacts, not a fresh Spark benchmark.</p><div class=\"table-scroll\"><table><thead><tr><th>Dataset</th><th>Raw rows</th><th>Raw exact duplicates</th><th>Dirty rows</th><th>Dirty exact duplicates</th></tr></thead><tbody><tr><td>Customers</td><td>99,441</td><td>0</td><td>99,451</td><td>10</td></tr><tr><td>Orders</td><td>99,441</td><td>0</td><td>99,451</td><td>10</td></tr><tr><td>Payments</td><td>103,886</td><td>0</td><td>103,896</td><td>10</td></tr></tbody></table></div><p><b>Saved output:</b> 103,887 rows in the committed joined CSV and 103,887 in the transformed CSV. The saved analytical revenue output is 16,008,872.12 (source currency, not independently reconciled).</p><p><b>Validation note:</b> the current cleaning runner writes only the final configured dataset because cleaning and writing are outside its loop. A complete clean rerun and revenue reconciliation remain to be verified; see the repository for code.</p><details><summary>How to reproduce</summary><p>Clone the repository, install its dependencies, review the cleaning-loop issue, and run the documented stages:</p><pre>git clone https://github.com/satyam7869/Ecommerce-ETL-Project.git\ncd Ecommerce-ETL-Project\npython -m venv .venv\n# Activate the environment\npip install -r requirements.txt\npython -m src.transformation.run_dirty_data\npython -m src.transformation.run_cleaning\npython -m src.transformation.join_data\npython -m src.transformation.customer_order_transformation\npython -m src.transformation.customer_order_payments_analytics</pre></details></div>");
  for(const tool of page.stack)$('stack').append(create('li',tool));
  let zoom=100;
  const setZoom=n=>{
    zoom=Math.max(100,Math.min(500,n));
    image.style.setProperty('--diagram-width',zoom+'%');
    $('scale').textContent=zoom+'%';
    $('out').disabled=zoom===100;$('in').disabled=zoom===500;
    if(zoom===100)viewport.scrollTo(0,0);
  };
  for(const id of ['overview','hld','lld']) $(id+'-link').href=location.pathname+location.search+'#'+id;
  const show=()=>{
    const section=['#hld','#lld'].includes(location.hash)?location.hash.slice(1):'overview';
    const isDiagram=section!=='overview';
    $('write-up').hidden=isDiagram;diagrams.hidden=!isDiagram;
    for(const id of ['overview','hld','lld']){
      const link=$(id+'-link');
      if(id===section)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    }
    if(!isDiagram)return;
    const i=section==='hld'?0:1;
    $('diagram-title').textContent=i?'Low-Level Design':'High-Level Design';
    $('diagram-description').textContent=page.desc[i];
    image.src='assets/architecture/'+key+'-'+section+'.svg'+(key==='lakehouse'?'':'?v=2');
    image.alt=page.alt[i];setZoom(100);
  };
  $('in').onclick=()=>setZoom(zoom+50);$('out').onclick=()=>setZoom(zoom-50);$('fit').onclick=()=>setZoom(100);
  if(document.fullscreenEnabled&&diagrams.requestFullscreen){
    full.hidden=false;
    full.onclick=async()=>{
      try {if(document.fullscreenElement)await document.exitFullscreen();else await diagrams.requestFullscreen();}
      catch {full.hidden=true;}
    };
    addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Exit full screen':'Full screen';});
  }
  addEventListener('hashchange',show);show();
})();
