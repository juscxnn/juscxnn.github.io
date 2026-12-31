;(()=>{
const ink='#122f39',cream='#fff1cb',red='#ed512f',gold='#f9be4d',blue='#72aba7'
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const box=(x,y,w,h,c=cream,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,s,size=14,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" stroke="none" font-family="monospace" font-weight="bold" text-anchor="middle">${s}</text>`
const svg=body=>`<svg viewBox="0 0 600 500" stroke="${ink}" stroke-width="3" stroke-linejoin="round" fill="none" aria-hidden="true">${body}</svg>`
const desk=document.querySelector('.desk')
const parts=[
['Shipping','My first job in maritime tech was in sales at e-PORT.',-10,14,90,`
${box(0,0,430,350,cream,0)}<path d="M0 100L64 116 86 162 60 203 110 258 107 350H0Z" fill="${blue}"/>
<g opacity=".4" stroke-width="1">${series(12,i=>`<path d="M${i*36} 0v350M0 ${i*30}h430"/>`)}</g>
<path stroke="${red}" stroke-dasharray="6 5" d="M36 71 Q190 210 142 295T385 202"/>
${label(98,26,'SINGAPORE STRAIT')}${dot(52,293,26,cream)}<path fill="${ink}" d="M52 254l7 32 26 7-26 6-7 29-6-29-27-6 27-7Z"/>
<image href="cargo.webp" x="87" y="264" width="245" height="80"/>`],
['Building','I’ve built a writing tool, a podcast app and software for moving money at sea.',6,175,51,`
${box(6,9,290,277,ink,15)}${box(0,0,290,275,'#cccec0',15)}${box(12,12,266,131,ink,9)}
${label(75,54,'$ build',21,cream)}${[121,169,94].map((w,i)=>box(32,69+i*17,w,8,[gold,blue,red][i])).join('')}
${series(4,j=>series(12,i=>box(18+21*i,154+j*19,19,17,ink,3)))}${box(92,233,104,36,'#dddcc9')}
<path stroke="${cream}" stroke-width="8" class="blink" d="M130 36v21"/>`],
['Paris','I went to junior high in Paris. These days I split my time between Hong Kong and Taipei.',-17,62,58,`
${box(4,6,130,178,ink,8)}${box(0,0,130,178,'#aa392b',8)}${label(65,34,'SINGAPORE',16,gold)}
<g stroke="${gold}" stroke-width="2">${dot(65,85,32,'none')}<ellipse cx="65" cy="85" rx="14" ry="32"/><path d="M33 85h64M65 53v64M39 68h52M39 102h52"/></g>${label(65,151,'PASSPORT',15,gold)}
<g transform="translate(69 137) rotate(24)">${box(0,0,119,67,cream)}${label(60,25,'PARIS',22,red)}${label(60,47,'HKG → TPE',15,red)}</g>`],
['Drawing','Before software, I designed graphics and worked as a tattoo artist.',14,321,352,`
${box(0,0,177,114,cream,0)}<path d="M15 69q55 -82 104 0t35 -41M34 48q31 63 74 0t30 35"/>
<g transform="translate(137 -40) rotate(31)">${box(0,0,14,164,gold)}<path fill="${cream}" d="M0 164l7 26 7-26Z"/>${box(0,0,14,23,red)}</g>`],
['Coffee','The part I keep coming back for is getting the first version working.',0,507,239,`
${dot(0,0,71,cream)}${box(40,-10,34,22,cream,11)}${dot(0,0,53,cream)}${dot(0,0,44,'#67382a')}<path stroke="${gold}" d="M-33 0q1 -30 33 -33"/><path class="steam" stroke="${cream}" stroke-width="6" d="M0 -10q-20 -22 0 -44t0 -44M20 -23q-18 -17 0 -42"/> `]]
desk.innerHTML=svg(parts.map(([name,n,a,x,y,art],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g class="item" tabindex="0" role="button" aria-label="${name}" style="--i:${i}">${art}</g></g>`).join(''))+'<output>Explore the objects on my desk ↗</output>'
desk.querySelectorAll('.item').forEach((el,i)=>{
 const show=()=>desk.lastChild.textContent=parts[i][1]
 el.onpointerenter=el.onfocus=el.onclick=show
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show()}}
})
const gear=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/100})"><g class="gear">${series(16,i=>`<path transform="rotate(${i*22.5})" fill="${ink}" d="M-11 -83L-8 -102H8L11 -83Z"/>`)}${dot(0,0,89,ink)}${dot(0,0,74,gold)}${series(6,i=>dot(Math.cos(i*1.047)*48,Math.sin(i*1.047)*48,19,ink))}${dot(0,0,17,red)}</g></g>`
document.querySelector('.press').innerHTML=svg(`
${dot(301,244,222,'#f9bd4a')}
${box(96,114,406,318,ink,28)}${box(131,87,333,260,red,16)}
${box(179,17,238,200,cream,0)}${series(4,i=>box(199,37+i*13,198,2,ink))}
${box(109,104,381,77,blue,11)}${box(184,117,235,48,ink)}${label(301,149,'J. CHUA  &  CO.',21,cream)}
${box(118,194,357,68,cream,30)}${box(130,207,331,40,ink,20)}
<g class="sheet">${box(175,228,248,252,cream,0)}${label(299,258,'THE ARCHIVE',28)}${box(190,271,216,3,ink)}${label(298,295,'SINGAPORE   •   2022–24')}${box(191,309,100,91,blue,0)}${dot(253,339,20,red)}<image href="cargo.webp" x="194" y="350" width="94" height="50"/>${series(9,i=>box(305,311+10*i,98,2,ink))}${series(4,i=>box(191,416+i*12,212,2,ink))}</g>
${gear(100,266,85)}${gear(493,264,69)}${gear(538,369,49)}
${box(64,404,107,34,red)}${box(429,404,107,34,red)}`)
const contact=document.querySelector('#contact'),flight=contact.firstChild
const plane='<svg viewBox="0 0 180 120"><path fill="#f7a350" d="M8 28L176 4 62 116 58 69Z"/><path fill="#eb5733" d="M58 69L176 4 62 116Z"/><path fill="#fff2d0" d="M0 27L176 4 58 69ZM176 4L78 77 138 107Z"/></svg>'
flight.innerHTML=`<svg viewBox="0 0 600 320">${series(56,i=>dot(i*113%600,i*i*17%320,i%3?1:2,cream))}<path class="trail" pathLength="1" d="M-30 275 C220 330 370 104 257 112 S207 344 470 96" fill="none" stroke="${cream}" stroke-width="2" stroke-dasharray="7 7"/></svg><div class="jet">${plane}</div>`
const jet=flight.lastChild
const home=document.createElement('div')
home.className='returnJet';home.innerHTML=plane;document.querySelector('.hero').append(home)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
contact.onpointermove=e=>{if(!motion.matches)jet.style.translate=((e.clientX/innerWidth-.5)*50)+'px '+((e.clientY/innerHeight-.5)*35)+'px'}
contact.querySelectorAll('a').forEach(a=>a.onclick=()=>{if(!motion.matches)jet.animate([{transform:'none'},{transform:'translate(220%,-155%) rotate(-16deg)',opacity:0}],{duration:950,easing:'ease-in'})})
let visited=false
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.classList.toggle('awake',isIntersecting)
 if(target===contact&&isIntersecting)visited=true
 if(target===home.parentElement&&isIntersecting&&visited){
 visited=false
 if(!motion.matches){home.classList.add('airborne'); home.animate([{transform:'translate(-25vw,9vh)'},{transform:'translate(110vw,-13vh)'}],3200).onfinish=()=>home.classList.remove('airborne')}
 }
}))
document.querySelectorAll('.hero,#about,#log,#contact').forEach(el=>observer.observe(el))
// Deal the stickers onto the page as they come into view, including on touchscreens.
const minis=new IntersectionObserver(entries=>{
 entries.forEach(({target,isIntersecting,intersectionRatio})=>target.classList.toggle('on-paper',isIntersecting&&intersectionRatio>=.24))
},{threshold:.24})
document.querySelectorAll('.mini-projects a,.fun-heading').forEach(el=>minis.observe(el))
const machine=document.querySelector('.press')
const clips=[...document.querySelectorAll('.records a')]
clips.forEach((a,i)=>{
 a.onpointerenter=a.onfocus=()=>{
 machine.querySelector('.sheet text:nth-of-type(2)').textContent=['联合早报','SHENZHEN','TOKYO','SINGAPORE','WAVES'][i]+'  /  '+a.firstChild.textContent
 if(!motion.matches)machine.querySelector('.sheet').animate([{transform:'scaleY(.2)'},{transform:'scaleY(1)'}],360)
 }
})
})()
