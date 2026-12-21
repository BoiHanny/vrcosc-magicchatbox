(() => {
  const lines = [
    ['This next song is for you!', '¡La siguiente canción es para ti!', '次の曲はあなたのために！'],
    ['Meet me by the DJ booth!', '¡Nos vemos en la cabina del DJ!', 'DJブースのそばで会おう！'],
    ['One more dance before we go?', '¿Un baile más antes de irnos?', '帰る前にもう一曲踊ろうか？']
  ];
  document.querySelectorAll('[data-stream-preview]').forEach(root => {
    root.innerHTML = `<strong>Live captions for your stream</strong>
      <div class="stage-lights"><small>● LIVE &nbsp; / &nbsp; Neon Garden</small>
      <div class="subtitle-stack"><b></b><em></em></div></div>
      <div class="caption-options">
        <label>Translate<select><option>Off</option><option selected>Spanish</option><option>Japanese</option></select></label>
        <label>Effect<select><option>By word</option><option>Typewriter</option><option>Instant</option></select></label>
        <label>Theme<select><option>Broadcast</option><option selected>Neon</option><option>Paper</option></select></label>
      </div>
      <div class="mxtabs"><button type="button">Pause</button><button type="button">↻ Replay</button><button type="button">Next line →</button></div>
      <p>In MagicChatbox, turn on Translate and send captions to the floating window. Capture that window in OBS to show both languages.</p>`;
    const [language,effect,theme] = root.querySelectorAll('select');
    const [pause,replay,next] = root.querySelectorAll('button');
    const block=root.querySelector('.subtitle-stack');
    const tracks=[block.querySelector('b'), block.querySelector('em')];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let line=0, timer, cycle;
    let visible=false, auto=!reduced.matches;
    const pinned=new Set();
    function stop(){
      clearTimeout(timer);
      clearTimeout(cycle);
    }
    function advance(){
      line=(line+1)%lines.length;
      for(const select of [language,effect,theme]){
        if(!pinned.has(select))select.selectedIndex=select===language ? 1+(line%2) : (select.selectedIndex+1)%3;
      }
      play();
    }
    function play() {
      stop();
      pause.textContent=auto?'Pause':'Auto play';
      if(root.hidden||document.hidden||!visible)return;
      block.className='subtitle-stack sub-'+theme.selectedIndex;
      const translation=language.selectedIndex;
      const texts=[lines[line][0],translation ? lines[line][translation] : ''];
      tracks[1].lang=['en','es','ja'][translation];
      tracks[1].hidden=!translation;
      const mode=reduced.matches ? 2 : effect.selectedIndex;
      const units=texts.map((text,i)=>{
        if(mode===2) return [text];
        if(mode===1) return Array.from(text);
        if(i===1 && translation===2 && typeof Intl.Segmenter==='function')
          return Array.from(new Intl.Segmenter('ja',{granularity:'word'}).segment(text),part=>part.segment);
        return text.match(/\S+\s*/g) || [];
      });
      const length=Math.max(...units.map(u=>u.length));
      const interval=mode===1?52:230;
      const start=performance.now();
      function reveal(){
        const step=Math.min(length,1+Math.floor((performance.now()-start)/interval));
        tracks.forEach((track,i)=>track.textContent=units[i].slice(0,Math.ceil(step*units[i].length/length)).join(''));
        if(step<length) timer=setTimeout(reveal,Math.max(1,start+interval*step-performance.now()));
      }
      reveal();
      if(auto)cycle=setTimeout(advance,4200+(length-1)*interval);
    }
    pause.onclick=()=>{
      auto=!auto;
      if(auto)advance();
      else {
        clearTimeout(cycle);
        pause.textContent='Auto play';
      }
    };
    replay.onclick=play;
    next.onclick=()=>{line=(line+1)%lines.length;play();};
    for(const select of [language,effect,theme])select.onchange=()=>{pinned.add(select);play();};
    reduced.addEventListener('change',()=>{if(reduced.matches)auto=false;play()});
    root.addEventListener('preview-start',play);
    root.addEventListener('preview-stop',stop);
    document.addEventListener('visibilitychange',play);
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      play();
    }).observe(root);
  });
})();
