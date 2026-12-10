/* Classic portfolio: menu, featured slideshow, click-to-load players, document viewer, message form */
(function(){
  var bar=document.querySelector('.bar'),burger=document.querySelector('.burger');
  if(burger)burger.addEventListener('click',function(){var o=bar.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

  /* featured work: one slide at a time, every 5 seconds, paused while the pointer is over it */
  var box=document.querySelector('.slides');
  if(box){var sl=box.querySelectorAll('.slide'),dt=box.querySelectorAll('.dots button'),i=0,t;
    function show(n){sl[i].classList.remove('on');dt[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');dt[i].classList.add('on')}
    function run(){clearInterval(t);t=setInterval(function(){show(i+1)},5000)}
    dt.forEach(function(d,n){d.addEventListener('click',function(){show(n);run()})});
    box.addEventListener('mouseenter',function(){clearInterval(t)});box.addEventListener('mouseleave',run);run()}


  /* 3D art: rotating presentation of the pictures and the animation, above the 3D viewer */
  function showLoad(sh){sh.querySelectorAll('img[data-src]').forEach(function(im){im.src=im.getAttribute('data-src');im.removeAttribute('data-src')})}
  function showGo(sh,i){
    var sl=sh.querySelectorAll('.pf-slide'),n=sl.length,c=+sh.getAttribute('data-cur');
    i=(i+n)%n;if(i===c)return;
    showLoad(sh);
    var old=sl[c],nw=sl[i];
    /* leaving a video that was started: stop it, and show its picture again when the visitor comes back */
    old.querySelectorAll('iframe').forEach(function(f){var v=f.closest('.pf-video');if(!v||!v.classList.contains('played'))return;
      f.setAttribute('data-real',f.getAttribute('src'));f.src='about:blank';v.classList.remove('played')});
    nw.querySelectorAll('iframe[data-real]').forEach(function(f){f.src=f.getAttribute('data-real');f.removeAttribute('data-real')});
    old.classList.remove('on');old.classList.add('out');setTimeout(function(){old.classList.remove('out')},650);
    nw.classList.add('on');sh.setAttribute('data-cur',i);
    sh.querySelectorAll('.pf-st').forEach(function(b,k){b.classList.toggle('on',k===i)})}
  var shows=document.querySelectorAll('.pf-show');
  if(shows.length){
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){showLoad(e.target);io.unobserve(e.target)}})},{rootMargin:'400px'});shows.forEach(function(sh){io.observe(sh)})}
    else shows.forEach(showLoad);
    var motion=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)');
    setInterval(function(){
      if(document.hidden||(motion&&motion.matches))return;
      shows.forEach(function(sh){
        if(sh.getAttribute('data-auto')!=='1')return;
        var r=sh.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-80)return;
        if(sh.matches(':hover')||sh.contains(document.activeElement))return;
        var sl=sh.querySelectorAll('.pf-slide'),n=sl.length,c=+sh.getAttribute('data-cur'),j=c,k=0;
        do{j=(j+1)%n;k++}while(sl[j].classList.contains('pf-vs')&&k<n);   /* the rotation shows pictures only; a video is opened by the visitor */
        if(!sl[j].classList.contains('pf-vs'))showGo(sh,j)})},4500)}

  document.addEventListener('click',function(e){
    var sa=e.target.closest('.pf-sa,.pf-st');
    if(sa){var sh=sa.closest('.pf-show'),c=+sh.getAttribute('data-cur');sh.setAttribute('data-auto','0');   /* the visitor took over: stop rotating by itself */
      showGo(sh,sa.classList.contains('pf-st')?+sa.getAttribute('data-i'):c+(sa.classList.contains('next')?1:-1));return}
    /* YouTube, Vimeo and Sketchfab load only when asked for */
    var b=e.target.closest('button.lazy');
    if(b){var f=document.createElement('iframe');f.src=b.getAttribute('data-src')+(b.getAttribute('data-src').indexOf('?')>-1?'&':'?')+'autostart=1&autoplay=1';
      f.title=b.getAttribute('data-title')||'';f.setAttribute('allow',(b.getAttribute('data-allow')||'')+'; autoplay; fullscreen');f.setAttribute('allowfullscreen','');
      b.replaceWith(f);return}
    /* documents open in a viewer on the page */
    var d=e.target.closest('[data-embed]'),v=document.querySelector('.viewer');
    if(d&&v){v.querySelector('iframe').src=d.getAttribute('data-embed');v.hidden=false;document.body.style.overflow='hidden';return}
    if(v&&!v.hidden&&(e.target===v||e.target.closest('.vclose'))){v.hidden=true;v.querySelector('iframe').src='about:blank';document.body.style.overflow=''}
  });
  document.addEventListener('keydown',function(e){var v=document.querySelector('.viewer');if(e.key==='Escape'&&v&&!v.hidden)v.querySelector('.vclose').click()});
  /* Google Drive videos: the picture over the player fades once the player is clicked */
  window.addEventListener('blur',function(){setTimeout(function(){var a=document.activeElement;if(a&&a.tagName==='IFRAME'){var p=a.closest('.pf-video');if(p)p.classList.add('played')}},0)});

  /* message form: opens the visitor's email app with the message filled in */
  document.addEventListener('submit',function(e){
    var f=e.target.closest('form[data-mailto]');if(!f)return;e.preventDefault();
    var d=new FormData(f),name=(d.get('first')+' '+d.get('last')).trim();
    var body=d.get('comment')+'\n\n- '+name+' ('+d.get('email')+')';
    location.href='mailto:'+f.getAttribute('data-mailto')+'?subject='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(body)});
})();
