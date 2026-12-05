const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
if(fs.readFileSync(path.join(root,'order.html'),'utf8').includes('class="newod-page')){
  require('./promote-newod.cjs');
}else{
function build(source,output){
const original=fs.readFileSync(path.join(root,source),'utf8').replace(/\r\n/g,'\n');
let html=original;
function replace(from,to){if(!html.includes(from))throw Error('ORDER structure changed: '+from.slice(0,65));html=html.replace(from,to);}
replace(source==='event.html'?'<title>真珠活動預點</title>':'<title>真珠 台灣佳味</title>','<title>真珠・回家吃飯</title>');
replace('</head>','<link rel="stylesheet" href="homecoming/newod.css?v=9"><link rel="stylesheet" href="homecoming/newod-cart.css?v=1">\n</head>');
replace('<body>','<body class="newod-page">');
replace('<a href="index.html"><img id="main-logo"','<a href="'+output+'"><img id="main-logo"');
replace('<main>','');
replace('<div id="kv-area">','<main><div class="newod-arrival">\n<div id="kv-area">');
replace('<section id="step-1">','<section id="step-1">\n<div class="newod-welcome"><h1><span data-i18n="welcomeA">回家了，</span><br><span data-i18n="welcomeB">一起好好吃飯。</span></h1><p><span data-i18n="leadA">一桌熟悉的菜，一群想念的人。</span><br><span data-i18n="leadB">今天，把喜歡的家常味先準備好。</span></p></div><div class="newod-entry">');
replace('<label style="display:block;font-size:11px;font-weight:700;color:var(--stone);letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">🏪 選擇餐廳</label>','<label for="store-dropdown" class="newod-store-label">回到哪個家？</label>');
replace('進入菜單</button>','挑今天的家常菜</button>');
replace('</section>\n\n<section id="step-2">','</div></section>\n</div>\n<section id="step-2">\n<div class="newod-menu-intro"><div><h1 data-i18n="headline">今天想吃，哪一道家常？</h1><p id="newod-visit"></p></div><span class="newod-seal" aria-hidden="true" data-i18n="seal">家常</span></div>');
replace('<div class="announce-header" style="flex-shrink:0">','<div class="newod-board-heading"><span data-i18n="boardSub">真珠・家常佈告欄</span><strong data-i18n="board">家裡的叮嚀</strong></div><div class="announce-header" style="flex-shrink:0">');
replace('<div class="preview-list" id="preview-list"></div>','<div class="newod-preview-summary"></div><div class="preview-list" id="preview-list"></div>');
replace('<div class="confirm-divider"></div>','<div class="confirm-divider"></div><div class="newod-confirm-summary"></div>');
if(source==='event.html'){
  replace('<body class="newod-page">','<body class="newod-page neweven-page">');
  replace('</a></div>\n    <button class="menu-btn"','</a><span class="newod-campaign-title" hidden></span></div>\n    <button class="menu-btn"');
}
replace('</body>','<script src="homecoming/newod-languages.js?v=3"></script><script src="homecoming/newod.js?v=10"></script><script src="homecoming/lucide.min.js"></script><script src="homecoming/newod-cart.js?v=1"></script>\n</body>');
// All original inline scripts are deliberately retained byte-for-byte.
const scripts=s=>[...s.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(Boolean);
if(JSON.stringify(scripts(html))!==JSON.stringify(scripts(original)))throw Error('Original scripts changed');
fs.writeFileSync(path.join(root,output),html);
console.log(output+' created; original '+source+' inline scripts unchanged.');
}
// A temporary name makes the case-only rename work on Windows as well.
if(process.platform==='win32'&&fs.readdirSync(root).includes('NEWOD.html')){
  fs.renameSync(path.join(root,'NEWOD.html'),path.join(root,'newod-case-rename.tmp'));
  fs.renameSync(path.join(root,'newod-case-rename.tmp'),path.join(root,'newod.html'));
}
build('order.html','newod.html');
build('event.html','neweven.html');
}
