// Edit each entry here. City, image, caption, note
const cities=[
['Hong Kong','harbour.webp','Victoria Harbour','I like that the ferry is still a perfectly sensible way to get somewhere. For a few minutes, the busiest part of the city is also the quietest.'],
['Taipei','taipei.webp','Taipei','I moved to Taiwan in April 2026. When I think of Taipei, I picture the hills behind the buildings. You can spend all day looking at a screen, then look up at a whole mountain.'],
['Singapore','singapore.webp','Singapore','Home. I got my start in maritime technology here. Once you’ve worked in shipping, it’s hard to look at a container ship without wondering what’s on it and where it’s headed.']
]
// Title, short description, full text
const work=[
['CopyScouts','AI writing for small businesses · Sold','My first exit. I built an AI writing tool for small businesses. After it was acquired, I wanted to make it easier for someone else to launch their first product. That became AI Starter.'],
['AI Starter','A low-code AI starter kit','I kept thinking about what I would have wanted on day one of CopyScouts. AI Starter gave founders a working foundation for an AI business that they could customise and launch. That left more time to figure out who would actually pay for it.'],
['Podletter','Email newsletters turned into podcasts · Sold','Podletter turned email newsletters into podcasts. It was my second exit.'],
['Attiteud','Independent software group','Attiteud owns and operates software businesses from Hong Kong. Its advisory practice builds AI tools for companies backed by private equity.'],
['Eighth Mark','Payments for maritime commerce','A ship calls at a port. Someone needs to approve a bill, reserve the money, pay an agent and reconcile the final invoice. Eighth Mark is my attempt to connect those steps.\n\nThe interesting test is what happens when a credit note arrives after the payment has gone out.'],
['Gatekeep','Due diligence for founders and investors','I built Gatekeep to help founders check which funds fit their company and organise the evidence behind their claims. Investors use it to review deals against their own criteria and track what’s changed since the last conversation.'],
['Traversing Planes','Building and buying small software businesses','Traversing Planes is Attiteud’s software studio. It builds new products, acquires software with paying customers and partners with founders to grow their businesses.'],
]
const links={Podletter:'https://www.podletter.io/',"AI Starter":"https://www.producthunt.com/products/ai-starter-an-ai-biz-in-a-box",Attiteud:'https://attiteud.com','Eighth Mark':'https://thirdlyr.vercel.app',Gatekeep:'https://gatekeep.vc','Traversing Planes':'https://traversingplanes.com'}
const journal=[
['I think I’m addicted to starting companies.','','The first weekend of a new idea is dangerously good. I can buy a domain, design a logo and have something working by Sunday night.\n\nOn Monday I have to ask someone to pay for it. Suddenly I have a lot of opinions about the typeface.\n\nI’m trying a small rule. Before I touch the homepage again, I have to show the thing to someone who might actually use it.'],
['What shipping taught me about AI.','','Imagine opening your inbox to three versions of the same invoice. The last one has the wrong amount. The second one was approved. Then a credit note arrives in a different thread.\n\nAn AI can read all four documents in seconds. I care about whether it knows which number to put in front of the person approving the payment, and whether that person can check why.'],
['Can a founder take a month off?','','If I were buying a small software company, I’d want to see the last ten support emails the founder answered personally.\n\nOne might explain a workaround that never made it into the docs. Another might reveal that a customer renews only because the founder runs a custom export every Friday.\n\nThat inbox is where I’d start figuring out what I was actually buying.']
]
const $=s=>document.querySelector(s),panel=$('dialog')
function read(category,title,body,img){
 $('#category').textContent=category
 $('article').innerHTML='<h3 id="title">'+title+'</h3>'+(img?'<img alt="'+title+'" src="'+img+'">':'')+'<p></p>'
 $('article p').textContent=body
 if(links[title])$('article').insertAdjacentHTML('beforeend','<a class=hello href="'+links[title]+'">Visit '+title+' ↗</a>');panel.showModal();panel.scrollTop=0
}
panel.onclick=e=>{if(e.target===panel)panel.close()}
function rows(list,notes=false){
 list.forEach(([name,desc,body],i)=>{
 const btn=document.createElement('button')
 btn.className='row'+(notes?' note':'')
 btn.innerHTML='<small>0'+(i+1)+'</small><strong>'+name+'</strong>'+(desc?'<span>'+desc+'</span>':'')+'<i>↗</i>'

 btn.onclick=()=>read(notes?'Journal':'Work',name,body)
 $(notes?'#notes':'#projects').append(btn)
 })
}
rows(work);rows(journal,true)
cities.unshift(cities.pop())
cities.forEach(([name,img,caption,body],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img src="'+img+'" alt=""><span class="line">'+name+'<span>↗</span></span>'
 btn.onclick=()=>read('Life / '+caption,name,body,img)
 $('.cities').append(btn)
})
