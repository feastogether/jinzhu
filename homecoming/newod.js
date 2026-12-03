/* Presentation only: original ORDER handlers, validation and payloads stay intact. */
(()=>{
  Object.assign(I18N.zh,{
    subtitle:'時髦台菜，溫暖家味',s1Title:'回家吃飯',s1Sub:'時髦台菜，溫暖家味。',
    modeSelectTitle:'今天，想怎麼吃？',dineIn:'留在家裡吃',takeout:'把家味帶走',
    dineInDate:'哪天回家吃飯？',selectDateHint:'先選日子，把這一餐留給家人。',
    takeoutTime:'什麼時候把家味帶走？',selectPickupHint:'選好日期，再選店家開放的取餐時間。',
    pickupDate:'哪一天？',pickupTimeLabel:'午飯還是晚飯？',pickDate:'選個好日子',
    nameLabel:'怎麼稱呼你？',namePh:'請填原訂位姓名',phoneLabel:'留個聯絡電話',phonePh:'方便門市與你確認這一餐',
    enterBtn:'挑今天的家常菜',cartBtn:'看看這一桌',addBtn:'端上這一桌',
    previewTitle:'今天，這樣吃',submitBtn:'交給真珠準備',continueBtn:'接著，留個名字',
    s3t1:'家常味，正在用心準備。',s3t2:'如需更改菜色，請致電或透過 LINE 聯繫這間真珠：',
    upsellSkip:'這一桌剛剛好，送出',upsellConfirm:'一起準備，送出',toastAdded:'已經加進這一桌了',
  });
  applyLang();
  const $=s=>document.querySelector(s);
  const hero=$('#kv-bg');
  const photo=new URL('homecoming/assets/home.webp',location.href).href;
  const fixPhoto=()=>{if(hero.src!==photo)hero.src=photo;};
  fixPhoto();new MutationObserver(fixPhoto).observe(hero,{attributes:true,attributeFilter:['src']});
  $('#main-logo').src='homecoming/assets/logo.svg';
  $('#menu-btn').setAttribute('aria-label','開啟訂單查詢選單');
  let meal='all';
  const mealOf=time=>Number(String(time).split(':')[0])<16?'lunch':'dinner';
  function updateTimes(){
    const grid=$('#time-slot-grid');if(!grid)return;
    let controls=$('.newod-meals');
    if(!controls){
      controls=document.createElement('div');controls.className='newod-meals';controls.setAttribute('role','group');controls.setAttribute('aria-label','取餐餐期');grid.before(controls);
      controls.addEventListener('click',event=>{const button=event.target.closest('[data-meal]');if(!button)return;meal=button.dataset.meal;if(pickupTime&&meal!=='all'&&mealOf(pickupTime)!==meal)updateSlotsForDate($('#pickup-date-sel')?.value||'');updateTimes();});
    }
    const slots=[...grid.querySelectorAll('[data-time]')];
    const groups=[['all','都看看'],['lunch','吃午飯'],['dinner','吃晚飯']].filter(([id])=>id==='all'||slots.some(b=>mealOf(b.dataset.time)===id));
    if(!groups.some(([id])=>id===meal))meal='all';
    if(curLang!=='zh'){controls.hidden=true;meal='all';}else controls.hidden=false;
    const signature=JSON.stringify([groups,meal]);
    if(controls.dataset.signature!==signature){controls.dataset.signature=signature;controls.replaceChildren(...groups.map(([id,label])=>{const b=document.createElement('button');b.type='button';b.dataset.meal=id;b.textContent=label;b.setAttribute('aria-pressed',String(meal===id));return b;}));}
    for(const button of slots){button.hidden=meal!=='all'&&mealOf(button.dataset.time)!==meal;button.classList.toggle('newod-time-selected',button.dataset.time===pickupTime);}
  }
  function decorateCards(){
    document.querySelectorAll('.menu-card:not([data-newod-ready])').forEach(card=>{
      card.dataset.newodReady='true';card.tabIndex=0;card.setAttribute('role','button');
      const title=card.querySelector('.menu-card-name')?.textContent||'';
      card.setAttribute('aria-label',title+'，查看菜色與選擇');
      const cta=card.querySelector('.menu-card-cta');if(cta){cta.textContent='+';cta.setAttribute('aria-hidden','true');}
      card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
    });
  }
  function refresh(){
    const option=$('#store-dropdown option[value=""]');if(option&&curLang==='zh'&&option.textContent!=='選一間真珠，回家吃飯')option.textContent='選一間真珠，回家吃飯';
    updateTimes();decorateCards();
    const visit=$('#newod-visit');
    const summary=[selectedStoreName,orderMode==='takeout'?pickupDate:bookingDate,orderMode==='takeout'?'把家味帶走 '+pickupTime:'留在家裡吃'].filter(Boolean).join(' · ');
    if(visit.textContent!==summary)visit.textContent=summary;
    const track=$('#menu-swipe-track'),panels=[...track.children],active=panels[curCatIndex];
    if(active&&$('#step-2').classList.contains('visible')){
      panels.forEach((panel,index)=>{panel.inert=index!==curCatIndex;});
      const height=Math.ceil(active.getBoundingClientRect().height)+'px';
      if(track.style.height!==height)track.style.height=height;
    }
  }
  let scheduled=false;
  const observer=new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh();});});
  observer.observe($('#date-card-inner'),{childList:true,subtree:true});
  observer.observe($('#menu-swipe-track'),{childList:true,subtree:true});
  observer.observe($('#menu-swipe-track'),{attributes:true,attributeFilter:['style'],childList:true,subtree:true});
  observer.observe($('#store-dropdown'),{childList:true});
  observer.observe($('#step-2'),{attributes:true,attributeFilter:['class']});
  document.addEventListener('click',event=>{if(event.target.closest('[data-time],.lang-option'))requestAnimationFrame(refresh);});
  window.addEventListener('resize',()=>requestAnimationFrame(refresh));
  refresh();
})();
