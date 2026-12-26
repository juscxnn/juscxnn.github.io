let current=0
;(()=>{
 const stage=$('.journey'),taipei=$('.taipei-stop'),windowBox=$('.pinned'),hero=$('.hero'),desk=$('.landing')
 const [sg,hk]=document.querySelectorAll('.pile div'),copy=$('.deskcopy'),extras=$('.sidebits')
 const make=$('.make'),remix=$('#remix'),topbar=$('.header'),legend=$('.legend'),number=$('#counter'),place=$('#location'),line=$('.lineup i')
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),portrait=matchMedia('(max-aspect-ratio:4/5)')
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x)
 const tx=(el,x,y=0)=>el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
 for(let i=0;i<5;i++)$('.flock').insertAdjacentHTML('beforeend','<svg viewBox="0 0 20 12" style="top:'+(41-i*1.05)+'%;animation-delay:-'+(11+i*.71)+'s"><path style="animation-delay:-'+i*.4+'s" d="M0 1Q6 0 10 5Q14 0 20 2Q12 3 10 8Q5 3 0 1"/></svg>')

 const world=$('.world'),area=$('.typearea')
 const surface=$('.ocean'),ink=surface.getContext('2d')
 const sun=$('.sunDisc'),ridge=$('.ridge'),glow=$('.glow'),bridge=$('.bridge')
 const towns=[...world.querySelectorAll('.town')],fleet=[...world.querySelectorAll('.carrier')],branches=[...world.querySelectorAll('.bough')]
 let W,H,S,L,arrival,departure,origin,frame=0,target=0,progress=0,last=0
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

// The mountain strip is drawn once. It continues between all three shores.
function makeRidge(){
 const ctx=ridge.getContext('2d'),w=ridge.width,h=ridge.height
 let seed=41
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let layer=0;layer<3;layer++){
   const base=['#91a596','#628987','#386b6f'][layer]
   ctx.fillStyle=base
   let y=0
   for(let x=0;x<w;x++){
     const t=x+layer*875
     y=.86*y+rand()*6-3
     const top=49+60*layer+31*Math.sin(t*.011)+14*Math.sin(t*.033)+6*Math.sin(t*.073)+y
     ctx.fillRect(x,top,1,h)
   }
 }
 ctx.globalCompositeOperation='source-atop'
 for(let j=0;j<42000;j++){
    ctx.fillStyle=j%2?'#ffefbb38':'#082d3921'
    ctx.fillRect(rand()*w,rand()*h,rand()*4,rand()*3)
 }
}
makeRidge()
makeSea()
for(let i=0;i<6;i++){
 const sparkle=document.createElement('div')
 sparkle.className='spark'
 sparkle.style.cssText='top:'+(86+(i*17%13))+'%;left:'+(i*37%100)+'%;width:'+(3+i%11)+'px;animation-delay:-'+i*.37+'s;animation-duration:'+(2+i%5*.4)+'s'
 world.insertBefore(sparkle,bridge)
}
const captions=[...document.querySelectorAll('.caption')].map(el=>{
  // Keep inline italics, punctuation and line breaks intact.
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walker.nextNode())nodes.push(walker.currentNode)
  for(const t of nodes){
    const parts=t.data.split(/(\s+)/).map(word=>{
      if(!word.trim())return word
      const mask=document.createElement('span'),item=document.createElement('span')
      mask.className='word-window'
      item.textContent=word
      mask.append(item)
      return mask
    })
    t.replaceWith(...parts)
  }
  return {el,words:[...el.querySelectorAll('.word-window>span')]}
})
let lastCopy=-1
function lettering(p){
 if(p===lastCopy)return
 lastCopy=p
 captions.forEach(({el,words},i)=>{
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
   word.style.transform='translateY('+((1-eased)*105*Math.sign(d))+'%)'
  })
 })
}

function landscape(p){
 const dip=Math.sin(p*Math.PI)**2
 tx(sun,-W*.059*p,Math.sin(p*1.57)*H*.038)
 tx(glow,-W*.059*p)
 tx(ridge,-W*.22*p)
 const camera=(W-S)*.5+Math.min(0,W-S)*.36*(p-1)
 const close=p+.014*Math.sin(p*2*Math.PI)
 // Keep part of a vessel in frame as the next one enters on narrow screens.
 const pass=Math.max(W*1.18,L*.88)
 for(let i=0;i<3;i++){
 tx(towns[i],camera+(i-p)*Math.max(S*.95,(W+S)*.505),H*.014*dip)
 tx(fleet[i],(i-close)*pass)
 tx(branches[i],(i-p)*L*1.82)
 }
 tx(bridge,(2-close)*pass)
 tx(surface,-W*.076*p)
}

function selectCity(city){
 if(current===city)return
 current=city
 place.textContent=cities[city][0]
 number.textContent='0'+(city+1)
 make.setAttribute('aria-label','Make a '+cities[city][0]+' print')
}
let previousReveal=-1
function reveal(v){
   const compact=portrait.matches
   const r=smooth(clamp((v-2.045)/.86))
   if(r===previousReveal)return
   previousReveal=r
   const scale=compact ? .45 : .465
   const x=(compact?0:-.22)*W,y=(compact?-.195:-.005)*H
   const transform=(a,b,c,s)=>'translate3d('+a.toFixed(2)+'px,'+b.toFixed(2)+'px,0) rotate('+c+'deg) scale('+s+')'
   hero.style.transform=transform(r*x,r*y,-5*r,1-r*(1-scale))
   const show=r>.82
   topbar.inert=legend.inert=make.inert=r>.24
   remix.inert=copy.inert=!show
   topbar.style.opacity=legend.style.opacity=make.style.opacity=1-clamp(r*2.5)
   remix.style.opacity=smooth(clamp((r-.82)/.18))
   remix.style.pointerEvents=show?'auto':'none'
   desk.style.visibility=r?'visible':'hidden'
   if(!r)return
   sg.style.transform=transform(x+W*.004,y+H*.006,9*r,scale*.985)
   hk.style.transform=transform(x-W*.009,y-H*.007,3*r,scale)

   copy.style.transform='translate3d(0,'+((compact?0:-50)+(1-r)*45)+'%,0)'
   copy.style.opacity=clamp((r-.45)*2)
   extras.style.opacity=clamp((r-.4)*2)
   extras.style.transform='scale('+(1.4-.4*r)+')'
 }

function render(v){
 const p=Math.min(2,v)
 selectCity(Math.round(p))
 if(p!==lastCopy){
   landscape(p)
   lettering(p)
   line.style.setProperty('--distance',p*100+'%')
 }
 reveal(v)
}
function tick(t){
 frame=0
 const dt=Math.max(4,Math.min(50,t-last||16.67))
 last=t
 // Smooth the journey without intercepting wheel, touch or keyboard input.
 const diff=target-progress
 progress+=diff*(1-Math.exp(-dt/93))
 if(Math.abs(diff)<.00015)progress=target
 render(progress)
 if(progress!==target)frame=requestAnimationFrame(tick)
}
function queue(){if(!frame){last=performance.now()-16.67;frame=requestAnimationFrame(tick)}}

function destination(){
 // Keep the city motion and the desk pullback independent of the Taipei rest.
 const y=scrollY-origin
 if(y>=arrival)return 2+clamp((y-departure)/H)
 const raw=2*clamp(y/arrival)
 return raw-.126*Math.sin(raw*2*Math.PI)
}
// Only a wheel or swipe that crosses the entire rest in one quick motion
// can use this brake. A new gesture, a reversal or a link always wins.
let previousY=0,brakeUntil=0,gestureActive=false
function release(){
 gestureActive=false
 brakeUntil=0
}
function gesture(e){
 if(reduce.matches||e.ctrlKey||(e.type==='wheel'&&e.deltaY<=0))return release()
 if(previousY<arrival)gestureActive=true
}
window.addEventListener('wheel',gesture,{passive:true,capture:true})
window.addEventListener('touchmove',gesture,{passive:true,capture:true})
window.addEventListener('scrollend',release)
window.addEventListener('pointerdown',release,{passive:true})
window.addEventListener('keydown',release)
window.addEventListener('click',release,true)
function measure(){
 if(reduce.matches)return
 const now=performance.now(),y=scrollY-origin
 if(y<previousY)release()
 if(gestureActive&&previousY<arrival&&y>=arrival)brakeUntil=now+560
 previousY=y
 if(y>departure&&now<brakeUntil){
   // Absorb excess momentum once, within the visually identical stretch.
   release()
   previousY=Math.round(arrival+(departure-arrival)*.55)
   window.scrollTo({top:origin+previousY,behavior:'instant'})
 }
 target=destination()
 if(target!==progress)queue()
}
function resize(){
 const still=reduce.matches
 const w=windowBox.clientWidth
 // Address-bar motion on phones needn't restart the camera.
 if(w===W&&!still&&H===windowBox.clientHeight&&!area.querySelector('.still'))return
 cancelAnimationFrame(frame);frame=0
 W=w
 for(const {el} of captions)area.append(el)
 area.querySelectorAll('.still').forEach(el=>el.remove())
 if(still){
   captions.forEach(({el,words})=>{
     const box=document.createElement('div')
     box.className='still';area.append(box)
     el.hidden=false;box.append(el)
     words.forEach(word=>{word.style.cssText='';delete word._visible})
   })
 }
 H=still?area.firstElementChild.clientHeight:windowBox.clientHeight
 S=Math.min(H*1.185,Math.max(W*1.06,H*.82));L=Math.max(W,H*.71)
 origin=stage.offsetTop
 arrival=taipei.offsetTop
 departure=arrival+taipei.offsetHeight
 previousY=scrollY-origin
 release()
 world.style.setProperty('--span',S+'px')
 world.style.setProperty('--near',L+'px')
 lastCopy=-1;previousReveal=-1
 world.classList.add('ready')
 if(still){
   captions.forEach(({el},i)=>{
     landscape(i)
     const scene=world.cloneNode(true)
     scene.setAttribute('aria-label',cities[i][0])
     scene.querySelectorAll('canvas').forEach((c,k)=>c.getContext('2d').drawImage(k===0?ridge:surface,0,0))
     el.before(scene)
   })
   selectCity(0);reveal(0)
   return
 }
 target=progress=destination()
 render(progress)
}
new IntersectionObserver(([e])=>windowBox.classList.toggle('offscreen',!e.isIntersecting)).observe(stage)
reduce.addEventListener('change',resize)
window.addEventListener('scroll',measure,{passive:true})
window.addEventListener('resize',resize)
window.addEventListener('pageshow',()=>{resize();measure()})
resize()
})()
