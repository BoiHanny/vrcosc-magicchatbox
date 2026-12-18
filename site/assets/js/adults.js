(function(){
  var root=document.documentElement,g=document.getElementById('gate');
  if(!g)return;
  var yes=g.querySelector('[data-yes]'),no=g.querySelector('[data-no]');
  var bg=[].slice.call(document.querySelectorAll('.skip,.site-header,main,.site-footer'));
  function lock(on){
    bg.forEach(function(e){
      if(on){e.setAttribute('inert','');e.setAttribute('aria-hidden','true')}
      else{e.removeAttribute('inert');e.removeAttribute('aria-hidden')}
    });
  }
  if(root.classList.contains('gated')){lock(true);yes.focus()}
  yes.addEventListener('click',function(){
    try{sessionStorage.setItem('mcb-18','1')}catch(e){}
    root.classList.remove('gated');
    lock(false);
    var h=document.getElementById('top-h');if(h)h.focus({preventScroll:true});
    window.scrollTo(0,0);
  });
  no.addEventListener('click',function(){
    if(document.referrer&&history.length>1)history.back();else location.href='index.html';
  });
  g.addEventListener('keydown',function(e){
    if(e.key!=='Tab')return;
    var first=yes,last=no;
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  document.addEventListener('focusin',function(e){
    if(root.classList.contains('gated')&&!g.contains(e.target))yes.focus();
  });
})();
