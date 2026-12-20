const projects = [
['Gravity drag strip','My EGR 101 final project paired two Hot Wheels lanes with servo gates, infrared timing and a web dashboard.','Knight Shift / 01','The original DC motors opened the gates too slowly for a clean start. I switched to individual servo gates and moved the controls onto an ESP32. Each lane could launch from the keyboard or the browser.','MicroPython coordinated the physical starting lights and their on-screen counterparts. The track timestamped beam breaks in microseconds. That is timer resolution. Measuring accuracy would require a separate calibration test.','The hardware was dismantled after the course. For V2 I would swap the same cars between lanes over repeated runs to check for lane bias.'],
['Infrared scanner','A rotating sensor to detect reflected infrared light at different angles.','Scanner proposal','My sensor switches when reflected light crosses a threshold. A sweep can highlight directions with a detection, but cannot tell me the distance in centimeters.','First test: hold a white card at a fixed distance, swap in a black one and repeat at several angles. Log detections across ten sweeps per target before designing the printed bracket.'],
['Desktop Companion','A small desk robot that can look around and blink using two servos.','Design brief','A shared linkage could turn both eyes together. A second servo could blink both lids. I’ll check the travel in Fusion and test the printed mechanism by hand before powering it.'],
['Camera tracking','A stationary phone, a colored target and a pair of robotic eyes.','Design brief','The Galaxy A14 stays on a stand while the Raspberry Pi locates a colored ball in a video stream. The ESP32 can then direct the eyes toward it.','First test: track the ball across a screen with a software crosshair. Measure the lag before adding motors.']
];
const el=s=>document.querySelector(s);
const ids=[1,2,4,5];
const pictures=['gate.jpg','infrared.webp','companion.webp','tracking.webp'];
const alts=['Starting lights and gates on the Hot Wheels track','Infrared module on a servo and a graduated orange base','A desktop robot with mechanical eyelids and a visible servo','Phone framing an orange ball beside a Raspberry Pi'];
projects.forEach(([title,summary],i)=>{
 const card=document.createElement('button');
 card.className='card';
 card.innerHTML='<img loading="lazy" src="'+pictures[i]+'" alt="'+alts[i]+'"><div><small>KW–00'+ids[i]+' / '+(i?'Planned · AI concept render':'Completed · Build photo')+'</small><h3>'+title+' ↗</h3><p>'+summary+'</p></div>';
 if(i)card.dataset.id=i;else card.onclick=()=>location.hash='build';
 el('#cards').append(card);
});
const dialog=el('dialog'),play=el('#play'),message=el('output');
function showProject(i, demo=false){
 const [title,summary,series,...notes]=projects[i];
 el('#meta').textContent=series;
 el('#story').innerHTML='<h2 id="projectTitle">'+title+'</h2>'+notes.map((note,n)=>'<p>'+note+'</p>'+(i===0&&n===1?'<figure><img width="1200" height="975" style="height:auto" src="dashboard.jpg" alt="Website dashboard showing a fake test run"><figcaption>Website dashboard showing a fake test run</figcaption></figure>':'')).join('');
 if(i)el('#projectTitle').insertAdjacentHTML('afterend','<figure><img style="height:auto;width:100%" src="'+pictures[i]+'" alt="'+alts[i]+'"><figcaption>Planned project · AI concept render</figcaption></figure>');
 dialog.setAttribute('aria-labelledby','projectTitle');
 if(i===0&&!demo)el('#story').insertAdjacentHTML('beforeend','<a class="cta" href="#build">See the full photo journal ↓</a>');el('#game').hidden=i!==0;dialog.showModal();dialog.scrollTop=0;
 el('#story').hidden=demo;if(demo){el('#meta').textContent='KW–001 / Reaction timer';dialog.setAttribute('aria-labelledby','timerTitle');play.focus()}
}
function route(){
 const match=location.hash.match(/^#kw-00([1-5])$/);
 if(match&&match[1]==='3'){history.replaceState(null,'','#projects');displayView('projects');return}
 if(match||location.hash==='#timer')showProject(match?ids.indexOf(Number(match[1])):0,!match);
 else {if(dialog.open)dialog.close(); displayView(location.hash.slice(1))}
}
document.querySelectorAll('[data-id]').forEach(button=>button.onclick=()=>location.hash='kw-00'+ids[Number(button.dataset.id)]);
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
 ['brackets.webp','Paired cardboard brackets hold the infrared components across each lane.'],
 ['lanes.jpg','The wired track sections. Labels identify which sensor goes to each lane.'],
 ['dashboard.jpg','Website dashboard showing a fake test run']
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
 el('.controls span').textContent=String(current+1).padStart(2,'0')+' / '+String(gallery.length).padStart(2,'0')
});
let active='intro';
const query=el('#query'),results=el('#results');
function displayView(id){
 active=['projects','build','iteration-zero','knight-shift','about'].includes(id)?id:id==='series'?'iteration-zero':'intro';
 document.body.dataset.view=active;
 document.querySelector('.home img').src=['intro','about'].includes(active)?'studio.svg':'KnightWorks.svg';
 document.querySelectorAll('main > *').forEach(n=>n.hidden=n.id!==active);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='KnightWorks — '+({intro:'Engineering portfolio',projects:'Projects',build:'Gravity drag strip',about:'About','iteration-zero':'Iteration Zero','knight-shift':'Knight Shift'})[active];
 window.scrollTo({top:0,behavior:'instant'})
}
const index=projects.map((p,i)=>[p[0],i?'kw-00'+ids[i]:'build',p.join(' ')+' KW-00'+ids[i]+(i?' planned':' Hot Wheels V1 race car completed EGR 101 Raspberry Pi 2 ESP32 speed trap')]);
index.push(['Iteration Zero · Design notebook','iteration-zero',el('#iteration-zero').textContent+' drawings Hot Wheels'],['Knight Shift · Workshop notes','knight-shift',el('#knight-shift').textContent+' wiring Hot Wheels'],['About KnightWorks','about',el('#about').textContent],['Reaction timer','timer','Hot Wheels test lights reflexes']);
function search(){
 const keys=query.value.trim().toLowerCase().split(/\s+/),found=index.filter(p=>keys.every(k=>p.join(' ').toLowerCase().includes(k)));
 results.hidden=!keys[0];el('#results small').textContent=found.length?found.length+' result'+(found.length===1?'':'s'):'No matches. Try “servo” or “camera”.';
 el('#results div').innerHTML=found.map(([title,id])=>'<a href="#'+id+'">'+title+' <b>↗</b></a>').join('')
}
query.oninput=search;
query.form.onsubmit=e=>{e.preventDefault();if(!query.value.trim()){location.hash='projects';return}search();results.scrollIntoView({block:'center'});el('#results a')?.focus({preventScroll:true})};
displayView(location.hash.slice(1));route();
