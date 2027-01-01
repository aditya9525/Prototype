const $=s=>document.querySelector(s),nav=$('header nav'),modal=$('dialog'),content=$('#content'),stream=$('#stream'),branch=$('#branch'),query=$('#query')
const icons={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',wallet:'M20 8V6H5Q2 6 3 9V19Q3 21 6 21H21V8H6M4 6L18 2V6M21 12H15V17H21',file:'M14 2H5V22H20V8L14 2V8H20M8 15L11 18 16 12',pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',bookmark:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',menu:'M3 6H21M3 12H21M3 18H21',search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16L21 22',headset:'M3 14V11a9 9 0 1 1 18 0V16Q21 21 15 21H12M3 12H7V18H4Q3 18 3 17ZM21 12H17V18H20',cap:'M1 9L12 4 23 9 12 14Z M5 11V16Q12 21 19 16V11M23 9V16'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('footer .identity').prepend($('.brand').cloneNode(true))
const courses=['Engineering','Medical','Management','Law','Computer Science','Design'],subjects=[['Computer Science','Mechanical','Civil'],['MBBS','BDS','Nursing'],['BBA','MBA'],['BA LLB','BBA LLB'],['BCA','MCA'],['Visual Design','Product Design']]
const colleges=[['Cedar Valley Institute','Bengaluru',[0,2,4,5]],['Whitefield University','Chennai',[1,3,2]],['Greenview College','Pune',[0,4,5]],['Eastbridge University','Kolkata',[1,3,4]],['Lakecrest Institute','Hyderabad',[0,2,5]],['Aravalli College','Jaipur',[1,2,3]]]
const options=arr=>arr.map(x=>'<option>'+x+'</option>').join('')
stream.innerHTML='<option value="">All streams</option>'+options(courses)
$('.courses').innerHTML=courses.map((s,i)=>`<button onclick="filterBy('${s}');location.hash='colleges'"><span class="still"><img width="500" height="500" src="subject${i}.webp" alt=""></span><span>${s}</span></button>`).join('')
function filterBy(s){query.value='';stream.value=s;change()}
function change(){branch.innerHTML='<option value="">All branches & courses</option>'+options(stream.value?subjects[courses.indexOf(stream.value)]:subjects.flat());render()}
stream.onchange=change;branch.onchange=query.oninput=render
let saved=JSON.parse(localStorage.getItem('shortlist')||'[]')
function toggle(i){saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];localStorage.setItem('shortlist',JSON.stringify(saved));syncSaved();if(modal.open)profile(i)}
function syncSaved(){
const savedTotal=saved.length+JSON.parse(localStorage.getItem('college-extra-saved')||'[]').length;$('#total').textContent=savedTotal
document.querySelectorAll('.save').forEach(x=>x.setAttribute('aria-pressed',saved.includes(Number(x.dataset.id))))
$('.saved').innerHTML=icon('bookmark')+(savedTotal?'<b>'+savedTotal+'</b>':'')
}
function render(){
syncSaved()
const matches=[]
$('#results').innerHTML=colleges.map(([name,city,ids],i)=>{
if(!(name+' '+city).toLowerCase().includes(query.value.trim().toLowerCase())||!ids.some(j=>(!stream.value||courses[j]===stream.value)&&(!branch.value||subjects[j].includes(branch.value))))return ''
matches.push({city,ids})
let chosen=ids.includes(courses.indexOf(stream.value))?[courses.indexOf(stream.value)]:ids
let programs=chosen.flatMap(j=>subjects[j])
let labels=branch.value?[branch.value]:stream.value?programs:ids.map(j=>subjects[j][0])
return `<article class="card"><div class="photo"><img src="campus${i}.webp" alt=""><span class="place glass">${icon('pin')}${city}</span><button class="save" data-id="${i}" aria-label="Save ${name}" aria-pressed="${saved.includes(i)}" onclick="toggle(${i})">${icon('bookmark')}</button></div><div class="pad"><h3>${name}</h3><div class="labels">${labels.slice(0,3).map(t=>'<span>'+t+'</span>').join('')}</div><button class="link" onclick="profile(${i})">View courses</button></div></article>`}).join('')||'<p>No matches. Try another city or reset the filters.</p>'
const branches=new Set(matches.flatMap(({ids})=>ids.filter(id=>!stream.value||courses[id]===stream.value).flatMap(id=>subjects[id])).filter(name=>!branch.value||branch.value===name))
const counts=[matches.length,branches.size,new Set(matches.map(item=>item.city)).size]
$('#found').textContent=counts[0]+(counts[0]===1?' college':' colleges')
document.querySelectorAll('#stats .metric').forEach((el,i)=>{
 const val=counts[i],number=el.querySelector('strong')
 const nouns=[['College','Colleges'],['Course','Courses'],['City','Cities']]
 if(number.dataset.value===String(val))return
 number.dataset.value=val
 number.textContent=val
 el.querySelector('span').textContent=nouns[i][val===1?0:1]
 el.setAttribute('aria-label',val+' '+el.querySelector('span').textContent)
 if(el.closest('.counting'))bounceStat(el,i)
})
}

change()
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function profile(i){let [name,city,ids]=colleges[i]; show('<h2>'+name+'</h2><p>'+city+' · Sample courses</p>'+ids.map(j=>'<br><strong>'+courses[j]+'</strong><p>'+subjects[j].join(' · ')+'</p>').join('')+'<button class="btn" onclick="book()">Discuss courses</button>')}
function shortlist(){location.href='colleges.html?saved=1'}
function book(preference=stream.value){show(`<h2>Plan your counselling session</h2><p>Preview only. Your details won’t be sent or stored.</p><form><label>First name<input required maxlength="50" pattern=".*\\S.*" autocomplete="given-name"></label><label>Mobile number<input type="tel" required pattern="[0-9]{10}" placeholder="10-digit Indian number"></label><label>Interested in<select><option>Still deciding</option>${options(courses)}</select></label><label>Preferred time<select><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><button class="btn">Review request</button></form>`)
let f=$('form');f.elements[2].value=preference||'Still deciding';f.onsubmit=e=>{e.preventDefault();let values=Array.from(f.elements,x=>x.value);f.hidden=true;let review=document.createElement('article');review.innerHTML='<br><h3>Session request</h3><p style="white-space:pre-line"></p><br><button class="link">Edit details</button> &nbsp; <button class="btn" onclick="modal.close()">Close preview</button>';review.querySelector('p').textContent=values.join('\n')+'No appointment has been booked.';review.querySelector('button').onclick=()=>{review.remove();f.hidden=false};content.append(review)}}
$('#tasks').innerHTML=['Collect school marksheets','Prepare photo and signature scans','Keep ID documents ready','Save entrance scorecards if required','Check deadlines and application fees'].map((x,i)=>`<label><input type="checkbox" ${localStorage['task'+i]==='true'?'checked':''}>${x}</label>`).join('')
function update(){let n=$('#tasks').querySelectorAll(':checked').length;$('#arc').style.strokeDashoffset=100-20*n;$('#percent').textContent=n*20+'%';$('#count').textContent=n===5?'All five items ready':n+' of 5 complete'}
update()
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))nav.classList.remove('open')})
let observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{rootMargin:'0px 0px 60px'})
document.querySelectorAll('section:not(.hero)').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
function highlight(){nav.querySelectorAll('a[href^="#"]').forEach(a=>{const section=$(a.hash);if(section)a.classList.toggle('active',section.getBoundingClientRect().top<=140&&section.getBoundingClientRect().bottom>140)})}
addEventListener('scroll',highlight);highlight()
const featured=['Medical','Engineering','Management'],titles=['Medicine','Engineering','Management'],motion=matchMedia('(prefers-reduced-motion: reduce)')
let current=0,paused=motion.matches,elapsed=0,last=performance.now()
function explore(i=current){filterBy(featured[i]);location.hash='colleges'}
$('.choices').innerHTML=featured.map((name,i)=>`<button class="glass" onclick="slide(${i})" aria-pressed="${i===0}"><img src="slide${i}.webp" alt="">${name}</button>`).join('')
function slide(i){
current=(i+3)%3;elapsed=0
document.querySelectorAll('.scene img').forEach((x,k)=>x.classList.toggle('on',k===current))
document.querySelectorAll('.choices button').forEach((x,k)=>x.setAttribute('aria-pressed',k===current))
$('#num').textContent='0'+(current+1)
let title=$('#field');title.textContent=titles[current];title.classList.toggle('long',current!==0)
if(!motion.matches)title.animate([{opacity:0,transform:'translateY(24px)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'none'}],{duration:750,easing:'cubic-bezier(.2,.8,.2,1)'})
}
function playback(){
$('#pause').innerHTML='<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="'+(paused?'M6 3L21 12 6 21Z':'M5 4H10V20H5ZM14 4H19V20H14Z')+'"/></svg>'
$('#pause').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
$('.hero').classList.toggle('paused',paused)
}
$('#pause').onclick=()=>{paused=!paused;playback()}
playback()
const bar=$('.line div'),hero=$('.hero')
let inView=true
new IntersectionObserver(e=>inView=e[0].isIntersecting).observe(hero)
function loop(t){if(inView&&!paused&&!modal.open&&!document.hidden){elapsed+=Math.min(100,t-last);if(elapsed>=6800)slide(current+1)}
last=t;bar.style.transform='scaleX('+elapsed/6800+')';requestAnimationFrame(loop)}
requestAnimationFrame(loop)
let start
hero.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
hero.addEventListener('touchend',e=>{let end=e.changedTouches[0],d=start.clientX-end.clientX;if(Math.abs(d)>60&&Math.abs(d)>Math.abs(end.clientY-start.clientY))slide(current+Math.sign(d))})
function sticky(){$('header').classList.toggle('solid',scrollY>40)}
addEventListener('scroll',sticky);sticky()
function privacy(){show('<h2>Privacy & local data</h2><p>Your shortlist and checklist are stored in this browser. Clear them here to remove your saved selections. The counselling preview does not send your form details.</p><button class="btn" onclick="clearLocal()">Clear saved selections</button>')}
function clearLocal(){saved=[];localStorage.removeItem('shortlist');localStorage.removeItem('college-extra-saved');document.querySelectorAll('#tasks input').forEach((x,i)=>{x.checked=false;localStorage.removeItem('task'+i)});update();render();modal.close()}
function notice(){show('<h2>Admissions disclaimer</h2><p>This design preview uses fictional college profiles and illustrative images. Check eligibility, fees and deadlines with the relevant college. Counselling requests are for demonstration only.</p>')}
function budget(){
show('<h2>Yearly college costs</h2><p>Enter estimated amounts in rupees.</p>'+['Annual tuition','Monthly housing and meals','Monthly travel','Annual books and supplies'].map((name,i)=>'<label>'+name+'<input type="number" inputmode="decimal" min="0" placeholder="₹ 0" data-months="'+(i===1||i===2?12:1)+'"></label>').join('')+'<div class="estimate">Estimated annual total <strong aria-live="polite">₹0</strong></div>')
const costs=[...content.querySelectorAll('input')]
costs.forEach(x=>x.oninput=()=>{$('.estimate strong').textContent=costs.some(y=>y.valueAsNumber<0)?'Enter positive amounts':'₹'+costs.reduce((sum,y)=>sum+Number(y.value)*Number(y.dataset.months),0).toLocaleString('en-IN',{maximumFractionDigits:2})})
}
document.querySelectorAll('.answers details').forEach(item=>item.addEventListener('toggle',()=>{
if(item.open)document.querySelectorAll('.answers details').forEach(other=>{if(item!==other)other.open=false})
}))

const prep=$('.prep'),tasks=[...document.querySelectorAll('#tasks input')]
let counterFrame
function rollPercent(start,end){
  cancelAnimationFrame(counterFrame)
  if(motion.matches){$('#percent').textContent=end+'%';return}
  const begin=performance.now()
  function frame(t){
    const progress=Math.min(1,Math.max(0,(t-begin)/620))
    $('#percent').textContent=Math.round(start+(end-start)*(1-(1-progress)**3))+'%'
    if(progress<1)counterFrame=requestAnimationFrame(frame)
  }
  counterFrame=requestAnimationFrame(frame)
}
tasks.forEach((input,i)=>{
 input.parentElement.style.setProperty('--order',i)
 input.onchange=()=>{
   const start=parseInt($('#percent').textContent)
   localStorage['task'+i]=input.checked
   update()
   const end=tasks.filter(x=>x.checked).length*20
   rollPercent(start,end)
   if(!motion.matches){
     $('.ring').animate([{scale:1},{scale:1.1},{scale:1}],{duration:460})
     if(input.checked)fireTask(input,end===100)
   }
 }
})
const sectionsObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
   const section=entry.target
   if(entry.intersectionRatio>=.15&&!section.classList.contains('in-motion')){
     section.classList.add('in-motion')
     if(section.id==='checklist'){
       const end=tasks.filter(x=>x.checked).length*20
       rollPercent(0,end)
       if(!motion.matches)$('#arc').animate([{strokeDashoffset:100},{strokeDashoffset:100-end}],{duration:620,easing:'ease-out'})
     }
   }else if(!entry.isIntersecting)section.classList.remove('in-motion')
 }
},{threshold:[0,.15]})
sectionsObserver.observe($('#checklist'))
sectionsObserver.observe($('#cta'))

function bounceStat(el,index){
 const number=el.querySelector('strong'),goal=Number(number.dataset.value)
 cancelAnimationFrame(el.raf)
 if(motion.matches){number.textContent=goal;return}
 const delay=index*115
 el.style.setProperty('--delay',delay+'ms')
 const start=performance.now()+delay
 const count=t=>{
   const p=Math.min(1,Math.max(0,(t-start)/760))
   number.textContent=Math.round(goal*(1-(1-p)**2))
   if(p<1)el.raf=requestAnimationFrame(count)
 }
 el.raf=requestAnimationFrame(count)
 for(const target of [number,el.querySelector('svg')]){
   target.animate([
    {transform:'translateY(16px) scale(.7)',opacity:0},
    {transform:'translateY(-12px) scale(1.08)',opacity:1,offset:.35},
    {transform:'translateY(3px) scale(.96)',offset:.56},
    {transform:'translateY(-4px) scale(1.03)',offset:.77},
    {transform:'none',opacity:1}
   ],{duration:880,delay,fill:'backwards',easing:'ease-out'})
 }
}
const statObserver=new IntersectionObserver(([entry])=>{
 if(entry.intersectionRatio>=.38&&!entry.target.classList.contains('counting')){
   entry.target.classList.add('counting')
   entry.target.querySelectorAll('.metric').forEach(bounceStat)
 }else if(!entry.isIntersecting)entry.target.classList.remove('counting')
},{threshold:[0,.38]})
statObserver.observe($('#stats'))

const fromAbout=new URLSearchParams(location.search);if(fromAbout.has('stream')&&courses.includes(fromAbout.get('stream')))filterBy(fromAbout.get('stream'));if(fromAbout.get('action')==='shortlist')shortlist();if(fromAbout.has('action')||fromAbout.has('stream'))history.replaceState(null,'',location.pathname+location.hash);