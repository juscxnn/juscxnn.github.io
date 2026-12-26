const stage=$('.journey'),hero=$('.hero'),world=$('.world')
let current=-1
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=x=>Math.min(1,Math.max(0,x))
const air=$('.air')
for(let i=0;i<5;i++){
 air.insertAdjacentHTML('beforeend','<svg width="19" height="10" viewBox="0 0 19 10" style="top:'+(41-i*1.15)+'%;animation-delay:'+(-6-i*.73)+'s"><path style="animation-delay:-'+i*.4+'s" fill="#132f39" d="M0 1Q6 0 9 5Q14 0 19 2Q12 3 9 8Q5 3 0 1"/></svg>')
}
for(let i=0;i<6;i++){
 const glint=document.createElement('div')
 glint.className='spark'
 glint.style.cssText='top:'+(86+(i*17%13))+'%;left:'+(i*37%100)+'%;width:'+(3+i%11)+'px;animation-delay:-'+i*.37+'s;animation-duration:'+(2+i%5*.4)+'s'
 air.append(glint)
}
const surface=document.createElement('canvas'),ink=surface.getContext('2d')
function makeSea(){
 surface.width=1800;surface.height=390
 let seed=17
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 const grad=ink.createLinearGradient(0,0,0,390)
 grad.addColorStop(0,'#568a89');grad.addColorStop(1,'#123850')
 ink.fillStyle=grad;ink.fillRect(0,0,1800,390)
 const colors=['#0f3449','#eeb974','#f4e2ba','#3a797e','#11384a','#78aba0']
 for(let k=0;k<22000;k++){
 const x=rng()*1800,y=rng()*390
 ink.globalAlpha=.15+rng()*.54
 ink.fillStyle=colors[Math.floor(rng()*6)]
 ink.fillRect(x,y,1+rng()**3*(17+y*.06),rng()*3+.3)
 }
}
const copy=[...document.querySelectorAll('.intro')].map(el=>{
 const title=el.firstElementChild
 const line=el.lastElementChild
 for(const block of [title,line]){
  block.innerHTML=block.innerHTML.split(' ').map(word=>'<span class="mask"><span>'+word+'</span></span>').join(' ')
 }
 return {el,words:[...el.querySelectorAll('.mask span')]}
})
let lastCopy=-1
function lettering(p){
 if(p===lastCopy)return
 lastCopy=p
 copy.forEach(({el,words},i)=>{
  const d=i-p
  const hide=Math.abs(d)>.5
  if(el.hidden!==hide)el.hidden=hide
  if(el.hidden)return
  words.forEach((word,j)=>{
   const k=j/words.length
   const start=d>0?k:1-k
   const visible=clamp((.5-Math.abs(d)-start*.17)/.22)
   if(word._visible===visible)return
   word._visible=visible
   const eased=1-(1-visible)**3
   word.style.opacity=eased
   word.style.transform='translateY('+(reduced.matches?0:(1-eased)*105*Math.sign(d))+'%)'
  })
 })
}
function layer(tag,cls,parent=world){
 const node=document.createElement(tag)
 node.className=cls
 parent.append(node)
 return node
}
const sky=layer('div','paperSky'),sun=layer('div','sunDisc'),ridge=layer('div','ridge')
const towns=['sg','hk','tw'].map(name=>{
 const node=layer('img','town '+name)
 node.src=name+'.webp';node.alt=''
 return node
})
makeSea()
surface.className='ocean'
world.append(surface)
const glow=layer('div','glow'),bridge=layer('div','bridge')
const fleet=['cargo','ferry','rail'].map(name=>{
 const carrier=layer('div','carrier '+name)
 const image=layer('img','vehicle',carrier)
 image.src=name+'.webp';image.alt=''
 return carrier
})
const branches=towns.map(()=>layer('div','bough'))
const route=$('.track em'),place=$('#place'),count=$('#count')
const shift=(el,x,y=0)=>el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
let W,H,S,L,range,frame=0,target=0,progress=0,last=0,trackWidth
function render(p){
 const city=Math.round(p)
 if(current!==city){
 current=city
 place.textContent=cities[city][0]
 count.textContent='0'+(city+1)+' / 03'
 air.classList.toggle('inland',city===2)
 }
 shift(route,trackWidth*p/2-9,-1)
 lettering(p)
 const dip=Math.sin(p*Math.PI)**2
 shift(sun,-W*.059*p,Math.sin(p*1.57)*H*.038)
 shift(glow,-W*.059*p)
 shift(ridge,-W*.22*p)
 const camera=(W-S)*.5+Math.min(0,W-S)*.36*(p-1)
 const close=p+.014*Math.sin(p*2*Math.PI)
 for(let i=0;i<3;i++){
 shift(towns[i],camera+(i-p)*Math.max(S*.95,(W+S)*.505),H*.014*dip)
 shift(fleet[i],(i-close)*L*1.18)
 shift(branches[i],(i-p)*L*1.82)
 }
 shift(bridge,(2-close)*L*1.18)
 shift(surface,-W*.076*p)
}
function tick(t){
 frame=0
 const dt=Math.max(4,Math.min(50,t-last||16.67))
 last=t
 // A continuous time-based response. No forced pauses or position resets.
 const diff=target-progress
 progress+=diff*(1-Math.exp(-dt/93))
 if(reduced.matches || Math.abs(diff)<.00015)progress=target
 render(progress)
 if(progress!==target)frame=requestAnimationFrame(tick)
}
function queue(){if(!frame){last=performance.now()-16.67;frame=requestAnimationFrame(tick)}}
function measure(){
 const raw=clamp(scrollY/range)*2
 const segment=Math.min(1,Math.floor(raw)),u=raw-segment
 const x=u
 target=segment+x-.126*Math.sin(x*2*Math.PI)
 if(scrollY>range+H)progress=2
 queue()
}
function resize(){
 W=hero.clientWidth;H=hero.clientHeight
 S=Math.min(H*1.185,Math.max(W*1.06,H*.82));L=Math.max(W,H*.71)
 trackWidth=route.parentElement.clientWidth
 range=Math.max(1,stage.offsetHeight-H)
 world.style.setProperty('--span',S+'px')
 world.style.setProperty('--near',L+'px')
 measure()
}
addEventListener('scroll',measure,{passive:true})
addEventListener('resize',resize)
reduced.addEventListener('change',resize)
resize()
