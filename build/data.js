/* All portfolio content for the landing concepts, in one place.
   Edit text, links and ids here and every concept updates. Each section has items (shown as tabs). */
(function(){
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var IMG=function(id,w){return 'https://lh3.googleusercontent.com/d/'+id+'=w'+(w||900)};
  var PREV=function(id){return 'https://drive.google.com/file/d/'+id+'/preview'};
  var DL=function(id){return 'https://drive.google.com/uc?export=download&id='+id};
  var WEEBLY='https://yoavstadler.weebly.com/uploads/1/5/3/9/153988856/';
  var CV='https://drive.google.com/file/d/1i06O5ROfzLF3q-SL2SiW7vJx6uy4qYLX/view?usp=sharing';   /* new CV (Dec 2026) on Google Drive - the same link is used on the classic site and Weebly */

  function badges(a){return '<div class="pf-badges">'+a.map(function(b,i){return '<span class="pf-badge'+(i?' ghost':'')+'">'+esc(b)+'</span>'}).join('')+'</div>'}
  function meta(a){return '<dl class="pf-meta">'+a.map(function(m){
    var v=Array.isArray(m[1])?'<span class="pf-team">'+m[1].map(function(x){return '<span>'+esc(x[0])+(x[1]?' <small>'+esc(x[1])+'</small>':'')+'</span>'}).join('')+'</span>':esc(m[1]);
    return '<div'+(m[2]?' class="pf-mw"':'')+'><dt>'+esc(m[0])+'</dt><dd>'+v+'</dd></div>'}).join('')+'</dl>'}
  /* items: [driveId, caption] or [driveId, caption, linkUrl, linkText] */
  function shots(items,alt){return '<div class="pf-shots'+(items.length===1?' one':'')+'">'+items.map(function(x,i){
    var img='<img src="'+IMG(x[0],1600)+'" alt="'+esc(x[1]||alt+' screenshot '+(i+1))+'" loading="lazy">';
    if(x[2])img='<a class="pf-shotlink" href="'+x[2]+'" target="_blank" rel="noopener">'+img+'<span>'+x[3]+'</span></a>';
    return '<figure>'+img+(x[1]?'<figcaption>'+esc(x[1])+'</figcaption>':'')+'</figure>'}).join('')+'</div>'}
  /* project pictures. items: [src, caption] or [src, caption, linkUrl, linkText]; src = a Drive picture id or a file of ours (assets/media/...).
     layout: 'grid' = 2 x 2 (four landscape pictures), 'tall' = one row of phone captures, 'feature' = two stacked on the left + one tall on the right */
  function media(items,alt,layout){return '<div class="pf-media '+(layout||'grid')+'">'+items.map(function(x,i){
    var src=/[\/.]/.test(x[0])?x[0]:IMG(x[0],1600);
    var img='<div class="pf-mf"><img src="'+src+'" alt="'+esc(alt+' - '+(x[1]||'screenshot '+(i+1)))+'" loading="lazy"></div>';
    if(x[2])img='<a class="pf-shotlink" href="'+x[2]+'" target="_blank" rel="noopener">'+img+'<span class="pf-open">'+x[3]+'</span></a>';
    return '<figure>'+img+(x[1]?'<figcaption>'+esc(x[1])+'</figcaption>':'')+'</figure>'}).join('')+'</div>'}
  function soon(t){return '<div class="pf-video ph"><span>Trailer coming soon</span></div>'}
  /* shown only after a video was started, in case the player does not load */
  function vfall(u,where){return '<p class="pf-vfall">Video not loading? <a href="'+u+'" target="_blank" rel="noopener">Watch it on '+where+'</a></p>'}
  function yt(id,t){return '<div class="pf-video"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0" title="'+esc(t)+'" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'+vfall('https://www.youtube.com/watch?v='+id,'YouTube')}
  /* p = optional preview picture (a file of ours such as assets/posters/x.jpg, or a Drive picture id), used when Google's own frame from the video is black. Always a still picture, never a GIF. */
  function drv(id,t,p){return '<div class="pf-video"><iframe class="pf-drive"'+(p?' data-poster="'+p+'"':'')+' src="'+PREV(id)+'" title="'+esc(t)+'" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe></div>'+vfall('https://drive.google.com/file/d/'+id+'/view','Google Drive')}
  /* a video file hosted on this site (assets/media/...): the browser's own player, so ONE click plays it; nothing downloads before that click except the poster */
  function mp4(src,t,poster){return '<div class="pf-video pf-own"><video controls playsinline preload="none"'+(poster?' poster="'+poster+'"':'')+' title="'+esc(t)+'"><source src="'+src+'" type="video/mp4"></video><button type="button" class="pf-vplay" aria-label="Play '+esc(t)+'"><span><i></i>Play video</span></button></div>'}
  /* itch.io card built here (no iframe): itch.io's own embed widget answers "429 Too Many Requests" when a few of them load at once */
  var ITCH={5032761:'https://yoavstad.itch.io/big-red-little-red',5095025:'https://tijmendc.itch.io/clock-out',5128382:'https://morose-interactive.itch.io/bumping-mayham'};
  function itch(id,t){return '<a class="pf-itchcard" href="'+ITCH[id]+'" target="_blank" rel="noopener"><span class="pf-itchtxt"><strong>'+esc(t)+'</strong><small>Playable in your browser on itch.io</small></span><span class="pf-itchbtn">Play on itch.io</span></a>'}
  function did(a){return '<div class="pf-did"><h4>My contributions</h4><ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}
  function callout(t){t=[].concat(t);return '<div class="pf-callout"><p><b>Design decision:</b> '+t[0]+'</p>'+t.slice(1).map(function(x){return '<p>'+x+'</p>'}).join('')+'</div>'}
  function btns(a){if(!a||!a.length)return '';return '<div class="pf-btns">'+a.map(function(b){
    if(b.q)return '<a class="pf-quiet" href="'+b.u+'">'+b.t+'</a>';
    return '<a class="pf-btn'+(b.g?' ghost':'')+'" href="'+b.u+'"'+(b.go?'':' target="_blank" rel="noopener"')+'>'+b.t+'</a>'}).join('')+'</div>'}
  function paras(a){return a.map(function(p){return '<p>'+p+'</p>'}).join('')}

  /* card order: trailer (or placeholder) first, the same size as a 3D model's main picture; under it my contributions (left) with the facts in a side column (right);
     then the pictures, then the description. Every project uses the same blocks in the same order, so the cards line up with each other. */
  function project(o){
    /* Same grid on every game: Type | School/Jam, Role (full row), Engine | Duration, Team (full row) */
    var facts=o.meta.filter(function(m){return m[0]!=='Team'}).map(function(m){return m.slice()}),team=o.meta.filter(function(m){return m[0]==='Team'})[0];
    facts.forEach(function(m){if(m[0]==='Role')m[2]=1});
    if(team)facts.push([team[0],team[1],1]);
    return badges(o.badges)+
      '<div class="pf-top"><div class="pf-top-v">'+(o.video||soon())+'</div><div class="pf-top-s"><div class="pf-top-d">'+did(o.did)+btns(o.btns)+'</div>'+meta(facts)+'</div></div>'+
      (o.shots||'')+
      '<div class="pf-story'+(o.callout?' two':'')+'"><div class="pf-desc">'+paras(o.text)+'</div>'+(o.callout?callout(o.callout):'')+'</div>'}

  /* ---------- games ---------- */
  var shipped=[
    ['Ice Cream Roll!','I',1659269562,'us','ice-cream-roll','Competitive arena - roll your scoop to grow it, build a bridge to the next zone, and knock rivals off theirs.'],
    ['Cop or Con','C',1603808802,'us','cop-or-con','Endless runner with a morality system - every item collected visibly transforms your character toward cop or criminal.'],
    ['The Last Warrior!','T',6444162261,'us','the-last-warrior','Co-op survival shooter - defend your garden against waves of evil plants, managing stamina and firepower as enemies escalate.'],
    ['Balls Release','B',1661557974,'us','balls-release','Physics puzzle - pull pins in the right order to release balls using momentum and timing so they reach their target without spilling.'],
    ['Sketch and Smash','S',6458546475,'be','sketch-and-smash','Drawing puzzle - sketch lines and shapes to smash the bad eggs while protecting the good ones. Strategy disguised as doodling.'],
    ['Find & Seek','F',6450957903,'us','find-seek','Hidden-object puzzle with a hint system and daily challenges - built around a relaxing spot-the-difference loop.'],
    ['Pass the Road','P',6453941910,'us','pass-the-road','Hyper-casual road-crosser - dodge traffic and collect cosmetic characters as pace and obstacle density ramp up.'],
    ['Wavy Grow','W',6451112737,'us','wavy-grow','3D endless runner - navigate winding paths, dodge obstacles, and grow stronger as you race to the finish line.']
  ];

  var games=[
    {id:'bigred',name:'Big Red, Little Red',tag:'Jam',render:function(){return project({
      badges:['Game jam - Mini Jame Gam #59','Trailer','Play in browser'],
      meta:[['Type','Game jam'],['Jam','Mini Jame Gam #59'],['Role','Systems Designer, Programmer & 3D Artist'],['Team',[['Pauline Leites'],['Johnathan Streit'],['Thor Deceuninck']]],['Engine','Unity'],['Duration','Under 72 hours']],
      shots:media([['1OUhREg6VNhH-YxSNvaEImn_hG0-3emX6','Enemy waves ramping up'],['1G99_ngCOning-J6H5561b0wFGgvAKZ2x',"Player's upgrade pool"],['assets/media/brlr-wave-chart.jpg','Wave difficulty curve','https://drive.google.com/file/d/17ti0blt8rceYqNd_v5MBtP4S3-yf9eCy/view','Read the doc &rarr;']],'Big Red, Little Red','feature'),video:mp4('assets/media/bigred-trailer.mp4','Big Red, Little Red trailer','assets/media/bigred-poster.jpg'),
      text:['Big Red, Little Red is a 2-player co-op action game where you play as 2 tomato brothers facing waves of incoming enemy vegetables. Big Red is the protective big brother, being invulnerable to enemy attacks and keeping his little brother safe. Little Red is an offensive machine, attacking everyone dangerous who tries to harm the brothers.'],
      callout:['I wanted every wave to feel challenging but fair. After our initial design, we noticed that the enemy wave spawn system we created was unbalanced and felt extremely unfair; early waves felt impossible to clear because the players were too weak and late stage waves felt too easy because the players were too powerful.','As such, I went ahead and created a wave spawning difficulty graph that allowed me to get a better understanding of the level of difficulty the player is experiencing based on the amount and variety of enemies he is facing. Using that, I balanced the system and achieved a better onboarding and a better difficulty curve overall, although the late waves were still too easy when the jam ended.'],
      did:['Designed the core systems - innate behaviors, power-ups &amp; enemies','Balanced each player\'s upgrade pool','Designed, balanced and programmed the enemies and the wave-difficulty curve','Programmed Little Red start to finish'],
      btns:[{t:'Play on itch.io &rarr;',u:'https://yoavstad.itch.io/big-red-little-red'},{t:'Read the Systems Design Log &rarr;',u:'#docs/log',g:1,go:1}]})}},
    {id:'clockout',name:'Clock Out',tag:'Jam',render:function(){return project({
      badges:['Game jam - The Game Design','Trailer','Play in browser'],
      meta:[['Type','University game jam'],['Jam','The Game Design'],['Role','Game & Systems Designer'],['Team',[['Tijmen De Clercq'],['Dylan Bouckaert']]],['Engine','Unity'],['Duration','1.5 days']],
      shots:media([['1G4t1JqdsiA7ZnaL_0bhseZE0zYtRmSjH','Desk-calling'],['1hZnFNcZu5MiAHKRJ-cT03ds6ybDZtwQV','The Manager & receiver'],['assets/media/clockout-steal.gif','Stealing the door code'],['19L14RBBqT0zNP-FgrY_BuAr7APd0uto6','Level layout']],'Clock Out'),video:mp4('assets/media/clockout-trailer.mp4','Clock Out trailer','assets/media/clockout-poster.jpg'),
      text:['Clock Out is a top-down stealth puzzle game where you are trying to sneak out of work early, avoiding your co-workers, manager &amp; even the office pet.','Your tool of choice: a rotary phone you can use to call any of the desks in the office, drawing any bystanders to them and clearing your path to escape early.','Made with tijmenDC and bronzenkid.'],
      callout:['I wanted the player to feel stressed whenever the manager checked in on him. In the first version, the player had to call the manager to stop him from coming over. Once he memorized the manager\'s number for that round, he could keep extending the check-in timer, and it didn\'t feel like he was being punished for not checking in.','So I changed the system. Now the manager calls the player, who has to pick up the receiver and then dial a random desk number. He has to react on the spot, which can throw him off and trip him up. As a tradeoff, he is calling an actual desk, so he can lure a co-worker there and clear some of his path.'],
      did:['Designed the desk-calling mechanic','Designed and balanced the Manager, who calls every 50 seconds to micromanage and comes for you if you don\'t answer','Designed the receiver, used to answer the Manager and hang up a wrong dial','Designed and balanced the level layout'],
      btns:[{t:'Play on itch.io &rarr;',u:'https://tijmendc.itch.io/clock-out'}]})}},
    {id:'bumping',name:'Bumping Mayhem',tag:'University',render:function(){return project({
      badges:['Student game - Howest DAE','Trailer','Play in browser'],
      meta:[['Type','School project'],['School','Howest DAE'],['Role','Game Lead & Lead Designer'],['Team',[['Tijmen De Clercq','Game Developer'],['Arne Meirlaen','UI/UX Designer']]],['Engine','Unity'],['Duration','2 months']],
      shots:media([['1kT9R-Nh_tJxOmiz1BHADCPT8s8LVQMSK','Power-up picks'],['1iL-bk2c6fMMnhC12fEN8hYpuj0qQKWLh','Wave start'],['assets/media/bumping-ramming.gif','Ramming enemies'],['1CcYqxa3JwhsoZTBzn2tJPdlfz091zp_m','Bubble shield']],'Bumping Mayhem'),video:mp4('assets/media/bumping-trailer.mp4','Bumping Mayhem trailer','assets/posters/bumping-mayhem.jpg'),
      text:['Bumping Mayhem is a vehicle wave-defense game where the player performs tricks, grabs power-ups and then rams enemy alien hordes in order to protect the central objective he has to repair.','The more power-ups you grab and the more complicated tricks you perform, the better your chance of survival against the horde of enemies is.'],
      callout:['I wanted ramming enemies at full speed to feel satisfying. In playtests, enemies crowded around the objective, so players who went in to ram them kept hitting the objective instead. Playing aggressively cost them their speed.','I added a one-way bubble shield. Enemies are stopped at its edge, but the player drives straight through, so you can ram at full speed right next to the objective.'],
      did:['Designed the exponential power-up system','Tuned enemy waves on a sine-wave difficulty curve, alternating pressure with breathing room','Designed the one-way bubble shield around the objective'],
      btns:[{t:'Play on itch.io &rarr;',u:'https://morose-interactive.itch.io/bumping-mayham'}]})}},
    {id:'warped',name:'Warped',tag:'University',render:function(){return project({
      badges:['Student game - The Open University','Trailer'],
      meta:[['Type','School project'],['School','The Open University'],['Role','Game Lead & Lead Designer'],['Team',[['Maya Antonovsky','Game Designer, Narrative Designer'],['Yevgeny Shmulevich','Lead Game Developer'],['Eilon Perets','Game Developer, UI Designer'],['Chen Tsadok','3D Artist, Effects Specialist'],['Shahar Shtern','Lead 3D Artist, 3D Animator'],['Delphi Kasper','Sound Designer']]],['Engine','Unity'],['Duration','3 months']],
      shots:media([['1tHepYQ7QcCEzSu2EejyPYVNDJSto7iI0','Telekinesis'],['1cEQusbgiS5Lg6R9lB0ndDh1QL9ONgxGE','Gravity inversion'],['1U9EeL3zZRp1uopG0GofepLc-SvUgTCwP','Black hole'],['1G7Ajlwi3kFb2WezXwxX7S3E55BfUylum','Level layout: the stranded spaceship']],'Warped'),video:yt('nLN4PbjdHUc','Warped trailer'),
      text:['Warped is a first-person sci-fi puzzle-action game where you play as an astronaut who mistakenly went through a black hole, got ejected onto an alien planet and gained the powers of gravity manipulation - allowing him to change the direction of gravity, telekinesis and even to create black holes himself.','The player will have to use these powers in order to solve the mysteries of the alien planet and, hopefully, get back home safely.'],
      callout:['I designed gravity inversion as a puzzle tool rather than a combat ability.','Each level teaches the player a new spatial logic, so the level layouts were built around what the player can flip and move, not what they can shoot.'],
      did:['Owned the design of all core systems, mechanics and level layouts','Programmed the player\'s three powers: telekinesis, black hole and gravity inversion'],
      btns:[]})}},
    {id:'worldly',name:'Worldly Adventures',tag:'University',render:function(){return project({
      badges:['Student game - The Open University','Trailer'],
      meta:[['Type','School project'],['School','The Open University'],['Role','Game Designer & Level Designer'],['Team',[['Dar Ger','Project Manager'],['Roni Maor','Game Designer & 3D Artist'],['Re\'em Mordechai','Lead 3D Artist & Animator'],['Yevgeny Shmulevich','Lead Game Developer']]],['Engine','Unity'],['Duration','3 months']],
      shots:media([['1QMJcCCjz9SZI57KtyAr8phkGfMpNgdM3','Levels across every world'],['1cIDk5IVo9ijNlP-lM60yEntrsGLFA4Kl','Maze level'],['assets/media/worldly-flyer.gif','Flyer mode'],['104POWJXZF0WBUqzLfCufXku3Ay_jyuf2','Characters x modes']],'Worldly Adventures','tall'),video:yt('E2PpPdDbcW8','Worldly Adventures trailer'),
      text:['Worldly Adventures is a new take on arcade games. The game is filled with themed worlds, each with different mini games that can be tackled differently based on the character you play and the power it holds for the specific mini game.'],
      callout:['Every character has a unique ability in every game mode, laid out as a 2D character x mode matrix.','Each combination plays differently, while each new character or mode only adds one row or column of abilities to design.'],
      did:['Built every level in the game','Balanced how each power-up plays across the levels and modes','Wrote the game\'s narrative design'],
      btns:[]})}},
    {id:'shipped',name:'8 Shipped Games',tag:'AppCentral',render:function(){
      return badges(['AppCentral - March 2023 - July 2024','App Store'])+
      '<p class="lead">At AppCentral I shipped 8 titles as Product Manager &amp; Game Designer, designing and balancing their core systems and mechanics to grow playtime, retention and progression. I owned the GDDs for every title, ran playtests and balance passes, and used player data to refine the games. In a small start-up team, that also meant level design, feature decisions and the roadmap.</p>'+
      '<div class="pf-grid">'+shipped.map(function(g){
        return '<div class="pf-card game"><div class="pf-tile" data-letter="'+g[1]+'"><img src="https://unavatar.io/apple-store/'+g[2]+'" alt="'+esc(g[0])+' icon" loading="lazy"></div><div><h5>'+esc(g[0])+'</h5><p>'+esc(g[5])+'</p><a class="pf-store" href="https://apps.apple.com/'+g[3]+'/app/'+g[4]+'/id'+g[2]+'" target="_blank" rel="noopener">App Store &rarr;</a></div></div>'}).join('')+'</div>'}}
  ];

  /* ---------- design documents ---------- */
  function gdd(id,name,pid,lead){
    return {id:id,name:name,tag:lead?'Lead':'GDD',render:function(){
      return '<article class="pf-gdd"><div class="cover">'+(name.charAt(0))+'<img src="'+IMG(pid,700)+'" alt="'+esc(name)+' Fan GDD cover" loading="lazy">'+(lead?'<span class="pf-lead">Lead GDD</span>':'')+'</div>'+
      '<div class="pf-gdd-txt"><h3>'+esc(name)+'</h3>'+
      '<div class="pf-btns"><button class="pf-btn" data-embed="'+PREV(pid)+'">Read it here</button><a class="pf-btn ghost" href="'+PREV(pid)+'" target="_blank" rel="noopener">Open in new tab</a><a class="pf-quiet" href="'+DL(pid)+'">Download PDF</a></div></div></article><div data-slot></div>'}}
  }
  var fanNote='<aside class="pf-note"><p><strong>Why &ldquo;fan&rdquo; GDDs?</strong> In my search to find ways to improve my game design skills, I thought I would try and understand what some of the most successful (and personal favorite) games on the market did in order to make their game "fun".</p><p>As such, I played (and re-played) some of the games that had been on my wishlist for a while, with the goal of understanding their mechanics, systems, level design etc., all while practicing my writing skills by putting my findings into a "Fan GDD".</p></aside>';
  var docs=[
    gdd('hollow','Hollow Knight','1Jzdpa451eeeXNj9yLJJbzz2695zXMsPu',1),
    gdd('hades','Hades','1QEM6i9MJinDy4t_NXPgBnSwASEnRjw1m',0),
    gdd('bg3','Baldur\'s Gate 3','1mcRdM21FC7fCzPmsKI8qOn1NJiQn2k3I',0),
    gdd('ghost','Ghost of Tsushima','1TDUVp_bGZNORnopUGrpM63jzl7VNxIdf',0),
    gdd('ori','Ori and the Blind Forest','1LLErxldXnlgehhlK-cm-bwJY7BZpXmKp',0),
    gdd('days','Days Gone','11GNXQctTGn6p1hL-D6_8vaD6fG78RJOY',0),
    {id:'log',name:'Wave Spawning Difficulty',tag:'Systems log',render:function(){
      var pid='17ti0blt8rceYqNd_v5MBtP4S3-yf9eCy';
      return badges(['Game jam log - Big Red, Little Red'])+
      '<div class="pf-logsplit"><div class="pf-logpic"><img src="'+'assets/media/brlr-wave-chart.jpg" alt="Wave difficulty chart - enemy load and enemy mix across 20 waves" loading="lazy"></div><div>'+
      '<p>A system iteration log aimed to track the broken difficulty curve during the jam. It showed that the early waves were too difficult and punished the players too much while the later waves were too easy because of the massively exponential power growth of the player.</p><p>The log also includes an extensive breakdown of my thought process and the numbers behind the design and balancing of the wave system, which led to the improvement of the system.</p>'+
      '<ul class="pf-ul"><li>Moving from a linear difficulty ramp to a sine-based curve to give players breathing room after spikes</li><li>Retuning enemy-type introductions so new enemies teach their behavior before punishing mistakes</li><li>The actual tuning values: Big Red\'s dash duration, Little Red\'s grenade cooldown, and per-wave enemy counts</li><li>What playtesting revealed - including a compounding-upgrade problem that wasn\'t fully solved by the jam\'s end</li></ul>'+
      '<div class="pf-btns"><button class="pf-btn" data-embed="'+PREV(pid)+'">Read the full log here</button><a class="pf-btn ghost" href="'+PREV(pid)+'" target="_blank" rel="noopener">Open in new tab</a><a class="pf-quiet" href="'+DL(pid)+'">Download PDF</a><a class="pf-quiet" href="#games/bigred">See the game &rarr;</a></div></div></div><div data-slot></div>'}}
  ];

  /* ---------- 3D art ---------- */
  /* thumb = the model's own preview picture on Sketchfab (shown on the "Load 3D model" box) */
  var SKFB='https://media.sketchfab.com/models/';
  /* show = the pictures and animation of a model, in the order they rotate: 'DriveId' (or a path) for a picture, {drive:'DriveId',poster:'assets/...',label:'Animation'} for a Drive video, {html:'<figure>..</figure>',thumb:'..',label:'..'} for any other player.
     They sit in one rotating presentation above the 3D viewer, so the best angles come first and the viewer shows how it was made. */
  function pic(x,w){return /[\/.]/.test(x)?x:IMG(x,w)}
  function showcase(name,show){
    var st='',th='',fb='';
    show.forEach(function(s,i){
      var on=i?'':' on',lab=s.label||('View '+(i+1)),vid=!!(s.drive||s.html),thumb=s.thumb||s.poster||s;
      if(s.loop){   /* a short silent video that plays and loops by itself, like a GIF but about 10x lighter */
        var lp=pic(s.poster,1600);
        st+='<div class="pf-slide pf-gif'+on+'" style="--bg:url('+lp+')"><video class="pf-loop" muted loop playsinline autoplay preload="'+(i?'none':'auto')+'" poster="'+lp+'" aria-label="'+esc(name+' - '+lab.toLowerCase())+'"><source src="'+s.loop+'" type="video/mp4"></video></div>';
      }else if(s.gif){   /* an animated GIF shown like a picture (it rotates on like the others); until the GIF file exists the poster stands in for it */
        var g=pic(s.gif),pp=pic(s.poster||s.gif,1600);
        st+='<div class="pf-slide pf-gif'+on+'" style="--bg:url('+pp+')"><img '+(i?'data-src':'src')+'="'+g+'" alt="'+esc(name+' - '+lab.toLowerCase())+'" onerror="this.onerror=null;this.src=\''+pp+'\'" onload="this.classList.remove(\'broken\')"></div>';
      }else if(s.drive||s.html){
        var h=s.drive?drv(s.drive,name+' - '+lab.toLowerCase(),s.poster):s.html,k=h.indexOf('<p class="pf-vfall">');
        st+='<div class="pf-slide pf-vs'+on+'">'+(k>-1?h.slice(0,k):h)+'</div>';
        if(k>-1)fb+=h.slice(k).replace('class="pf-vfall"','class="pf-vfall pf-sfall" data-for="'+i+'"');
      }else{
        var u=pic(s,1600);
        st+='<div class="pf-slide'+on+'" style="--bg:url('+u+')"><img '+(i?'data-src':'src')+'="'+u+'" alt="'+esc(name+' - view '+(i+1))+'"></div>'}
      var tu=pic(thumb,360);th+='<button type="button" class="pf-st'+on+'" data-i="'+i+'" style="--bg:url('+tu+')" aria-label="Show '+esc(lab)+'"><img src="'+tu+'" alt="" loading="lazy">'+(vid?'<i class="pf-sp"></i>':'')+'</button>'});
    var many=show.length>1;
    return '<div class="pf-show'+(many?'':' one')+'" data-auto="'+(many?1:0)+'" data-cur="0"><div class="pf-sstage">'+st+(many?'<button type="button" class="pf-sa prev" aria-label="Previous">&lsaquo;</button><button type="button" class="pf-sa next" aria-label="Next">&rsaquo;</button>':'')+'</div>'+
      (many?'<div class="pf-thumbs">'+th+'</div>':'')+fb+'</div>'}
  function model(id,name,uid,thumb,text,show,tools){   /* tools = the badges, when they differ from Blender + Substance Painter + Unity */
    return {id:id,name:name,tag:'3D',render:function(){
      var viewer='<div class="pf-3d"><iframe title="'+esc(name)+' - 3D model" data-thumb="'+SKFB+uid+'/thumbnails/'+thumb+'" src="https://sketchfab.com/models/'+uid+'/embed" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe></div>';
      var t=[].concat(text);   /* one column, one paragraph per entry */
      return badges(tools||['Blender','Substance Painter'].concat(show?['Unity']:[]))+
      '<div class="pf-model"><div class="pf-mv">'+(show?showcase(name,show)+'<div class="pf-lab">Explore the model in 3D</div>':'')+viewer+'</div>'+
      '<div class="pf-mt">'+paras(t)+'</div></div>'}}
  }
  var art=[
    model('robuddy','Gambling Robuddy','4a99ecf45ff34b4883b108509dc871d4','cb9b632429364e7887e51bc4db8c1895/c5891164fa6c49aa81e861f4b787f461.jpeg',['My "Robuddy" (a friendly helper robot for an alternate sitcom-era world) is a slick but easily scared blackjack/poker dealer used by a futuristic mob boss. The robot is capable of seating up to 6 players at once and comes with distinctive animations, giving it its personality.','The entire project was made using the PBR workflow: Modeled, Rigged &amp; Animated in Blender, Baked &amp; Textured in Substance Painter and made into a game-ready asset in Unity, where it was rendered.'],
      [{loop:'assets/media/robuddy-loop.mp4',poster:'assets/media/robuddy-poster.jpg',label:'Animation loop'},'1W6D_m1CuFaYiDw4JISky-94yABsrvkZ5','158sIyJhMNqjoLj0TWYOGRoP2agA2frCq','1yoa-13cs9s20rq3tuA4GyCmqTWIQHdpO','15eZbU_WCg--bVFYTwM7NPtGH8a4v5leS',
       {html:mp4('assets/media/robuddy-animation.mp4','Gambling Robuddy - animation','assets/media/robuddy-poster.jpg'),thumb:'assets/media/robuddy-poster.jpg',label:'Animation'}]),
    model('risen','The Risen','32d7c5aa69764cd2ae5448291b02e1d6','b0714e96268d4578856df80d47b1359e/43246f58402c407ea7646d2794c14285.jpeg',['The assignment required us to make an RTS building for one of 3 factions. I chose the Solthari, who, in their search to find an alternate power source for their civilization, made an artificial sun.','The style of the building was inspired by Greek constructs. Modeled, Rigged &amp; Animated in Blender, Textured in Substance Painter and Rendered in Unity.'],
      [{loop:'assets/media/risen-loop.mp4',poster:'assets/media/risen-poster.jpg',label:'Animation loop'},
       {html:'<div class="pf-video"><iframe data-thumb="'+SKFB+'32d7c5aa69764cd2ae5448291b02e1d6/thumbnails/b0714e96268d4578856df80d47b1359e/43246f58402c407ea7646d2794c14285.jpeg" src="https://player.vimeo.com/video/1229128149?title=0&byline=0&portrait=0&playsinline=1" title="The Risen - animation preview" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>'+vfall('https://vimeo.com/1229128149','Vimeo'),label:'Animation'}]),
    model('artisan','Artisan\'s Desk','cc616b54e5d6402aaf18d8e93a4bf591','78f27fd078924c609d2cd77d481facbc/5a1cbd5449da4773b6aa97ac3f9a94aa.jpeg',['The Artisan\'s Desk is my take on the jeweler\'s crafting table of the Medici family, used for crafting the ornate, poisoned jewelry the family was rumored to use against political rivals.','This model was created as part of our assignment to make a table of a random theme and profession. Modeled in Blender, Textured in Substance Painter and Rendered in Unity.'],
      ['1Q-VkvNMDoxWBLQdGAaJ8nSVj1odLJYJm','1tKPLcvk_XY2K2OdVEbIR1TlQPmltQRsp']),
    model('shrine','Sukuna\'s Malevolent Shrine','4ff07e3f657f48d69266234b3b9cd504','342b1fd0d1e74ca6990cf3c566ba4d50/4ce604fec2db4a82bbdf59437e749309.jpeg',['My fan reinterpretation of Sukuna\'s domain expansion from Jujutsu Kaisen, focusing on the mood, silhouette, and scale rather than a 1:1 recreation. Modeled &amp; Textured in Blender, Rendered in Unity.'],
      ['1WUFcuEWmKKhiUel3tgZEG8501yGdhJ3u','1QSHtsEDuGqqnaCkMSVVsohovbE2Lgf9W','1hemNvsTRR1uixdDECogSHFOtr1FaqHez'],['Blender','Unity']),
    model('diorama','Forest Loner Diorama','05b1d069e8114ab1af736deaf7051116','7b790cde5cb74b60a2f58d4acd1b8a66/fc7f2ca5b22749bcabd476295e22f093.jpeg',['The Forest Loner Diorama is an "alien cut cube" of someplace we imagine on Earth, where someone lives.','For this assignment, I chose a hunter living alone in the rural USA. The main points I tried to focus on in this assignment were the composition of the diorama and the story it was telling the viewer.','Modeled in Blender, Textured in Photoshop.'],
      ['1t0MO1Wl8jW-iod_5QBpA83oxxRLMd9er','1xqPeclO74fA7M72Vf5smMVxwQpGpaSl7','1Sm8eJdQWUa-U2X84s9fBHM2gM54M5KDQ'],['Blender','Photoshop'])
  ];

  /* ---------- about ---------- */
  var about=[
    {id:'sheet',name:'Character Sheet',nohead:true,render:function(){
      /* left: who I am (portrait + stats); right: the introduction on top, abilities and equipment underneath - both columns end on the same line */
      return '<div class="pf-sheet2">'+
      '<div class="pf-card pf-idc"><div class="pf-portrait">Y<img src="assets/media/portrait.jpg" alt="Yoav Stadler" loading="lazy"></div>'+
      '<h3>Yoav Stadler</h3>'+
      '<dl class="pf-stats"><dt>Class</dt><dd>Game &middot; Systems Designer</dd><dt>Guild</dt><dd>Howest DAE - Independent Game Production (2025 - now)</dd><dt>Quests cleared</dt><dd>8 shipped mobile titles, 5 student games and jam entries</dd><dt>Former role</dt><dd>Product Manager &amp; Game Designer, AppCentral</dd></dl></div>'+
      '<div class="pf-card pf-introc"><h4>Introduction</h4><p class="lead">Hi, I\'m Yoav, a game designer focused on systems.</p>'+
      '<p>I design around what the players should experience and use systems to support it. In Bumping Mayhem, I wanted ramming enemies to feel satisfying, but players kept crashing into the objective they were supposed to protect. So I gave it a shield that stops enemies but lets the player drive straight through.</p>'+
      '<p>At AppCentral I was Product Manager &amp; Game Designer. I shipped 8 games there and worked on their level design, balancing and retention, alongside other avenues as part of my work in a start-up company.</p>'+
      '<p>Now I\'m studying Independent Game Production at Howest DAE, where I design, program and make 3D art.</p>'+
      '<p>I\'m looking for a game or systems design internship from February to June 2028.</p>'+
      '<blockquote class="pf-quote">Today might be the chance to let your talent bloom.<br>Maybe tomorrow, the day after, or next year...<br>...But if you think it will never come, it probably never will.<br>- Oikawa Toru (Haikyuu!!)</blockquote>'+
      '<div class="pf-btns"><a class="pf-btn" href="'+CV+'" target="_blank" rel="noopener">View CV (PDF)</a><a class="pf-btn ghost" href="#contact">Send a message</a></div></div>'+
      '<div class="pf-card pf-skillc"><div><h4>Abilities</h4><div class="pf-chips"><span>Systems design</span><span>Balancing</span><span>Level design</span><span>GDD documentation</span><span>Playtesting</span><span>Retention analysis</span></div></div>'+
      '<div><h4>Equipment</h4><div class="pf-chips"><span>Unity</span><span>C#</span><span>MonoGame</span><span>Blender</span><span>Substance Painter</span><span>Photoshop</span></div></div></div>'+
      '</div>'}},
    {id:'life',name:'Off the Clock',tag:'Side quests',render:function(){
      /* Sections of text + photos (Yoav's own text, v1 with light edits).
         Photos: [file in assets/life/, caption, width/height ratio]. Shown uncropped at their real ratio.
         lay: 'right' = photos right of text, 'left' = photos left of text, 'wide' = photo row under the text. */
      var S=[
        {lay:'wide',text:['When I\'m not slaying monsters (work assignments), in order to be the very best (see what I did there?), I tend to do my favorite things, in no particular order:']},
        {lay:'right',text:['<b>Going on adventures with my party.</b> Whether it\'s a bar, a joint monster-slaying session, a random meetup, coffee or a gathering of the Adventurers Guild (any gaming convention), I\'m always happy to spend time with my party and make memories together.','Most of my favorite memories are of having a blast with my party. From slaying a gelatinous cube (game jam) in record time to singing jolly rogers (karaoke in the car) on our way to the next adventure, every memory is truly cherished.'],photos:[['assets/life/game-event.jpg','At a game industry event',933/1400],['assets/life/road-trip.jpg','Road trip crew',4/3]]},
        {lay:'wide',photos:[['assets/life/hanukkah.jpg','Hanukkah with friends',3/4],['assets/life/night-out.jpg','Night out',4/3],['assets/life/blur.jpg','A night to remember, blurry',4/3]]},
        {lay:'left',text:['<b>As a self-proclaimed paladin,</b> it\'s important to keep not only a strong mind, but a strong body. So I\'ve thrown myself into a wide range of sports: football (an FCB fan since I was 4), tennis (almost 12 years), the gym (as much as I can, even though I\'m not a fan) and my latest love - volleyball, where I played setter at a national level back home (inspired by my boy Oikawa).','Part of the reason I play setter is that, for as long as I can remember, I\'ve loved seeing other people happy and helping them achieve their goals. There\'s nothing quite like giving your teammate their favorite set and seeing them smash the ball for the last point to win the game. Goosebumps, every - single - time.'],photos:[['assets/life/barca.jpg','Barça match night',4/3]]},
        {lay:'wide',text:['<b>When I\'m not swamped with quests,</b> I immerse myself in the stories of other adventurers by playing RPGs (I\'m a sucker for them). Some of my favorite titles are Baldur\'s Gate 3, Clair Obscur: Expedition 33 and MapleStory. Those, and many other stories, shaped how I see games and resolved me to walk this path: to create games that inspire and connect other people, like those games did for me.']},
        {lay:'right',text:['<b>Since I was a young padawan,</b> I\'ve truly enjoyed eating (good food), and along the way I discovered my love for cooking. So before swearing the oath to become a paladin, I tried my hand at being a chef at my local pub. I learned that cooking at home and cooking at a pub are very different beasts, but my love for food remains, and I cook for my friends often - BBQ and protein ice cream are my specialties.'],photos:[['assets/life/hotpot.jpg','Hotpot night',16/9]]}];
      function pics(ps){return '<div class="pf-lrow">'+ps.map(function(x){return '<figure style="flex:'+x[2].toFixed(3)+' 1 0"><img src="'+x[0]+'" alt="'+esc(x[1])+'" loading="lazy" style="aspect-ratio:'+x[2].toFixed(4)+'">'+(x[1]?'<figcaption>'+esc(x[1])+'</figcaption>':'')+'</figure>'}).join('')+'</div>'}
      return '<div class="pf-life2">'+S.map(function(s,k){
        var t=s.text?'<div class="pf-ltxt">'+s.text.map(function(p,n){return '<p'+(k===0&&n===0?' class="lead"':'')+'>'+p+'</p>'}).join('')+'</div>':'',ph=s.photos?pics(s.photos):'';
        return '<section class="pf-lsec pf-l-'+s.lay+'">'+(s.lay==='left'?ph+t:t+ph)+'</section>'}).join('')+'</div>'}},
    {id:'journey',name:'Experience',tag:'Quest log',render:function(){
      return badges(['AppCentral','Mar 2023 - Jul 2024'])+'<h3>Product Manager &amp; Game Designer</h3>'+
      '<ul class="pf-ul pf-xp"><li><b>Designed &amp; balanced core game systems</b><em>Tuned mechanics and progression in order to optimize playtime and retention.</em></li>'+
      '<li><b>Bridged design and engineering</b><em>Worked with developers &amp; UI/UX simultaneously to ship mechanics.</em></li>'+
      '<li><b>Owned GDD documentation</b><em>Kept design pillars clear and updated across teams in order to ensure consistency.</em></li>'+
      '<li><b>Ran playtesting &amp; balance passes</b><em>Surfaced issues such as misaligned difficulty, problematic designs and bugs early and iterated on fixes with the team.</em></li>'+
      '<li><b>Analyzed player data to drive retention</b><em>Used playtime, retention &amp; exit points to refine mechanics and improve player satisfaction.</em></li></ul>'+
      '<div class="pf-btns"><a class="pf-btn" href="#games/shipped">See the 8 shipped games &rarr;</a></div>'}},
    {id:'school',name:'Education',tag:'Training',render:function(){
      return '<div class="pf-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">'+
      '<div class="pf-card"><h3>Howest - Digital Arts &amp; Entertainment</h3><p class="pf-sub">Bachelor\'s degree - Independent Game Production &middot; Kortrijk, Belgium &middot; 2025 - present</p><ul class="pf-ul"><li>Game design, programming in Unity / C# and MonoGame, and 3D art in Blender.</li><li><b>Bumping Mayhem:</b> Game Lead &amp; Lead Designer (team of 3) on a vehicular wave-defense game built around exponential power-ups.</li><li><b>Game jams:</b> Big Red, Little Red (2-player co-op, team of 4, under 72 hours) and Clock Out (top-down stealth puzzle, team of 3, under 48 hours).</li></ul></div>'+
      '<div class="pf-card"><h3>The Open University</h3><p class="pf-sub">Associate degree - Game Design &amp; Development &middot; 2021 - 2022</p><ul class="pf-ul"><li><b>Warped:</b> Game Lead &amp; Lead Designer (team of 7) on a first-person sci-fi puzzle-action game built on telekinesis and gravity inversion, which I also programmed.</li><li><b>Worldly Adventures:</b> Game Designer &amp; Level Designer (team of 5) on an arcade game with themed worlds and mini games.</li><li>Designed game economy and itemization systems, balancing loot drops and player rewards.</li></ul></div></div>'}}
  ];

  /* ---------- contact ---------- */
  var contact=[
    {id:'raven',name:'Get in touch',tag:'',render:function(){
      /* two cards of the same height, centred in the panel: ways to reach me (left), the message form (right) */
      return '<div class="pf-contact2"><div class="pf-card pf-links"><h3>Get In Touch</h3>'+
      '<p><span class="k">Email</span><a href="mailto:yoav.stadler@gmail.com">yoav.stadler@gmail.com</a></p>'+
      '<p><span class="k">Phone</span><a href="tel:+32472502852">+32-472-50-28-52</a></p>'+
      '<p><span class="k">LinkedIn</span><a href="https://www.linkedin.com/in/yoav-stadler" target="_blank" rel="noopener">linkedin.com/in/yoav-stadler</a></p>'+
      '<p><span class="k">Sketchfab</span><a href="https://sketchfab.com/Yoav_Stadler" target="_blank" rel="noopener">sketchfab.com/Yoav_Stadler</a></p>'+
      '<div class="pf-btns"><a class="pf-btn" href="'+CV+'" target="_blank" rel="noopener">Download CV (PDF)</a></div></div>'+
      '<form class="pf-card pf-contact" data-mailto="yoav.stadler@gmail.com"><div class="row"><div><label for="pf-first">First name *</label><input id="pf-first" name="first" required autocomplete="given-name"></div><div><label for="pf-last">Last name *</label><input id="pf-last" name="last" required autocomplete="family-name"></div></div>'+
      '<label for="pf-email">Email *</label><input id="pf-email" name="email" type="email" required autocomplete="email">'+
      '<label for="pf-comment">Comment *</label><textarea id="pf-comment" name="comment" required></textarea>'+
      '<div class="pf-btns"><button class="pf-btn" type="submit">Send</button><span class="pf-sub pf-note2">Sending opens your email app with the message ready to go.</span></div></form></div>'}}
  ];

  window.PF_DATA={
    cv:CV,
    sections:{
      games:{title:'Games',blurb:'Shipped mobile titles, student games and jam entries',items:games,jump:true,   /* jump: the games one after another, with their names at the top to jump to each one. carousel:true instead = one game at a time with arrows */
        tabs:[{id:'jams',name:'Game Jams',ids:['bigred','clockout']},{id:'student',name:'Student Games',ids:['bumping','warped','worldly']},{id:'shipped',name:'Shipped Games',ids:['shipped']}]},
      docs:{title:'Documentation',jump:true,blurb:'Fan GDDs and systems design logs',items:docs.slice(-1).concat(docs.slice(0,-1)),
        tabs:[{id:'logs',name:'Systems Logs',ids:['log']},{id:'fan',name:'Fan GDDs',cards:true,intro:fanNote,ids:['hollow','hades','bg3','ghost','ori','days']}]},
      art:{title:'3D Art',blurb:'Blender, Substance Painter and Unity',items:art,jump:true},
      about:{title:'About Me',blurb:'Character sheet, off the clock, experience and education',items:about,jump:true},
      contact:{title:'Contact',blurb:'Email, phone, CV and a message form',items:contact}
    }
  };
})();
