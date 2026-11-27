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

  document.addEventListener('click',function(e){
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
