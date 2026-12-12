/* Builds the classic portfolio from data.js - the same content file the Workshop site uses (core/data.js there).
   Usage: node build/build.js   (writes the pages into the repository root)
   To update content: copy core/data.js from the Workshop repository over build/data.js, then run this again.

   The Workshop's data.js renders its own HTML. Here we swap a few of its helper functions for ones that hand back
   the raw content (role, team, contributions, pictures...), so this site can lay it out in its own way. */
const fs=require('fs'),path=require('path');
const OUT=path.join(__dirname,'..');
const V='8';
let src=fs.readFileSync(path.join(__dirname,'data.js'),'utf8');
const HOOK=`
  project=function(o){return o};
  media=function(items,alt,layout){return {media:items,layout:layout||'grid'}};
  mp4=function(src,t,poster){return {mp4:src,title:t,poster:poster}};
  yt=function(id,t){return {yt:id,title:t}};
  model=function(id,name,uid,thumb,text,show){return {id:id,name:name,tag:'3D',raw:{uid:uid,thumb:thumb,text:[].concat(text).join(' '),show:show}}};
  gdd=function(id,name,pid,lead,text){return {id:id,name:name,tag:lead?'Lead':'GDD',raw:{pid:pid,lead:lead,text:text}}};
`;
if(!/function paras\(a\)\{[^\n]*\n/.test(src))throw new Error('data.js changed: hook point (function paras) not found');
src=src.replace(/(function paras\(a\)\{[^\n]*\n)/,'$1'+HOOK);
src=src.replace(/window\.PF_DATA=\{/,'window.PF_RAW={shipped:shipped,fanNote:fanNote};window.PF_DATA={');
global.window={};eval(src);
const S=window.PF_DATA.sections,RAW=window.PF_RAW,CV=window.PF_DATA.cv;
const item=id=>{for(const k in S)for(const it of S[k].items)if(it.id===id)return it;throw new Error('no item '+id)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const IMG=(id,w)=>/[\/.]/.test(id)?id:'https://lh3.googleusercontent.com/d/'+id+'=w'+(w||1600);
const PREV=id=>'https://drive.google.com/file/d/'+id+'/preview';
const DL=id=>'https://drive.google.com/uc?export=download&id='+id;
const YTI=id=>'https://img.youtube.com/vi/'+id+'/maxresdefault.jpg';
const EMAIL='yoav.stadler@gmail.com',LINKEDIN='https://www.linkedin.com/in/yoav-stadler',SKETCHFAB='https://sketchfab.com/Yoav_Stadler';
const ext='target="_blank" rel="noopener"';
const MAIN='https://yoavstadler.github.io/';

/* ---------- projects, in the order a System Designer recruiter should see them ---------- */
const GAMES=[
  {id:'bigred',file:'big-red-little-red.html',kind:'Game jam',pitch:'2-player local co-op wave survival, with every wave tuned from a documented difficulty curve.'},
  {id:'bumping',file:'bumping-mayhem.html',kind:'Student game',pitch:'Vehicular wave defense where exponential power-ups reward specialization over generalism.'},
  {id:'warped',file:'warped.html',kind:'Student game',pitch:'First-person sci-fi puzzle-action built around telekinesis, black holes and gravity inversion.'},
  {id:'clockout',file:'clock-out.html',kind:'Game jam',pitch:'Top-down stealth puzzle: sneak out of the office early using an old rotary phone.'},
  {id:'worldly',file:'worldly-adventures.html',kind:'Student game',pitch:'Mobile arcade game mixing vertical platforming and endless running across themed worlds.'}
];
GAMES.forEach(g=>{const it=item(g.id);g.name=it.name;g.d=it.render();
  const m={};g.d.meta.forEach(x=>m[x[0]]=x[1]);g.m=m;g.team=(m.Team||[]).length+1;
  const v=g.d.video;g.cover=v&&v.poster?v.poster:v&&v.yt?YTI(v.yt):IMG(g.d.shots.media[0][0])});
const SHIPPED={file:'shipped-games.html',name:'8 Shipped Games',kind:'Shipped',role:'Product Manager & Game Designer',
  cover:'https://yoavstadler.weebly.com/uploads/1/5/3/9/153988856/ice-cream-roll-portfolio_orig.png',
  pitch:'Eight hyper-casual mobile titles shipped to the App Store at AppCentral, owning level design, balancing and retention.'};
const META=g=>[g.kind==='Game jam'?g.m.Jam:g.m.School,g.m.Engine,g.m.Duration,'Team of '+g.team];

/* ---------- shared page frame ---------- */
const NAV=[['index.html#work','Work',['index.html',...GAMES.map(g=>g.file),SHIPPED.file]],['3d-art.html','3D Art'],['design-docs.html','Design Docs'],['about.html','About'],['contact.html','Contact']];
function page(file,title,desc,body){
  const nav=NAV.map(n=>{const on=n[0]===file||(n[2]&&n[2].includes(file)&&file!=='index.html');return '<a href="'+n[0]+'"'+(on?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join('');
  const html='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'+
  '<title>'+title+'</title>\n<meta name="description" content="'+desc+'">\n'+
  /* SEO: the classic home points search engines at the main Workshop site (so Google shows that one first for 'Yoav Stadler'); every other page is its own canonical; the 404 page stays out of search */
  (file==='404.html'?'<meta name="robots" content="noindex">\n':'<link rel="canonical" href="'+(file==='index.html'?MAIN:MAIN+'portfolio/'+file)+'">\n')+
  '<link rel="preload" href="assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>\n'+
  '<link rel="stylesheet" href="assets/style.css?v='+V+'">\n</head>\n<body>\n'+
  '<header class="top"><div class="wrap topin"><a class="brand" href="index.html"><b>Yoav Stadler</b><span>Game &amp; Systems Designer</span></a>'+
  '<button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>'+
  '<nav class="nav">'+nav+'<a class="mainbtn" href="'+MAIN+'">Main site <span aria-hidden="true">&nearr;</span></a><a class="cvbtn" href="'+CV+'" '+ext+'>CV</a></nav></div></header>\n'+
  '<main>\n'+body+'\n</main>\n'+
  '<footer class="foot"><div class="wrap footin"><div><b>Yoav Stadler</b><span>Game &amp; Systems Designer &middot; Kortrijk, Belgium</span></div>'+
  '<div class="flinks"><a href="mailto:'+EMAIL+'">'+EMAIL+'</a><a href="'+LINKEDIN+'" '+ext+'>LinkedIn</a><a href="'+SKETCHFAB+'" '+ext+'>Sketchfab</a><a href="'+CV+'" '+ext+'>CV (PDF)</a><a href="'+MAIN+'">Main site (Workshop) &nearr;</a></div></div></footer>\n'+
  '<div class="viewer" hidden><div class="vbox"><button class="vclose" aria-label="Close">&times;</button><iframe title="Document" allow="autoplay"></iframe></div></div>\n'+
  '<div class="lightbox" hidden><button class="vclose" aria-label="Close">&times;</button><img alt=""><p></p></div>\n'+
  '<script src="assets/site.js?v='+V+'"></script>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT,file),html)}

/* ---------- building blocks ---------- */
function video(v,title){
  if(!v)return '<div class="vid ph"><span>Trailer coming soon</span></div>';
  if(v.mp4)return '<div class="vid own"><video controls playsinline preload="none"'+(v.poster?' poster="'+v.poster+'"':'')+' title="'+esc(v.title)+'"><source src="'+v.mp4+'" type="video/mp4"></video><button type="button" class="play" aria-label="Play '+esc(v.title)+'"><span><i></i>'+(v.btn||'Play trailer')+'</span></button></div>';
  if(v.yt)return '<div class="vid"><button type="button" class="lazy" data-src="https://www.youtube-nocookie.com/embed/'+v.yt+'?rel=0&autoplay=1" data-title="'+esc(v.title)+'" style="background-image:url('+YTI(v.yt)+'),url(https://img.youtube.com/vi/'+v.yt+'/hqdefault.jpg)" aria-label="Play '+esc(v.title)+'"><span><i></i>Play trailer</span></button></div>'+
    '<p class="vfall">Video not loading? <a href="https://www.youtube.com/watch?v='+v.yt+'" '+ext+'>Watch it on YouTube</a></p>';
  return ''}
function gallery(m,alt){
  return '<div class="gal '+m.layout+'">'+m.media.map((x,i)=>{
    const cap=x[1]||'',img='<img src="'+IMG(x[0])+'" alt="'+esc(alt+' - '+(cap||'screenshot '+(i+1)))+'" loading="lazy">';
    const inner=x[2]?'<a class="shot" href="'+x[2]+'" '+ext+'>'+img+'<span class="open">'+x[3]+'</span></a>':'<button type="button" class="shot zoom" aria-label="Enlarge: '+esc(cap||alt)+'">'+img+'</button>';
    return '<figure>'+inner+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+'</figure>'}).join('')+'</div>'}
function team(t){return '<ul class="team">'+t.map(p=>'<li><b>'+esc(p[0])+'</b>'+(p[1]?'<span>'+esc(p[1])+'</span>':'')+'</li>').join('')+'</ul>'}
function btn(b,cls){const local=/^#|\.html/.test(b.u)&&!/^https?:/.test(b.u);return '<a class="btn'+(cls?' '+cls:'')+'" href="'+b.u+'"'+(local?'':' '+ext)+'>'+b.t+'</a>'}
const LINKMAP={'#docs/log':'design-docs.html#log','#games/shipped':SHIPPED.file,'#contact':'contact.html'};
const fixLinks=h=>h.replace(/href="(#[\w\/-]+)"/g,(m,p)=>LINKMAP[p]?'href="'+LINKMAP[p]+'"':m);
const label=t=>'<p class="label">'+t+'</p>';

/* ---------- home ---------- */
function row(p,i){
  const meta=p.meta.filter(Boolean).map(x=>'<li>'+esc(x)+'</li>').join('');
  return '<article class="row'+(i%2?' flip':'')+'"><a class="rowpic" href="'+p.file+'" tabindex="-1" aria-hidden="true"><img src="'+p.cover+'" alt="" loading="'+(i<2?'eager':'lazy')+'"></a>'+
    '<div class="rowtxt">'+label(esc(p.role))+'<h3><a href="'+p.file+'">'+esc(p.name)+'</a></h3><ul class="meta">'+meta+'</ul><p>'+p.pitch+'</p>'+
    '<a class="more" href="'+p.file+'">View project <span aria-hidden="true">&rarr;</span></a></div></article>'}
const rows=GAMES.map(g=>({file:g.file,name:g.name,role:g.m.Role,cover:g.cover,pitch:g.pitch,meta:[g.kind].concat(META(g))}))
  .concat([{file:SHIPPED.file,name:SHIPPED.name,role:SHIPPED.role,cover:SHIPPED.cover,pitch:SHIPPED.pitch,meta:['Shipped','AppCentral','Mar 2023 - Jul 2024','iOS']}]);
const ART=S.art.items.map(a=>{const s=a.raw.show,f=s[0];return {id:a.id,name:a.name,cover:typeof f==='string'?IMG(f,1200):IMG(f.poster,1200)}});
page('index.html','Yoav Stadler - Game &amp; Systems Designer','Portfolio of Yoav Stadler, game and systems designer: game jams, student games, shipped mobile titles, design documents and 3D art.',
  '<section class="hero"><div class="wrap heroin"><div class="herotxt">'+label('Game &amp; Systems Designer')+
  '<h1>A game designer who thinks in systems first.</h1>'+
  '<p class="lead">I shipped 8 mobile titles at AppCentral as Product Manager &amp; Game Designer, owning level design, balancing and player retention. Now I\'m sharpening the craft at Howest Digital Arts &amp; Entertainment.</p>'+
  '<p>My design process starts with how players actually behave. The systems come after, not the other way around.</p>'+
  '<div class="btns"><a class="btn" href="#work">See my work</a><a class="btn ghost" href="'+CV+'" '+ext+'>View CV (PDF)</a></div></div>'+
  '<div class="heropic"><img src="assets/media/portrait.jpg" alt="Yoav Stadler" width="900" height="1200"></div></div>'+
  '<div class="wrap"><ul class="facts"><li><b>8</b><span>shipped mobile titles</span></li><li><b>5</b><span>student and jam games</span></li><li><b>7</b><span>design documents</span></li><li><b>2</b><span>games as Game Lead</span></li></ul></div></section>'+
  '<section class="sec reel" id="reel"><div class="wrap"><div class="sechead"><h2>Highlight reel</h2><p>One minute across my games, design documents and 3D art.</p></div>'+
  '<div class="reelbox">'+video({mp4:'assets/media/highlight-reel.mp4',poster:'assets/media/highlight-reel-poster.jpg',title:'Yoav Stadler - highlight reel',btn:'Play reel'})+'</div></div></section>'+
  '<section class="sec" id="work"><div class="wrap"><div class="sechead"><h2>Selected work</h2><p>Roles first, then the game. Each project page has the full breakdown: team, contributions and design decisions.</p></div>'+rows.map(row).join('')+'</div></section>'+
  '<section class="sec alt"><div class="wrap"><div class="sechead split"><div><h2>Design documents</h2><p>How I think on paper: iteration logs with the real numbers, and breakdowns of games I admire.</p></div><a class="more" href="design-docs.html">All documents <span aria-hidden="true">&rarr;</span></a></div>'+
  '<div class="doccards"><a class="doccard" href="design-docs.html#log"><img src="assets/media/brlr-wave-chart.jpg" alt="" loading="lazy"><div>'+label('Systems design log')+'<h3>Wave Spawning Difficulty</h3><p>Fixing a broken difficulty curve during a game jam, with the tuning values behind every change.</p></div></a>'+
  '<a class="doccard" href="design-docs.html#fan"><img src="'+IMG('1Jzdpa451eeeXNj9yLJJbzz2695zXMsPu',900)+'" alt="" loading="lazy"><div>'+label('Fan GDD series')+'<h3>Hollow Knight + 5 more</h3><p>Design breakdowns of Hollow Knight, Hades, Baldur\'s Gate 3, Ghost of Tsushima, Ori and Days Gone.</p></div></a></div></div></section>'+
  '<section class="sec"><div class="wrap"><div class="sechead split"><div><h2>3D art</h2><p>Blender, Substance Painter and Unity.</p></div><a class="more" href="3d-art.html">All models <span aria-hidden="true">&rarr;</span></a></div>'+
  '<div class="artgrid">'+ART.map(a=>'<a href="3d-art.html#'+a.id+'"><img src="'+a.cover+'" alt="" loading="lazy"><span>'+esc(a.name)+'</span></a>').join('')+'</div></div></section>'+
  contactBand());
function contactBand(){return '<section class="sec band"><div class="wrap bandin"><div><h2>Looking for a systems designer?</h2><p>I\'m open to System Designer and Game Designer roles and internships.</p></div>'+
  '<div class="btns"><a class="btn" href="mailto:'+EMAIL+'">Email me</a><a class="btn ghost" href="'+LINKEDIN+'" '+ext+'>LinkedIn</a><a class="btn ghost" href="'+CV+'" '+ext+'>CV (PDF)</a></div></div></section>'}

/* ---------- one page per game, all with the same template ---------- */
const ORDER=GAMES.map(g=>({file:g.file,name:g.name})).concat([{file:SHIPPED.file,name:SHIPPED.name}]);
function prevnext(file){const i=ORDER.findIndex(o=>o.file===file),p=ORDER[(i+ORDER.length-1)%ORDER.length],n=ORDER[(i+1)%ORDER.length];
  return '<nav class="pn wrap"><a href="'+p.file+'"><small>&larr; Previous</small><b>'+esc(p.name)+'</b></a><a href="index.html#work" class="all">All projects</a><a href="'+n.file+'" class="nx"><small>Next &rarr;</small><b>'+esc(n.name)+'</b></a></nav>'}
GAMES.forEach(g=>{const d=g.d,m=g.m;
  const info=[['Type',m.Type],[g.kind==='Game jam'?'Jam':'School',g.kind==='Game jam'?m.Jam:m.School],['Role',m.Role],['Engine',m.Engine],['Duration',m.Duration]]
    .map(x=>'<div><dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd></div>').join('');
  const links=(d.btns||[]).map((b,i)=>btn({t:b.t,u:fixLinks('href="'+b.u+'"').slice(6,-1)},i?'ghost':'')).join('');
  const body='<article class="proj">'+
    '<header class="phead wrap">'+label(esc(g.kind)+' &middot; '+esc(g.kind==='Game jam'?m.Jam:m.School))+'<h1>'+esc(g.name)+'</h1><p class="role">'+esc(m.Role)+'</p><p class="lead">'+g.pitch+'</p></header>'+
    '<div class="wrap">'+video(d.video,g.name)+'</div>'+
    '<section class="wrap pgrid"><div class="infobox"><h2>Game info</h2><dl class="info">'+info+'</dl>'+
      '<h3>Team <span>'+g.team+' people</span></h3>'+team([['Yoav Stadler',m.Role]].concat(m.Team||[]))+'</div>'+
    '<div class="did"><h2>My contributions</h2><ul class="checks">'+d.did.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(links?'<div class="btns">'+links+'</div>':'')+'</div></section>'+
    '<section class="wrap story'+(d.callout?'':' solo')+'"><div><h2>Overview</h2>'+d.text.map(p=>'<p>'+p+'</p>').join('')+'</div>'+
    (d.callout?'<aside class="decision">'+label('Design decision')+[].concat(d.callout).map(p=>'<p>'+p+'</p>').join('')+'</aside>':'')+'</section>'+
    '<section class="wrap"><h2 class="gh">Gallery</h2>'+gallery(d.shots,g.name)+'</section>'+
    '</article>'+prevnext(g.file);
  page(g.file,esc(g.name)+' - Yoav Stadler',esc(strip(g.pitch)),body)});

/* shipped games */
page(SHIPPED.file,'8 Shipped Games - Yoav Stadler','Eight hyper-casual mobile games shipped at AppCentral.',
  '<article class="proj"><header class="phead wrap">'+label('Shipped &middot; AppCentral')+'<h1>8 Shipped Games</h1><p class="role">Product Manager &amp; Game Designer &middot; Mar 2023 - Jul 2024</p>'+
  '<p class="lead">Eight hyper-casual mobile titles shipped to the App Store. In a small startup team, PM meant owning level design, balancing and feature decisions alongside the roadmap and metrics.</p></header>'+
  '<section class="wrap pgrid"><div class="infobox"><h2>Studio info</h2><dl class="info"><div><dt>Studio</dt><dd>AppCentral</dd></div><div><dt>Platform</dt><dd>iOS (App Store)</dd></div><div><dt>Role</dt><dd>Product Manager &amp; Game Designer</dd></div><div><dt>Period</dt><dd>March 2023 - July 2024</dd></div><div><dt>Genre</dt><dd>Hyper-casual</dd></div></dl></div>'+
  '<div class="did"><h2>What I owned</h2>'+fixLinks(item('journey').render()).replace(/<div class="pf-badges">[\s\S]*?<\/div>/,'').replace(/<h3>[\s\S]*?<\/h3>/,'').replace(/<p>That philosophy[\s\S]*?<\/p>/,'').replace(/<div class="pf-btns">[\s\S]*<\/div>$/,'')+'</div></section>'+
  '<section class="wrap"><h2 class="gh">The games</h2><div class="apps">'+RAW.shipped.map(s=>'<a class="app" href="https://apps.apple.com/'+s[3]+'/app/'+s[4]+'/id'+s[2]+'" '+ext+'><span class="icon" data-letter="'+s[1]+'"><img src="https://unavatar.io/apple-store/'+s[2]+'" alt="" loading="lazy" onerror="this.remove()"></span><span><b>'+esc(s[0])+'</b><em>'+esc(s[5])+'</em><small>App Store &rarr;</small></span></a>').join('')+'</div></section></article>'+prevnext(SHIPPED.file));

/* ---------- 3D art ---------- */
const SKFB='https://media.sketchfab.com/models/';
function artBlock(a){const r=a.raw,show=r.show;
  const tiles=show.map((s,i)=>{
    if(typeof s==='string')return '<figure><button type="button" class="shot zoom" aria-label="Enlarge: '+esc(a.name)+' view '+(i+1)+'"><img src="'+IMG(s)+'" alt="'+esc(a.name)+' - view '+(i+1)+'" loading="lazy"></button></figure>';
    if(s.loop)return '<figure><video class="loop" muted loop playsinline autoplay preload="metadata" poster="'+IMG(s.poster)+'" aria-label="'+esc(a.name)+' - animation loop"><source src="'+s.loop+'" type="video/mp4"></video></figure>';
    if(s.html&&s.html.mp4)return '<figure>'+video(Object.assign({},s.html,{title:a.name+' - animation'}))+'<figcaption>Animation</figcaption></figure>';
    if(s.html){const vm=s.html.match(/player\.vimeo\.com\/video\/(\d+)/);if(vm)return '<figure><div class="vid"><button type="button" class="lazy" data-src="https://player.vimeo.com/video/'+vm[1]+'?title=0&byline=0&portrait=0&autoplay=1" data-title="'+esc(a.name)+' - animation" style="background-image:url('+IMG(show[0].poster||show[0])+')" aria-label="Play '+esc(a.name)+' animation"><span><i></i>Play animation</span></button></div><figcaption>Animation</figcaption></figure>'}
    return ''});
  return '<section class="model" id="'+a.id+'"><div class="mhead"><div>'+label('Blender &middot; Substance Painter'+(/Unity/.test(r.text)?' &middot; Unity':''))+'<h2>'+esc(a.name)+'</h2></div><p>'+r.text+'</p></div>'+
    '<div class="mtop">'+tiles[0]+'<figure class="skf"><div class="vid sk"><button type="button" class="lazy" data-src="https://sketchfab.com/models/'+r.uid+'/embed?autostart=1" data-title="'+esc(a.name)+' - 3D model" data-allow="autoplay; fullscreen; xr-spatial-tracking" style="background-image:url('+SKFB+r.uid+'/thumbnails/'+r.thumb+')" aria-label="Load the 3D model of '+esc(a.name)+'"><span><i></i>Explore in 3D</span></button></div><figcaption>Interactive 3D model &middot; <a href="https://sketchfab.com/3d-models/'+r.uid+'" '+ext+'>Open on Sketchfab &nearr;</a></figcaption></figure></div>'+
    (tiles.length>1?'<div class="mrest">'+tiles.slice(1).join('')+'</div>':'')+'</section>'}
page('3d-art.html','3D Art - Yoav Stadler','3D art by Yoav Stadler: Gambling Robuddy, The Risen, Artisan\'s Desk, Sukuna\'s Malevolent Shrine, Forest Loner Diorama.',
  '<header class="phead wrap">'+label('Blender &middot; Substance Painter &middot; Unity')+'<h1>3D Art</h1><p class="lead">Props, buildings and dioramas, each built to a brief. Every model can be explored in 3D on Sketchfab.</p>'+
  '<nav class="jump">'+S.art.items.map(a=>'<a href="#'+a.id+'">'+esc(a.name)+'</a>').join('')+'</nav></header>'+
  '<div class="wrap">'+S.art.items.map(artBlock).join('')+'</div>');

/* ---------- design documents ---------- */
const logHtml=item('log').render();
const logP=(logHtml.match(/<\/div><div>\s*<p>([\s\S]*?)<\/p>/)||[])[1],logUl=(logHtml.match(/<ul class="pf-ul">([\s\S]*?)<\/ul>/)||[])[1];
const LOGID='17ti0blt8rceYqNd_v5MBtP4S3-yf9eCy';
const docBtns=(pid,extra)=>'<div class="btns"><button type="button" class="btn" data-embed="'+PREV(pid)+'">Read it here</button><a class="btn ghost" href="'+PREV(pid)+'" '+ext+'>Open in new tab</a><a class="quiet" href="'+DL(pid)+'">Download PDF</a>'+(extra||'')+'</div>';
const fans=S.docs.items.filter(d=>d.raw);
page('design-docs.html','Design Documents - Yoav Stadler','Systems design logs and fan game design documents by Yoav Stadler.',
  '<header class="phead wrap">'+label('Documentation')+'<h1>Design Docs</h1><p class="lead">Iteration logs with the real numbers behind each change, and breakdowns of games I admire.</p>'+
  '<nav class="jump"><a href="#log">Systems design log</a><a href="#fan">Fan GDD series</a></nav></header>'+
  '<section class="wrap logbox" id="log"><div class="logpic"><button type="button" class="shot zoom" aria-label="Enlarge the wave difficulty chart"><img src="assets/media/brlr-wave-chart.jpg" alt="Wave difficulty chart - enemy load and enemy mix across 20 waves" loading="lazy"></button></div>'+
  '<div>'+label('Systems design log &middot; Big Red, Little Red')+'<h2>Wave Spawning Difficulty</h2><p>'+logP+'</p><ul class="checks">'+logUl+'</ul>'+docBtns(LOGID,'<a class="quiet" href="big-red-little-red.html">See the game &rarr;</a>')+'</div></section>'+
  '<section class="wrap" id="fan"><div class="sechead"><h2>Fan GDD series</h2><p>'+strip(RAW.fanNote).replace(/^Why “fan” GDDs\?\s*|^Why &ldquo;fan&rdquo; GDDs\?\s*/,'')+'</p></div>'+
  '<div class="gdds">'+fans.map(f=>'<article class="gdd'+(f.raw.lead?' leadg':'')+'"><div class="cover"><img src="'+IMG(f.raw.pid,700)+'" alt="'+esc(f.name)+' fan GDD cover" loading="lazy">'+(f.raw.lead?'<span class="tag">Most in-depth</span>':'')+'</div>'+
    '<div class="gtxt"><h3>'+esc(f.name)+'</h3><p>'+f.raw.text+'</p>'+docBtns(f.raw.pid)+'</div></article>').join('')+'</div></section>');

/* ---------- about ---------- */
const sheet=item('sheet').render();
const intro=(sheet.match(/<h4>Introduction<\/h4>([\s\S]*?)<blockquote/)||[])[1];
const quote=(sheet.match(/<blockquote class="pf-quote">([\s\S]*?)<\/blockquote>/)||[])[1];
const chips=k=>((sheet.match(new RegExp('<h4>'+k+'</h4><div class="pf-chips">([\\s\\S]*?)</div>'))||[])[1]||'');
const journey=fixLinks(item('journey').render()).replace(/<div class="pf-badges">[\s\S]*?<\/div>/,'').replace(/<h3>[\s\S]*?<\/h3>/,'').replace(/<p>That philosophy[\s\S]*?<\/p>/,'').replace(/<div class="pf-btns">([\s\S]*)<\/div>$/,'<div class="btns">$1</div>').replace(/pf-btn/g,'btn');
const school=item('school').render().replace(/ style="[^"]*"/,'');
const life=item('life').render();
page('about.html','About - Yoav Stadler','About Yoav Stadler: experience, education, skills and life off the clock.',
  '<header class="phead wrap">'+label('About')+'<h1>Hi, I\'m Yoav.</h1></header>'+
  '<section class="wrap aboutin"><div class="abouttxt">'+intro+'<blockquote>'+quote+'</blockquote><div class="btns"><a class="btn" href="'+CV+'" '+ext+'>View CV (PDF)</a><a class="btn ghost" href="contact.html">Send a message</a></div></div>'+
  '<div class="aboutside"><img src="assets/media/portrait.jpg" alt="Yoav Stadler" width="900" height="1200" loading="lazy">'+
  '<div class="skills"><h3>Design skills</h3><div class="chips">'+chips('Abilities')+'</div><h3>Tools</h3><div class="chips">'+chips('Equipment')+'</div></div></div></section>'+
  '<section class="wrap xp" id="experience"><h2>Experience</h2><div class="xprow"><div class="when">'+label('Mar 2023 - Jul 2024')+'<b>AppCentral</b></div><div><h3>Product Manager &amp; Game Designer</h3>'+journey+'</div></div></section>'+
  '<section class="wrap edu" id="education"><h2>Education</h2>'+school+'</section>'+
  '<section class="wrap life" id="off-the-clock"><h2>Off the clock</h2>'+life+'</section>');

/* ---------- contact ---------- */
page('contact.html','Contact - Yoav Stadler','Get in touch with Yoav Stadler.',
  '<header class="phead wrap">'+label('Contact')+'<h1>Let\'s talk games.</h1><p class="lead">I\'m open to System Designer and Game Designer roles and internships. The fastest way to reach me is email.</p></header>'+
  '<section class="wrap contactin">'+item('raven').render().replace(/<h3>Get In Touch<\/h3>/,'').replace(/pf-btn/g,'btn').replace(/pf-btns/g,'btns')+'</section>');

/* ---------- 404 ---------- */
page('404.html','Page not found - Yoav Stadler','Page not found.','<header class="phead wrap">'+label('404')+'<h1>Page not found.</h1><p class="lead">That page doesn\'t exist (anymore).</p><div class="btns"><a class="btn" href="index.html">Back to the home page</a></div></header>');
console.log('built');
