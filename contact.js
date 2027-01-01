const $=s=>document.querySelector(s),nav=$('header nav'),modal=$('dialog'),content=$('#content');
const icons={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',wallet:'M20 8V6H5Q2 6 3 9V19Q3 21 6 21H21V8H6M4 6L18 2V6M21 12H15V17H21',file:'M14 2H5V22H20V8L14 2V8H20M8 15L11 18 16 12',pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',bookmark:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',menu:'M3 6H21M3 12H21M3 18H21',search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16L21 22',headset:'M3 14V11a9 9 0 1 1 18 0V16Q21 21 15 21H12M3 12H7V18H4Q3 18 3 17ZM21 12H17V18H20',cap:'M1 9L12 4 23 9 12 14Z M5 11V16Q12 21 19 16V11M23 9V16'}
Object.assign(icons,{compass:'M12 2A10 10 0 1 0 12 22A10 10 0 0 0 12 2M16 8L14 14L8 16L10 10Z',target:'M12 2A10 10 0 1 0 12 22A10 10 0 0 0 12 2M12 6A6 6 0 1 0 12 18A6 6 0 0 0 12 6M12 10A2 2 0 1 0 12 14A2 2 0 0 0 12 10'});
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
Object.assign(icons,{mail:'M3 5H21V19H3ZM3 5L12 13L21 5',phone:'M7 3H4Q2 3 3 6Q7 18 18 21Q21 22 21 19V16L16 13L14 16Q9 13 8 10L11 8Z',chat:'M21 11A9 9 0 0 1 8 19L3 21L5 16A9 9 0 1 1 21 11M8 10H16M8 14H13',video:'M3 5H16V19H3ZM16 9L22 5V19L16 15',chevron:'M9 6L15 12L9 18',send:'M22 2L15 22L11 13L2 9ZM11 13L22 2',external:'M13 4H20V11M20 4L10 14M10 5H4V20H19V14'});
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('footer .identity').prepend($('.brand').cloneNode(true))

const courses=["Engineering","Medical","Management","Law","Computer Science","Design"];const options=arr=>arr.map(x=>"<option>"+x+"</option>").join("");
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function book(){chooseMethod('Video session',true)}
function notice(){show('<h2>Admissions disclaimer</h2><p>This design preview uses fictional college profiles and illustrative images. Check eligibility, fees and deadlines with the relevant college. Counselling requests are for demonstration only.</p>')}

function shortlist(){location.href='colleges.html?saved=1'}
function explore(i){location.href='colleges.html?stream='+encodeURIComponent(['Medical','Engineering','Management'][i])}
function privacy(){show('<h2>Privacy & local data</h2><p>Your shortlist and checklist are stored in this browser. Clear them here to remove your saved selections. The counselling preview does not send your form details.</p><button class="btn" onclick="clearLocal()">Clear saved selections</button>')}
function clearLocal(){localStorage.removeItem('shortlist');localStorage.removeItem('college-extra-saved');for(let i=0;i<5;i++)localStorage.removeItem('task'+i);modal.close();savedBadge()}
function savedBadge(){let count=0;try{count=JSON.parse(localStorage.getItem('shortlist')||'[]').length+JSON.parse(localStorage.getItem('college-extra-saved')||'[]').length}catch{}$('.saved').innerHTML=icon('bookmark')+(count?'<b>'+count+'</b>':'')}
savedBadge();const motion=matchMedia('(prefers-reduced-motion: reduce)');function sticky(){$('header').classList.toggle('solid',scrollY>40)}addEventListener('scroll',sticky,{passive:true});sticky();
$('.menu').setAttribute('aria-expanded','false');$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',String(nav.classList.toggle('open')));document.addEventListener('click',e=>{if(!e.target.closest('header')){nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}});
const form=$('#enquiry-form'),review=$('#enquiry-review'),streamSelect=form.elements.stream,courseSelect=form.elements.course;
const branches={
 Engineering:['Computer Science','Mechanical','Civil','Electronics (ECE)','Electrical','AI & Data Science'],
 Medical:['MBBS','BDS','Nursing','BAMS','BHMS','BPT'],
 Management:['BBA','MBA','PGDM','Finance','Marketing','Human Resources'],
 Law:['LLB','BA LLB','BBA LLB','LLM'],
 'Computer Science':['BCA','MCA','B.Sc Computer Science'],
 Design:['B.Des','M.Des','Visual Design','Product Design','Fashion Design'],
 'Still deciding':['Not sure yet']
};
function updateCourses(){courseSelect.replaceChildren(new Option(streamSelect.value?'Select course (optional)':'Select stream first',''));(branches[streamSelect.value]||[]).forEach(x=>courseSelect.add(new Option(x,x)));courseSelect.disabled=!streamSelect.value}
streamSelect.addEventListener('change',updateCourses);updateCourses();
function chooseMethod(method,focus=false){if(form.hidden){review.hidden=true;form.hidden=false}form.elements.method.value=method;markMethod();if(focus){$('#enquiry').scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});form.elements.name.focus({preventScroll:true});}}
function markMethod(){document.querySelectorAll('.channel').forEach(el=>{const active=el.dataset.method===form.elements.method.value;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))})}
document.querySelectorAll('.channel').forEach(el=>el.addEventListener('click',()=>chooseMethod(el.dataset.method,true)));
form.querySelectorAll('[name=method]').forEach(el=>el.addEventListener('change',markMethod));markMethod();
form.elements.message.addEventListener('input',()=>$('#message-count').textContent=form.elements.message.value.length);
form.elements.phone.addEventListener('input',()=>{form.elements.phone.value=form.elements.phone.value.replace(/\D/g,'').slice(0,10)});
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);review.replaceChildren();
const h=document.createElement('h3');h.textContent='Review your enquiry';const p=document.createElement('p');p.textContent='Your details are ready to review. No enquiry has been sent.'; const dl=document.createElement('dl');
for(const [label,key] of [['Name','name'],['Mobile','phone'],['Email','email'],['Stream','stream'],['Course','course'],['City','city'],['Contact method','method'],['Question','message']]){const term=document.createElement('dt'),desc=document.createElement('dd');term.textContent=label;desc.textContent=(key==='phone'?'+91 ':'')+(data.get(key)||'Not specified');dl.append(term,desc)}
const edit=document.createElement('button');edit.type='button';edit.className='send-btn';edit.textContent='Edit enquiry';edit.onclick=()=>{review.hidden=true;form.hidden=false;form.elements.name.focus()};
const done=document.createElement('button');done.type='button';done.className='text-link';done.textContent='Clear and start again';done.onclick=()=>{form.reset();updateCourses();markMethod();$('#message-count').textContent='0';review.replaceChildren();review.hidden=true;form.hidden=false;form.elements.name.focus()};
review.append(h,p,dl,edit,done);form.hidden=true;review.hidden=false;review.focus();});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px 40px'});
document.querySelectorAll('.scroll-reveal').forEach(el=>{el.classList.add('will-animate');reveal.observe(el)});
