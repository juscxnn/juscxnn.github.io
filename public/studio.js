const brandFiles=['copyscouts.png','ai-starter.jpg','podletter.svg','attiteud.png','thirdlyr.svg','gatekeep.svg',null]
document.querySelectorAll('#projects button').forEach((btn,i)=>{
 const art=document.createElement('div')
 art.className='identity'
 art.setAttribute('aria-hidden','true')
 const name=btn.querySelector('strong').textContent
 if(i<3){art.classList.add('symbol');art.innerHTML='<img src="logos/'+brandFiles[i]+'" alt="">'+name}
 else if(brandFiles[i])art.innerHTML='<img src="logos/'+brandFiles[i]+'" alt="">'
 else if(i===6)art.innerHTML='<b class="seed"><em></em></b>Traversing Planes'
 else art.textContent=name
 btn.prepend(art)
})
document.querySelectorAll('.cities button').forEach((btn,i)=>{
 const [name,img,caption,body]=cities[i]
 btn.onclick=()=>{
  read('Postcard 0'+(i+1)+' / '+caption,name,body,img)
  panel.classList.add('post')
  const art=$('article img')
  art.alt=caption
  $('article').insertAdjacentHTML('beforeend','<label for="message">Write a postcard</label><input id="message" maxlength="68" placeholder="Wish you were here." autocomplete="off"><img class="keepsake" alt="Personalised postcard"><a class="hello" id="savePrint" download>Save postcard ↓</a> <a class="hello" href="'+img+'" download>Original print ↓</a><output></output>')
  const input=$('#message'),proof=document.createElement('canvas'),pen=proof.getContext('2d')
  proof.width=1672;proof.height=1152
  function preview(){
   if(!input.isConnected||!art.naturalWidth)return
   pen.fillStyle='#f9eed6';pen.fillRect(0,0,1672,1152)
   pen.drawImage(art,32,32,1608,905)
   pen.fillStyle='#172f37'
   pen.font='italic 48px Georgia,serif'
   const message=input.value.trim()||'Wish you were here.'
   let lines=['']
   for(const word of message.split(/\s+/)){
    const last=lines.length-1
    if(pen.measureText(lines[last]+' '+word).width>1200&&last===0&&lines[last])lines.push(word)
    else lines[last]=(lines[last]+' '+word).trim()
   }
   lines.forEach((line,k)=>pen.fillText(line,66,1014+k*56,1240))
   pen.font='24px monospace';pen.fillText('JUSTIN CHUA   /   '+name.toUpperCase()+'   /   0'+(i+1),66,1120)
   pen.save();pen.translate(1500,1035);pen.rotate(-.19)
   pen.strokeStyle=pen.fillStyle='#bf482e';pen.lineWidth=4
   for(const r of [79,88]){pen.beginPath();pen.arc(0,0,r,0,Math.PI*2);pen.stroke()}
   pen.font='bold 44px Georgia';pen.textAlign='center';pen.fillText(['SIN','HKG','TPE'][i],0,5);pen.font='20px monospace';pen.fillText('AIR MAIL',0,34);pen.restore()
   try{
    const link=$('#savePrint')
    link.href=proof.toDataURL('image/jpeg',.93)
    link.download=name.replace(' ','-')+'-postcard.jpg'
    $('.keepsake').src=link.href
   }catch{
    $('#savePrint').hidden=true
    $('.keepsake').src=img
    $('article output').textContent='Open the hosted site to save your message, or download the original print.'
   }
  }
  art.onload=preview
  let timer
  input.oninput=()=>{clearTimeout(timer);timer=setTimeout(preview,90)}
  input.onchange=()=>{clearTimeout(timer);preview()}
  preview()
 }
})
panel.addEventListener('close',()=>panel.classList.remove('post'))
// The folio doubles as an index. The big print follows the focused entry.
const projects=$('#projects'),cards=[...projects.querySelectorAll('button')]
const folio=document.createElement('aside')
folio.className='folio'
folio.setAttribute('aria-hidden','true')
projects.before(folio)
const gallery=document.createElement('div')
gallery.className='gallery'
folio.before(gallery)
gallery.append(folio,projects)
const tones=['#efaa8f','#cac6f1','#c3dabe','#ffc398','#a8cdd5','#dfcfb6','#f6ba98']
const verbs=['AI copywriting','Low-code software','Newsletters to podcasts','AI for private equity','Maritime payments','Venture diligence','Software studio']
let selected=-1
function selectCard(i){
 if(selected===i)return
 selected=i
 cards.forEach((btn,j)=>btn.classList.toggle('picked',j===i))
 folio.style.backgroundColor=tones[i]
 folio.innerHTML='<span>FIG. 0'+(i+1)+' &nbsp; / &nbsp; 07</span><img src="stickers/'+(i+1)+'.webp" alt=""><em>'+verbs[i]+'</em>'
}
cards.forEach((btn,i)=>{
 const token=document.createElement('img')
 token.className='mini'
 token.src='stickers/'+(i+1)+'.webp'
 token.alt=''
 btn.prepend(token)
 btn.addEventListener('pointerenter',()=>selectCard(i))
 btn.addEventListener('focus',()=>selectCard(i))
 btn.addEventListener('click',()=>{
  const pic=token.cloneNode()
  pic.className='detail'
  $('article').prepend(pic)
 })
})
selectCard(0)
$('#mode').onclick=e=>{
 const compact=gallery.classList.toggle('compact')
 e.currentTarget.setAttribute('aria-pressed',compact)
 e.currentTarget.textContent=compact?'◫   Gallery':'☷   Index'
}
$('.stamp').onclick=()=>document.querySelectorAll('.cities button')[Math.max(0,current)].click()
