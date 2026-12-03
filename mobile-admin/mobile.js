// This file is embedded into adm.html by build.cjs before the desktop boot code.
const mobileTitles={home:'文化首頁',notices:'公告提醒',orders:'訂單管理',campaigns:'活動代號',categories:'分類管理',menu:'菜單編輯',flavors:'口味定義',takeout:'時段管理',settings:'系統設定',report:'統計報表',photos:'照片管理'};
let mobileCurrentTab='home',mobileDrawerReturn=null,mobileUiFrame=0;
function mobileSetDrawer(open){
    const mask=document.getElementById('mobile-drawer-mask');
    const sidebar=document.getElementById('sidebar');
    if(open){mobileDrawerReturn=document.activeElement;sidebar.classList.remove('collapsed');}
    document.body.classList.toggle('mobile-drawer-open',open);mask.hidden=!open;
    sidebar.inert=!open;sidebar.setAttribute('aria-hidden',String(!open));
    document.getElementById('mobile-more').setAttribute('aria-expanded',String(open));
    if(open)sidebar.querySelector('.nav-btn')?.focus();else mobileDrawerReturn?.focus();
    mobileSyncTelegram();
}
function mobileRoute(tab){
    const button=document.getElementById('btn-'+tab);
    if(button)button.click();
}
function mobileUpdateShell(tab){
    mobileCurrentTab=tab;
    document.getElementById('mobile-page-title').textContent=mobileTitles[tab]||'真珠手機後台';
    const direct=['home','orders','menu','notices'];
    document.querySelectorAll('[data-mobile-tab]').forEach(button=>{
        const active=button.dataset.mobileTab===tab||(button.dataset.mobileTab==='more'&&!direct.includes(tab));
        if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
    const label=document.getElementById('admin-current-store-label')?.textContent||'真珠';
    const display=document.getElementById('mobile-store-name');
    if(display.textContent!==label)display.textContent=label;
    mobileWrapTables();mobileSyncTelegram();
}
function mobileWrapTables(){
    mobileCompactOrderHeaders();
    document.querySelectorAll('main table').forEach(table=>{
        if(table.closest('.mobile-table-scroll'))return;
        const wrap=document.createElement('div');wrap.className='mobile-table-scroll';
        wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','可橫向捲動的資料表');
        table.before(wrap);wrap.appendChild(table);
    });
}
function mobileCompactOrderHeaders(){
    document.querySelectorAll('.order-card>.order-header').forEach(header=>{
        if(header.dataset.mobileCompact)return;
        const name=header.querySelector('.order-name'),amount=header.querySelector('.order-amount');
        if(!name||!amount)return;
        header.dataset.mobileCompact='true';header.classList.add('mobile-order-header-compact');
        const nameWrap=document.createElement('div');nameWrap.className='mobile-order-name-wrap';name.before(nameWrap);nameWrap.appendChild(name);
        const directSpans=[...header.children].filter(node=>node.tagName==='SPAN'&&!node.classList.contains('order-badge'));
        directSpans.forEach(span=>{if(span.textContent.includes('外帶'))nameWrap.appendChild(span);else span.classList.add('mobile-order-phone');});
        const time=[...header.children].find(node=>node.tagName==='DIV'&&node.classList.contains('text-right'));
        if(time)time.classList.add('mobile-order-dates');
    });
}
function mobileInitOrderFilters(){
    const filters=document.getElementById('list-filters'),toolbar=filters.parentElement,card=toolbar.parentElement;
    card.id='mobile-order-filter-card';toolbar.classList.add('mobile-order-view-row');
    document.querySelector('#sec-orders>div:first-child').classList.add('mobile-order-kpi');
    const search=document.getElementById('filter-search');
    const searchRow=document.createElement('div');searchRow.className='mobile-order-search-row';
    const toggle=document.createElement('button');toggle.type='button';toggle.id='mobile-filter-toggle';toggle.className='btn btn-ghost btn-sm';toggle.textContent='篩選';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','mobile-order-filter-fields');
    const panel=document.createElement('div');panel.id='mobile-order-filter-fields';panel.hidden=true;
    searchRow.append(search,toggle);card.append(searchRow,panel);panel.appendChild(filters);
    const extra=document.getElementById('filter-expand');extra.classList.remove('hidden');panel.appendChild(extra);
    document.getElementById('filter-toggle-btn').hidden=true;
    toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));};
    let searchTimer;
    search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>loadOrders(),300);});
    search.addEventListener('keydown',event=>{if(event.key==='Enter'){clearTimeout(searchTimer);loadOrders();search.blur();}});
}
const mobileDesktopSwitchOrderView=switchOrderView;
switchOrderView=function(mode){
    const row=document.querySelector('.mobile-order-search-row'),panel=document.getElementById('mobile-order-filter-fields');
    if(row)row.hidden=mode!=='list';
    if(panel&&mode!=='list'){panel.hidden=true;document.getElementById('mobile-filter-toggle').setAttribute('aria-expanded','false');}
    const result=mobileDesktopSwitchOrderView(mode);
    if(mode==='list')document.getElementById('filter-expand').classList.remove('hidden');
    return result;
};
function mobileEditView(view){
    const modal=document.getElementById('order-edit-modal');modal.dataset.mobileEditView=view;
    document.querySelectorAll('[data-mobile-edit-tab]').forEach(button=>{
        button.setAttribute('aria-selected',String(button.dataset.mobileEditTab===view));
    });
}
function mobileSortControls(container,selector,kind){
    const rows=[...container.querySelectorAll(selector)];
    if(kind==='categories'&&categoryFiltersActive()){rows.forEach(row=>{const mount=row.cells[0];mount?.replaceChildren();mount?.classList.remove('mobile-sort-controls');});return;}
    rows.forEach((row,index)=>{
        row.draggable=false;
        const mount=kind==='menu'?row.firstElementChild:row.cells[0];
        if(!mount)return;
        mount.replaceChildren();mount.classList.add('mobile-sort-controls');
        for(const[direction,label,symbol]of[[-1,'上移','↑'],[1,'下移','↓']]){
            const button=document.createElement('button');button.type='button';button.textContent=symbol;
            button.title=label;button.setAttribute('aria-label',(kind==='menu'?'菜色':'分類')+label);
            button.disabled=index+direction<0||index+direction>=rows.length;
            button.onclick=async()=>{
                if(currentRole!=='Andy'&&tabPermissions[kind==='menu'?'menu':'categories']===false){toast('此功能僅可檢視','warn');return;}
                container.querySelectorAll('.mobile-sort-controls button').forEach(node=>node.disabled=true);
                try{
                    if(kind==='menu'){menuDragSrcId=row.dataset.id;await menuDrop({preventDefault(){},currentTarget:rows[index+direction]});}
                    else{catDragSrcId=row.dataset.catId;await catDrop({preventDefault(){},currentTarget:rows[index+direction]});}
                }finally{mobileSortControls(container,selector,kind);}
            };
            mount.appendChild(button);
        }
    });
}
const mobileDesktopLoadMenu=loadMenu;
loadMenu=async function(){await mobileDesktopLoadMenu();mobileSortControls(document.getElementById('menu-grid'),':scope>[data-id]','menu');};
const mobileDesktopLoadCats=loadCats;
loadCats=async function(){await mobileDesktopLoadCats();mobileSortControls(document.getElementById('cat-list-table'),':scope>tr.cat-drag-row','categories');};
const desktopSwitchTab=switchTab;
switchTab=async function(tab,options={}){
    mobileSetDrawer(false);mobileUpdateShell(tab);
    try{return await desktopSwitchTab(tab,options);}finally{mobileUpdateShell(tab);}
};
const desktopSwitchTakeout=switchTakeoutTab;
switchTakeoutTab=async function(){await desktopSwitchTakeout();mobileUpdateShell('takeout');};
toggleSidebar=function(){mobileSetDrawer(!document.body.classList.contains('mobile-drawer-open'));};
const desktopOpenEdit=openEditOrder;
openEditOrder=async function(id){mobileEditView('cart');await desktopOpenEdit(id);mobileSyncTelegram();};
const desktopBoot=bootAdmin;
bootAdmin=async function(){
    const{data:{session}}=await _s.auth.getSession();
    if(!session)return;
    const{data:membership,error}=await _s.from('store_users').select('store_id,role').eq('user_id',session.user.id).maybeSingle();
    if(error)throw error;
    if(!membership||(membership.role!=='Andy'&&!membership.store_id)){
        await _s.auth.signOut();document.getElementById('login-screen').classList.remove('hidden');
        throw new Error('此帳號尚未設定門市，請聯絡管理員');
    }
    const result=await desktopBoot();mobileUpdateShell(mobileCurrentTab);mobileInitTelegram();
    const params=new URLSearchParams(location.search);
    const orderId=params.get('order_id')||params.get('tgWebAppStartParam')||params.get('startapp')||window.Telegram?.WebApp?.initDataUnsafe?.start_param;
    if(orderId){
        const{data:order,error:orderError}=await applyStoreScope(_s.from('orders').select('*')).eq('id',orderId).maybeSingle();
        if(orderError)toast('訂單讀取失敗：'+orderError.message,'error');
        else if(!order)toast('找不到本店訂單或沒有存取權限','warn');
        else{
            await switchTab('orders');switchOrderView('list');
            window.ordersRef=[...(window.ordersRef||[]).filter(row=>String(row.id)!==String(order.id)),order];
            await openOrderCardModal(order.id);
        }
    }
    return result;
};
function mobileBack(){
    if(document.body.classList.contains('mobile-drawer-open')){mobileSetDrawer(false);return;}
    const openDialog=document.querySelector('dialog[open]');if(openDialog){openDialog.close();return;}
    if(!document.getElementById('edit-flavor-popup').classList.contains('hidden')){closeEditPop();return;}
    if(!document.getElementById('order-edit-modal').classList.contains('hidden')){closeEditModal();return;}
    const single=document.getElementById('single-order-modal');if(single){single.remove();return;}
    for(const[id,close]of[['set-modal',closeSetModal],['menu-modal',closeMenuModal],['announce-modal',closeAnnounceModal],['bot-modal',closeBotModal],['line-target-modal',closeTargetModal],['upload-photo-modal',closeUploadModal]]){
        const node=document.getElementById(id);if(node&&!node.classList.contains('hidden')){close();return;}
    }
    if(document.getElementById('flavor-modal').classList.contains('visible')){closeFlavorModal();return;}
    if(!document.getElementById('cal-day-modal').classList.contains('hidden')){document.getElementById('cal-day-modal').classList.add('hidden');return;}
    if(mobileCurrentTab!=='home')mobileRoute('home');
}
let mobileTelegramReady=false,mobileTelegramSignature='';
function mobileInitTelegram(){
    const tg=window.Telegram?.WebApp;if(!tg||mobileTelegramReady)return;
    mobileTelegramReady=true;
    try{tg.ready();tg.expand();tg.disableVerticalSwipes?.();tg.setHeaderColor('#002e27');tg.setBackgroundColor('#f8fafc');}catch(error){console.warn('Telegram appearance:',error);}
    tg.BackButton?.onClick(mobileBack);
    tg.MainButton?.setText('儲存訂單');
    tg.MainButton?.onClick(()=>{if(!document.getElementById('order-edit-modal').classList.contains('hidden'))saveOrderChange();});
    mobileSyncTelegram();
}
function mobileSyncTelegram(){
    const tg=window.Telegram?.WebApp;if(!tg||!mobileTelegramReady)return;
    const editing=!document.getElementById('order-edit-modal').classList.contains('hidden');
    const nested=!document.getElementById('edit-flavor-popup').classList.contains('hidden');
    const back=mobileCurrentTab!=='home'||document.body.classList.contains('mobile-drawer-open')||Boolean(document.querySelector('body>.fixed.inset-0:not(.hidden),#flavor-modal.visible,dialog[open]'));
    const signature=JSON.stringify([editing,nested,back]);if(signature===mobileTelegramSignature)return;
    mobileTelegramSignature=signature;
    try{if(back)tg.BackButton?.show();else tg.BackButton?.hide();if(editing&&!nested)tg.MainButton?.show();else tg.MainButton?.hide();}catch(error){console.warn('Telegram controls:',error);}
}
(function initMobileShell(){
    const modal=document.getElementById('order-edit-modal');
    const menu=modal.querySelector('[class~="w-2/3"]'),cart=modal.querySelector('[class~="w-1/3"]');
    menu.id='mobile-edit-menu-pane';cart.id='mobile-edit-cart-pane';menu.parentElement.classList.add('mobile-edit-body');
    const tabs=document.createElement('div');tabs.className='mobile-edit-tabs';tabs.setAttribute('role','tablist');
    tabs.innerHTML='<button type="button" role="tab" data-mobile-edit-tab="cart" aria-controls="mobile-edit-cart-pane" aria-selected="true" onclick="mobileEditView(\'cart\')">已選餐點</button><button type="button" role="tab" data-mobile-edit-tab="menu" aria-controls="mobile-edit-menu-pane" aria-selected="false" onclick="mobileEditView(\'menu\')">加入餐點</button>';
    menu.parentElement.before(tabs);menu.setAttribute('role','tabpanel');cart.setAttribute('role','tabpanel');mobileEditView('cart');
    mobileInitOrderFilters();
    document.getElementById('mobile-more').addEventListener('click',()=>mobileSetDrawer(true));
    document.getElementById('mobile-drawer-mask').addEventListener('click',()=>mobileSetDrawer(false));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('mobile-drawer-open'))mobileSetDrawer(false);});
    document.getElementById('sidebar').addEventListener('keydown',event=>{
        if(event.key!=='Tab'||!document.body.classList.contains('mobile-drawer-open'))return;
        const buttons=[...document.querySelectorAll('#sidebar button,#sidebar select')].filter(node=>node.getClientRects().length&&!node.disabled);
        const first=buttons[0],last=buttons.at(-1);
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    });
    const observer=new MutationObserver(records=>{
        records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1&&node.matches('dialog'))observer.observe(node,{attributes:true,attributeFilter:['open']});}));
        if(mobileUiFrame)return;
        mobileUiFrame=requestAnimationFrame(()=>{mobileUiFrame=0;mobileWrapTables();mobileSyncTelegram();});
    });
    observer.observe(document.querySelector('main'),{childList:true,subtree:true});
    observer.observe(document.body,{childList:true});
    document.querySelectorAll('body>.fixed.inset-0,#flavor-modal').forEach(node=>observer.observe(node,{attributes:true,attributeFilter:['class']}));
    new MutationObserver(()=>mobileUpdateShell(mobileCurrentTab)).observe(document.getElementById('admin-current-store-label'),{childList:true,subtree:true,characterData:true});
    mobileSetDrawer(false);mobileUpdateShell('home');
})();
