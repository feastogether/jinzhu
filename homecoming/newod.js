/* Presentation adapters. Validation, prices, payloads and permissions remain in the original engine. */
(()=>{
  const L=window.JZ_NEWOD_LANGUAGES,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const copy={
    zh:{s1Sub:'時髦台菜，溫暖家味。',modeSelectTitle:'今天，想怎麼吃？',dineInDate:'哪天回家吃飯？',selectDateHint:'先選日子，把這一餐留給家人。',takeoutTime:'什麼時候把家味帶走？',selectPickupHint:'選好日期，再選店家開放的取餐時間。',pickDate:'選個好日子',nameLabel:'怎麼稱呼你？',namePh:'請填原訂位姓名',phoneLabel:'留個聯絡電話',phonePh:'方便門市與你確認這一餐',enterBtn:'挑今天的家常菜',cartBtn:'看看這一桌',addBtn:'端上這一桌',previewTitle:'今天，這樣吃',submitBtn:'交給真珠準備',continueBtn:'接著，留個名字',s3t1:'家常味，正在用心準備。',s3t2:'如需更改菜色，請致電或透過 LINE 聯繫這間真珠：',upsellSkip:'這一桌剛剛好，送出',upsellConfirm:'一起準備，送出',toastAdded:'已經加進這一桌了',menuQuery:'訂單查詢'},
    en:{s1Sub:'Taiwanese flavors, warmth of home.',modeSelectTitle:'How shall we enjoy our meal?',dineInDate:'When are you coming home?',selectDateHint:'Choose a day to share with the people you love.',takeoutTime:'When shall we have it ready?',selectPickupHint:'Choose a date and an available pickup time.',pickDate:'Choose a date',nameLabel:'What shall we call you?',namePh:'Name used for your reservation',phoneLabel:'Your contact number',phonePh:'So the restaurant can confirm your meal',enterBtn:'Choose home-style favorites',cartBtn:'See our table',addBtn:'Add to our table',previewTitle:'Our meal today',submitBtn:'Let Jin-Zhu prepare it',continueBtn:'Next, leave your name',s3t1:'Your home-style flavors will be prepared with care.',s3t2:'To change your meal, contact this restaurant by phone or LINE:',upsellSkip:'Our table is ready · Submit',upsellConfirm:'Prepare these too · Submit',toastAdded:'Added to your table',menuQuery:'Order tracking'},
    ja:{s1Sub:'おしゃれな台湾料理、温かな家庭の味。',modeSelectTitle:'今日は、どこで食べましょう？',dineInDate:'いつ、食べに帰ってきますか？',selectDateHint:'大切な人と囲む食卓の日を選びましょう。',takeoutTime:'いつ、お持ち帰りにしますか？',selectPickupHint:'日付と店舗の受取可能な時間をお選びください。',pickDate:'日付をお選びください',nameLabel:'お名前を教えてください',namePh:'ご予約時のお名前',phoneLabel:'ご連絡先のお電話番号',phonePh:'店舗からの確認に使用します',enterBtn:'今日の家庭料理を選ぶ',cartBtn:'今日の食卓を見る',addBtn:'食卓に加える',previewTitle:'今日は、こんなごはん',submitBtn:'真珠に準備をお願いする',continueBtn:'次に、お名前を',s3t1:'心を込めて、家庭の味をご用意します。',s3t2:'料理の変更は、ご利用店舗へ電話またはLINEでご連絡ください。',upsellSkip:'この内容で送信',upsellConfirm:'一緒に準備して送信',toastAdded:'今日の食卓に加えました',menuQuery:'注文照会'},
    ko:{s1Sub:'세련된 대만 요리, 따뜻한 집밥.',modeSelectTitle:'오늘은 어떻게 드실까요?',dineInDate:'언제 식사하러 오시나요?',selectDateHint:'소중한 사람들과 함께할 날을 골라 주세요.',takeoutTime:'언제 포장해 드릴까요?',selectPickupHint:'날짜와 매장의 가능한 픽업 시간을 선택해 주세요.',pickDate:'날짜를 선택해 주세요',nameLabel:'어떻게 불러 드릴까요?',namePh:'예약할 때 사용한 이름',phoneLabel:'연락처를 남겨 주세요',phonePh:'매장에서 식사 내용을 확인할 때 사용합니다',enterBtn:'오늘의 집밥 고르기',cartBtn:'오늘의 한 상 보기',addBtn:'한 상에 더하기',previewTitle:'오늘은 이렇게 먹어요',submitBtn:'진주에 준비 맡기기',continueBtn:'다음으로, 이름 남기기',s3t1:'정성껏 집밥의 맛을 준비하겠습니다.',s3t2:'메뉴 변경은 해당 매장으로 전화 또는 LINE으로 연락해 주세요.',upsellSkip:'이대로 주문 보내기',upsellConfirm:'함께 준비해 주문 보내기',toastAdded:'오늘의 한 상에 더했어요',menuQuery:'주문 조회'}
  };
  for(const lang of ['zh','en','ja','ko']){Object.assign(I18N[lang],L.ui[lang],copy[lang]);Object.assign(I18N[lang],{dineIn:L.ui[lang].dine,takeout:L.ui[lang].takeaway,pickupDate:L.ui[lang].date,pickupTimeLabel:L.ui[lang].mealGroup,totalLabel:L.ui[lang].total});}
  const put=(el,value)=>{if(el&&el.textContent!==value)el.textContent=value;};
  const storeNames={wenxin:['Taichung Wenxin','台中文心店','타이중 원신점'],qsquare:['Qsquare','京站店','징잔점'],nanshan:['Breeze Nanshan','微風南山店','브리즈 난산점'],yonghe:['Yonghe','永和店','융허점'],xiaobitan:['Xiaobitan','小碧潭店','샤오비탄점'],taoyuan:['Zhongmao','中茂店','중마오점'],zhubei:['Zhubei','竹北店','주베이점'],lalaport:['LaLaport Taichung','LaLaport台中店','라라포트 타이중점'],xiaobeimen:['Xiaobeimen','小北門店','샤오베이먼점'],esky:['E SKY','義享店','이샹점']};
  function storeLabel(store){if(!store)return '';if(curLang==='zh')return store.name;const slug=store.slug||DEFAULT_STORES.find(s=>s.name===store.name)?.slug;return store['name_'+curLang]||storeNames[slug]?.[{en:0,ja:1,ko:2}[curLang]]||store.name;}
  const oldName=getLangName;getLangName=function(item,field){if(curLang==='zh'||item[field+'_'+curLang]?.trim())return oldName(item,field);const sibling=menuData.find(i=>i.name===item.name&&i[field+'_'+curLang]?.trim());return sibling?.[field+'_'+curLang]||L.translate(item[field]||'',curLang);};
  const oldCat=getLangCatName;getLangCatName=cat=>curLang==='zh'||cat['name_'+curLang]?.trim()?oldCat(cat):L.translate(cat.name,curLang);
  const oldApply=applyLang;applyLang=function(){oldApply();refresh();};
  const oldToast=showToast;showToast=function(message){$$('.toast').forEach(n=>n.remove());const exact={'請選擇預約日期':'fillDate','請選擇取餐日期':'fillPickup','請選擇取餐時間':'fillTime','請至少選一項':'atLeast'};oldToast(exact[message]?t(exact[message]):/^送出失敗/.test(message)?t('sendFailed'):L.phrase(message,curLang));};
  const hero=$('#kv-bg'),photo=new URL('homecoming/assets/home.webp',location.href).href;
  const fixPhoto=()=>{if(hero.src!==photo)hero.src=photo;};fixPhoto();new MutationObserver(fixPhoto).observe(hero,{attributes:true,attributeFilter:['src']});$('#main-logo').src='homecoming/assets/logo.svg';
  let meal='all';const mealOf=time=>Number(String(time).split(':')[0])<16?'lunch':'dinner';
  function updateTimes(){
    const grid=$('#time-slot-grid');if(!grid)return;let controls=$('.newod-meals');
    if(!controls){controls=document.createElement('div');controls.className='newod-meals';controls.setAttribute('role','group');grid.before(controls);controls.addEventListener('click',event=>{const button=event.target.closest('[data-meal]');if(!button)return;meal=button.dataset.meal;if(pickupTime&&meal!=='all'&&mealOf(pickupTime)!==meal)updateSlotsForDate($('#pickup-date-sel')?.value||'');updateTimes();});}
    controls.setAttribute('aria-label',t('mealGroup'));const slots=[...grid.querySelectorAll('[data-time]')],groups=['all','lunch','dinner'].filter(id=>id==='all'||slots.some(b=>mealOf(b.dataset.time)===id));if(!groups.includes(meal))meal='all';
    const signature=JSON.stringify([groups,meal,curLang]);if(controls.dataset.signature!==signature){controls.dataset.signature=signature;controls.replaceChildren(...groups.map(id=>{const b=document.createElement('button');b.type='button';b.dataset.meal=id;b.textContent=t(id);b.setAttribute('aria-pressed',String(meal===id));return b;}));}
    for(const button of slots){button.hidden=meal!=='all'&&mealOf(button.dataset.time)!==meal;button.classList.toggle('newod-time-selected',button.dataset.time===pickupTime);}
  }
  function dateLabels(){
    const inner=$('#date-card-inner');put(inner.querySelector('h3'),t(orderMode==='takeout'?'takeoutTime':'dineInDate'));put(inner.querySelector('p'),t(orderMode==='takeout'?'selectPickupHint':'selectDateHint'));const labels=inner.querySelectorAll('label');put(labels[0],t('pickupDate'));put(labels[1]?.firstElementChild,t('pickupTimeLabel'));
    const locale={zh:'zh-TW',en:'en-US',ja:'ja-JP',ko:'ko-KR'}[curLang]||'zh-TW';inner.querySelectorAll('select option').forEach(option=>put(option,option.value?new Intl.DateTimeFormat(locale,{month:'numeric',day:'numeric',weekday:'short',timeZone:'Asia/Taipei'}).format(new Date(option.value+'T12:00:00+08:00')):t('pickDate')));
    const value=$('#pickup-date-sel')?.value;if(value){const day=new Date(value+'T12:00:00+08:00').getDay();put($('#slot-date-hint'),takeoutSlotsSpecial[value]?t('special'):t(day===0||day===6?'weekendSlots':'weekdaySlots'));}
    const date=orderMode==='takeout'?pickupDate:bookingDate;put($('#order-mode-badge'),(orderMode==='takeout'?t('takeout'):t('dineIn'))+(date?' · '+date:'')+(orderMode==='takeout'&&pickupTime?' '+pickupTime:''));updateTimes();
  }
  function details(){
    $$('#set-group-container .group-block').forEach(b=>{put(b.querySelector('.set-group-name'),L.translate(b.dataset.name,curLang));if(b.dataset.type==='choose'&&Number(b.dataset.limit)===0)put(b.querySelector('.set-group-limit'),t('atLeast'));});
    $$('.flavor-group-label').forEach(el=>{if(!el.dataset.source)el.dataset.source=el.textContent;put(el,L.translate(el.dataset.source,curLang));});
    $$('.preview-del-btn').forEach(b=>b.setAttribute('aria-label',t('remove')));
    $$('.qty-btn,[id^="qty-ctrl-"] button').forEach(b=>b.setAttribute('aria-label',b.textContent.trim()==='+'?({zh:'增加數量',en:'Increase quantity',ja:'数量を増やす',ko:'수량 늘리기'}[curLang]):({zh:'減少數量',en:'Decrease quantity',ja:'数量を減らす',ko:'수량 줄이기'}[curLang])));
    $$('#preview-list .preview-item-name').forEach((el,index)=>put(el,L.phrase(cart[index]?.nameCN||cart[index]?.name||'',curLang)));
  }
  function summary(target,includeItems=false){
    if(!target)return;const store=storesCache.find(s=>s.id===selectedStoreId),date=orderMode==='takeout'?pickupDate:bookingDate;
    const entries=[[t('store'),storeLabel(store)],[t('date'),date],[t('mode'),orderMode==='takeout'?t('takeaway'):t('dine')],...(orderMode==='takeout'?[[t('time'),pickupTime]]:[])];const signature=JSON.stringify([curLang,entries,includeItems?cart:null]);if(target.dataset.signature===signature)return;target.dataset.signature=signature;target.replaceChildren();
    const dl=document.createElement('dl');dl.className='newod-receipt-meta';for(const [label,value] of entries){const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value||t('unnamed');row.append(dt,dd);dl.append(row);}target.append(dl);
    if(includeItems){const list=document.createElement('ul');list.className='newod-receipt-items';for(const item of cart){const li=document.createElement('li'),name=document.createElement('span'),price=document.createElement('b');name.textContent=L.phrase(item.nameCN||item.name,curLang);price.textContent='$'+item.price;li.append(name,price);list.append(li);}target.append(list);const total=document.createElement('p');total.className='newod-receipt-total';total.textContent=t('total')+'  $'+cart.reduce((s,i)=>s+i.price,0);target.append(total);}
  }
  const oldInfo=updateConfirmStoreInfo;updateConfirmStoreInfo=function(){oldInfo();const store=storesCache.find(s=>s.id===selectedStoreId);put($('.confirm-title'),[storeLabel(store),t('received')].filter(Boolean).join(' · '));summary($('.newod-confirm-summary'),true);};
  const oldPreview=openPreview;openPreview=function(){oldPreview();summary($('.newod-preview-summary'));details();syncLock();};
  const oldShowDate=showDateCard;showDateCard=function(){oldShowDate();dateLabels();};const oldSlots=updateSlotsForDate;updateSlotsForDate=function(value){oldSlots(value);dateLabels();};
  function proceedToName(){
    if($('#date-card').style.display==='none')return;
    const select=$(orderMode==='takeout'?'#pickup-date-sel':'#booking-date-sel');
    if(!select?.value)return;
    if(orderMode==='takeout'&&(!pickupTime||!getSlotsForDate(select.value).includes(pickupTime)))return;
    confirmDateProceed();dateLabels();
    $('#custName').scrollIntoView({block:'center',behavior:'instant'});
    // Do not summon the mobile keyboard or zoom the page before the guest taps.
  }
  $('#date-card-inner').addEventListener('change',event=>{
    if(event.target.id==='booking-date-sel')proceedToName();
  });
  const oldTimeSlot=selectTimeSlot;selectTimeSlot=function(button,time){oldTimeSlot(button,time);proceedToName();};
  const isEventPage=document.body.classList.contains('neweven-page');
  if(isEventPage&&EVENT_CODE){
    const home=new URL('neweven.html',location.href);home.searchParams.set('code',EVENT_CODE);
    $('#main-logo').closest('a').href=home.href;
  }
  function syncCampaignTitle(){
    if(!isEventPage)return;
    document.body.classList.remove('newod-spring','spring-theme');
    const heading=$('.newod-campaign-title');
    put(heading,EVENT_CODE);heading.hidden=!EVENT_CODE;
  }
  if(isEventPage){const originalTheme=applyEventTheme;applyEventTheme=function(){originalTheme();syncCampaignTitle();};}
  goToSlide=function(index){
    if(!allCats.length)return;index=Math.max(0,Math.min(Math.trunc(index)||0,allCats.length-1));curCatIndex=index;$('#menu-swipe-track').style.transform=`translateX(-${index*100}%)`;
    $$('.cat-btn').forEach((b,i)=>{b.classList.toggle('active',i===index);if(i===index)b.scrollIntoView({behavior:'instant',block:'nearest',inline:'center'});});refresh();window.scrollTo({top:Math.max(0,scrollY+$('.newod-menu-intro').getBoundingClientRect().bottom-$('.navbar').getBoundingClientRect().height),behavior:'instant'});
  };
  const unlockedBodyOverflow=document.body.style.overflow==='hidden'?'':document.body.style.overflow;
  let lock=null;
  function syncLock(){
    const active=$('#detail-modal.visible,#preview-modal.visible,#upsell-modal.visible,#announce-popup.visible,.side-menu.active');
    if(active&&!lock){lock={x:scrollX,y:scrollY,styles:{}};for(const key of ['position','top','left','right','width','overflow'])lock.styles[key]=document.body.style[key];
      // The original announcement opens with overflow:hidden before this observer runs.
      // Restore the unlocked baseline, not that already-locked transient value.
      lock.styles.overflow=unlockedBodyOverflow;
      Object.assign(document.body.style,{position:'fixed',top:-lock.y+'px',left:'0',right:'0',width:'100%',overflow:'hidden'});}
    else if(active&&lock)document.body.style.overflow='hidden';else if(!active&&lock){const saved=lock;lock=null;Object.assign(document.body.style,saved.styles);window.scrollTo({left:saved.x,top:$('#step-3.visible')?0:saved.y,behavior:'instant'});}
  }
  const oldSubmit=doFinalSubmit;doFinalSubmit=async function(...args){await oldSubmit(...args);if($('#step-3.visible')){syncLock();window.scrollTo({top:0,left:0,behavior:'instant'});}};
  function refresh(){
    syncCampaignTitle();
    document.title=t('queryBrand');
    put($('.newod-store-label'),t('storeLabel'));$('#menu-btn').setAttribute('aria-label',t('menuLabel'));
    put($('.menu-footer'),t('queryBrand'));
    $$('#store-dropdown option').forEach(o=>{const store=storesCache.find(s=>String(s.id)===o.value);if(!o.value)put(o,t('storePrompt'));else if(store)put(o,storeLabel(store));});
    const store=storesCache.find(s=>s.id===selectedStoreId),subtitle=isEventPage?t('s1Sub'):(EVENT_CODE||t('s1Sub'));put($('.entry-sub'),store?[subtitle,storeLabel(store)].join(' · '):subtitle);put($('#newod-visit'),[storeLabel(store),orderMode==='takeout'?pickupDate:bookingDate,orderMode==='takeout'?t('takeaway')+' '+pickupTime:t('dine')].filter(Boolean).join(' · '));
    $$('.menu-card:not([data-newod-ready])').forEach(card=>{card.dataset.newodReady='true';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',(card.querySelector('.menu-card-name')?.textContent||'')+' · '+t('viewDish'));const cta=card.querySelector('.menu-card-cta');if(cta){cta.textContent='+';cta.setAttribute('aria-hidden','true');}card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});});
    const track=$('#menu-swipe-track'),panels=[...track.children],active=panels[curCatIndex];if(active&&$('#step-2').classList.contains('visible')){panels.forEach((p,i)=>{p.inert=i!==curCatIndex;});const height=Math.ceil(active.getBoundingClientRect().height)+'px';if(track.style.height!==height)track.style.height=height;}
    put(track.querySelector('[role="status"]'),t('loading'));
    if(!allCats.length&&!track.querySelector('[role="status"]')){const retry=track.querySelector('.menu-section button');if(retry){put(retry,t('retry'));const text=retry.previousSibling;if(text?.nodeType===Node.TEXT_NODE&&text.textContent!==t('menuError'))text.textContent=t('menuError');}else put(track.querySelector('.menu-section>div'),t(EVENT_CODE?'eventEmpty':'emptyMenu'));}
    dateLabels();details();summary($('.newod-preview-summary'));if($('#step-3.visible'))updateConfirmStoreInfo();syncLock();
    $$('a[data-i18n="s3query"],.menu-nav-item').forEach(a=>{const href='NEWOD-query.html';if(a.getAttribute('href')!==href)a.setAttribute('href',href);});
    if(!upsellSettings?.['title'+(curLang==='zh'?'':'_'+curLang)])put($('#upsell-modal-title'),t('upsell'));
  }
  let scheduled=false;const schedule=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh();});};const observer=new MutationObserver(schedule);
  for(const s of ['#date-card-inner','#menu-swipe-track','#store-dropdown','#set-group-container','#flavor-container','#preview-list'])observer.observe($(s),{childList:true,subtree:true});observer.observe($('#menu-swipe-track'),{attributes:true,attributeFilter:['style'],childList:true,subtree:true});
  for(const s of ['#step-2','#step-3','#detail-modal','#preview-modal','#upsell-modal','#announce-popup','#side-menu'])observer.observe($(s),{attributes:true,attributeFilter:['class']});
  const locks=new MutationObserver(()=>{syncLock();schedule();});for(const s of ['#detail-modal','#preview-modal','#upsell-modal','#announce-popup','#side-menu'])locks.observe($(s),{attributes:true,attributeFilter:['class']});
  document.addEventListener('click',event=>{if(event.target.closest('[data-time],.lang-option'))schedule();});window.addEventListener('resize',schedule);document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;if($('#announce-popup.visible'))closeAnnouncePopup();else if($('#detail-modal.visible'))closeDetail();else if($('#preview-modal.visible'))closePreview();});
  $('.announce-card-scroll')?.setAttribute('tabindex','0');const upsellHint=$('#upsell-modal-title')?.nextElementSibling;if(upsellHint)upsellHint.dataset.i18n='upsellHint';
  $('.preview-header').insertAdjacentHTML('beforeend','<p class="newod-receipt-sub" data-i18n="receiptSub"></p>');const label=document.createElement('label');label.htmlFor='order-note';label.className='newod-note-label';label.dataset.i18n='receiptNote';$('#order-note').before(label);
  const notes=document.createElement('details'),notesTitle=document.createElement('summary');notes.className='newod-cart-notes';notesTitle.dataset.i18n='receiptNote';const note=$('#order-note');note.before(notes);notes.append(notesTitle,note);label.remove();
  const roof=document.createElement('div');roof.className='newod-board-roof';roof.setAttribute('aria-hidden','true');roof.innerHTML='<span></span><i></i>';$('.announce-card').before(roof);
  applyLang();
})();
