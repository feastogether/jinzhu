(()=>{
  const client=supabase.createClient('https://pydlnqriztpzgxbjuohm.supabase.co','sb_publishable_ISKUWOXUR9A-1y81xCOUXg_8-zNle3v');
  const L=window.JZ_NEWOD_LANGUAGES,$=s=>document.querySelector(s);let lang=localStorage.getItem('jinzhu_lang')||'zh',stores=[],orders=null,version=0,loading=false,state='queryEmpty';
  if(!L.ui[lang])lang='zh';const t=key=>L.ui[lang][key];
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;};
  function date(value){if(!value)return t('notSet');const d=new Date(value);if(!Number.isFinite(d.getTime()))return t('notSet');const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);return new Intl.DateTimeFormat({zh:'zh-TW',en:'en-GB',ja:'ja-JP',ko:'ko-KR'}[lang],{timeZone:'Asia/Taipei',year:'numeric',month:'numeric',day:'numeric'}).format(d)+(parts==='00:00'?'':' '+parts);}
  function branch(id){const s=stores.find(x=>String(x.id)===String(id||1));return L.translate(s?.name||'JIN-ZHU',lang);}
  function render(){
    document.documentElement.lang={zh:'zh-TW',en:'en',ja:'ja',ko:'ko'}[lang];document.title=t('queryTitle')+' · JIN-ZHU';document.querySelectorAll('[data-copy]').forEach(n=>n.textContent=t(n.dataset.copy));$('#keyword').placeholder=t('queryPlaceholder');$('#query-language').value=lang;$('#query-submit').disabled=loading;$('#result').setAttribute('aria-busy',String(loading));$('#result').replaceChildren();
    if(!orders?.length){$('#result').append(el('p','nq-empty',t(state)));return;}
    $('#query-count').textContent=t('queryCount').replace('{n}',orders.length);
    orders.forEach((o,index)=>{
      const card=el('details','nq-order');card.open=index===0;const head=el('summary'),name=el('span','nq-customer',(o.customer_name||t('unnamed')).replace(/（外帶）$/,'')+(o.is_takeout?' · '+t('takeaway'):''));
      const status=o.status==='confirmed'||o.status==='synced'?'confirmed':o.status==='ended'?'ended':'pending';head.append(name,el('span','nq-status '+status,t(status)),el('span','nq-store',branch(o.store_id)));card.append(head);
      const inner=el('div','nq-order-inner'),meta=el('dl','nq-order-meta');for(const [label,value]of [[t('booking'),date(o.booking_date)],[t('phone'),o.phone||t('unnamed')],[t('total'),'$'+(o.total_price||0)],[t('mode'),o.is_takeout?t('takeaway'):t('dine')]]){const row=el('div');row.append(el('dt','',label),el('dd','',value));meta.append(row);}inner.append(meta);
      const items=el('ul','nq-items');for(const item of Array.isArray(o.order_content)?o.order_content:[]){const li=el('li');li.append(el('span','',L.phrase(item.name||t('item'),lang)),el('b','','$'+(item.price||0)));items.append(li);}if(!items.children.length)items.append(el('li','',t('noItems')));inner.append(items);if(o.note)inner.append(el('p','nq-note',t('notes')+'：'+o.note));card.append(inner);$('#result').append(card);
    });
  }
  async function search(){
    const keyword=$('#keyword').value.trim(),request=++version;if(!keyword){state='queryEmpty';orders=null;render();return;}const safe=keyword.replace(/[,%()]/g,'');if(!safe){state='queryEmpty';orders=null;render();return;}
    loading=true;state='queryLoading';orders=null;render();
    try{const result=await client.from('orders').select('id,customer_name,phone,store_id,order_content,total_price,status,booking_date,created_at,is_takeout,note').or(`phone.ilike.%${safe}%,customer_name.ilike.%${safe}%`).order('created_at',{ascending:false}).limit(10);if(request!==version)return;if(result.error)throw result.error;orders=result.data||[];state=orders.length?'queryReady':'queryNotFound';}catch{if(request!==version)return;state='queryError';}finally{if(request===version){loading=false;render();}}
  }
  $('#query-form').addEventListener('submit',e=>{e.preventDefault();search();});$('#query-language').addEventListener('change',e=>{lang=e.target.value;localStorage.setItem('jinzhu_lang',lang);render();});render();
  (async()=>{const result=await client.from('stores').select('id,name').eq('is_active',true);stores=result.data||[];const params=new URLSearchParams(location.search),value=params.get('phone')||params.get('q');if(value){$('#keyword').value=value;search();}})();
})();
