(() => {
  const root = document.querySelector('.showcase');
  if (!root) return;
  const choices = root.querySelector('.show-choices');
  const chat = root.querySelector('[data-mx]');
  const demo = root.querySelector('.show-demo');
  const footer = root.querySelector('.show-bottom');
  const more = footer.querySelector('a');
  const examples = [
    ['chatbox','Chatbox','M3 4h18v13H9l-5 4v-4H3z M7 9h10M7 12h6'],
    ['avatar','Avatar','M3 13 2 3l8 4h4l8-4-1 10Q20 21 12 21T3 13 M8 12v2m8-2v2'],
    ['heart','Heart rate','M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5z'],
    ['voice','Voice & AI','M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0m-7 7v4'],
    ['streaming','Streaming','M3 5h18v14H3z M10 9l5 3-5 3z'],
    ['hardware','Hardware','M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'],
    ['orb','Orb','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M7 17l7-7m0-4v3m2 1h3']
  ];
  const svg = (view,body) => '<svg aria-hidden="true" viewBox="'+view+'">'+body+'</svg>';
  const waveform = (count,level) => '<div class="wave" aria-hidden="true">'+Array.from({length:count},(_,i) =>
    '<i style="height:'+ (10+level*(1+Math.sin(i*.49))*(2+Math.cos(i*2.7)))+'%"></i>').join('')+'</div>';
  function avatar(i) {
    const ears = i===1 ? 'M34 70 3 43Q1 32 61 46M126 70l31-27q2-11-58 3' : 'M29 70 19 10Q21 0 62 37M131 70l10-60q-2-10-43 27';
    const eyes = 'M55 68v11m50-11v11';
    return svg('0 0 160 128','<g stroke="currentColor" stroke-width="3" fill="#341e31"><path d="'+ears+'"/><path d="M22 76Q22 30 80 30T138 76Q138 116 80 116T22 76Z"/></g><path d="'+eyes+' M66 87q7 11 14 0 7 11 14 0" stroke="white" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M80 38l4 9 9 3-9 3-4 9-4-9-9-3 9-3z" fill="currentColor"/>');
  }
  function heart(i) {
    const bpm=[99,139,177][i];
    const peak = 'l10 0 6 -6 5 6 5 0 5 10 5 -33 6 44 5 -21 8 0 6 -5 7 5 12 0 ';
    return '<div class="pulse-number"><span style="animation-duration:'+60/bpm+'s">♥</span> '+bpm+' <small>bpm</small></div>'+
      svg('0 0 320 60','<path d="M0 30 '+peak.repeat(4+i)+'" transform="scale('+4/(4+i)+' 1)" stroke="currentColor" stroke-width="2.4" fill="none"/>')+
      '<strong>'+['Warm-up','Cardio','Peak'][i]+'</strong>';
  }
  function voice(i) {
    return waveform(38,14)+'<span>“Meet me by the DJ booth!”</span><strong lang="'+['en','ja','es'][i]+'">'+['Meet me by the DJ booth!','DJブースのそばで会おう！','¡Nos vemos en la cabina del DJ!'][i]+'</strong>';
  }
  function stats(i) {
    const sets = [
      [['CPU',cpu,'%'],['GPU',84,'%'],['RAM',58,'%']],
      [['CPU',Math.round(34+cpu*.52),'°C'],['GPU',73,'°C'],['VRAM',71,'%']],
      [['Headset',87,'%'],['Left hand',42,'%'],['Right hand',18,'%']]
    ];
    return sets[i].map(([key,v,unit])=>'<div class="sample-stat">'+key+'<i><b style="width:'+v+'%;background:'+((i===2?v<25:v>80)?'#ffc16a':'#59e3c4')+'"></b></i>'+v+unit+'</div>').join('');
  }
  let boops=0, glow=58, ears=false;
  const guide='https://github.com/BoiHanny/vrcosc-magicchatbox/wiki/';
  function avatarDemo(stage,i){
    const titles=['Parameter trigger','Live Link','Avatar switch'];
    const copy=[
      'A parameter is a value on your avatar. Avatar Link reads when its nose contact switches on. A Reaction uses that change as a trigger to count one boop.',
      'A Live Link keeps one value following another. Move the mic level to see the glow parameter follow your voice.',
      'Allow Avatar Link to change parameters, then pick a switch your avatar supports. Here the switch lowers the ears.'
    ];
    stage.innerHTML='<div class="face">'+avatar(0)+'</div><div class="driver"></div>';
    const face=stage.querySelector('.face'), driver=stage.querySelector('.driver');
    driver.innerHTML=(i===1?'<label>Mic level<input type="range" min="0" max="100" value="'+glow+'"></label>':'<button type="button">'+(i?'Toggle ears':'Boop nose')+'</button>')+'<output></output>';
    const input=driver.firstElementChild, output=driver.querySelector('output');
    const render=()=>{
      if(i===1){
        face.style.color='hsl(315 95% '+(25+glow*.52)+'%)';
        face.style.filter='drop-shadow(0 0 '+glow*.22+'px hsl(315 100% 65% / '+glow/100+'))';
        output.textContent=glow+'% → Glow '+(glow/100).toFixed(2);
      }else if(i===0){
        output.textContent='Nose touches → '+boops+' boop'+(boops===1?'':'s');
      }else{
        face.innerHTML=avatar(ears?1:0);
        output.textContent='Ears down → '+(ears?'On':'Off');
      }
    };
    if(i===1)input.querySelector('input').oninput=e=>{glow=Number(e.target.value);render()};
    else input.onclick=()=>{
      if(i===0){boops++;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)face.animate([{transform:'scale(1)'},{transform:'scale(.86)'},{transform:'scale(1)'}],{duration:280})}
      else ears=!ears;
      render();
    };
    render();
    return copy[i]+' <a href="'+guide+['Reactions','Live-Links','Avatar-Link'][i]+'-Guide">'+titles[i]+' guide ↗</a>';
  }
  const enabled=[true,true,false];
  function heartDemo(stage,i){
    const bpm=[99,139,177][i];
    stage.innerHTML='<div class="pulse-card">'+heart(i)+'</div><div class="destinations"></div>';
    const row=stage.querySelector('.destinations');
    ['Orb','Avatar','Chatbox'].forEach((name,j)=>{
      const button=document.createElement('button');
      button.type='button';
      function update(){
        button.setAttribute('aria-pressed',String(enabled[j]));
        button.innerHTML=name+'<b>'+(enabled[j]?[bpm+' bpm','♥ Beat','♥ '+bpm][j]:'Off')+'</b>';
        if(j===1&&enabled[j])button.querySelector('b').style.animationDuration=60/bpm+'s';
      }
      button.onclick=()=>{enabled[j]=!enabled[j];update()};
      update();row.appendChild(button);
    });
    return 'Connect a sensor through Pulsoid. Tap each destination to keep your pulse on the Orb, drive a heartbeat on a compatible avatar or share your BPM in chat.';
  }
  let cpu=46;
  function statsDemo(stage,i){
    stage.innerHTML=`<div class="vista wrist-vista">
      <div class="float-panel stats-panel"><div class="mini-title">System Stats <small>Wrist Orb</small></div>
        <div class="readings"></div>
      </div>
      <div class="watch-disc" aria-hidden="true"></div>
    </div>
    <div class="cpu-test">
      <div class="halo-cat">${avatar(0)}</div>
      <div><label>CPU load <output></output><input type="range" min="0" max="100" value="${cpu}" aria-label="CPU load"></label>
      <small></small></div>
    </div>`;
    const control=stage.querySelector('input');
    const panel=stage.querySelector('.readings');
    function update(){
      cpu=Number(control.value);
      stage.style.setProperty('--glow',cpu/100);
      control.setAttribute('aria-valuetext',cpu+' percent');
      stage.querySelector('output').textContent=cpu+'%';
      stage.querySelector('.cpu-test small').textContent=cpu>=80?'Reaction fired · Halo turned gold':'Raise CPU load to 80% to turn the halo gold.';
      stage.classList.toggle('over-limit',cpu>=80);
      panel.innerHTML=stats(i);
    }
    control.oninput=update;
    update();
    return 'Turn on System Stats → Orb to check readings on your wrist. In Reactions, use CPU load reaching 80% to switch on a golden halo above your avatar. Add a second rule to switch it off below 80%. Your avatar needs a matching parameter and permission to change it.';
  }
  let wrist=true, open=true, playing=true, track=0, sound=false, away=false, listening=false;
  function orbDemo(stage,i){
    stage.innerHTML=`<div class="mode-pick"><button type="button">Desktop</button><button type="button">SteamVR wrist</button></div>
      <div class="vista">
        <div class="float-panel orb-tools">
          <div class="mini-title">MagicChatbox <small></small></div>
          <div class="track-info"><div class="album" aria-hidden="true"></div><div><strong></strong><small></small></div></div>
          <div class="transport"></div>
        </div>
        <button class="watch-disc" type="button"></button>
        <div class="taskline" aria-hidden="true"><i></i><i></i><i></i>9:41 PM</div>
      </div><span class="gesture-hint"></span>`;
    const q=s=>stage.querySelector(s);
    const [desktop,watch]=stage.querySelectorAll('.mode-pick button');
    const box=q('.vista'),panel=q('.orb-tools'),toggle=q('.watch-disc');
    function draw(){
      desktop.setAttribute('aria-pressed',String(!wrist));
      watch.setAttribute('aria-pressed',String(wrist));
      box.classList.toggle('wrist-vista',wrist);
      toggle.setAttribute('aria-label',open?'Close Orb':'Open Orb');
      toggle.setAttribute('aria-expanded',String(open));
      panel.hidden=!open;
      q('.gesture-hint').textContent=wrist?(open?'Tap the logo to fold the panel. In VR, grip the six dots to move it.':'Turn your wrist towards you. Point and press, or look at the logo with eye tracking.'):'The bubble floats above the taskbar. Click it to '+(open?'close':'open')+' the Orb.';
      const names=['Media','Soundboard','Avatar','Status','Voice'];
      q('.mini-title small').textContent=names[i];
      q('.track-info strong').textContent=[['Midnight Bloom','Afterglow'][track],'Chime','Ears down','Back after this track','Live captions'][i];
      q('.track-info small').textContent=[(playing?'Playing':'Paused')+' · '+['Luna Bay','MagicChatbox'][track],sound?'Playing':'Starred clip',ears?'On':'Off',away?'Away':'Available',listening?'Listening…':'Ready'][i];
      q('.album').dataset.art=i===0?'track'+track:'icon';
      q('.album').textContent=['','♫','✧','☾','≋'][i];
      const action=[playing?'Pause':'Play',sound?'Stop clip':'Play clip',ears?'Raise ears':'Lower ears',away?'Return':'Set away',listening?'Stop listening':'Start listening'][i];
      q('.primary-action').textContent=action;
    }
    const controls=q('.transport');
    controls.innerHTML=(i===0?'<button type="button" aria-label="Previous song">‹</button>':'')+'<button class="primary-action" type="button"></button>'+(i===0?'<button type="button" aria-label="Next song">›</button>':'');
    controls.onclick=e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(!button.classList.contains('primary-action')){track=1-track;playing=true}
      else if(i===0)playing=!playing;
      else if(i===1)sound=!sound;
      else if(i===2)ears=!ears;
      else if(i===3)away=!away;
      else listening=!listening;
      draw();
    };
    desktop.onclick=()=>{wrist=false;draw()};watch.onclick=()=>{wrist=true;draw()};toggle.onclick=()=>{open=!open;draw()};draw();
    return 'Minimize MagicChatbox to a floating bubble or use the Orb on your SteamVR wrist. Control music, play starred clips, change avatar switches and dictate without leaving your game.';
  }
  const scenes = {
    avatar:['How your avatar connects',['Trigger','Live Link','Switch'],avatarDemo],
    heart:['Where does your heartbeat go?',['Warm-up','Dance','Finale'],heartDemo],
    voice:['Choose a caption language',['English','Japanese','Spanish'],voice],

    hardware:['System Stats on your wrist',['PC load','Heat & VRAM','VR battery'],statsDemo],
    orb:['MagicChatbox within reach',['Music','Soundboard','Parameters','Status','Voice'],orbDemo]
  };
  const last = {heart:1,voice:2};
  const stream=root.querySelector('[data-stream-preview]');
  function show(index) {
    const [key,name] = examples[index];
    Array.from(choices.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
    chat.hidden = index!==0;
    demo.hidden = index===0 || key==='streaming';
    stream.hidden=key!=='streaming';
    stream.dispatchEvent(new Event(stream.hidden?'preview-stop':'preview-start'));
    more.href = 'features.html#'+key;
    more.textContent = 'Explore '+name+' ↗';
    if (!index || !stream.hidden) return;
    const [hint,actions,paint] = scenes[key];
    demo.dataset.scene = key;
    demo.innerHTML = '<strong>'+hint+'</strong><div class="scene" role="status" aria-atomic="true"></div><div class="mxtabs" role="group"></div><p class="scene-note"></p>';
    const stage = demo.querySelector('.scene');
    const tabs = demo.querySelector('.mxtabs');
    tabs.setAttribute('aria-label',hint);
    function choose(i) {
      last[key]=i;
      Array.from(tabs.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
      const note=demo.querySelector('.scene-note');
      if(['avatar','heart','orb','hardware'].includes(key)){
        stage.removeAttribute('role');
        stage.innerHTML='';
        if(key==='orb')open=true;
        note.innerHTML=paint(stage,i);
      }else{
        stage.innerHTML = paint(i);
        note.hidden=true;
      }
    }
    actions.forEach((action,i)=>{
      const button = document.createElement('button');
      button.type='button';
      button.textContent=action;
      button.onclick=()=>choose(i);
      tabs.appendChild(button);
    });
    choose(last[key] || 0);
  }
  examples.forEach(([,name,path],i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.innerHTML=svg('0 0 24 24','<path d="'+path+'"/>')+name;
    button.onclick=()=>show(i);
    choices.appendChild(button);
  });
  footer.hidden=false;
  let start=Math.floor(Math.random()*examples.length);
  try {
    const previous=sessionStorage.getItem('last-example');
    if (previous===String(start)) start=(start+1+Math.floor(Math.random()*(examples.length-1)))%examples.length;
    sessionStorage.setItem('last-example',String(start));
  } catch {}
  show(start);
})();
