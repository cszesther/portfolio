const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const reel=$('.reel'),slides=all('.reel figure'),dots=all('.reel-dots button')
function caption(label,count,i){
 const position=(i+1)+' / '+slides.length
 if(count)count.textContent=position
 label.textContent=(count?'':position+' · ')+slides[i].dataset.label
}
let index=-1,drag=null
function offset(i){return slides[i].offsetLeft+(slides[i].offsetWidth-reel.clientWidth)/2}
function indicate(i){
 if(i===index)return
 index=i
 dots.forEach((b,j)=>b.setAttribute('aria-current',i===j))
 caption($('.reel-label'),$('.slide-count'),i)
}
function nearest(){return slides.reduce((n,s,i)=>Math.abs(offset(i)-reel.scrollLeft)<Math.abs(offset(n)-reel.scrollLeft)?i:n,0)}
function move(i,instant=false){
 i=Math.max(0,Math.min(slides.length-1,i))
 reel.scrollTo({left:offset(i),behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 if(instant)indicate(i)
}
function fit(i){
 if(!reel.clientWidth)return
 move(i,true)
}
new ResizeObserver(()=>fit(Math.max(0,index))).observe(reel)
dots.forEach((b,i)=>b.onclick=()=>move(i))
reel.onscroll=()=>indicate(nearest())
const viewer=$('#viewer')
let opened=0,suppress=false
function showImage(i){
 opened=Math.max(0,Math.min(slides.length-1,i))
 const img=slides[opened].querySelector('img'),full=$('#viewer img')
 full.src=img.src;full.alt=img.alt
 caption($('#photo-label'),$('.photo-count'),opened)
 $('#prev-photo').disabled=opened===0
 $('#next-photo').disabled=opened===slides.length-1
 if(!viewer.open)viewer.showModal()
 move(opened,true)
}
$('#close-photo').onclick=()=>viewer.close()
$('#prev-photo').onclick=()=>showImage(opened-1)
$('#next-photo').onclick=()=>showImage(opened+1)
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showImage(opened+(e.key==='ArrowRight'?1:-1))}
}
let touchStart
viewer.ontouchstart=e=>{touchStart=e.touches.length===1?e.touches[0].clientX:null}
viewer.ontouchend=e=>{if(touchStart==null)return;const delta=touchStart-e.changedTouches[0].clientX;if(Math.abs(delta)>55)showImage(opened+Math.sign(delta));touchStart=null}
reel.onclick=()=>{if(!suppress)showImage(nearest())}
reel.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();showImage(nearest());return}
 const to={ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:slides.length-1}[e.key]
 if(typeof to==='number'){e.preventDefault();move(to)}
}
reel.onpointerdown=e=>{
 suppress=false; if(e.pointerType!=='mouse'||e.button!==0)return
 drag={x:e.clientX,left:reel.scrollLeft,i:index}
 reel.classList.add('drag');reel.setPointerCapture(e.pointerId)
}
reel.onpointermove=e=>{if(drag)reel.scrollLeft=drag.left+drag.x-e.clientX}
reel.onpointerup=e=>{
 if(!drag)return
 let i=nearest(),diff=drag.x-e.clientX
 suppress=Math.abs(diff)>5
 if(!suppress)i=drag.i
 else if(Math.abs(diff)>45&&i===drag.i)i+=Math.sign(diff)
 drag=null;reel.classList.remove('drag');move(i<0?index:i)
}
reel.onpointercancel=()=>{drag=null;reel.classList.remove('drag')}

if(location.hash==='#red-cross/creators'){
 fit(3)
 reel.scrollIntoView()
} else fit(0)
