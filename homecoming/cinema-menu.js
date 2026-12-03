/* Meal structure: official Jin-Zhu set menu, reviewed 2026-12-03.
   Flavor tags and recommendation copy are editorial, not allergen guarantees. */
window.JZ_MENU=(()=>{
  const dishes=[
    ['香酥紅糟肉','酥香的外衣，包著熟悉的台灣滋味。',['crispy','rich']],
    ['巷仔內雞卷','一口咬下，想起巷口那份熱騰騰。',['crispy']],
    ['蔥油鹽焗雞','蔥香與鮮嫩雞肉，簡單就很有味道。',['light']],
    ['琥珀糖醋雞','酸甜相逢，餐桌多一點好心情。',['sweet','crispy']],
    ['真珠小炒','大火快炒的熱鬧，是白飯的好朋友。',['rich']],
    ['彩椒爆牛肉','彩椒的清甜，遇上鍋氣十足的牛肉。',['rich']],
    ['三個臭皮匠','熟悉的台味，越吃越有意思。',['rich']],
    ['三杯豆腐煲','九層塔與醬香，把豆腐也煮得精彩。',['rich']],
    ['黃金滑蛋鮮蝦仁','滑嫩蛋香，接住每一口鮮甜。',['light']],
    ['蛋酥白菜魯','慢慢煨出的柔軟，是記憶裡的家常。',['light']],
    ['櫻花蝦高麗菜','鮮香與爽脆，讓一桌滋味更平衡。',['light']],
    ['季節炒時蔬','留一席給當季的翠綠與清甜。',['light']],
    ['鮮菇炒水蓮','清脆水蓮與鮮菇，清爽收一口。',['light']],
    ['淮山蛤蜊雞湯','雞湯與海味，在湯碗裡暖暖相遇。',['light']],
    ['清甜白玉排骨湯','一碗清甜，慢慢喝，也慢慢聊。',['light']],
    ['三豐紅燒滷肉(小)','滷香上桌，記憶裡那碗白飯就回來了。',['rich']],
    ['三豐紅燒滷肉(大)','熱鬧大桌少不了，一道濃郁的家常。',['rich']],
    ['不見不散雞','把相聚的心意，放進一盤熱炒。',['rich']],
    ['油條蔭豉鮮蚵','蔭豉鮮香與口感交錯，滿滿台味。',['rich']],
    ['金沙中卷','鹹蛋金沙，裹住海味的鮮甜。',['crispy','rich']],
    ['塔香蛤蜊','九層塔的香，把海味留在這一口。',['light']],
    ['梅釀番茄','酸甜開場，胃口也跟著打開。',['sweet','light']],
    ['香辣豆干小魚','一小碟香辣，讓相聚更有滋味。',['rich']],
    ['黃瓜愛裝蒜','清脆蒜香，是開席前的小期待。',['light']],
    ['煙燻豆皮拌時蔬','煙燻香氣，和爽口蔬菜一起上桌。',['light']],
    ['古早味蒸扁鱈(經典蒜蓉醬)','溫柔蒸出鮮味，再添一點蒜香。',['light']],
    ['古早味蒸扁鱈(蔭冬瓜樹子)','鹹甘古早味，襯出魚肉的細緻。',['light','rich']],
    ['千金三杯雞','一煲三杯香，讓飯桌熱鬧起來。',['rich']],
    ['東石蚵仔酥','酥香入口，裡頭是海的鮮。',['crispy']],
    ['金旺鳳梨蝦球盅','酸甜鳳梨與酥香蝦球，聚餐的小歡喜。',['sweet','crispy']],
    ['金湯海鮮豆腐煲','暖暖一煲，豆腐與海味都照顧到了。',['light']],
    ['金沙鮮炒四季豆','清脆豆香，拌進鹹香金沙。',['rich']],
    ['鮮甜鮑魚蒜雞湯','用一鍋好湯，讓這一餐更有團圓感。',['light']],
    ['蒜蓉鮮蝦粄條','蒜香、鮮蝦、粄條，盛滿一盤好滋味。',['rich']],
    ['蜜棗燒排骨','鹹甜的醬香，是忍不住添飯的理由。',['sweet','rich']],
    ['紅燒番茄牛腩','番茄的酸甜，陪牛腩慢慢入味。',['sweet','rich']],
    ['脆皮糖醋梅花肉','酥脆與酸甜，讓人多夾一口。',['sweet','crispy']],
    ['香煎季節鮮魚','把當季海味，煎成餐桌的主角。',['crispy','light']],
    ['塔香茄腸煲','熱煲裡的塔香，是熟悉的濃郁台味。',['rich']],
    ['厚煎青春菜脯蛋','厚厚一口蛋香，像家裡剛起鍋。',['rich']],
    ['金牌蒜香骨','蒜香與酥香，是大桌聚餐的好搭檔。',['crispy']],
  ].map(([name,description,tags],id)=>({id,name,description,tags}));
  const byName=Object.fromEntries(dishes.map(d=>[d.name,d]));
  const ids=names=>names.map(n=>{if(!byName[n])throw Error(n);return byName[n].id});
  const group=(name,count,names,fixed=false)=>({name,count,ids:ids(names),fixed});
  const appetizer=['香酥紅糟肉','巷仔內雞卷','蔥油鹽焗雞'];
  const small=['梅釀番茄','香辣豆干小魚','黃瓜愛裝蒜','煙燻豆皮拌時蔬'];
  const egg=['三個臭皮匠','三杯豆腐煲','黃金滑蛋鮮蝦仁'];
  const eggLarge=['金湯海鮮豆腐煲','三個臭皮匠','黃金滑蛋鮮蝦仁'];
  const veg=['蛋酥白菜魯','櫻花蝦高麗菜','季節炒時蔬','鮮菇炒水蓮'];
  const soup=['淮山蛤蜊雞湯','清甜白玉排骨湯'];
  const fish=['古早味蒸扁鱈(經典蒜蓉醬)','古早味蒸扁鱈(蔭冬瓜樹子)'];
  const base=()=>[group('開胃',1,appetizer),group('山珍海味',1,['琥珀糖醋雞','真珠小炒','彩椒爆牛肉']),group('蛋尬豆腐',1,egg),group('青菜',1,veg)];
  const groups4=()=>[group('開胃',1,appetizer),group('山珍',1,['三豐紅燒滷肉(小)','彩椒爆牛肉','不見不散雞']),group('海味',1,['油條蔭豉鮮蚵','金沙中卷','塔香蛤蜊']),group('蛋尬豆腐',1,egg),group('青菜',1,veg),group('燒湯',1,soup)];
  const sets={
    2:{price:1280,groups:base()},
    3:{price:1880,groups:[...base(),group('燒湯',1,soup)]},
    4:{price:2520,groups:groups4()},
    5:{price:3180,groups:[group('拿手小菜',2,small),group('開胃',1,appetizer),group('真珠特選',1,fish),group('山珍',1,['千金三杯雞','真珠小炒','彩椒爆牛肉']),group('海味',1,['東石蚵仔酥','金旺鳳梨蝦球盅','金沙中卷']),group('蛋尬豆腐',1,eggLarge),group('青菜',1,['蛋酥白菜魯','季節炒時蔬','金沙鮮炒四季豆']),group('燒湯',1,[...soup,'鮮甜鮑魚蒜雞湯'])]},
    6:{price:3800,groups:[group('拿手小菜',2,small),group('開胃',1,appetizer),group('真珠特選',2,['三豐紅燒滷肉(小)','蒜蓉鮮蝦粄條'],true),group('山珍',1,['千金三杯雞','蜜棗燒排骨','彩椒爆牛肉']),group('海味',1,['東石蚵仔酥','金沙中卷','塔香蛤蜊']),group('蛋尬豆腐',1,eggLarge),group('青菜',1,['櫻花蝦高麗菜','季節炒時蔬','金沙鮮炒四季豆']),group('燒湯',1,[...soup,'鮮甜鮑魚蒜雞湯'])]},
    8:{price:4980,groups:[group('拿手小菜',2,small),group('開胃',2,['東石蚵仔酥','香酥紅糟肉','蔥油鹽焗雞']),group('真珠特選',2,['三豐紅燒滷肉(大)','金旺鳳梨蝦球盅'],true),group('山珍',2,['蜜棗燒排骨','紅燒番茄牛腩','不見不散雞','脆皮糖醋梅花肉']),group('海味',1,['香煎季節鮮魚',...fish]),group('蛋尬豆腐',1,eggLarge),group('青菜',2,veg),group('燒湯',1,[...soup,'鮮甜鮑魚蒜雞湯'])]},
    10:{price:6280,groups:[group('拿手小菜',2,small),group('真珠特選',5,['東石蚵仔酥','香酥紅糟肉','三豐紅燒滷肉(大)','蔥油鹽焗雞','金牌蒜香骨'],true),group('山珍',2,['千金三杯雞','蜜棗燒排骨','紅燒番茄牛腩','塔香茄腸煲']),group('海味',1,['香煎季節鮮魚','金旺鳳梨蝦球盅',...fish]),group('蛋尬豆腐',2,[...eggLarge,'厚煎青春菜脯蛋']),group('青菜',2,veg),group('燒湯',1,[...soup,'鮮甜鮑魚蒜雞湯'])]},
  };
  const methods={
    steam:['古早味蒸扁鱈(經典蒜蓉醬)','古早味蒸扁鱈(蔭冬瓜樹子)','蒜蓉鮮蝦粄條'],
    simmer:['三豐紅燒滷肉(小)','三豐紅燒滷肉(大)','蛋酥白菜魯','淮山蛤蜊雞湯','清甜白玉排骨湯','鮮甜鮑魚蒜雞湯','紅燒番茄牛腩','金湯海鮮豆腐煲'],
    fry:['香酥紅糟肉','巷仔內雞卷','金沙中卷','東石蚵仔酥','金旺鳳梨蝦球盅','金牌蒜香骨','脆皮糖醋梅花肉'],
    stir:['真珠小炒','彩椒爆牛肉','三個臭皮匠','三杯豆腐煲','黃金滑蛋鮮蝦仁','櫻花蝦高麗菜','季節炒時蔬','鮮菇炒水蓮','塔香蛤蜊','千金三杯雞','金沙鮮炒四季豆','不見不散雞','蜜棗燒排骨','塔香茄腸煲','厚煎青春菜脯蛋','油條蔭豉鮮蚵'],
  };
  const ingredients={
    cabbage:['白菜','高麗菜','時蔬'],tomato:['番茄','糖醋','鳳梨'],mushroom:['菇','水蓮'],
    fish:['魚','扁鱈','中卷','蛤蜊','蚵'],shrimp:['蝦','海鮮'],chicken:['雞'],
    pork:['紅糟肉','滷肉','梅花肉','排骨','蒜香骨','雞卷','茄腸'],tofu:['豆腐','皮匠','豆皮'],
  };
  function matches(d,keys){return keys.some(key=>!(key==='chicken'&&d.name.includes('雞卷'))&&(ingredients[key]||[]).some(word=>d.name.includes(word)));}
  function recommend(people,taste,favorites,profile={}){
    return sets[people].groups.map(g=>g.fixed?[...g.ids]:[...g.ids].sort((a,b)=>{
      const score=id=>(favorites.includes(id)?100:0)+(byId(id).tags.includes(taste)?8:0)
        +((methods[profile.method]||[]).includes(byId(id).name)?30:0)
        +(matches(byId(id),[...(profile.harvest||[]),...(profile.proteins||[])])?20:0);
      return score(b)-score(a)||a-b;
    }).slice(0,g.count));
  }
  const byId=id=>dishes.find(d=>d.id===Number(id));
  const image=id=>{
    const name=byId(id).name,images=window.JZ_IMAGES||{};
    return images[name]||images[name.replace('(小)','(大)')]||images[name.replace('(大)','(小)')]||'homecoming/assets/home.webp';
  };
  return {dishes,sets,recommend,byId,image,methods,matches,reviewed:'2026-12-03'};
})();
window.JZ_TABLE_LAYOUT=(index,total)=>{
  const outer=total<=5?total:total<=10?6:10;
  const inner=Math.max(0,total-outer),isInner=index>=outer;
  const count=isInner?inner:outer,i=isInner?index-outer:index;
  const radius=total<=5?.205:isInner?(inner===1?0:total<=10?.105:.135):(total<=10?.255:.275);
  const angle=i*2*Math.PI/Math.max(1,count)-Math.PI/2+.25;
  return {x:.5+Math.cos(angle)*radius,y:.5+Math.sin(angle)*radius,size:total<=5?.21:total<=10?.17:.125};
};
