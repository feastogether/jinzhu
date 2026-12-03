/* Layout only; authentication and tab permissions remain in admin04. */
(()=>{
  const sidebar=document.getElementById('sidebar');if(!sidebar)return;
  const logo=document.getElementById('sidebar-logo');if(logo&&!logo.getAttribute('src'))logo.src='homecoming/assets/logo.svg';
  const mobile=document.body.classList.contains('mobile-admin');
  const toggle=sidebar.querySelector('button[onclick="toggleSidebar()"]');
  const sync=()=>{
    const collapsed=sidebar.classList.contains('collapsed');
    if(toggle){toggle.setAttribute('aria-expanded',String(mobile||!collapsed));toggle.setAttribute('aria-label',collapsed?'展開側邊選單':'收合側邊選單');toggle.title=collapsed?'展開側邊選單':'收合側邊選單';}
    sidebar.querySelectorAll('.nav-btn').forEach(button=>{const label=button.querySelector('.nav-label')?.textContent?.trim();if(label){button.title=label;button.setAttribute('aria-label',label);}});
    const logout=sidebar.querySelector('button[onclick="doLogout()"]');if(logout){logout.title='登出';logout.setAttribute('aria-label','登出');}
  };
  if(!mobile&&innerWidth<=760)sidebar.classList.add('collapsed');
  sync();new MutationObserver(sync).observe(sidebar,{attributes:true,attributeFilter:['class']});
})();
