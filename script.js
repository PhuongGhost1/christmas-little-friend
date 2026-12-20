(() => {
'use strict';
const scenes=[...document.querySelectorAll('.scene')], progress=document.querySelector('#progress'), main=document.querySelector('#experience'), player=document.querySelector('#piano'), music=document.querySelector('#music'), musicLabel=document.querySelector('#music-label'), prev=document.querySelector('#prev'), next=document.querySelector('#next'), count=document.querySelector('#page-count'), rotate=document.querySelector('#rotate');
const portrait=matchMedia('(orientation: portrait)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let index=0, timer=0, wantsMusic=false;
const timings={1:6500,2:10000,4:11000};
const dots=scenes.map((_,i)=>{const b=document.createElement('button');b.className='dot';b.type='button';b.setAttribute('aria-label', 'Cảnh '+(i+1));b.addEventListener('click',()=>{if(i===0){show(0)}else if(index===0){start(i)}else{show(i)}});progress.append(b);return b});
function clear(){clearTimeout(timer);timer=0}
function schedule(){clear();if(timings[index]&&!portrait.matches&&!document.hidden&&!reduced.matches)timer=setTimeout(()=>show(index+1),timings[index]);}
function show(i){index=Math.max(0,Math.min(i,scenes.length-1));document.body.dataset.scene=index;main.dataset.stage=index;
scenes.forEach((s,j)=>{s.classList.toggle('active',j===index);s.inert=j!==index;s.setAttribute('aria-hidden',String(j!==index))});
dots.forEach((d,j)=>{d.classList.toggle('current',j===index);d.classList.toggle('done',j<index);d.setAttribute('aria-current',j===index?'step':'false')});
prev.disabled=index===0;next.disabled=index===scenes.length-1;count.textContent=String(index+1).padStart(2,'0')+' / 06';if(index===3)document.querySelector('.letter-body').scrollTop=0;schedule();}
function updateMusic(){const playing=!player.paused;musicLabel.textContent=playing?'Tắt nhạc':'Bật nhạc';music.setAttribute('aria-pressed',String(playing));music.setAttribute('aria-label',playing?'Tắt nhạc nền':'Bật nhạc nền');}
async function playMusic(){if(!wantsMusic||portrait.matches||document.hidden)return;try{await player.play()}catch{wantsMusic=false}updateMusic()}
function start(i=1){wantsMusic=true;player.volume=.55;playMusic();show(i)}
music.addEventListener('click',()=>{wantsMusic=player.paused;if(wantsMusic)playMusic();else{player.pause();updateMusic()}});
player.addEventListener('play',updateMusic);player.addEventListener('pause',updateMusic);
document.querySelector('#start').addEventListener('click',()=>start());document.querySelector('#replay').addEventListener('click',()=>{player.currentTime=0;show(0)});
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(index+1)));
prev.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>index===0?start():show(index+1));
function syncOrientation(){main.inert=portrait.matches;rotate.setAttribute('aria-hidden',String(!portrait.matches));if(portrait.matches){clear();player.pause()}else{schedule();playMusic()}}
portrait.addEventListener('change',syncOrientation);reduced.addEventListener('change',schedule);document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();player.pause()}else{schedule();playMusic()}});
document.addEventListener('keydown',e=>{if(portrait.matches||e.target.closest('.letter-body'))return;if(e.key==='ArrowRight'&&index<5){index===0?start():show(index+1)}if(e.key==='ArrowLeft'&&index>0)show(index-1)});
show(0);syncOrientation();updateMusic();
const canvas=document.querySelector('#snow'),ctx=canvas.getContext('2d');let w,h,flakes=[],last=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:Math.min(100,Math.round(w*h/9000)+20)},()=>({x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*2.1,v:10+Math.random()*23,o:.22+Math.random()*.6,phase:Math.random()*6.28}));}
function animate(t){const dt=Math.min((t-last)/1000,.05)||0;last=t;ctx.clearRect(0,0,w,h);if(!reduced.matches&&!document.hidden&&!portrait.matches){for(const f of flakes){f.y+=f.v*dt;f.x+=Math.sin(t/1700+f.phase)*dt*9;if(f.y>h+3){f.y=-4;f.x=Math.random()*w}ctx.beginPath();ctx.fillStyle='rgba(255,248,231,'+f.o+')';ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill()}}requestAnimationFrame(animate)}
resize();addEventListener('resize',resize);requestAnimationFrame(animate);
})();
