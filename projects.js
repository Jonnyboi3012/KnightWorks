const projects = [
['Gravity drag strip','Servo gates, infrared timing and a Wi-Fi dashboard. Try the start lights.','Knight Shift / 01','The original DC motors opened the gates too slowly for a clean start. I switched to individual servo gates and moved the controls onto an ESP32. Each lane could launch from the keyboard or the browser.','MicroPython coordinated the physical starting lights and their on-screen counterparts. The track timestamped beam breaks in microseconds. That is timer resolution. Measuring accuracy would require a separate calibration test.','The hardware was dismantled after the course. For V2 I would swap the same cars between lanes over repeated runs to check for lane bias.'],
['Infrared scanner','One servo, one sensor and a map of nearby obstacles.','Iteration Zero / 01','My sensor switches when reflected light crosses a threshold. A sweep can highlight directions with a detection, but cannot tell me the distance in centimeters.','First test: hold a white card at a fixed distance, swap in a black one and repeat at several angles. Log detections across ten sweeps per target before designing the printed bracket.'],
['Engine telemetry','A slow toy engine becomes a test bench for an optical tachometer.','Test plan','One reflective marker per pulley revolution gives RPM = 60 ÷ seconds between pulses. At 30 RPM, that means two seconds between readings.','I’ll keep the original motor and compare the sensor with a timed video of ten turns. Pulley RPM and crankshaft RPM may differ.'],
['Animatronic eyes','Two small servos for gaze and blinking.','Design brief','A shared linkage could turn both eyes together. A second servo could blink both lids. I’ll check the travel in Fusion and test the printed mechanism by hand before powering it.'],
['Camera tracking','A stationary phone, a colored target and a pair of robotic eyes.','Design brief','The Galaxy A14 stays on a stand while the Raspberry Pi locates a colored ball in a video stream. The ESP32 can then direct the eyes toward it.','First test: track the ball across a screen with a software crosshair. Measure the lag before adding motors.']
];
const art=[
'<g transform="rotate(24 180 110)"><path stroke="#f65c23" stroke-width="64" d="M120 -70V300M210 -70V300"/><path stroke="#ffc194" stroke-width="2" d="M94 -70V300M146 -70V300M184 -70V300M236 -70V300"/><rect x="102" y="32" width="36" height="78" rx="12" fill="#c5e4e9"/><rect x="192" y="90" width="36" height="78" rx="12" fill="#ffe484"/><path stroke="#121b23" stroke-width="14" d="M106 56h28m62 58h28M106 88h28m62 58h28"/></g>',
'',
'<path d="M61 173A119 119 0 0 1 299 173" fill="none" stroke="#ccc" stroke-width="23" stroke-dasharray="3 9"/><path d="M180 173L118 93" stroke="#ff6430" stroke-width="7"/><circle cx="180" cy="173" r="13"/><text x="189" y="126" fill="white" font-family="monospace">RPM</text>',
'<g fill="#eee"><circle cx="115" cy="110" r="60"/><circle cx="245" cy="110" r="60"/></g><circle cx="130" cy="110" r="30"/><circle cx="260" cy="110" r="30"/><g fill="#121212"><circle cx="130" cy="110" r="18"/><circle cx="260" cy="110" r="18"/></g>',
'<path d="M90 79V37H132M228 37H270V79M90 141V183H132M228 183H270V141" fill="none" stroke="white" stroke-width="4"/><circle cx="180" cy="110" r="39"/><path stroke="#aaa" d="M180 20v180M50 110h260"/>'
];
const el=s=>document.querySelector(s);
projects.forEach(([title,summary],i)=>{
 const card=document.createElement('button');
 card.className='card';
 card.innerHTML=(i===0?'<img src="gate.jpg" alt="Physical starting lights and servo gates">':i===1?'<img src="scanner.svg" alt="">':'<div class="art"><svg aria-hidden="true" viewBox="0 0 360 220">'+art[i]+'</svg></div>')+
 '<div><small>KW–00'+(i+1)+' / '+(i?'Planned':'Completed')+'</small><h3>'+title+' ↗</h3><p>'+summary+'</p></div>';
 card.dataset.id=i;el('#cards').append(card);
});
const dialog=el('dialog'),play=el('#play'),message=el('output');
function showProject(i, demo=false){
 const [title,summary,series,...notes]=projects[i];
 el('#meta').textContent=series;
 el('#story').innerHTML='<h2 id="projectTitle">'+title+'</h2>'+notes.map((note,n)=>'<p>'+note+'</p>'+(i===0&&n===1?'<figure><img width="1200" height="975" style="height:auto" src="dashboard.jpg" alt="The race dashboard shows a winning margin of 0.042 seconds"><figcaption>Original Wi-Fi dashboard. This race was decided by 42 milliseconds.</figcaption></figure>':'')).join('');
 dialog.setAttribute('aria-labelledby','projectTitle');
 if(i===0&&!demo)el('#story').insertAdjacentHTML('beforeend','<a class="cta" href="#build">See the full photo journal ↓</a>');el('#game').hidden=i!==0;dialog.showModal();dialog.scrollTop=0;
 el('#story').hidden=demo;if(demo){el('#meta').textContent='KW–001 / Reaction timer';dialog.setAttribute('aria-labelledby','timerTitle');play.focus()}
}
function route(){
 const match=location.hash.match(/^#kw-00([1-5])$/);
 if(match||location.hash==='#timer')showProject(match?Number(match[1])-1:0,!match);
 else {if(dialog.open)dialog.close(); displayView(location.hash.slice(1))}
}
document.querySelectorAll('[data-id]').forEach(button=>button.onclick=()=>location.hash='kw-00'+(Number(button.dataset.id)+1));
el('#try').onclick=()=>location.hash='timer';
window.addEventListener('hashchange',route);
el('#close').onclick=()=>dialog.close();
let phase='idle',timer,green;
function reset(text){
 clearTimeout(timer);phase='idle';play.textContent='Start countdown';message.textContent=text;
 document.querySelectorAll('#bulbs span').forEach(b=>b.className='');
}
function step(i){
 el('#bulbs').children[i].className=i===3?'green':'on';
 if(i===3){phase='go';green=performance.now();message.textContent='GO!'}
 else timer=setTimeout(()=>step(i+1),i===2?400+Math.random()*1200:480);
}
play.onclick=()=>{
 if(phase==='idle'){phase='wait';play.textContent='Launch!';message.textContent='Wait for green';step(0)}
 else reset(phase==='go'?Math.round(performance.now()-green)+' ms reaction time':'False start! Try again.');
};
dialog.onclose=()=>{reset('');if(/^#(kw-|timer)/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+(active==='intro'?'':'#'+active))};



const gallery=[
 ['track.webp','The assembled track. Each lane drops from the desk and flattens out across the floor.'],
 ['gate.jpg','The start line. Independent servo gates hold the cars while the lights count down.'],
 ['controller.webp','The electronics fit underneath the starting lights.'],
 ['servo.webp','A view from underneath shows the blue horn that moves the gate.'],
 ['brackets.webp','Paired cardboard brackets hold the infrared components across each lane.'],
 ['lanes.jpg','The wired track sections. Labels identify which sensor goes to each lane.'],
 ['dashboard.jpg','The browser scoreboard recorded a winning margin of 0.042 seconds.']
];
const viewer=document.createElement('dialog');
viewer.id='viewer';viewer.setAttribute('aria-label','Project photo');
viewer.innerHTML='<div class="line"><small>KW–001 / Build journal</small><button aria-label="Close photo">×</button></div><img alt=""><p></p>';
document.body.append(viewer);
viewer.querySelector('button').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
document.querySelectorAll('.zoom,.photo-open').forEach(btn=>btn.onclick=()=>{
 const img=btn.querySelector('img'),full=viewer.querySelector('img');
 full.src=img.src;full.alt=img.alt;
 viewer.querySelector('p').textContent=btn.nextElementSibling.textContent;
 viewer.showModal()
});
let current=0;
document.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>{
 current=(current+(i?1:-1)+gallery.length)%gallery.length;
 const [src,caption]=gallery[current];
 el('.gallery img').src=src;el('.gallery img').alt=caption;
 el('.gallery figcaption').textContent=caption;
 el('.controls span').textContent=String(current+1).padStart(2,'0')+' / 07'
});
let active='intro';
const query=el('#query'),results=el('#results');
function displayView(id){
 active=['projects','build','iteration-zero','knight-shift','about'].includes(id)?id:id==='series'?'iteration-zero':'intro';
 document.querySelectorAll('main > *').forEach(n=>n.hidden=n.id!==active);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='KnightWorks — '+({intro:'Engineering portfolio',projects:'Projects',build:'Gravity drag strip',about:'About','iteration-zero':'Iteration Zero','knight-shift':'Knight Shift'})[active];
 window.scrollTo({top:0,behavior:'instant'})
}
const index=projects.map((p,i)=>[p[0],i?'kw-00'+(i+1):'build',p.join(' ')+' KW-00'+(i+1)+(i?' planned':' Hot Wheels V1 race car completed')]);
index.push(['Iteration Zero · Design notebook','iteration-zero',el('#iteration-zero').textContent+' drawings Hot Wheels'],['Knight Shift · Workshop notes','knight-shift',el('#knight-shift').textContent+' wiring Hot Wheels'],['About KnightWorks','about',el('#about').textContent],['Reaction timer','timer','Hot Wheels test lights reflexes']);
function search(){
 const keys=query.value.trim().toLowerCase().split(/\s+/),found=index.filter(p=>keys.every(k=>p.join(' ').toLowerCase().includes(k)));
 results.hidden=!keys[0];el('#results small').textContent=found.length?found.length+' result'+(found.length===1?'':'s'):'No matches. Try “servo” or “camera”.';
 el('#results div').innerHTML=found.map(([title,id])=>'<a href="#'+id+'">'+title+' <b>↗</b></a>').join('')
}
query.oninput=search;
query.form.onsubmit=e=>{e.preventDefault();if(!query.value.trim()){location.hash='projects';return}search();results.scrollIntoView({block:'center'});el('#results a')?.focus({preventScroll:true})};
displayView(location.hash.slice(1));route();
