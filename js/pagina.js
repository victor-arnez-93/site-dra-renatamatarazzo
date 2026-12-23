(function(){
  var d=document,raiz=d.documentElement,calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function t(s,f){Array.prototype.forEach.call(d.querySelectorAll(s),f)}
  // entrada dos blocos
  var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
  t('.rv',function(e){io.observe(e)});
  function rola(){raiz.classList.toggle('rolou',scrollY>500)}addEventListener('scroll',rola,{passive:true});rola();
  // menu no celular
  var topo=d.querySelector('.topo'),m=d.querySelector('.menu');
  if(m){m.onclick=function(){m.setAttribute('aria-expanded',topo.classList.toggle('ab'))};t('.topo nav a',function(a){a.addEventListener('click',function(){topo.classList.remove('ab');m.setAttribute('aria-expanded',false)})})}
  // luz que segue o mouse na abertura
  var h=d.querySelector('.hero'),halo=d.querySelector('.halo');
  if(h&&halo&&matchMedia('(hover:hover)').matches){h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();halo.style.opacity=1;halo.style.transform='translate('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px)'});h.addEventListener('pointerleave',function(){halo.style.opacity=0})}
  // antes e depois: dentro da luz aparece o depois
  t('.palco',function(p){
    var cena=p.closest('.casos'),raio=.27,mexeu=false,vis=false,t0=0;
    function mede(){var w=p.clientWidth,a=p.clientHeight;p.style.setProperty('--r',(raio*w)+'px');p.style.setProperty('--rw',(raio*100)+'%')}
    mede();addEventListener('resize',mede);
    function por(x,y){p.style.setProperty('--x',Math.max(0,Math.min(100,x))+'%');p.style.setProperty('--y',Math.max(0,Math.min(100,y))+'%')}
    function modo(v){p.classList.add('solto');p.classList.toggle('tudo',v=='depois');p.classList.toggle('nada',v=='antes');Array.prototype.forEach.call(cena.querySelectorAll('.leg button'),function(b){b.setAttribute('aria-pressed',b.dataset.v==v)})}
    function leva(e){mexeu=true;if(p.classList.contains('tudo')||p.classList.contains('nada'))modo('luz');p.classList.remove('solto');var r=p.getBoundingClientRect();por((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)}
    p.addEventListener('pointermove',leva);p.addEventListener('pointerdown',leva);
    Array.prototype.forEach.call(cena.querySelectorAll('.leg button'),function(b){b.onclick=function(){mexeu=b.dataset.v!='luz';modo(b.dataset.v)}});
    new IntersectionObserver(function(l){vis=l[0].isIntersecting}).observe(p);
    (function passo(ts){if(vis&&!mexeu&&!calmo){t0+=16;p.classList.remove('solto');por(56+17*Math.sin(t0/1500),54+16*Math.sin(t0/2300+1))}requestAnimationFrame(passo)})(0);
    var abas=cena.querySelectorAll('.abas button'),im=p.querySelectorAll('img');
    Array.prototype.forEach.call(abas,function(b){b.onclick=function(){
      Array.prototype.forEach.call(abas,function(o){o.setAttribute('aria-selected',o==b)});
      var c=b.dataset.caso;im[0].src=im[0].src.replace(/[a-z]+-antes/,c+'-antes');im[1].src=im[1].src.replace(/[a-z]+-depois/,c+'-depois');mexeu=false;modo('luz')}});
  });
  // mapa do rosto
  var rosto=d.querySelector('.rosto');
  if(rosto){var fala=d.querySelector('.fala'),lk=d.querySelector('.fala-link');t('.pontos button',function(b){b.onclick=function(){
    t('.pontos button',function(o){o.setAttribute('aria-pressed',o==b)});rosto.style.setProperty('--mx',b.dataset.x+'%');rosto.style.setProperty('--my',b.dataset.y+'%');
    fala.querySelector('h3').textContent=b.textContent;fala.querySelector('p').textContent=b.dataset.t;
    lk.href=lk.href.split('?')[0]+'?text='+encodeURIComponent('Olá! Vim pelo site da Dra. Renata Matarazzo. Quero conversar sobre '+b.textContent.toLowerCase()+' e agendar uma avaliação.')}})}
  // videos: mudos e sozinhos quando aparecem; o botao liga o som
  var vs=d.querySelectorAll('.vid');
  Array.prototype.forEach.call(vs,function(c){var v=c.querySelector('video'),b=c.querySelector('button'),r=b.querySelector('span');v.muted=true;
    function toca(){var q=v.play();if(q&&q.catch)q.catch(function(){})}
    new IntersectionObserver(function(l){if(l[0].intersectionRatio>=.35){if(v.preload!='auto')v.preload='auto';toca()}else{v.pause();if(!v.muted){v.muted=true;r.textContent='Ouvir'}}},{threshold:[0,.35,.7]}).observe(c);
    b.onclick=function(){if(v.muted){Array.prototype.forEach.call(vs,function(o){if(o!=c){o.querySelector('video').muted=true;o.querySelector('button span').textContent='Ouvir'}});v.currentTime=0;v.muted=false;r.textContent='Silenciar'}else{v.muted=true;r.textContent='Ouvir'}toca()}});
})();
