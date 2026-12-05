/* Keep editable choices in memory; the original validator and order payload remain authoritative. */
(()=>{
  const $=selector=>document.querySelector(selector),L=window.JZ_NEWOD_LANGUAGES;
  const drafts=new WeakMap();let editing=null,committing=false;
  const copy={zh:{edit:'編輯餐點',remove:'刪除餐點',save:'儲存修改',cancel:'取消修改',updated:'已更新這份餐點'},en:{edit:'Edit dish',remove:'Remove dish',save:'Save changes',cancel:'Cancel changes',updated:'Your dish has been updated'},ja:{edit:'料理を編集',remove:'料理を削除',save:'変更を保存',cancel:'変更をキャンセル',updated:'変更を保存しました'},ko:{edit:'메뉴 수정',remove:'메뉴 삭제',save:'변경 저장',cancel:'변경 취소',updated:'메뉴가 수정되었습니다'}};
  const label=key=>(copy[curLang]||copy.zh)[key];
  const originalToast=showToast;
  showToast=function(message){originalToast(editing&&committing&&message===t('toastAdded')?label('updated'):message);};
  const node=(tag,className,text)=>{const element=document.createElement(tag);if(className)element.className=className;if(text!=null)element.textContent=text;return element;};
  const choices=container=>[...container.querySelectorAll('.flavor-opts')].map(group=>[...group.querySelectorAll('.flv-opt.selected')].map(option=>option.dataset.val));
  function snapshot(){
    return {itemId:tempItem.id,itemName:tempItem.name,qty:currentQty,main:choices($('#flavor-container')),groups:[...document.querySelectorAll('#set-group-container .group-block')].map(group=>({
      name:group.dataset.name,type:group.dataset.type,cards:[...group.querySelectorAll('.set-item-card')].filter(card=>group.dataset.type==='include'||card.classList.contains('selected')).map(card=>({
        uid:card.id,itemId:card.dataset.id,name:card.dataset.name,quantity:group.dataset.type==='multi'?Number(card.dataset.chosenQty):1,chosenQty:Number(card.dataset.chosenQty)||1,flavor:card.dataset.selectedFlv||'',choices:choices(card)
      }))
    }))};
  }
  function draftFor(item){
    if(drafts.has(item))return drafts.get(item);
    // Plain quick-add items have no choice UI to reconstruct.
    const source=menuData.find(source=>!source.is_set_menu&&source.name===(item.nameCN||item.name)&&!source.item_flavor_relation?.length);
    if(!source)return null;
    const draft={itemId:source.id,itemName:source.name,qty:1,main:[],groups:[]};drafts.set(item,draft);return draft;
  }
  function restoreFlavors(container,saved,parent){
    [...container.querySelectorAll('.flavor-opts')].forEach((group,index)=>{
      for(const option of group.querySelectorAll('.flv-opt'))if(saved[index]?.includes(option.dataset.val))selectFlv(option,parent);
    });
  }
  function restore(draft){
    currentQty=draft.qty;$('#item-qty').textContent=currentQty;restoreFlavors($('#flavor-container'),draft.main,'main-item');
    for(const group of draft.groups)for(const saved of group.cards){
      const card=document.getElementById(saved.uid);if(!card)continue;
      card.classList.add('selected');card.dataset.chosenQty=String(saved.chosenQty);card.dataset.selectedFlv=saved.flavor;
      const controls=document.getElementById('qty-ctrl-'+card.id);if(controls)controls.style.display='flex';
      for(const prefix of ['qty-label-','qty-num-']){const amount=document.getElementById(prefix+card.id);if(amount)amount.textContent=saved.chosenQty;}
      if(group.type==='multi')updateMultiCardStyle(card,true);
      const area=document.getElementById('flv-'+card.id);
      if(area&&card.dataset.hasFlv==='true'){
        const child=(tempItem.set_menu_groups||[]).flatMap(group=>group.set_menu_contents||[]).find(content=>String(content.menu_items?.id)===saved.itemId)?.menu_items;
        if(child?.item_flavor_relation?.length){area.replaceChildren();renderFlavorUI(child.item_flavor_relation,area.id,card.id);area.style.display='block';restoreFlavors(area,saved.choices,card.id);}
        card.dataset.selectedFlv=saved.flavor;
      }
    }
  }
  function editingLabels(){
    if(!editing)return;
    $('#add-btn').textContent=label('save');$('.cancel-btn').textContent=label('cancel');
  }
  const originalOpen=openDetail;
  openDetail=function(id){if(!committing)editing=null;originalOpen(id);};
  function editItem(item){
    const draft=draftFor(item);if(!draft||!cart.includes(item))return;
    if(!menuData.some(source=>source.id===draft.itemId&&!isMenuItemHidden(source))){showToast(t('menuChanged'));return;}
    editing=item;originalOpen(draft.itemId);restore(draft);closePreview();editingLabels();
  }
  const originalClose=closeDetail;
  closeDetail=function(){originalClose();if(editing&&!committing){editing=null;openPreview();}};
  const originalConfirm=confirmAdd;
  confirmAdd=async function(){
    if(committing||!tempItem)return;
    committing=true;$('#add-btn').disabled=true;
    const before=cart.length,previous=editing,draft=snapshot();
    try{
      await originalConfirm();
      if(cart.length!==before+1)return;
      const added=cart[cart.length-1];drafts.set(added,draft);
      if(previous){
        const index=cart.indexOf(previous);if(index>=0){cart.pop();cart.splice(index,1,added);}
        editing=null;$('#cart-count').textContent=cart.length;openPreview();
      }
    }finally{committing=false;$('#add-btn').disabled=false;editingLabels();}
  };
  function displayName(name,id){const item=menuData.find(item=>String(item.id)===String(id));return curLang!=='zh'&&item?getLangName(item,'name'):L.phrase(name,curLang);}
  function content(item){
    const draft=draftFor(item),body=node('div','newod-cart-body'),heading=node('div','newod-cart-heading');
    const title=draft?displayName(draft.itemName,draft.itemId)+(draft.qty>1?' × '+draft.qty:''):L.phrase(item.nameCN||item.name||'',curLang);
    heading.append(node('div','preview-item-name',title),node('b','preview-item-price','$'+item.price));body.append(heading);
    if(draft?.main.flat().length)body.append(node('p','newod-cart-flavor',L.phrase(draft.main.flat().join(' / '),curLang)));
    for(const group of draft?.groups||[]){
      if(!group.cards.length)continue;
      const section=node('div','newod-cart-group'),lines=node('ul','newod-cart-lines');section.append(node('div','newod-cart-group-name',L.translate(group.name,curLang)));
      for(const child of group.cards){
        const line=node('li'),description=node('div'),name=node('span','newod-cart-dish',displayName(child.name,child.itemId));description.append(name);
        if(child.flavor)description.append(node('small','newod-cart-flavor',L.phrase(child.flavor,curLang)));
        line.append(description,node('span','newod-cart-quantity','× '+child.quantity*draft.qty));lines.append(line);
      }
      section.append(lines);body.append(section);
    }
    return body;
  }
  function tool(kind,action){
    const button=node('button',kind==='edit'?'newod-cart-edit':'preview-del-btn');button.type='button';button.title=label(kind);button.setAttribute('aria-label',label(kind));
    const icon=window.lucide?.icons[kind==='edit'?'Pencil':'Trash2'];
    if(icon)button.append(lucide.createElement(icon,{width:17,height:17,'stroke-width':1.7,'aria-hidden':'true'}));else button.textContent=label(kind);
    button.addEventListener('click',action);return button;
  }
  function renderCart(){
    const list=$('#preview-list');if(!$('#preview-modal.visible'))return;
    const rows=cart.map((item,index)=>{const row=node('div','preview-item newod-cart-item'),tools=node('div','newod-cart-tools');row.append(content(item));if(draftFor(item))tools.append(tool('edit',()=>editItem(item)));tools.append(tool('remove',()=>removeItem(index)));row.append(tools);return row;});
    list.replaceChildren(...rows);
  }
  const originalPreview=openPreview;
  openPreview=function(){originalPreview();renderCart();};
  let receiptSignature='';
  function receipt(){
    const list=$('.newod-receipt-items');if(!list)return;
    const signature=JSON.stringify([curLang,cart]);if(signature===receiptSignature&&list.querySelector('.newod-cart-body'))return;receiptSignature=signature;
    list.replaceChildren(...cart.map(item=>{const row=node('li','newod-receipt-row');row.append(content(item));return row;}));
  }
  const originalInfo=updateConfirmStoreInfo;
  updateConfirmStoreInfo=function(){originalInfo();receipt();};
  const originalLang=applyLang;
  applyLang=function(){originalLang();renderCart();editingLabels();if($('#step-3.visible'))receipt();};
})();
