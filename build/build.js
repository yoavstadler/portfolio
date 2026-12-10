/* Builds the classic (Weebly-style) portfolio from data.js - the same content file the Workshop site uses.
   Usage: node build/build.js   (writes the pages into the repository root)
   To update content: copy core/data.js from the Workshop repository over build/data.js, then run this again. */
const fs=require('fs'),path=require('path');
const OUT=path.join(__dirname,'..');
let src=fs.readFileSync(path.join(__dirname,'data.js'),'utf8');
src=src.replace(/window\.PF_DATA=\{/,'window.PF_EXTRA={fanNote:fanNote};window.PF_DATA={');
global.window={};eval(src);
const S=window.PF_DATA.sections,X=window.PF_EXTRA,CV=window.PF_DATA.cv;
const item=id=>{for(const k in S)for(const it of S[k].items)if(it.id===id)return it;throw new Error('no item '+id)};
const V='4';

/* Workshop links (#section/item) -> classic pages */
const PAGE={bigred:'game-jams.html#bigred',clockout:'game-jams.html#clockout',bumping:'student-games.html#bumping',warped:'student-games.html#warped',worldly:'student-games.html#worldly',shipped:'shipped-games.html',
  games:'shipped-games.html',jams:'game-jams.html',student:'student-games.html',docs:'fan-gdd-series.html',fan:'fan-gdd-series.html',log:'system-documents.html',logs:'system-documents.html',art:'3d-art.html',about:'index.html#about',contact:'contact.html'};
function links(h){return h.replace(/href="#([\w\/-]+)"/g,(m,p)=>{const parts=p.split('/');const t=PAGE[parts[parts.length-1]]||PAGE[parts[0]];return t?'href="'+t+'"':m})}

/* third-party players start as a picture + button and load when clicked (same as the Workshop) */
function attr(tag,n){const m=tag.match(new RegExp('\\s'+n+'="([^"]*)"'));return m?m[1]:null}
function facades(h){
  return h.replace(/<iframe\b[^>]*>\s*<\/iframe>/g,tag=>{
    const s=attr(tag,'src')||'',title=attr(tag,'title')||'';
    const dv=s.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if(dv){const dp=attr(tag,'data-poster');
      const pic=dp?(/[\/.]/.test(dp)?dp:'https://lh3.googleusercontent.com/d/'+dp+'=w1600'):'https://drive.google.com/thumbnail?id='+dv[1]+'&sz=w1600';
      return tag.replace(/\sclass="[^"]*"/,'').replace('<iframe','<iframe loading="lazy"')+'<span class="poster" style="background-image:url('+pic+')"><span><i></i>Play video</span></span>'}
    if(!/youtube|vimeo|sketchfab/.test(s))return tag.replace('<iframe','<iframe loading="lazy"');
    let bg='';const yt=s.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
    if(yt)bg='url(https://img.youtube.com/vi/'+yt[1]+'/maxresdefault.jpg),url(https://img.youtube.com/vi/'+yt[1]+'/hqdefault.jpg)';
    if(attr(tag,'data-thumb'))bg='url('+attr(tag,'data-thumb')+')';
    const what=/sketchfab/.test(s)?'3D model':'video';
    return '<button type="button" class="lazy" data-src="'+s+'" data-title="'+title+'" data-allow="'+(attr(tag,'allow')||'')+'" style="background-image:'+bg+'" aria-label="Load '+what+(title?': '+title:'')+'"><span><i></i>'+(what==='3D model'?'Load 3D model':'Play video')+'</span></button>'})}
const R=id=>facades(links(item(id).render()));

const NAV=[['index.html','Home'],['Games',[['shipped-games.html','Shipped Games'],['student-games.html','Student Games'],['game-jams.html','Game Jams']]],
  ['Design Documents',[['fan-gdd-series.html','Fan GDD Series'],['system-documents.html','System Documents']]],['3d-art.html','3D Art'],['contact.html','Contact']];
function nav(cur){return NAV.map(n=>{
  if(Array.isArray(n[1])){const on=n[1].some(s=>s[0]===cur);
    return '<div class="dd'+(on?' on':'')+'"><a href="'+n[1][0][0]+'" class="top">'+n[0]+'</a><div class="menu">'+n[1].map(s=>'<a href="'+s[0]+'"'+(s[0]===cur?' aria-current="page"':'')+'>'+s[1]+'</a>').join('')+'</div></div>'}
  return '<a href="'+n[0]+'" class="top'+(n[0]===cur?' on':'')+'"'+(n[0]===cur?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join('')}

function page(file,title,desc,body,opts){opts=opts||{};
  const html='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'+
  '<title>'+title+'</title>\n<meta name="description" content="'+desc+'">\n<link rel="stylesheet" href="assets/style.css?v='+V+'">\n</head>\n<body>\n'+
  '<header class="bar"><a class="brand" href="index.html">YOAV STADLER</a><button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button><nav>'+nav(file)+'</nav></header>\n'+
  (opts.hero||'<section class="banner"><h1>'+opts.h1+'</h1>'+(opts.sub?'<p>'+opts.sub+'</p>':'')+'</section>')+'\n<main>\n'+body+'\n</main>\n'+
  '<footer class="foot"><div class="wrap"><span>&copy; '+new Date().getFullYear()+' Yoav Stadler</span><span><a href="mailto:yoav.stadler@gmail.com">Email</a><a href="https://www.linkedin.com/in/yoav-stadler" target="_blank" rel="noopener">LinkedIn</a><a href="https://sketchfab.com/Yoav_Stadler" target="_blank" rel="noopener">Sketchfab</a><a href="'+CV+'" target="_blank" rel="noopener">CV</a></span></div></footer>\n'+
  '<div class="viewer" hidden><div class="vbox"><button class="vclose" aria-label="Close">&times;</button><iframe title="Document" allow="autoplay"></iframe></div></div>\n'+
  '<script src="assets/site.js?v='+V+'"></script>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT,file),html)}
const card=(id,name)=>'<article class="card" id="'+id+'"><h2>'+name+'</h2>'+R(id)+'</article>';
const sub=(links,cur)=>'<nav class="subnav">'+links.map(l=>'<a href="'+l[0]+'"'+(l[0]===cur?' aria-current="page"':'')+'>'+l[1]+'</a>').join('')+'</nav>';
const GAMES=[['shipped-games.html','Shipped Games'],['student-games.html','Student Games'],['game-jams.html','Game Jams']];
const DOCS=[['fan-gdd-series.html','Fan GDD Series'],['system-documents.html','System Documents']];

/* ---------- home ---------- */
const sheet=item('sheet').render();
const intro=(sheet.match(/<div class="pf-card pf-introc">([\s\S]*?)<blockquote/)||[])[1].replace(/<h4>Introduction<\/h4>/,'');
const quote=(sheet.match(/<blockquote class="pf-quote">([\s\S]*?)<\/blockquote>/)||[])[1].split('<br>');
const skills=(sheet.match(/<div class="pf-card pf-skillc">([\s\S]*?)<\/div><\/div><\/div>/)||[])[0]||'';
const FEAT=[['bigred','Game jam','Big Red, Little Red','2-player co-op wave survival, with every wave tuned from a documented difficulty curve.','game-jams.html#bigred','assets/media/brlr-wave-chart.jpg','https://lh3.googleusercontent.com/d/1BR0VVQ95qs8ur8oBbvy_2dtG7S3VsW-N=w1600'],
  ['warped','Student game','Warped','First-person sci-fi puzzle-action - telekinesis, black holes and gravity inversion. Game Lead &amp; Lead Designer.','student-games.html#warped','','https://lh3.googleusercontent.com/d/1w2EQT7bWBfPpoEKMesUCbdXTmZDu-daR=w1600'],
  ['shipped','Shipped','8 Shipped Games','Eight hyper-casual mobile titles shipped to the App Store as Product Manager &amp; Game Designer at AppCentral.','shipped-games.html','','https://yoavstadler.weebly.com/uploads/1/5/3/9/153988856/ice-cream-roll-portfolio_orig.png'],
  ['hollow','Lead GDD','Hollow Knight fan GDD','A full teardown of ability progression, map design and difficulty pacing.','fan-gdd-series.html','','https://lh3.googleusercontent.com/d/1Jzdpa451eeeXNj9yLJJbzz2695zXMsPu=w1600']
];
const slides='<div class="slides" aria-roledescription="carousel">'+FEAT.map((f,i)=>'<a class="slide'+(i?'':' on')+'" href="'+f[4]+'"><img src="'+f[6]+'" alt="'+f[2]+'" loading="'+(i?'lazy':'eager')+'"><span class="cap"><b class="badge">'+f[1]+'</b><strong>'+f[2]+'</strong><em>'+f[3]+'</em><span class="btn">View project &rarr;</span></span></a>').join('')+
  '<div class="dots">'+FEAT.map((f,i)=>'<button aria-label="Show '+f[2]+'"'+(i?'':' class="on"')+'></button>').join('')+'</div></div>';
page('index.html','Yoav Stadler - Game &amp; Systems Designer','Portfolio of Yoav Stadler, game and systems designer: student games, game jams, fan GDDs, systems design logs and 3D art.',
  '<section class="sec"><div class="wrap intro"><div class="introtxt"><h2>Introduction</h2>'+intro+'</div><aside class="side"><img class="me" src="assets/media/portrait.jpg" alt="Yoav Stadler" width="900" height="1200"><blockquote>'+quote[0]+'<br>'+quote[1]+'</blockquote><div class="btns"><a class="btn" href="'+CV+'" target="_blank" rel="noopener">View CV (PDF)</a><a class="btn ghost" href="contact.html">Contact me</a></div></aside></div></section>'+
  '<section class="sec alt"><div class="wrap"><h2 class="center">Featured Work</h2>'+slides+'</div></section>'+
  '<section class="sec" id="about"><div class="wrap"><h2>Experience</h2><div class="card">'+R('journey')+'</div></div></section>'+
  '<section class="sec dark"><div class="wrap"><h2>Education</h2>'+R('school')+'</div></section>'+
  '<section class="sec"><div class="wrap"><h2>Skills &amp; tools</h2><div class="card skills">'+skills+'</div></div></section>'+
  '<section class="sec alt"><div class="wrap center"><blockquote class="big">'+quote[2]+'</blockquote><h2>Get In Touch</h2><div class="btns c"><a class="btn" href="contact.html">Contact me</a><a class="btn ghost" href="'+CV+'" target="_blank" rel="noopener">Download CV (PDF)</a></div></div></section>',
  {hero:'<section class="hero" role="img" aria-label="Yoav Stadler next to five of his projects"></section>'});

/* ---------- games ---------- */
page('shipped-games.html','Shipped Games - Yoav Stadler','8 hyper-casual mobile games shipped at AppCentral.','<div class="wrap">'+sub(GAMES,'shipped-games.html')+card('shipped','8 Shipped Games')+'</div>',{h1:'Shipped Games',sub:'AppCentral &middot; 2023 - 2024'});
page('student-games.html','Student Games - Yoav Stadler','Student games: Bumping Mayhem, Warped and Worldly Adventures.','<div class="wrap">'+sub(GAMES,'student-games.html')+['bumping','warped','worldly'].map(id=>card(id,item(id).name)).join('')+'</div>',{h1:'Student Games',sub:'Howest DAE &middot; The Open University'});
page('game-jams.html','Game Jams - Yoav Stadler','Game jam entries: Big Red, Little Red and Clock Out.','<div class="wrap">'+sub(GAMES,'game-jams.html')+['bigred','clockout'].map(id=>card(id,item(id).name)).join('')+'</div>',{h1:'Game Jams',sub:'Made in a weekend'});

/* ---------- documents ---------- */
const gdds=['hollow','hades','bg3','ghost','ori','days'].map(id=>R(id).replace('<div data-slot></div>','')).join('');
page('fan-gdd-series.html','Fan GDD Series - Yoav Stadler','Fan game design documents: Hollow Knight, Hades, Baldur\'s Gate 3, Ghost of Tsushima, Ori and the Blind Forest, Days Gone.','<div class="wrap">'+sub(DOCS,'fan-gdd-series.html')+X.fanNote+'<div class="gdds">'+gdds+'</div></div>',{h1:'Fan GDD Series',sub:'Design breakdowns of games I admire'});
page('system-documents.html','System Design Logs - Yoav Stadler','Systems design logs with the real numbers behind each iteration.','<div class="wrap">'+sub(DOCS,'system-documents.html')+card('log','Wave Spawning Difficulty').replace(/<div data-slot><\/div>/,'')+'</div>',{h1:'System Design Logs',sub:'Iteration notes with the real numbers'});

/* ---------- 3D art + contact ---------- */
page('3d-art.html','3D Art - Yoav Stadler','3D art by Yoav Stadler: Gambling Robuddy, The Risen, Artisan\'s Desk, Sukuna\'s Malevolent Shrine, Forest Loner Diorama.','<div class="wrap">'+['robuddy','risen','artisan','shrine','diorama'].map(id=>card(id,item(id).name)).join('')+'</div>',{h1:'3D Art',sub:'Blender &middot; Substance Painter &middot; Unity'});
page('contact.html','Contact - Yoav Stadler','Get in touch with Yoav Stadler.','<div class="wrap">'+R('raven')+'</div>',{h1:'Contact',sub:'Let\'s talk games'});
fs.writeFileSync(path.join(OUT,'404.html'),fs.readFileSync(path.join(OUT,'index.html'),'utf8').replace(/<main>[\s\S]*<\/main>/,'<main><div class="wrap center" style="padding:80px 0"><h2>Page not found</h2><p><a class="btn" href="index.html">Back to the home page</a></p></div></main>'));
console.log('built');
