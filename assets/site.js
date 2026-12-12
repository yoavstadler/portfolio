/* Classic portfolio: menu, one-click trailers, click-to-load players, picture lightbox, document viewer, message form */
(function(){
  var top=document.querySelector('.top'),burger=document.querySelector('.burger');
  if(burger)burger.addEventListener('click',function(){var o=top.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('open')})});

  function closeAll(){
    var v=document.querySelector('.viewer'),l=document.querySelector('.lightbox');
    if(v&&!v.hidden){v.hidden=true;v.querySelector('iframe').src='about:blank'}
    if(l&&!l.hidden){l.hidden=true}
    document.body.style.overflow=''}

  document.addEventListener('click',function(e){
    /* our own trailers: one click on the button plays the video */
    var p=e.target.closest('.play');
    if(p){var w=p.closest('.vid'),v=w.querySelector('video');w.classList.add('on');v.play();return}
    /* YouTube, Vimeo and Sketchfab load only when asked for, then start straight away */
    var b=e.target.closest('button.lazy');
    if(b){var f=document.createElement('iframe');f.src=b.getAttribute('data-src');f.title=b.getAttribute('data-title')||'';
      f.setAttribute('allow',(b.getAttribute('data-allow')||'accelerometer; encrypted-media; gyroscope; picture-in-picture')+'; autoplay; fullscreen');f.setAttribute('allowfullscreen','');
      b.closest('.vid').classList.add('on');b.replaceWith(f);return}
    /* pictures open larger */
    var z=e.target.closest('.zoom');
    if(z){var im=z.querySelector('img'),l=document.querySelector('.lightbox'),fc=z.closest('figure')&&z.closest('figure').querySelector('figcaption');
      l.querySelector('img').src=im.currentSrc||im.src;l.querySelector('img').alt=im.alt;l.querySelector('p').textContent=fc?fc.textContent:'';
      l.hidden=false;document.body.style.overflow='hidden';return}
    /* documents open in a viewer on the page */
    var d=e.target.closest('[data-embed]'),vw=document.querySelector('.viewer');
    if(d&&vw){vw.querySelector('iframe').src=d.getAttribute('data-embed');vw.hidden=false;document.body.style.overflow='hidden';return}
    if(e.target.closest('.vclose')||e.target.classList.contains('viewer')||e.target.classList.contains('lightbox'))closeAll()
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
  document.querySelectorAll('.vid.own video').forEach(function(v){v.addEventListener('play',function(){v.closest('.vid').classList.add('on')})});

  /* message form: opens the visitor's email app with the message filled in */
  document.addEventListener('submit',function(e){
    var f=e.target.closest('form[data-mailto]');if(!f)return;e.preventDefault();
    var d=new FormData(f),name=(d.get('first')+' '+d.get('last')).trim();
    var body=d.get('comment')+'\n\n- '+name+' ('+d.get('email')+')';
    location.href='mailto:'+f.getAttribute('data-mailto')+'?subject='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(body)});
})();
