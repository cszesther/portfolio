const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const projects=[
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
    "tags": ["E-commerce","Product Marketing","Social Media"],
    "goals": ["Brand Awareness", "Sales"]
  }
],unique=k=>[...new Set(projects.flatMap(d=>d[k]))].sort((a,b)=>a.localeCompare(b,'en'))
let tag='',sel=$('select'),mq=matchMedia('(max-width:760px)')
unique('goals').forEach(g=>sel.add(new Option(g,g)))
function buttons(){for(let t of ['',...unique('tags')]){let a=document.createElement('button');a.textContent=t||'All Disciplines';a.dataset.tag=t;a.onclick=()=>{tag=t;filter()};$('#tags').append(a)}}
function filter(){
all('#tags button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.tag===tag))
let n=0
projects.forEach((d,i)=>{let show=(!tag||d.tags.includes(tag))&&(!sel.value||d.goals.includes(sel.value));let c=$('#card-'+d.id);c.hidden=!show;if(show)c.classList.toggle('offset',++n%2===1)})
$('output').textContent=n+' of '+projects.length
$('.empty').hidden=!!n
}
function reset(){tag='';sel.value='';filter()}
buttons();reset();sel.onchange=filter;$('#reset').onclick=reset;$('.empty button').onclick=reset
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
