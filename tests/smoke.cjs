const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
class Element {
 constructor(){this.dataset={};this.attributes={};this.events={};this.classList={values:new Set(),toggle:(n,b)=>b?this.classList.values.add(n):this.classList.values.delete(n)};this.inert=false;this.disabled=false;this.paused=true;this.children=[];}
 addEventListener(n,fn){(this.events[n]??=[]).push(fn)}
 emit(n,e={}){for(const f of this.events[n]??[])f(e)}
 setAttribute(n,v){this.attributes[n]=v}
 append(b){this.children.push(b)}
 closest(){return null}
 play(){this.paused=false;this.emit('play');return Promise.resolve()}
 pause(){this.paused=true;this.emit('pause')}
 getContext(){return {setTransform(){}}}
}
const scenes=Array.from({length:6},()=>new Element()),buttons=Array.from({length:3},()=>new Element()),ids={};
for(const id of ['progress','experience','piano','music','music-label','prev','next','page-count','rotate','start','replay','snow'])ids['#'+id]=new Element();
const letter=new Element();ids['.letter-body']=letter;
const orientation=Object.assign(new Element(),{matches:false}),reduced=Object.assign(new Element(),{matches:false});
const document=Object.assign(new Element(),{body:new Element(),hidden:false,querySelector:s=>ids[s],querySelectorAll:s=>s==='.scene'?scenes:buttons,createElement:()=>new Element()});
let timers=new Map(),seq=0;
const context={document,matchMedia:s=>s.includes('orientation')?orientation:reduced,clearTimeout:i=>timers.delete(i),setTimeout:(f,ms)=>{timers.set(++seq,{f,ms});return seq},requestAnimationFrame(){},devicePixelRatio:1,innerWidth:844,innerHeight:390,addEventListener(){}};
vm.runInNewContext(fs.readFileSync('script.js','utf-8'),context);
const main=ids['#experience'],audio=ids['#piano'];
assert.equal(main.dataset.stage,0);assert.equal(ids['#prev'].disabled,true);
ids['#start'].emit('click');assert.equal(main.dataset.stage,1);assert.equal(audio.paused,false);
let auto=[...timers.values()][0];assert.equal(auto.ms,6500);auto.f();assert.equal(main.dataset.stage,2);
buttons[0].emit('click');assert.equal(main.dataset.stage,3);assert.equal(timers.size,0);
orientation.matches=true;orientation.emit('change');assert.equal(main.inert,true);assert.equal(audio.paused,true);
orientation.matches=false;orientation.emit('change');assert.equal(main.inert,false);assert.equal(audio.paused,false);
buttons[1].emit('click');assert.equal(main.dataset.stage,4);buttons[2].emit('click');assert.equal(main.dataset.stage,5);assert.equal(ids['#next'].disabled,true);
ids['#replay'].emit('click');assert.equal(main.dataset.stage,0);
ids['#music'].emit('click');assert.equal(audio.paused,true);
console.log('PASS: scene flow, auto transition, reading hold, orientation pause/resume, replay, sound toggle.');
