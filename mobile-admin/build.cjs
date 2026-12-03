const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
let html=read('admin04.html');
function replaceOnce(before,after){
  if(!html.includes(before))throw new Error('Missing mobile build anchor: '+before.slice(0,80));
  html=html.replace(before,after);
}
replaceOnce('<meta charset="UTF-8">','<meta charset="UTF-8">\n    <meta name="apple-mobile-web-app-capable" content="yes">\n    <meta name="theme-color" content="#e6eee0">');
replaceOnce('<title>真珠預點後台</title>','<title>真珠手機後台</title>');
replaceOnce('<link rel="stylesheet" href="internal-notices.css">','<style>\n'+read('internal-notices.css')+'\n</style>');
replaceOnce('<script src="internal-notices.js"></script>','<script>\n'+read('internal-notices.js')+'\n</script>');
replaceOnce('</head>','<script src="https://telegram.org/js/telegram-web-app.js"></script>\n<style>\n'+read('mobile-admin/mobile.css')+'\n</style>\n</head>');
replaceOnce('<body class="home-admin min-h-screen flex text-slate-700">','<body class="home-admin mobile-admin min-h-screen text-slate-700">\n<header class="mobile-top"><button type="button" class="mobile-icon-button" id="mobile-drawer-toggle" aria-label="開啟功能選單" aria-expanded="false" aria-controls="sidebar">≡</button><img src="https://www.jinzhu.com.tw/images/Jinzhu_logo.svg" alt="真珠"><div class="mobile-title-wrap"><h1 id="mobile-page-title">文化首頁</h1><div id="mobile-store-name" class="mobile-store-name">目前門市：讀取中</div></div></header>\n<button type="button" id="mobile-drawer-mask" class="mobile-drawer-mask" aria-label="關閉功能選單" hidden></button>\n<nav class="mobile-bottom" aria-label="主要功能"><button type="button" data-mobile-tab="home" aria-current="page" onclick="mobileRoute(\'home\')"><span aria-hidden="true">🌾</span><span>首頁</span></button><button type="button" data-mobile-tab="orders" onclick="mobileRoute(\'orders\')"><span aria-hidden="true">📋</span><span>訂單</span></button><button type="button" data-mobile-tab="menu" onclick="mobileRoute(\'menu\')"><span aria-hidden="true">🍱</span><span>菜單</span></button><button type="button" data-mobile-tab="notices" onclick="mobileRoute(\'notices\')"><span aria-hidden="true">🔔</span><span>公告</span><span class="in-badge" data-internal-unread hidden></span></button><button type="button" id="mobile-more" data-mobile-tab="more" aria-expanded="false" aria-controls="sidebar"><span aria-hidden="true">≡</span><span>更多</span></button></nav>');
const boardLink=/\s*<a href="monitor\.html"[^>]*>[\s\S]*?<\/a>/;
html=html.replace(/<button type="button" class="mobile-icon-button" id="mobile-drawer-toggle"[^>]*>[\s\S]*?<\/button>/,'');
if(!boardLink.test(html))throw new Error('Board link anchor changed');
html=html.replace(boardLink,'');
html=html.replaceAll("(catF==='all'||i.category_id===catF)","(catF==='all'||String(i.category_id)===String(catF))");
replaceOnce('// ── INIT ──',read('mobile-admin/mobile.js')+'\n\n// ── INIT ──');
if(html.includes('monitor.html')||html.includes('看板模式'))throw new Error('Board feature must not be shipped');
fs.writeFileSync(path.join(root,'adm.html'),html,'utf8');
console.log('Built adm.html: '+Buffer.byteLength(html)+' bytes; all admin04 sections and functions retained; board removed.');
