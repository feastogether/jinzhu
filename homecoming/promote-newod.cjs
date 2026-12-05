const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const scripts=html=>[...html.replace(/\r\n/g,'\n').matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(match=>match[1]).filter(Boolean);
const backup=path.join(root,'outputs','pre-promotion-2026-12-05');
for(const [source,target,event] of [['newod.html','order.html',false],['neweven.html','event.html',true]]){
  const sourcePath=path.join(root,source),targetPath=path.join(root,target);
  const html=fs.readFileSync(sourcePath,'utf8'),old=fs.readFileSync(targetPath,'utf8');
  if(!html.includes('class="newod-page')||!html.includes('homecoming/newod.js?v=10')||!html.includes('homecoming/newod-cart.js?v=1')||Boolean(html.includes('newod-page neweven-page'))!==event)throw Error('Unverified source: '+source);
  if(JSON.stringify(scripts(html))!==JSON.stringify(scripts(old)))throw Error('Ordering engine differs: '+target);
  if(!old.includes('class="newod-page')){
    fs.mkdirSync(backup,{recursive:true});
    const saved=path.join(backup,target);if(!fs.existsSync(saved))fs.copyFileSync(targetPath,saved);
  }
  const link='<a href="'+source+'"><img id="main-logo"';
  if(!html.includes(link))throw Error('Missing home link: '+source);
  fs.writeFileSync(targetPath,html.replace(link,'<a href="'+target+'"><img id="main-logo"'));
  console.log(source+' -> '+target+'; original ordering engine preserved.');
}
fs.writeFileSync(path.join(root,'even.html'),'<!DOCTYPE html>\n<html lang="zh-TW"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>真珠・活動點餐</title><script>location.replace(\'event.html\'+location.search+location.hash);</script></head><body><a href="event.html">活動點餐</a></body></html>\n');
console.log('even.html forwards to event.html, preserving campaign parameters.');
