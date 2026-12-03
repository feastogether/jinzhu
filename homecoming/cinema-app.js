(()=>{
  'use strict';
  const M=window.JZ_MENU,$=s=>document.querySelector(s),main=$('#experience');
  const KEY='jz-homecoming-v1',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const choices=[2,3,4,5,6,8,10];
  const tastes=[
    {id:'light',name:'清爽家常',copy:'一口鮮甜、一碗好湯。\n把食材原本的好，留在餐桌上。',dish:2},
    {id:'rich',name:'醬香下飯',copy:'鍋氣、滷香，還有滿滿台味。\n今天，白飯想再添一碗。',dish:15},
    {id:'crispy',name:'酥香好滋味',copy:'熱騰騰的酥香，一口接一口。\n就是喜歡這份熱鬧的家常。',dish:0},
  ];
  let state={step:0,people:4,taste:'light',favorites:[],meal:null,drink:'烏梅汁',dessert:'焦糖布丁'};
  let filter='全部',sound=false,audio,toastTimer,swapGroup=-1,swapDraft=[],storyController=null;
  try{
    const s=JSON.parse(localStorage.getItem(KEY)||'null');
    if(s&&choices.includes(s.people)&&tastes.some(t=>t.id===s.taste)){
      state={...state,people:s.people,taste:s.taste,
        favorites:Array.isArray(s.favorites)?s.favorites.filter(id=>M.byId(id)):[]};
    }
  }catch{}
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=name=>'<i data-lucide="'+name+'"></i>';
  const money=n=>'$'+Number(n).toLocaleString('zh-TW');
  const icons=()=>window.lucide?.createIcons();
  function save(){try{localStorage.setItem(KEY,JSON.stringify({people:state.people,taste:state.taste,favorites:state.favorites}));}catch{}}
  function toast(message){
    clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('visible');
    toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600);
  }
  function chime(){
    if(!sound)return;
    try{
      audio=audio||new (window.AudioContext||window.webkitAudioContext)();
      audio.resume();
      [523.25,659.25,783.99].forEach((hz,i)=>{
        const o=audio.createOscillator(),g=audio.createGain(),time=audio.currentTime+i*.055;
        o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(0,time);
        g.gain.linearRampToValueAtTime(.025,time+.015);g.gain.exponentialRampToValueAtTime(.0001,time+.35);
        o.connect(g);g.connect(audio.destination);o.start(time);o.stop(time+.4);
      });
    }catch{sound=false;updateSound();toast('此瀏覽器暫不支援音效');}
  }
  function flyToTray(button){
    if(reduce)return;
    const source=button.querySelector('img'),target=$('#tray');
    if(!source||!target)return;
    const a=source.getBoundingClientRect(),b=target.getBoundingClientRect();
    const flying=source.cloneNode();
    Object.assign(flying.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'contain',zIndex:15,pointerEvents:'none'});
    flying.alt='';document.body.append(flying);
    const animation=flying.animate([
      {transform:'translate(0,0) scale(1)',opacity:1},
      {transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale(.2)',opacity:.15}
    ],{duration:550,easing:'cubic-bezier(.3,.7,.2,1)'});
    animation.finished.then(()=>flying.remove(),()=>flying.remove());
  }
  function updateSound(){
    const button=$('#sound');
    button.setAttribute('aria-pressed',sound);
    button.setAttribute('aria-label',sound?'關閉用餐音效':'開啟用餐音效');
    button.innerHTML=icon(sound?'volume-2':'volume-x');icons();
    window.dispatchEvent(new Event('jz-cinema-sound'));
  }
  function steps(){
    return '';
  }
  function action(label,act,extra='',css='primary'){
    return '<button class="'+css+'" data-action="'+act+'" '+extra+'>'+label+icon(act==='back'?'arrow-left':'arrow-right')+'</button>';
  }
  function footer(next,extra=''){
    return '<div class="screen-footer">'+action('回上一站','back','','text-btn')+extra+action(next,'next')+'</div>';
  }
  function image(id,cls='',loading='lazy'){
    const dish=M.byId(id);
    return '<img class="'+cls+'" src="'+M.image(id)+'" alt="'+esc(dish.name)+'" loading="'+loading+'" decoding="async" width="540" height="400">';
  }
  function arrival(){
    return '<section class="arrival" aria-labelledby="arrival-title"><div class="arrival-photo"></div><div class="door-line"></div><div class="arrival-content">'+
      '<p class="eyebrow">A LITTLE TASTE. A LOT OF HOME.</p><h1>真珠 · 回家吃飯</h1><h2 id="arrival-title">今天，幾位<br>回家吃飯？</h2>'+
      '<p class="lead">不用張羅，留點時間給相聚。<br>從一口想念的家常，配出你們喜歡的一桌。</p>'+
      '<div class="people-options" role="group" aria-label="用餐人數">'+choices.map(n=>'<button class="people-option" data-people="'+n+'" aria-pressed="'+(state.people===n)+'">'+n+'<small>位</small></button>').join('')+'</div>'+
      '<div class="arrival-bottom"><p id="people-note">'+state.people+' 人的相聚，位子留好了。<br>白飯與飲料，也一起備上。</p>'+action('一起入座','next')+'</div></div>'+
      '<span class="photo-caption">傳承心意・玩味新意<br>把日子，過成一桌好滋味。</span></section>';
  }
  function taste(){
    return steps()+'<section class="taste-screen" aria-labelledby="taste-title"><div class="screen-header"><div><p class="eyebrow">02 / A FAMILIAR FLAVOR</p><h2 id="taste-title">哪一種香，最像家？</h2></div><p>有人惦記一碗湯，有人想念一鍋滷香。<br>先替這一桌，選一個喜歡的味道。</p></div>'+
      '<div class="taste-options" role="group" aria-label="喜愛的口味">'+tastes.map((t,i)=>'<button class="taste-option" data-taste="'+t.id+'" aria-pressed="'+(state.taste===t.id)+'"><span class="taste-num">0'+(i+1)+'</span><span class="choice-dot">'+icon('check')+'</span>'+image(t.dish,'','eager')+'<h3>'+t.name+'</h3><p>'+t.copy.replace('\n','<br>')+'</p></button>').join('')+'</div>'+
      footer('挑幾道心頭好')+'</section>';
  }
  function dishCard(id,selected,kind){
    const d=M.byId(id);
    return '<button class="dish" data-'+kind+'="'+id+'" aria-pressed="'+selected+'"><div class="dish-media">'+image(id)+
      '<span class="heart" aria-hidden="true">'+icon(kind==='favorite'?'heart':'check')+'</span></div><div class="dish-info"><h3>'+esc(d.name)+'</h3><p>'+esc(d.description)+'</p></div></button>';
  }
  function allowedGroups(){return M.sets[state.people].groups;}
  function availableDishes(){
    return [...new Set(allowedGroups().flatMap(g=>g.ids))];
  }
  function grid(){
    const group=allowedGroups().find(g=>g.name===filter);
    return (group?group.ids:availableDishes()).map(id=>dishCard(id,state.favorites.includes(id),'favorite')).join('');
  }
  function tray(){
    return state.favorites.slice(-3).map(id=>image(id,'','eager')).join('')+'<strong>'+state.favorites.length+' 道心頭好</strong>';
  }
  function favorites(){
    if(!allowedGroups().some(g=>g.name===filter))filter='全部';
    return steps()+'<section aria-labelledby="favorites-title"><div class="screen-header"><div><p class="eyebrow">03 / SOMETHING YOU LOVE</p><h2 id="favorites-title">總有一道，是你的心頭好。</h2></div><p>把喜歡的菜放在心上，<br>其餘的，讓真珠替你搭配。</p></div>'+
      '<nav class="filters" aria-label="菜色分類">'+['全部',...allowedGroups().map(g=>g.name)].map(name=>'<button class="filter '+(name===filter?'active':'')+'" data-filter="'+name+'" aria-pressed="'+(name===filter)+'">'+name+'</button>').join('')+'</nav>'+
      '<div class="dish-grid" id="favorite-grid">'+grid()+'</div><p class="favorite-note">心頭好會優先搭配；同組超過可選道數時，會依口味挑選。也可以不選，讓真珠準備。</p>'+
      '<div class="screen-footer sticky-footer">'+action('回上一站','back','','text-btn')+'<div class="selection-tray" id="tray">'+tray()+'</div>'+action('配好這一桌','next')+'</div></section>';
  }
  function ensureMeal(){
    if(!state.meal)state.meal=M.recommend(state.people,state.taste,state.favorites,state.storyProfile||{});
  }
  function storyMemory(){
    const p=state.storyProfile;if(!p)return '';
    const method=window.JZStory.methods.find(m=>m.id===p.method);
    return '<div class="story-memory"><span>'+icon('shopping-basket')+p.harvest.map(id=>window.JZStory.produce.find(x=>x.id===id).name).join('、')+'</span><span>'+icon('refrigerator')+p.proteins.map(id=>window.JZStory.proteins.find(x=>x.id===id).name).join('、')+'</span><span>'+icon(method.icon)+method.label+'</span></div>';
  }
  function recommendReason(g,index){
    if(g.fixed)return '套餐固定搭配';
    const p=state.storyProfile;
    if(p){
      const dishes=state.meal[index].map(M.byId);
      if(dishes.some(d=>(M.methods[p.method]||[]).includes(d.name)))
        return '呼應你在灶腳選的「'+window.JZStory.methods.find(m=>m.id===p.method).name+'」。';
      if(dishes.some(d=>M.matches(d,[...p.harvest,...p.proteins])))
        return '留住你在菜畦與冰箱挑的食材喜好。';
    }
    return state.meal[index].some(id=>state.favorites.includes(id))?'把你的心頭好，留在這一席。':g.name==='青菜'?'添一點清爽，平衡整桌滋味。':g.name==='燒湯'?'以一碗暖湯，收住相聚的溫度。':'以不同菜類，平衡整桌的口感與滋味。';
  }
  function result(){
    ensureMeal();
    const set=M.sets[state.people],meal=state.meal.flat(),tasteName=tastes.find(t=>t.id===state.taste).name;
    const entries=state.meal.flatMap((ids,group)=>ids.map(id=>({id,group})));
    const favoriteCount=meal.filter(id=>state.favorites.includes(id)).length;
    return steps()+'<section aria-labelledby="result-title"><div class="result-top"><div><p class="eyebrow">04 / THE TABLE IS READY</p><h2 id="result-title">人到齊了，好好開飯。</h2><p>'+state.people+' 位的家常好席 · '+tasteName+(favoriteCount?' · 留住 '+favoriteCount+' 道心頭好':'')+'</p></div><div class="result-price"><small>官網套餐參考價</small><strong>'+money(set.price)+'</strong></div></div>'+
      storyMemory()+'<div class="table-scene" aria-label="依照喜好搭配的圓桌菜色"><div class="table-dishes">'+entries.map(({id,group},i)=>{
        const p=window.JZ_TABLE_LAYOUT(i,entries.length),fixed=set.groups[group].fixed,name=M.byId(id).name;
        return '<button type="button" class="table-plate" '+(!fixed?'data-swap="'+group+'"':'aria-disabled="true"')+' title="'+esc(name)+(fixed?'・套餐固定菜色':'・更換這組菜')+'" aria-label="'+esc(name)+(fixed?'，套餐固定菜色':'，更換這組菜')+'" style="--x:'+(p.x*100)+'%;--y:'+(p.y*100)+'%;--dish-size:'+(p.size*100)+'%;--delay:'+Math.min(i*.065,.7)+'s">'+image(id,'','eager')+'</button>';
      }).join('')+'</div></div>'+
      '<div class="result-layout"><div>'+allowedGroups().map((g,i)=>'<div class="group-row"><h3>'+g.name+'</h3><div><p>'+state.meal[i].map(id=>esc(M.byId(id).name)).join('<br>')+'</p><div class="reason">'+esc(recommendReason(g,i))+'</div></div>'+
      (g.fixed?'<span class="fixed-note">固定菜色</span>':'<button class="swap" data-swap="'+i+'">'+icon('refresh-cw')+'換道菜</button>')+'</div>').join('')+
      '<div class="included"><strong>白飯 '+state.people+' 碗</strong><br>飲料 '+state.people+' 杯<select id="drink" aria-label="全桌飲料">'+['烏梅汁','仙草茶','冬瓜茶','決明子紅茶','白桃烏龍茶(無糖)','黃金蕎麥茶 (熱)','桂韻烏龍茶(熱)','三峽碧螺春(熱)'].map(n=>'<option '+(state.drink===n?'selected':'')+'>'+n+'</option>').join('')+'</select>'+
      '甜品 '+state.people+' 份<select id="dessert" aria-label="全桌甜品">'+['焦糖布丁','紫米紅豆湯'].map(n=>'<option '+(state.dessert===n?'selected':'')+'>'+n+'</option>').join('')+'</select></div>'+
      '<p class="favorite-note" style="padding-left:0">飲料、甜品先以全桌同款搭配；實際混搭可於門市預點時選擇。'+(state.people>=8?'八人及十人套餐湯品依官網為大份。':'')+'</p></div>'+
      '<aside class="receipt" aria-label="套餐參考金額"><h3>'+state.people+' 人，剛剛好的一桌</h3><div class="bill-line"><span>套餐參考價</span><span>'+money(set.price)+'</span></div><div class="bill-line"><span>內用服務費 10%</span><span>'+money(Math.round(set.price*.1))+'</span></div><div class="bill-line bill-total"><span>內用參考總額</span><span>'+money(Math.round(set.price*1.1))+'</span></div>'+
      '<p>這是一份搭配建議，尚未成立訂單。<br>菜色、價格與供應依門市現場為準。<br>飲食禁忌與過敏原請先向門市確認。</p>'+
      '<a class="primary" href="order.html">前往分店預點'+icon('arrow-up-right')+'</a><p style="margin-top:8px">前往後需於點餐頁重新選菜。</p><div class="receipt-actions"><button class="text-btn" data-action="share">'+icon('share-2')+'分享菜單</button><button class="text-btn" data-action="download">'+icon('download')+'儲存清單</button><button class="text-btn" data-action="print" aria-label="列印菜單" title="列印菜單">'+icon('printer')+'</button></div></aside></div>'+
      '<div class="memory-note"><span class="stamp" aria-hidden="true">真珠</span><p>菜會涼，相聚別等。<br>這一桌，有你喜歡的，也有家的味道。</p></div><div class="screen-footer"><button class="text-btn" data-action="story">'+icon('arrow-left')+'再走一趟回家的路</button><span class="favorite-note">食材與料理方式為喜好推薦，非忌口或過敏原排除。</span></div></section>';
  }
  function render(){
    main.innerHTML=[arrival,taste,favorites,result][state.step]();icons();
    if(!reduce&&state.step>0)main.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
    window.scrollTo({top:0,behavior:'instant'});
    main.focus({preventScroll:true});
    document.title=['真珠｜回家吃飯','真珠｜家的口味','真珠｜心頭好菜','真珠｜好好開飯'][state.step];
  }
  function setPressed(selector,value){document.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',b.dataset[selector.includes('people')?'people':'taste']===String(value)));}
  main.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.dataset.people){
      state.people=Number(button.dataset.people);state.meal=null;
      state.favorites=state.favorites.filter(id=>availableDishes().includes(id));
      setPressed('[data-people]',state.people);$('#people-note').innerHTML=state.people+' 人的相聚，位子留好了。<br>白飯與飲料，也一起備上。';save();chime();return;
    }
    if(button.dataset.taste){state.taste=button.dataset.taste;state.meal=null;setPressed('[data-taste]',state.taste);save();chime();return;}
    if(button.dataset.filter){
      filter=button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});
      $('#favorite-grid').innerHTML=grid();icons();return;
    }
    if(button.dataset.favorite!==undefined){
      const id=Number(button.dataset.favorite),index=state.favorites.indexOf(id);
      if(index>=0)state.favorites.splice(index,1);else{state.favorites.push(id);flyToTray(button);}
      button.setAttribute('aria-pressed',state.favorites.includes(id));state.meal=null;
      $('#tray').innerHTML=tray();icons();save();chime();return;
    }
    if(button.dataset.swap!==undefined){openSwap(Number(button.dataset.swap));return;}
    const act=button.dataset.action;
    if(act==='next'){if(state.step===3){state.meal=null;state.step=1;}else state.step++;render();chime();}
    if(act==='back'){state.step=Math.max(0,state.step-1);render();}
    if(act==='download')download();
    if(act==='share')share();
    if(act==='print')window.print();
    if(act==='story')startStory();
  });
  main.addEventListener('change',event=>{
    if(event.target.id==='drink')state.drink=event.target.value;
    if(event.target.id==='dessert')state.dessert=event.target.value;
  });
  function openSwap(index){
    const g=allowedGroups()[index];if(!g||g.fixed)return;
    swapGroup=index;swapDraft=[...state.meal[index]];
    const dialog=$('#dish-dialog');
    dialog.innerHTML='<div class="dialog-top"><div><h2 id="dialog-title">'+g.name+'，換個喜歡的。</h2><p>這一組選 '+g.count+' 道 · <span id="swap-count">'+swapDraft.length+'/'+g.count+'</span></p></div><button class="icon-btn" data-close title="關閉" aria-label="關閉">'+icon('x')+'</button></div>'+
      '<div class="dialog-grid">'+g.ids.map(id=>dishCard(id,swapDraft.includes(id),'pick')).join('')+'</div><div class="dialog-actions"><button class="text-btn" data-close>保留原搭配</button><button class="primary" id="confirm-swap">就這樣上菜 '+icon('check')+'</button></div>';
    icons();dialog.showModal();
  }
  $('#dish-dialog').addEventListener('click',event=>{
    if(event.target===$('#dish-dialog')||event.target.closest('[data-close]')){$('#dish-dialog').close();return;}
    const b=event.target.closest('[data-pick]');
    const g=allowedGroups()[swapGroup];
    if(b){
      const id=Number(b.dataset.pick),index=swapDraft.indexOf(id);
      if(index>=0)swapDraft.splice(index,1);
      else if(g.count===1)swapDraft=[id];
      else if(swapDraft.length<g.count)swapDraft.push(id);
      else{toast('這一組選 '+g.count+' 道，先保留你想留下的菜。');return;}
      document.querySelectorAll('[data-pick]').forEach(button=>button.setAttribute('aria-pressed',swapDraft.includes(Number(button.dataset.pick))));
      $('#swap-count').textContent=swapDraft.length+'/'+g.count;
      $('#confirm-swap').disabled=swapDraft.length!==g.count;chime();
    }
    if(event.target.closest('#confirm-swap')&&swapDraft.length===g.count){
      state.meal[swapGroup]=[...swapDraft];const scroll=window.scrollY;
      $('#dish-dialog').close();render();window.scrollTo({top:scroll,behavior:'instant'});toast('換好了，這一桌更合你心意。');chime();
    }
  });
  function menuText(){
    ensureMeal();
    const set=M.sets[state.people];
    return ['真珠｜回家吃飯',state.people+' 人套餐・'+tastes.find(t=>t.id===state.taste).name,'',
      ...set.groups.map((g,i)=>g.name+'：'+state.meal[i].map(id=>M.byId(id).name).join('、')),
      '白飯 '+state.people+' 碗',state.drink+' '+state.people+' 杯',state.dessert+' '+state.people+' 份','',
      '套餐參考價 '+money(set.price),'內用含 10% 服務費參考 '+money(Math.round(set.price*1.1)),
      '搭配建議，非正式訂單；價格、菜色依門市供應。','飲食禁忌與過敏原請向門市確認。','https://www.jinzhu.com.tw/zh-TW/menu/set_menu'].join('\n');
  }
  function download(){
    const blob=new Blob(['\uFEFF'+menuText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='真珠-'+state.people+'人家常菜單.txt';a.hidden=true;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);toast('菜單清單已備好');
  }
  async function share(){
    const text=menuText();
    try{
      if(navigator.share){await navigator.share({title:'真珠｜我們的家常菜單',text});return;}
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);toast('菜單已複製，分享給一起吃飯的人。');return;}
      download();toast('已備好菜單檔案，可以分享給家人。');
    }catch(error){if(error.name!=='AbortError')toast('暫時無法分享，請使用儲存清單。');}
  }
  $('#sound').addEventListener('click',()=>{sound=!sound;updateSound();if(sound)chime();});
  $('#restart').addEventListener('click',()=>$('#restart-dialog').showModal());
  $('#keep').addEventListener('click',()=>$('#restart-dialog').close());
  $('#reset').addEventListener('click',()=>{
    state={step:0,people:4,taste:'light',favorites:[],meal:null,drink:'烏梅汁',dessert:'焦糖布丁'};
    filter='全部';save();$('#restart-dialog').close();startStory();
  });
  function startStory(){
    storyController?.dispose();state.storyProfile=null;state.meal=null;
    main.innerHTML='';
    window.scrollTo({top:0,behavior:'instant'});
    document.title='真珠｜回家的路';
    storyController=window.JZStory.start({root:main,onChime:chime,onToast:toast,onFinish:profile=>{
      state.people=profile.people;state.taste=profile.taste;state.favorites=[];state.storyProfile=profile;state.meal=null;state.step=3;
      save();render();
    }});
  }
  startStory();
  $('#credits')?.addEventListener('click',()=>$('#credits-dialog').showModal());
  $('#credits-close')?.addEventListener('click',()=>$('#credits-dialog').close());
})();
