(() => {
  const dialog=document.createElement('dialog'), grid=document.getElementById('projectGrid');
  if(!grid||typeof dialog.showModal!=='function')return;
  dialog.className='project-popup';
  dialog.setAttribute('aria-labelledby','project-popup-title');
  dialog.innerHTML=`<div class="project-popup-shell">
    <header class="project-popup-bar">
      <h2 id="project-popup-title">Project details</h2>
      <button type="button" class="project-popup-close" aria-label="Close project details" autofocus>×</button>
    </header>
    <iframe class="project-popup-frame" title="Project details" allow="fullscreen"></iframe>
  </div>`;
  document.body.append(dialog);
  const frame=dialog.querySelector('iframe'), title=dialog.querySelector('h2'), close=dialog.querySelector('button');
  let opener=null;
  const closePopup=()=>{if(dialog.open)dialog.close();};
  close.addEventListener('click',closePopup);
  dialog.addEventListener('click',event=>{if(event.target===dialog)closePopup();});
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    document.documentElement.classList.remove('project-popup-active');
    frame.removeAttribute('src');
    if(opener?.isConnected)opener.focus({preventScroll:true});
    opener=null;
  });
  frame.addEventListener('load',()=>{
    const doc=frame.contentDocument;
    if(!dialog.open||!doc)return;
    const back=doc.getElementById('back');
    if(!back)return;
    back.addEventListener('click',event=>{
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();closePopup();
    });
    doc.addEventListener('keydown',event=>{
      if(event.key!=='Escape'||doc.fullscreenElement||doc.querySelector('.corner-toggle[aria-expanded=true]'))return;
      event.preventDefault();closePopup();
    },true);
  });
  grid.addEventListener('click',event=>{
    const link=event.target.closest('a.project-page-link');
    if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||dialog.open)return;
    const destination=new URL(link.href);
    if(destination.origin!==location.origin||!/^\/pages\/projects\/(sales-etl|dirty-cafe|lakehouse)\/$/.test(destination.pathname))return;
    event.preventDefault();
    const name=link.closest('article')?.querySelector('h3')?.textContent?.trim()||'Project details';
    opener=link;
    title.textContent=name;
    frame.title=name+' project details';
    frame.src=destination.href;
    dialog.showModal();
    document.documentElement.classList.add('project-popup-active');
  });
  addEventListener('storage',event=>{
    // Keep the portfolio theme consistent when it is changed inside the popup.
    if(event.key!=='theme'||!['dark','light'].includes(event.newValue))return;
    const button=document.getElementById('theme');
    if(button&&document.documentElement.dataset.theme!==event.newValue)button.click();
  });
})();
