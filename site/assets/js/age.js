(function(){
  var K='mcb-18',d=document,root=d.documentElement;
  function known(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}
  function swap(){
    [].slice.call(d.querySelectorAll('[data-adult-swap]')).forEach(function(el){
      var t=el.querySelector(':scope > template');
      el.removeAttribute('data-adult-swap');
      if(!t)return;
      el.innerHTML=t.innerHTML;
    });
  }
  function unlock(region){
    try{localStorage.setItem(K,'1')}catch(e){}
    swap();
    if(region&&!root.classList.contains('rm')){region.classList.add('reveal-in');setTimeout(function(){region.classList.remove('reveal-in')},900)}
    root.classList.add('adult-on');
    var live=d.getElementById('live');if(live)live.textContent='Adult integration shown.';
    var f=region&&region.querySelector('[data-adult-focus]');if(f)f.focus({preventScroll:true});
  }
  [].slice.call(d.querySelectorAll('[data-adult-js]')).forEach(function(e){e.hidden=false});
  if(known()){swap();root.classList.add('adult-on');return}
  d.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-adult-show],[data-adult-yes],[data-adult-no]');
    if(!b)return;
    var region=b.closest('[data-adult-swap]');
    var ask=region&&region.querySelector('.adult-ask');
    if(b.hasAttribute('data-adult-show')){
      if(!ask)return;
      ask.hidden=false;b.setAttribute('aria-expanded','true');
      var y=ask.querySelector('[data-adult-yes]');if(y)y.focus({preventScroll:true});
    }else if(b.hasAttribute('data-adult-yes')){
      unlock(region);
    }else{
      var s=region.querySelector('[data-adult-show]');
      if(ask)ask.hidden=true;
      if(s){s.setAttribute('aria-expanded','false');s.focus({preventScroll:true})}
    }
  });
  d.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    var ask=d.activeElement&&d.activeElement.closest&&d.activeElement.closest('.adult-ask');
    if(ask&&!ask.hidden){var r=ask.closest('[data-adult-swap]'),n=r&&r.querySelector('[data-adult-no]');if(n)n.click()}
  });
})();
