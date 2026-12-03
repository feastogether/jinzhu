/* Generated photographic sets with a real hinged photo-textured door,
   pointer interaction and procedural cooking effects. Not video footage. */
window.JZStory=(()=>{
  const T=window.THREE,A=1672/941,BASE='homecoming/cinema-assets/';
  const produce=[{id:'cabbage',name:'清脆葉菜',icon:'sprout',x:.17,y:.64},{id:'tomato',name:'酸甜番茄',icon:'cherry',x:.52,y:.53},{id:'mushroom',name:'鮮菇水蓮',icon:'leaf',x:.88,y:.64}];
  const proteins=[{id:'fish',name:'鮮魚海味',icon:'fish',x:.415,y:.345},{id:'shrimp',name:'鮮甜蝦仁',icon:'utensils',x:.56,y:.335},{id:'chicken',name:'家常雞肉',icon:'drumstick',x:.415,y:.54},{id:'pork',name:'滷香豬肉',icon:'beef',x:.555,y:.535},{id:'tofu',name:'溫柔豆腐',icon:'square',x:.48,y:.735}];
  const methods=[{id:'steam',name:'蒸',label:'清蒸鮮甜',icon:'cloud',taste:'light'},{id:'simmer',name:'煮',label:'慢煮入味',icon:'cooking-pot',taste:'rich'},{id:'stir',name:'炒',label:'大火快炒',icon:'flame',taste:'rich'},{id:'fry',name:'炸',label:'金黃酥炸',icon:'utensils',taste:'crispy'}];
  const chapters=[
    {eyebrow:'01 / A LIGHT LEFT ON FOR YOU',title:'真珠・回家的路<br>先把門，輕輕推開。',copy:'磨石子還記得腳步。<br>那盞燈，一直為你留著。',voice:'「回來啦。今天幾個人？我再多擺幾副碗筷。」'},
    {eyebrow:'02 / FRESH FROM OUR LITTLE FIELD',title:'田裡的鮮，<br>摘一點帶回家。',copy:'葉上還有露，番茄正紅。<br>選你喜歡的，今天就煮那一味。',voice:'「菜要吃當季的。摘你喜歡的，我們一起帶回灶腳。」'},
    {eyebrow:'03 / SOMETHING SAVED FOR YOU',title:'冰箱裡，<br>留著你愛吃的。',copy:'一拉開，就想起那道熟悉的菜。<br>今天，你想念什麼滋味？',voice:'「有新鮮的，也有熟悉的。打開看看，挑一兩樣吧。」'},
    {eyebrow:'04 / THE SOUND OF A HOME KITCHEN',title:'一口鍋，<br>煮出想念的香。',copy:'蒸得鮮甜，煨得入味。<br>或是來點鑊氣，炸一口酥香。',voice:'「選你喜歡的做法。按住開火，等香氣慢慢起來。」'},
    {eyebrow:'05 / EVERYONE IS HOME',title:'菜上桌了，<br>人也都到齊了。',copy:'從一籃新鮮，到一桌家常。<br>喜歡的味道，會替你記得。',voice:'「先坐，飯還熱著。今天這一桌，照你喜歡的搭配。」'},
  ];
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=n=>'<i data-lucide="'+n+'"></i>';
  function start({root,onFinish,onChime=()=>{},onToast=()=>{}}){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const profile={people:4,harvest:[],proteins:[],method:'steam'},sizes=[2,3,4,5,6,8,10];
    let stage=0,busy=true,disposed=false,fridgeOpen=false,doorProgress=0,cook=0,holding=false,autoCook=false,finishedCooking=false,methodReady=true;
    let scene,camera,renderer,background,leaf,leafPlane,raf,last=0,time=0,targetX=0,targetZoom=1,viewHeight=1,modeVersion=0;
    let drag=null,capture=null,contextLost=false,backgroundName='door-open',pendingTimer=null,ready=false;
    const textures=new Map(),pending=new Map(),geometries=new Set(),materials=new Set(),tweens=[],mealPlanes=[],flights=new Set();
    root.innerHTML='<section class="film-stage" data-stage="0" aria-labelledby="film-title"><div class="film-backup"></div><canvas class="film-scene" aria-label="回家故事互動場景；門把與食材也可用畫面按鈕選擇。" tabindex="0"></canvas><canvas class="film-effects" aria-hidden="true"></canvas><div class="film-heading"></div><div class="film-chapter"></div><div class="film-route" aria-label="故事進度"></div><div class="film-pin-layer"></div><span class="film-source">真珠・家的味道，從這裡開始</span><span class="film-context-note"></span><div class="film-foot"></div><div class="film-loading" role="status">把家的燈，慢慢點亮</div><div class="film-curtain"></div><div class="film-live" aria-live="polite"></div></section>';
    const host=root.querySelector('.film-stage'),$=s=>host.querySelector(s),canvas=$('.film-scene'),fx=$('.film-effects'),ctx=fx.getContext('2d');
    const pulse=()=>window.lucide?.createIcons();
    const ambient=createSound();
    function tween(object,property,to,duration=.7,done){
      tweens.push({object,property,from:object[property],to,duration:reduced?.025:duration,elapsed:0,done});
    }
    function load(name){
      if(textures.has(name))return Promise.resolve(textures.get(name));
      if(pending.has(name))return pending.get(name);
      const promise=new Promise((resolve,reject)=>{
        const url=name.startsWith('dish:')?window.JZ_MENU.image(Number(name.slice(5))):BASE+name+'.webp';
        const img=new Image();img.decoding='async';
        img.onload=()=>{
          if(disposed){resolve(null);return;}
          const texture=T?new T.Texture(img):{image:img,dispose(){}};
          if(T){texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true}
          textures.set(name,texture);pending.delete(name);resolve(texture);
        };
        img.onerror=()=>{pending.delete(name);reject(Error('場景圖片暫時無法載入：'+name))};
        img.src=url;
      });
      pending.set(name,promise);return promise;
    }
    function mat(options){
      const m=new T.MeshBasicMaterial({depthTest:false,depthWrite:false,toneMapped:false,...options});materials.add(m);return m;
    }
    function plane(w,h,m){
      const g=new T.PlaneGeometry(w,h);geometries.add(g);
      return new T.Mesh(g,m);
    }
    function sceneAspect(){return stage===4?1:A}
    function imagePoint(x,y,z=.025){return new T.Vector3((x-.5)*sceneAspect(),.5-y,z)}
    function clearScene(){
      if(scene)while(scene.children.length)scene.remove(scene.children[0]);
      for(const g of geometries)g.dispose();geometries.clear();
      for(const m of materials)m.dispose();materials.clear();
      for(const entry of mealPlanes)if(entry.textureOwned)entry.texture.dispose();
      mealPlanes.length=0;leaf=null;leafPlane=null;background=null;tweens.length=0;
    }
    function createLeaf(name,bounds,hingeRight=false){
      if(!renderer)return;
      const [x1,y1,x2,y2]=bounds,texture=textures.get(name).clone();
      texture.repeat.set(x2-x1,y2-y1);texture.offset.set(x1,1-y2);texture.needsUpdate=true;
      const hingeX=hingeRight?x2:x1;
      leaf=new T.Group();leaf.position.copy(imagePoint(hingeX,(y1+y2)/2,.015));
      leafPlane=plane((x2-x1)*A,y2-y1,mat({map:texture,side:T.DoubleSide}));
      leafPlane.position.x=(hingeRight?-1:1)*(x2-x1)*A/2;
      leafPlane.renderOrder=3;leaf.add(leafPlane);scene.add(leaf);
      mealPlanes.push({texture,textureOwned:true});
    }
    function setBackground(name,crossfade=false){
      backgroundName=name;
      $('.film-backup').style.backgroundImage='url("'+BASE+name+'.webp")';
      $('.film-backup').style.backgroundSize=stage===4?'contain':'cover';
      if(!renderer||!textures.has(name))return;
      const previous=background,m=mat({map:textures.get(name),transparent:crossfade,opacity:crossfade?0:1});
      background=plane(sceneAspect(),1,m);background.renderOrder=1;scene.add(background);
      if(crossfade){
        background.renderOrder=2;
        tween(m,'opacity',1,.5,()=>{if(previous)scene.remove(previous);background.renderOrder=1});
      }else if(previous)scene.remove(previous);
    }
    function build(){
      clearScene();targetX=0;targetZoom=1;doorProgress=0;camera?.position.set(0,0,1);
      if(stage===0){setBackground(renderer?'door-open':'door-closed');createLeaf('door-closed',[.372,.082,.625,.91]);}
      if(stage===1)setBackground('farm');
      if(stage===2){setBackground('fridge-closed');createLeaf('fridge-closed',[.319,.112,.642,.932],true);}
      if(stage===3)setBackground(profile.method);
      if(stage===4){setBackground('round-table');serveMeal();}
      resize();
      trimTextures();
    }
    function trimTextures(){
      const keep=stage===0?['door-open','door-closed','farm']:stage===1?['farm','fridge-open','fridge-closed']:stage===2?['fridge-open','fridge-closed',...methods.map(m=>m.id)]:stage===3?[...methods.map(m=>m.id),'round-table']:['round-table'];
      for(const [key,texture] of textures){
        if(!keep.includes(key)&&!(stage===4&&key.startsWith('dish:'))){texture.dispose();textures.delete(key)}
      }
    }
    function serveMeal(){
      const M=window.JZ_MENU,meal=M.recommend(profile.people,methods.find(m=>m.id===profile.method).taste,[],profile).flat();
      const count=meal.length;
      meal.forEach((id,index)=>{
        load('dish:'+id).then(texture=>{
          if(!texture||disposed||stage!==4||!renderer)return;
          const position=window.JZ_TABLE_LAYOUT(index,count);
          const x=position.x,y=position.y;
          const width=position.size,height=position.size*.75;
          const shadowCanvas=document.createElement('canvas');shadowCanvas.width=256;shadowCanvas.height=192;
          const shadowContext=shadowCanvas.getContext('2d');
          shadowContext.filter='blur(5px)';shadowContext.drawImage(texture.image,12,12,232,168);
          shadowContext.globalCompositeOperation='source-in';shadowContext.fillStyle='#172b19';shadowContext.fillRect(0,0,256,192);
          const shadowTexture=new T.CanvasTexture(shadowCanvas);
          mealPlanes.push({texture:shadowTexture,textureOwned:true});
          const shadow=plane(width*1.14,height*.86,mat({map:shadowTexture,transparent:true,opacity:.32}));
          shadow.position.copy(imagePoint(x,y+.014,.018));shadow.renderOrder=4+index*2;scene.add(shadow);
          const p=plane(width,height,mat({map:texture,transparent:true,side:T.DoubleSide,color:0xfff6e5}));
          p.position.copy(imagePoint(x,y,.02+index*.0001));p.renderOrder=5+index*2;
          p.scale.setScalar(.2);p.position.y-=.18;
          scene.add(p);tween(p.position,'y',.5-y,.6+index*.045);tween(p.scale,'x',1,.7);tween(p.scale,'y',1,.7);
        }).catch(()=>onToast('部分菜色照片尚未載入，完整清單仍可查看。'));
      });
    }
    function items(){
      if(stage===0)return [{id:'door',name:'推開家門',icon:'hand',x:.612,y:.51}];
      if(stage===1)return produce;
      if(stage===2)return fridgeOpen?proteins:[{id:'fridge',name:'拉開冰箱',icon:'hand',x:.347,y:.46}];
      if(stage===3)return [];
      return [];
    }
    function renderUI(){
      const s=chapters[stage];
      host.dataset.stage=stage;host.classList.toggle('is-cooking',stage===3);
      $('.film-heading').innerHTML='<p class="eyebrow">'+s.eyebrow+'</p><h1 id="film-title">'+s.title+'</h1><p>'+s.copy+'</p>';
      $('.film-chapter').innerHTML='0'+(stage+1)+' <span>/ 05</span>';
      $('.film-route').innerHTML=chapters.map((_,i)=>'<i class="'+(i<=stage?'active':'')+'" '+(i===stage?'aria-current="step"':'')+'></i>').join('');
      $('.film-context-note').textContent=stage===3?'料理情境示意':'';
      $('.film-pin-layer').innerHTML=items().map(p=>{
        const selected=profile.harvest.includes(p.id)||profile.proteins.includes(p.id);
        return '<button class="film-target" data-film-item="'+p.id+'" aria-label="'+p.name+'" aria-pressed="'+selected+'"><span class="target-dot">'+icon(selected?'check':p.icon||'plus')+'</span><span class="target-label">'+p.name+'</span></button>';
      }).join('');
      let left='',right='',disabled=busy;
      if(stage===0){
        left='<div class="film-people"><button data-film="less" aria-label="減少用餐人數">'+icon('minus')+'</button><strong>'+profile.people+'</strong><button data-film="more" aria-label="增加用餐人數">'+icon('plus')+'</button><small>位一起<br>回家吃飯</small></div>';
        right='推門回家 '+icon('door-open');
      }else{
        left='<button class="text-btn" data-film="back">'+icon('arrow-left')+'上一幕</button>';
        if(stage===1){disabled=disabled||!profile.harvest.length;right='把菜帶回家 '+icon('shopping-basket');left+='<span class="film-bag">'+icon('shopping-basket')+profile.harvest.length+' 樣新鮮</span>';}
        if(stage===2){disabled=disabled||(fridgeOpen&&!profile.proteins.length);right=fridgeOpen?'帶到灶腳 '+icon('flame'):'打開冰箱 '+icon('refrigerator');left+='<div class="film-memory">'+profile.proteins.map(id=>'<span>'+proteins.find(p=>p.id===id).name+'</span>').join('')+'</div>';}
        if(stage===3){disabled=disabled||!methodReady;left='<div class="film-mode-row" role="group" aria-label="料理方式">'+methods.map(m=>'<button class="film-mode '+(profile.method===m.id?'active':'')+'" data-film-method="'+m.id+'" aria-pressed="'+(profile.method===m.id)+'">'+icon(m.icon)+m.name+'</button>').join('')+'</div>';right='<span>'+(reduced?'起鍋上桌':'按住開火')+'</span>'+icon('flame');}
        if(stage===4)right='看看這桌家常 '+icon('arrow-right');
      }
      $('.film-foot').classList.toggle('cooking',stage===3);
      $('.film-foot').innerHTML='<div class="film-dialogue"><p>'+s.voice+'</p></div><div class="film-control-left">'+left+'</div><button class="primary '+(stage===3?'film-hold':'')+'" data-film="'+(stage===3?'cook':'next')+'" '+(disabled?'disabled':'')+'>'+right+'</button>'+
        (stage===3?'<span class="film-hint">'+methods.find(m=>m.id===profile.method).label+' · '+profile.people+' 位的家常</span><button class="film-auto" data-film="auto" '+(!methodReady?'disabled':'')+'>慢慢煮好，直接上桌</button>':'');
      $('.film-live').textContent=s.eyebrow+'。'+s.voice;
      pulse();projectPins();
    }
    function projectPins(){
      const width=host.clientWidth,height=host.clientHeight;
      const positions=[];
      for(const item of items()){
        const b=host.querySelector('[data-film-item="'+item.id+'"]');if(!b)continue;
        let x=item.x*width,y=item.y*(height-130);
        if(camera){const p=imagePoint(item.x,item.y).project(camera);x=(p.x*.5+.5)*width;y=(-p.y*.5+.5)*height;}
        x=Math.max(53,Math.min(width-53,x));y=Math.max(235,Math.min(height-230,y));
        for(const previous of positions)if(Math.abs(previous.x-x)<88&&Math.abs(previous.y-y)<63)y=previous.y+65;
        y=Math.min(height-220,y);positions.push({x,y});
        b.style.left=x+'px';b.style.top=y+'px';
      }
    }
    function focusItem(item){
      if(!camera||host.clientWidth>800)return;
      const aspect=sceneAspect(),horizontal=(item.x-.5)*aspect,max=Math.max(0,aspect/2-viewHeight*camera.aspect/2);
      targetX=Math.max(-max,Math.min(max,horizontal));targetZoom=1;
    }
    function moment(item,text){
      if(reduced)return;
      const pin=host.querySelector('[data-film-item="'+item.id+'"]');
      if(!pin)return;
      const rect=pin.getBoundingClientRect(),parent=host.getBoundingClientRect();
      const e=document.createElement('span');e.className='film-moment';e.textContent=text;
      e.style.left=rect.left-parent.left+rect.width/2+'px';e.style.top=rect.top-parent.top-10+'px';host.append(e);
      e.animate([{opacity:0,transform:'translate(-50%,0)'},{opacity:1,offset:.2},{opacity:0,transform:'translate(-50%,-45px)'}],{duration:1100}).finished.then(()=>e.remove(),()=>e.remove());
    }
    function flyIngredient(item){
      if(reduced)return;
      const pin=host.querySelector('[data-film-item="'+item.id+'"]'),bag=$('.film-bag')||$('.film-memory');
      if(!pin||!bag)return;
      const from=pin.getBoundingClientRect(),to=bag.getBoundingClientRect();
      const e=document.createElement('img');
      e.src=BASE+'ingredient-'+item.id+'.webp';e.alt='';
      Object.assign(e.style,{position:'fixed',left:from.left+from.width/2-46+'px',top:from.top-18+'px',width:'92px',height:'92px',objectFit:'contain',pointerEvents:'none',zIndex:'12',filter:'drop-shadow(0 10px 8px #002e2533)'});
      document.body.append(e);flights.add(e);
      const x=to.left+to.width/2-from.left-from.width/2,y=to.top-from.top+10;
      const animation=e.animate([
        {transform:'translate(0,0) scale(.85)',opacity:0},
        {transform:'translate('+x*.35+'px,'+Math.min(-60,y*.25)+'px) scale(1)',opacity:1,offset:.3},
        {transform:'translate('+x+'px,'+y+'px) scale(.23)',opacity:0}
      ],{duration:900,easing:'cubic-bezier(.25,.5,.25,1)'});
      const cleanup=()=>{flights.delete(e);e.remove()};
      animation.finished.then(cleanup,cleanup);
    }
    function toggleItem(id){
      if(busy)return;
      if(id==='door'){openDoor();return;}
      if(id==='fridge'){openFridge();return;}
      if(stage===1){
        const item=produce.find(p=>p.id===id);if(!item)return;
        const i=profile.harvest.indexOf(id);if(i>=0)profile.harvest.splice(i,1);else profile.harvest.push(id);
        focusItem(item);renderUI();moment(item,i>=0?'留在田裡':'收進竹籃');if(i<0)flyIngredient(item);onChime();
        $('.film-dialogue p').textContent=profile.harvest.length?'「'+profile.harvest.map(id=>produce.find(p=>p.id===id).name).join('、')+'，好，今天有新鮮的了。」':chapters[1].voice;
      }
      if(stage===2&&fridgeOpen){
        const item=proteins.find(p=>p.id===id);if(!item)return;
        const i=profile.proteins.indexOf(id);
        if(i>=0)profile.proteins.splice(i,1);
        else if(profile.proteins.length<2)profile.proteins.push(id);
        else{onToast('先拿兩樣就好；再挑一樣前，先把一樣放回去。');return;}
        focusItem(item);renderUI();moment(item,i>=0?'放回冰箱':'今天就煮這一味');if(i<0)flyIngredient(item);onChime();
      }
    }
    function openDoor(){
      if(busy||stage!==0)return;
      busy=true;holding=false;ambient.creak();renderUI();
      $('.film-dialogue p').textContent='「進來吧。先到田邊，摘點今天的新鮮。」';
      if(leaf){
        tween(leaf.rotation,'y',1.36,1.45);
        tween(leafPlane.material,'opacity',0,1.7);
        leafPlane.material.transparent=true;
      }else $('.film-backup').style.backgroundImage='url("'+BASE+'door-open.webp")';
      targetZoom=reduced?1:1.16;
      pendingTimer=setTimeout(()=>{busy=false;enter(1)},reduced?40:1750);
    }
    function openFridge(){
      if(busy||stage!==2||fridgeOpen)return;
      busy=true;renderUI();ambient.creak(.5);
      if(leaf){leafPlane.material.transparent=true;tween(leaf.rotation,'y',-1.38,1.15);tween(leafPlane.material,'opacity',0,1.3)}
      setBackground('fridge-open',true);
      pendingTimer=setTimeout(()=>{if(disposed)return;busy=false;fridgeOpen=true;renderUI();onChime();$('.film-dialogue p').textContent='「挑你愛吃的一兩樣，這一餐才像回家。」'},reduced?30:1300);
    }
    async function enter(next){
      if(busy||disposed||next<0||next>4)return;
      busy=true;holding=false;autoCook=false;capture=null;ambient.set(0);
      $('.film-loading').hidden=false;
      try{
        const names=next===0?['door-closed','door-open']:next===1?['farm']:next===2?['fridge-open','fridge-closed']:next===3?[profile.method]:['round-table'];
        await Promise.all(names.map(load));if(disposed)return;
        const curtain=$('.film-curtain');
        if(!reduced)await curtain.animate([{opacity:0},{opacity:1}],{duration:250,fill:'forwards'}).finished;
        if(disposed)return;
        stage=next;fridgeOpen=false;cook=0;finishedCooking=false;methodReady=true;busy=false;build();renderUI();
        $('.film-loading').hidden=true;
        if(!reduced)curtain.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'});
        else curtain.style.opacity=0;
        onChime();
        const preload=stage===1?['fridge-open','fridge-closed']:stage===2?methods.map(m=>m.id):stage===3?['round-table']:[];
        for(const name of preload)load(name).catch(()=>{});
      }catch(error){
        busy=false;$('.film-loading').hidden=true;
        onToast('場景尚未載入，請再試一次。');renderUI();
      }
    }
    async function changeMethod(id){
      if(busy||stage!==3||!methods.some(m=>m.id===id))return;
      const version=++modeVersion;
      profile.method=id;cook=0;holding=false;autoCook=false;finishedCooking=false;methodReady=false;ambient.set(0);renderUI();
      const button=$('[data-film="cook"]');if(button)button.disabled=true;
      try{
        await load(id);
        if(disposed||stage!==3||version!==modeVersion)return;
        methodReady=true;setBackground(id,true);renderUI();
        $('.film-dialogue p').textContent={steam:'「清蒸，留住一口鮮甜。香氣不急，慢慢來。」',simmer:'「小火慢慢煨。等香氣濃了，心也跟著暖了。」',stir:'「鍋熱了，香氣就來。大火快炒，才有這口鑊氣。」',fry:'「油溫剛好。金黃酥香的這一口，先留給你。」'}[id];
        onChime();
      }catch{onToast('料理畫面暫未載入，請再選一次。');}
    }
    function finishCooking(){
      if(stage!==3||finishedCooking)return;
      finishedCooking=true;cook=1;holding=false;autoCook=false;ambient.set(0);onChime();
      const button=$('[data-film="cook"]');
      if(button){button.innerHTML='<span>香了，準備上桌</span>'+icon('check');button.disabled=true;pulse()}
      $('.film-dialogue p').textContent='「香了，香了。碗筷擺好，今天就吃你喜歡的。」';
      pendingTimer=setTimeout(()=>enter(4),reduced?35:900);
    }
    function next(){
      if(busy)return;
      if(stage===0)openDoor();
      if(stage===1&&profile.harvest.length)enter(2);
      if(stage===2){if(!fridgeOpen)openFridge();else if(profile.proteins.length)enter(3);}
      if(stage===4){
        const result={...profile,harvest:[...profile.harvest],proteins:[...profile.proteins],taste:methods.find(m=>m.id===profile.method).taste};
        dispose();onFinish(result);
      }
    }
    host.addEventListener('click',event=>{
      const b=event.target.closest('button');if(!b||busy)return;
      if(b.dataset.filmItem){toggleItem(b.dataset.filmItem);return;}
      if(b.dataset.filmMethod){changeMethod(b.dataset.filmMethod);return;}
      const action=b.dataset.film;
      if(action==='next')next();
      if(action==='back')enter(stage-1);
      if(action==='less'||action==='more'){
        const index=Math.max(0,Math.min(sizes.length-1,sizes.indexOf(profile.people)+(action==='less'?-1:1)));
        profile.people=sizes[index];renderUI();onChime();
      }
      if(action==='auto'&&stage===3&&methodReady){autoCook=true;if(reduced)finishCooking();}
      if(action==='cook'&&reduced)finishCooking();
    });
    host.addEventListener('pointerdown',event=>{
      const button=event.target.closest('[data-film="cook"]');
      if(!button||button.disabled||busy||!methodReady||stage!==3)return;
      event.preventDefault();button.setPointerCapture(event.pointerId);capture=event.pointerId;holding=true;
      if(reduced)finishCooking();
    });
    host.addEventListener('pointerup',event=>{if(capture===event.pointerId){capture=null;holding=false}});
    host.addEventListener('pointercancel',()=>{holding=false;capture=null});
    host.addEventListener('keydown',event=>{
      if(event.target.closest('[data-film="cook"]')&&[' ','Enter'].includes(event.key)){event.preventDefault();if(!busy&&methodReady){holding=true;if(reduced)finishCooking()}}
    });
    host.addEventListener('keyup',event=>{if([' ','Enter'].includes(event.key))holding=false});
    function resetDrag(){if(drag&&stage===0&&leaf&&!busy)tween(leaf.rotation,'y',0,.4);drag=null}
    canvas.addEventListener('pointerdown',event=>{
      if(busy)return;
      canvas.setPointerCapture(event.pointerId);drag={x:event.clientX,y:event.clientY,startX:targetX,moved:false};
    });
    canvas.addEventListener('pointermove',event=>{
      if(!drag||busy)return;
      const dx=event.clientX-drag.x;
      if(Math.abs(dx)>7)drag.moved=true;
      if(stage===0&&leaf){
        doorProgress=Math.min(1,Math.abs(dx)/125);leaf.rotation.y=doorProgress*1.35;
        if(doorProgress>.76){drag=null;openDoor()}
      }else if(stage===2&&!fridgeOpen&&Math.abs(dx)>65){drag=null;openFridge()}
      else if(stage===1||stage===2||stage===4){
        const max=Math.max(0,sceneAspect()/2-viewHeight*(camera?.aspect||1)/2);
        targetX=Math.max(-max,Math.min(max,drag.startX-dx/host.clientWidth*viewHeight*(camera?.aspect||1)));
      }
    });
    canvas.addEventListener('pointerup',event=>{
      if(!drag)return;
      if(!drag.moved&&stage===0)openDoor();
      else if(!drag.moved&&stage===2&&!fridgeOpen)openFridge();
      resetDrag();
    });
    canvas.addEventListener('pointercancel',resetDrag);
    function resize(){
      const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(devicePixelRatio||1,1.5);
      fx.width=Math.round(w*dpr);fx.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      if(renderer){
        camera.aspect=w/h;
        const mobile=w<620;
        viewHeight=stage===4?(mobile?1.08/camera.aspect:1.08):Math.min(1,A/camera.aspect)*(mobile?1.17:1);
        renderer.setClearColor(0x064b43);
        camera.position.z=viewHeight/(2*Math.tan(Math.PI*camera.fov/360));
        camera.updateProjectionMatrix();renderer.setSize(w,h,false);
      }
      projectPins();
    }
    function potScreen(){
      if(camera){
        const p=imagePoint(.55,.57).project(camera);
        return {x:(p.x*.5+.5)*host.clientWidth,y:(-p.y*.5+.5)*host.clientHeight};
      }
      return {x:host.clientWidth*.55,y:host.clientHeight*.57};
    }
    function effects(){
      ctx.clearRect(0,0,host.clientWidth,host.clientHeight);
      if(stage!==3||reduced||document.hidden)return;
      const p=potScreen(),strength=.2+cook*.7,heat=holding||autoCook;
      if(profile.method==='fry'){
        for(let i=0;i<16;i++){
          const a=i*2.399,t=(time*(heat?2.4:1.2)+i*.16)%1;
          const r=35+((i*17)%54),x=p.x+Math.cos(a)*r,y=p.y+24+Math.sin(a)*r*.3;
          ctx.beginPath();ctx.ellipse(x,y,1+t*3,1+t*1.7,0,0,Math.PI*2);
          ctx.strokeStyle='rgba(255,225,161,'+((1-t)*strength*.6)+')';ctx.lineWidth=.7;ctx.stroke();
        }
      }else{
        for(let i=0;i<7;i++){
          const cycle=(time*.18+i*.143)%1,x=p.x+(i-3)*14,y=p.y+20-cycle*115;
          const drift=Math.sin(time*.7+i*1.5)*14,alpha=Math.sin(cycle*Math.PI)*strength*.14;
          ctx.beginPath();ctx.moveTo(x,y+25);ctx.bezierCurveTo(x+drift,y-5,x-drift,y-25,x+drift*.6,y-55);
          ctx.strokeStyle='rgba(250,246,225,'+alpha+')';ctx.lineWidth=9+cycle*9;ctx.filter='blur(5px)';ctx.stroke();ctx.filter='none';
        }
      }
    }
    function loop(now){
      if(disposed)return;
      raf=requestAnimationFrame(loop);const dt=Math.min((now-last)/1000||.016,.08);last=now;
      if(document.hidden){ambient.set(0);return;}
      time+=dt;
      for(let i=tweens.length-1;i>=0;i--){
        const t=tweens[i];t.elapsed+=dt;
        const progress=Math.min(1,t.elapsed/t.duration),ease=1-Math.pow(1-progress,3);
        t.object[t.property]=t.from+(t.to-t.from)*ease;
        if(progress===1){tweens.splice(i,1);t.done?.();}
      }
      if(stage===3){
        if((holding||autoCook)&&!finishedCooking){cook=Math.min(1,cook+dt/2.3);if(cook>=1)finishCooking();}
        const button=$('[data-film="cook"]');if(button)button.style.setProperty('--heat',cook);
        ambient.method(profile.method);ambient.set((holding||autoCook)&&!finishedCooking ? .035 : 0);
      }
      if(renderer&&!contextLost){
        const z=viewHeight/(2*Math.tan(Math.PI*camera.fov/360))/targetZoom;
        const moving=Math.abs(z-camera.position.z)>1e-5||Math.abs(targetX-camera.position.x)>1e-5;
        camera.position.z+=(z-camera.position.z)*Math.min(1,dt*4);
        camera.position.x+=(targetX-camera.position.x)*Math.min(1,dt*5);
        renderer.render(scene,camera);if(moving)projectPins();
      }
      effects();
    }
    function fallback(){
      contextLost=true;renderer?.dispose();renderer=null;host.classList.add('film-no-webgl');
      const name=stage===0?'door-closed':stage===2&&!fridgeOpen?'fridge-closed':backgroundName;
      $('.film-backup').style.backgroundImage='url("'+BASE+name+'.webp")';projectPins();
    }
    let observer;
    try{
      if(!T)throw Error('No WebGL library');
      renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;
      renderer.toneMapping=T.NoToneMapping;renderer.setClearColor(0x073c30);
      scene=new T.Scene();camera=new T.PerspectiveCamera(45,1,.01,10);
      canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback()},{once:true});
    }catch{fallback()}
    observer=new ResizeObserver(resize);observer.observe(host);renderUI();
    Promise.all(['door-closed','door-open'].map(load)).then(()=>{
      if(disposed)return;ready=true;busy=false;build();renderUI();$('.film-loading').hidden=true;
      load('farm').catch(()=>{});
    }).catch(()=>{busy=false;ready=true;fallback();renderUI();$('.film-loading').hidden=true;onToast('部分場景未能載入，請重新整理後再試。')});
    raf=requestAnimationFrame(loop);
    function dispose(){
      if(disposed)return;disposed=true;clearTimeout(pendingTimer);cancelAnimationFrame(raf);observer?.disconnect();ambient.dispose();clearScene();
      for(const flight of flights){for(const animation of flight.getAnimations())animation.cancel();flight.remove()}flights.clear();
      for(const texture of textures.values())texture.dispose();textures.clear();renderer?.dispose();
    }
    return {dispose,getProfile:()=>({...profile}),getStage:()=>stage};
  }
  function createSound(){
    let context,gain,filter,source,enabled=false;
    function init(){
      try{
        const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
        context=context||new Audio();
        if(!source){
          const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate);
          const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
          source=context.createBufferSource();source.buffer=buffer;source.loop=true;
          filter=context.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1800;filter.Q.value=.5;
          gain=context.createGain();gain.gain.value=0;source.connect(filter);filter.connect(gain);gain.connect(context.destination);source.start();
        }
        context.resume();
      }catch{}
    }
    const update=()=>{enabled=document.getElementById('sound')?.getAttribute('aria-pressed')==='true';if(enabled)init();else if(gain)gain.gain.setTargetAtTime(0,context.currentTime,.08)};
    window.addEventListener('jz-cinema-sound',update);
    update();
    return {
      set(value){if(gain)gain.gain.setTargetAtTime(enabled?value:0,context.currentTime,.08)},
      method(id){if(filter)filter.frequency.setTargetAtTime({steam:600,simmer:360,stir:2000,fry:2800}[id],context.currentTime,.1)},
      creak(level=1){
        if(!enabled)return;init();if(!context)return;
        const o=context.createOscillator(),g=context.createGain();o.type='triangle';
        o.frequency.setValueAtTime(95,context.currentTime);o.frequency.exponentialRampToValueAtTime(42,context.currentTime+.65);
        g.gain.setValueAtTime(.014*level,context.currentTime);g.gain.exponentialRampToValueAtTime(.0001,context.currentTime+.75);
        o.connect(g);g.connect(context.destination);o.start();o.stop(context.currentTime+.8);
      },
      dispose(){window.removeEventListener('jz-cinema-sound',update);source?.stop();context?.close().catch(()=>{});}
    };
  }
  return {start,produce,proteins,methods};
})();
