/* Same-origin skin: original pages own authentication, role checks and every action. */
(()=>{
  const frame=document.getElementById('backend'),skin=new URL('homecoming/newod-backend.css?v=8',location.href).href;
  const logo=new URL('homecoming/assets/logo.svg',location.href).href;
  function decorate(target){
    let doc;try{doc=target.contentDocument;if(!doc?.body)return;}catch{return;}
    if(doc.documentElement.dataset.homeSkin)return;doc.documentElement.dataset.homeSkin='true';
    if(target===frame)history.replaceState(null,'',location.pathname+target.contentWindow.location.search+target.contentWindow.location.hash);
    let viewport=doc.querySelector('meta[name=viewport]');if(!viewport){viewport=doc.createElement('meta');viewport.name='viewport';doc.head.append(viewport);}viewport.content='width=device-width,initial-scale=1';
    const link=doc.createElement('link');link.rel='stylesheet';link.href=skin;doc.head.append(link);doc.body.classList.add('home-admin');
    const title=doc.querySelector('.login-headline');if(title)title.innerHTML='時髦台菜，<br>溫暖家味。';
    for(const image of doc.querySelectorAll('.login-card-logo,.lc-logo,.sb-logo-img,#sidebar-logo'))image.src=logo;
    const sidebar=doc.querySelector('#sidebar,.sb');if(sidebar&&target.contentWindow.innerWidth<=760)sidebar.classList.add('collapsed');
    const nativeOpen=target.contentWindow.open.bind(target.contentWindow);
    target.contentWindow.open=function(url,...options){try{const next=new URL(url,target.contentWindow.location.href);if(next.origin===location.origin&&/\/admin04\.html$/i.test(next.pathname)){next.pathname=next.pathname.replace(/admin04\.html$/i,'NEWADM.html');return nativeOpen(next.href,...options);}}catch{}return nativeOpen(url,...options);};
    function nested(){doc.querySelectorAll('iframe').forEach(child=>{if(child.dataset.homeSkinBound)return;child.dataset.homeSkinBound='true';child.addEventListener('load',()=>decorate(child));decorate(child);});}
    nested();new MutationObserver(nested).observe(doc.body,{childList:true,subtree:true});
    if(target===frame){const show=()=>{frame.classList.add('ready');document.getElementById('loading').hidden=true;};link.addEventListener('load',show,{once:true});link.addEventListener('error',show,{once:true});}
  }
  frame.addEventListener('load',()=>decorate(frame));frame.src=frame.dataset.source+location.search;
})();
