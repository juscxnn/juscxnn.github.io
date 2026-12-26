;(()=>{
 const files=['copyscouts.png','ai-starter.jpg','podletter.svg','attiteud.png','thirdlyr.svg','gatekeep.svg']
 const titles=['AI writing · Sold','Low-code AI kit','Newsletters to audio · Sold','Company group','Maritime payments','Venture diligence','Software studio']
 const codes=['SIN','HKG','TPE']
 const bg=['#ef815c','#a5bfe6','#93bca0','#e8b8cc','#70b5bb','#ffc05f','#c7bdec']
 const stamps=[],projects=$('#projects'),cards=[...projects.querySelectorAll('button')],citiesUI=[...document.querySelectorAll('.cities button')]
 let chosen=0,stampExplicit=false,activeUrl
 const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 const art=path=>{const img=new Image();img.src=path;return img}
 const ready=img=>img.decode().catch(()=>{})
 const paper=art('paper.webp'),pics=work.map((a,i)=>art('stickers/'+(i+1)+'.webp'))
 const prints=cities.map(c=>art(c[1]))
 const whenReady=Promise.all([document.fonts.load('40px Press'),document.fonts.load('italic 40px Press'),document.fonts.load('20px Label'),document.fonts.load('40px Hand'),ready(paper),...pics.map(ready)])
 function texture(c,w,h){
   if(!paper.naturalWidth)return
   c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.29;c.fillStyle=c.createPattern(paper,'repeat');c.fillRect(0,0,w,h);c.restore()
 }
 function drawStamp(el,i){
   const c=el.getContext('2d')
   c.clearRect(0,0,544,680)
   c.fillStyle='#fff5dc';c.fillRect(0,0,544,680)
   c.fillStyle=bg[i];c.fillRect(31,31,482,618)
   c.fillStyle='#142e39';c.textBaseline='alphabetic';c.textAlign='left'
   c.font='23px Label, monospace';c.fillText('J. CHUA',54,85)
   c.textAlign='right';c.font='46px Press, Georgia';c.fillText('0'+(i+1),490,88)
   c.textAlign='center'
   if(pics[i].naturalWidth)c.drawImage(pics[i],64,83,416,416)
   c.font='54px Press, Georgia';c.letterSpacing='-2px'
   c.fillText(work[i][0],272,559,442)
   c.letterSpacing='1px';c.font='20px Label, monospace'
   c.fillText(titles[i].toUpperCase(),272,606,430)
   texture(c,544,680)
   c.save();c.globalCompositeOperation='destination-out'
   for(let a=0;a<=680;a+=34){
     for(const [x,y] of [[a,0],[a,680],[0,a],[544,a]]){
       c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fill()
     }
   }
   c.restore()
 }
 function stamp(i){
   const el=canvas(544,680)
   el.className='stampArt';el.setAttribute('aria-hidden',true)
   drawStamp(el,i)
   whenReady.then(()=>drawStamp(el,i));return el
 }
 const detail=()=>{
   const em=document.createElement('button')
   em.className='hello'
   return em
 }
 cards.forEach((btn,i)=>{
   const image=stamp(i);stamps.push(image);btn.prepend(image)
   btn.style.setProperty('--tilt',[-5,3,-4,5,3,-4,2][i]+'deg')
   btn.setAttribute('aria-label',work[i][0]+', '+titles[i])
   btn.addEventListener('click',()=>{
     chosen=i;stampExplicit=true
     if(files[i]){
       const mark=art('logos/'+files[i]);mark.className='logoLink'+([3,4].includes(i)?' darkLogo':'');mark.alt=''
       $('article').prepend(mark)
     }
     const button=detail();button.textContent='Put this stamp on a print ↗'
     button.onclick=()=>openPrint(2)
     $('article').append(button)
   })
 })
 projects.insertAdjacentHTML('beforeend','<a class="extra" href="#contact">Your project<br>here? ↗</a>')
 $('#mode').onclick=e=>{
   const list=projects.classList.toggle('list')
   e.currentTarget.setAttribute('aria-pressed',list);e.currentTarget.textContent=list?'View stamps':'View as list'
 }
 function openPrint(i){
   if(!stampExplicit)chosen=[4,2,6][i]
   const[name,img]=cities[i]
   if(panel.open)panel.close()
   panel.classList.add('post')
   $('#category').textContent='Print room   /   0'+(i+1)
   $('article').innerHTML='<h3 id="title">From '+name+'<b>.</b></h3><div class="preview"><div class="printCard"><img id="hold" alt="Your finished print"><canvas id="proof" width="1440" height="1800" aria-label="'+name+' personalised travel poster"></canvas></div><div><label for="message">Your caption</label><input id="message" autocomplete="off" maxlength="52" placeholder="Wish you were here."><label>Choose a project stamp</label><div class="stampChoice"></div><a id="download" class="hello" download>Save print ↓</a><a class="hello" href="'+img+'" download>Original art ↓</a><output></output></div></div>'
   panel.showModal();panel.scrollTop=0
   const proof=$('#proof'),c=proof.getContext('2d'),input=$('#message'),save=$('#download')
   const choices=work.map((w,j)=>{
     const btn=document.createElement('button')
     btn.setAttribute('aria-label',w[0]);btn.append(stamp(j))
     btn.onclick=()=>{chosen=j;stampExplicit=true;draw()}
     $('.stampChoice').append(btn);return btn
   })
   let serial=0;function draw(){
     if(!proof.isConnected)return
     choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===chosen))
     c.fillStyle='#fff3d8';c.fillRect(0,0,1440,1800)
     const ink='#122f39',red='#c93e22'
     c.fillStyle=ink;c.textAlign='left'
     c.letterSpacing='3px';c.font='30px Label, monospace'
     c.fillText('J. CHUA    /    TRAVEL PRINTS',64,96)
     c.textAlign='right';c.fillText('NO. 0'+(i+1)+'     '+codes[i],1376,96)
     c.fillRect(64,132,1312,3)
     c.textAlign='center';c.letterSpacing='-17px'
     c.font='italic 250px Press, Georgia';c.fillText(name,720,388,1300)
     c.letterSpacing='0px'
     const pic=prints[i]
     if(pic.naturalWidth){
       const w=1312,h=1004,src=h*pic.naturalWidth/pic.naturalHeight,offset=[.47,.59,.76][i]
       c.save();c.beginPath();c.rect(64,458,w,h);c.clip()
       c.drawImage(pic,64-(src-w)*offset,458,src,h);c.restore()
     }
     c.fillStyle=ink;c.font='76px Hand, cursive';c.textAlign='left'
     const line=input.value.trim()||'Wish you were here.'
     let split=0
     if(c.measureText(line).width>860){
       split=line.lastIndexOf(' ',Math.ceil(line.length*.6))
       if(split<1)split=line.indexOf(' ')
     }
     if(split>0){c.fillText(line.slice(0,split),70,1560,855);c.fillText(line.slice(split+1),70,1644,855)}
     else c.fillText(line,70,1604,855)
     c.font='25px Label,monospace';c.letterSpacing='3px';c.fillText('JUSTINXA.COM    /    '+work[chosen][0].toUpperCase(),70,1725)
     c.save();c.translate(1187,1547);c.rotate(.115);c.drawImage(stamps[chosen],-143,-179,286,358);c.restore()
     c.save();c.translate(1000,1522);c.rotate(-.21);c.strokeStyle=red;c.lineWidth=5
     for(const r of [95,82]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
     c.textAlign='center';c.fillStyle=red;c.font='50px Label,monospace';c.fillText(codes[i],0,2);c.font='20px Label,monospace';c.fillText('AIR MAIL',0,35)
     for(let l=0;l<3;l++){c.beginPath();c.moveTo(93,l*17-8);c.bezierCurveTo(152,l*17-36,175,l*17+33,234,l*17-8);c.stroke()}
     c.restore();texture(c,1440,1800)
     save.removeAttribute('href')
     const id=++serial
     proof.toBlob(blob=>{
       if(!blob||id!==serial||!proof.isConnected)return
       if(activeUrl)URL.revokeObjectURL(activeUrl)
       activeUrl=URL.createObjectURL(blob)
       save.download='Justin-Chua-'+codes[i]+'-'+work[chosen][0]+'.jpg'
       save.href=activeUrl
       const hold=$('#hold')
       hold.src=activeUrl
     },'image/jpeg',.96)
   }
   Promise.all([whenReady,ready(prints[i])]).then(()=>{
     if(!proof.isConnected)return
     if(!prints[i].naturalWidth){$('article output').textContent='The artwork couldn’t load. Try the original art link.';return}
     draw()
   })
   let job=0
   input.oninput=()=>{cancelAnimationFrame(job);job=requestAnimationFrame(draw)}
   save.onclick=()=>{$('article output').textContent='You can also press and hold the poster to save it.'}
 }
 panel.addEventListener('close',()=>{if(!panel.open){panel.classList.remove('post');if(activeUrl){URL.revokeObjectURL(activeUrl);activeUrl=null}}})
 citiesUI.forEach((b,i)=>b.onclick=()=>openPrint(i))
 $('.make').onclick=()=>openPrint(current)
 $('#remix').onclick=()=>openPrint(2)
})()
