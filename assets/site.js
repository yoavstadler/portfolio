/* Classic portfolio: menu, one-click trailers, click-to-load players, picture lightbox, document viewer, message form */
(function(){
  /* can this browser draw 3D (WebGL with the graphics card)? Sketchfab shows an error when it can't */
  function glOK(){try{var c=document.createElement('canvas'),o={failIfMajorPerformanceCaveat:true};return !!(window.WebGLRenderingContext&&(c.getContext('webgl2',o)||c.getContext('webgl',o)))}catch(e){return false}}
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
    if(b&&/sketchfab/.test(b.getAttribute('data-src'))&&!glOK()){   /* this browser can't run the 3D viewer (WebGL off or blocked): say so and link to Sketchfab instead of showing its error */
      var uid=(b.getAttribute('data-src').match(/models\/(\w+)/)||[])[1],nb=document.createElement('div');nb.className='lazy nogl';nb.style.backgroundImage=b.style.backgroundImage;
      nb.innerHTML='<span>3D viewing is turned off in this browser.<a href="https://sketchfab.com/3d-models/'+uid+'" target="_blank" rel="noopener">Open the model on Sketchfab &rarr;</a></span>';b.replaceWith(nb);return}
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
