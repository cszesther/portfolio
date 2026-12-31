const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const projects=[
  {
    "id": "red-cross",
    "tags": [
      "Out-of-Home Advertising",
      "Paid Search",
      "Display Ads",
      "KOL Marketing"
    ],
    "goals": [
      "Traffic"
    ]
  },
  {
    "id": "mbs",
    "tags": [
      "Paid Search",
      "Paid Social",
      "Programmatic Advertising"
    ],
    "goals": [
      "Cost of Sales"
    ]
  },
  {
    "id": "mg",
    "tags": [
      "Paid Search",
      "Paid Social",
      "Product Launch"
    ],
    "goals": [
      "Brand Awareness",
      "Lead Generation"
    ]
  },
  {
    "id": "oppo",
    "tags": [
      "Paid Search",
      "Paid Social",
      "Product Launch"
    ],
    "goals": [
      "Sales",
      "Brand Awareness"
    ]
  },
  {
    "id": "miniw",
    "tags": [
      "E-commerce",
      "Product Marketing",
      "SEO",
      "Social Media"
    ],
    "goals": [
      "Sales"
    ]
  },
  {
    "id": "ispa",
    "tags": [
      "E-commerce",
      "Product Marketing",
      "Social Media"
    ],
    "goals": [
      "Brand Awareness",
      "Sales"
    ]
  }
],unique=k=>[...new Set(projects.flatMap(d=>d[k]))].sort((a,b)=>a.localeCompare(b,'en'))
const preference=matchMedia('(prefers-reduced-motion: reduce)')
let reduce=preference.matches
let tag='',sel=$('select'),mq=matchMedia('(max-width:760px)')
unique('goals').forEach(g=>sel.add(new Option(g,g)))
function buttons(){for(let t of ['',...unique('tags')]){let a=document.createElement('button');a.textContent=t||'All Disciplines';a.dataset.tag=t;a.onclick=()=>{tag=t;filter()};$('#tags').append(a)}}
function filter(animate=true){
all('#tags button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.tag===tag))
let n=0
projects.forEach((d,i)=>{let show=(!tag||d.tags.includes(tag))&&(!sel.value||d.goals.includes(sel.value));let c=$('#card-'+d.id);c.hidden=!show;if(show){
  c.classList.remove('offset')
  n++
  if(animate && !reduce && c.animate && !c.classList.contains('awaiting-entry'))
    c.querySelector('.card').animate([{opacity:.65},{opacity:1}],{duration:230,delay:(n-1)*32,easing:'ease-out'})
}})
$('output').textContent=n+' of '+projects.length
$('.empty').hidden=!!n
}
function reset(){tag='';sel.value='';filter()}
buttons();filter(false);sel.onchange=filter;$('#reset').onclick=reset;$('.empty button').onclick=reset
function sizing(){all('details').forEach(el=>el.open=!mq.matches)}
sizing();mq.onchange=sizing


const cases={"oppo":"/case-studies/oppo-find-x9/","red-cross":"/case-studies/singapore-red-cross/","mbs":"/case-studies/marina-bay-sands/","mg":"/case-studies/mgs5-ev/","miniw":"/case-studies/miniw-mosquito-net/","ispa":"/case-studies/ispa-showerhead/"}
function route(){
 const [key,part]=location.hash.slice(1).split('/')
 const id=key.replace(/^case-/,'').replace(/^redcross$/,'red-cross')
 if(Object.hasOwn(cases,id)){
   location.replace(cases[id]+(part?'#'+id+'/'+part:''))
   return
 }
 if(key==='work'){
   reset()
   if(part){
     try{tag=decodeURIComponent(part).replace(/ \(DV360\)$/,'')}catch{return}
     if(!unique('tags').includes(tag)) tag=''
     filter()
     $('#filters').open=true
   }
   $('#work').scrollIntoView()
 }
}
window.addEventListener('hashchange',route)
route()


function initMotion(){
 const heading=$('.intro h1')
 if(!heading.animate || !window.IntersectionObserver)return
 const text=heading.textContent
 heading.setAttribute('aria-label',text)
 const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
   node.replaceWith(...node.data.split(/(\s+)/).map(part=>{
     if(!part.trim())return part
     const word=document.createElement('span')
     word.className='word';word.textContent=part
     return word
   }))
 }
 const playing=new Set(),frames=new Map()
 function enter(element,distance,delay){
   if(reduce)return
   const effect=element.animate([
     {opacity:0,transform:'translateY('+distance+'px)'},
     {opacity:1,transform:'translateY(0)'}
   ],{duration:550,delay,fill:'backwards',easing:'cubic-bezier(.2,.72,.25,1)'})
   playing.add(effect)
   effect.onfinish=effect.oncancel=()=>playing.delete(effect)
 }
 function headline(){all('.intro .word').forEach((el,i)=>enter(el,14,i*58))}
 function count(el){
   if(reduce)return
   const final=el.dataset.final, target=Number(final.slice(0,-1).replace(/,/g,''))
   const format=new Intl.NumberFormat('en-US',{minimumFractionDigits:final.includes('.')?1:0,maximumFractionDigits:final.includes('.')?1:0})
   const start=performance.now()
   function tick(now){
     const t=Math.min(1,Math.max(0,(now-start)/1250))
     if(t===1){el.textContent=final;frames.delete(el);return}
     el.textContent=format.format(target*(1-(1-t)**3))+final.slice(-1)
     frames.set(el,requestAnimationFrame(tick))
   }
   tick(start)
 }
 const observer=new IntersectionObserver(entries=>{
   let i=0
   for(const entry of entries){
     if(!entry.isIntersecting)continue
     const el=entry.target
     observer.unobserve(el)
     if(el===results)figures.forEach(count)
     else {
       el.classList.remove('awaiting-entry')
       if(!el.matches(':focus-within'))enter(el,16,70*i++)
     }
   }
 },{threshold:.12})
 const cards=all('.gallery article'),figures=all('.impact b'),results=$('.impact > div')
 for(const el of figures){
   el.dataset.final=el.textContent
   el.parentElement.setAttribute('aria-label',el.textContent+' '+el.nextSibling.textContent.trim())
 }
 function stop(){
   for(const a of playing)a.cancel()
   playing.clear()
   for(const [el,id] of frames){cancelAnimationFrame(id);el.textContent=el.dataset.final}
   frames.clear()
 }
 function setMotion(value){
   reduce=value;stop()
   if(reduce)for(const card of cards)card.classList.remove('awaiting-entry')
 }
 preference.addEventListener('change',e=>setMotion(e.matches))
 if(!location.hash||location.hash==='#home')headline()
 for(const card of cards){
   if(!reduce)card.classList.add('awaiting-entry')
   observer.observe(card)
 }
 observer.observe(results)
}
initMotion()

function setupReviews(){
 const track=$('.quotes'), controls=$('.review-controls')
 const buttons=all('.review-controls [aria-current]'), reviews=$('#reviews')
 let visible=false,hover=false,touch=false,timer
 const current=()=>Math.round(track.scrollLeft/Math.max(track.clientWidth,1))
 function update(){
   buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===current())))
 }
 function schedule(){
   clearTimeout(timer)
   if(visible&&!reduce&&!hover&&!touch&&!reviews.contains(document.activeElement)&&!document.hidden)
     timer=setTimeout(()=>go((current()+1)%buttons.length),11000)
 }
 function go(index){
   track.scrollTo({left:index*track.clientWidth,behavior:reduce?'instant':'smooth'})
   schedule()
 }
 buttons.forEach((b,i)=>b.onclick=()=>go(i))
 track.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     go((current()+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length)
   }
 }
 track.onscroll=update
 reviews.onpointerenter=e=>{if(e.pointerType!=='touch'){hover=true;schedule()}}
 reviews.onpointerleave=()=>{hover=false;schedule()}
 reviews.onfocusin=schedule
 reviews.onfocusout=()=>queueMicrotask(schedule)
 reviews.ontouchstart=()=>{touch=true;schedule()}
 reviews.ontouchend=reviews.ontouchcancel=()=>{touch=false;schedule()}
 document.addEventListener('visibilitychange',schedule)
 preference.addEventListener('change',schedule)
 if(window.IntersectionObserver)new IntersectionObserver(([e])=>{
   visible=e.intersectionRatio>=.55;schedule()
 },{threshold:[0,.55]}).observe(track)

 controls.hidden=false;update();schedule()
}
setupReviews()
