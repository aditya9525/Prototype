const $=s=>document.querySelector(s),nav=$('header nav'),modal=$('dialog'),content=$('#content');
const icons={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',wallet:'M20 8V6H5Q2 6 3 9V19Q3 21 6 21H21V8H6M4 6L18 2V6M21 12H15V17H21',file:'M14 2H5V22H20V8L14 2V8H20M8 15L11 18 16 12',pin:'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',bookmark:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',menu:'M3 6H21M3 12H21M3 18H21',search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16L21 22',headset:'M3 14V11a9 9 0 1 1 18 0V16Q21 21 15 21H12M3 12H7V18H4Q3 18 3 17ZM21 12H17V18H20',cap:'M1 9L12 4 23 9 12 14Z M5 11V16Q12 21 19 16V11M23 9V16'}
Object.assign(icons,{compass:'M12 2A10 10 0 1 0 12 22A10 10 0 0 0 12 2M16 8L14 14L8 16L10 10Z',target:'M12 2A10 10 0 1 0 12 22A10 10 0 0 0 12 2M12 6A6 6 0 1 0 12 18A6 6 0 0 0 12 6M12 10A2 2 0 1 0 12 14A2 2 0 0 0 12 10'});
Object.assign(icons,{sliders:'M4 7H20M4 12H20M4 17H20M8 5V9M16 10V14M10 15V19',info:'M12 2A10 10 0 1 0 12 22A10 10 0 0 0 12 2M12 11V17M12 7V7.1',compare:'M3 5H21M3 19H21M7 5V19M17 5V19',check:'M4 12L9 17L20 6'});
Object.assign(icons,{
grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
engineering:'M3 17L8 7L12 15L16 7L21 17M3 17H21M6 17V20M18 17V20M8 7V4M16 7V4M12 15V17',
medical:'M4 3V9A5 5 0 0 0 14 9V3M2 3H6M12 3H16M9 14V16A5 5 0 0 0 19 16V13M19 13A2 2 0 1 0 19 9A2 2 0 1 0 19 13',
management:'M3 7H21V20H3ZM8 7V4H16V7M3 12L12 15L21 12M10 13V16H14V13',
law:'M12 3V21M5 21H19M3 7L21 7M6 7L2 15H10ZM18 7L14 15H22Z',
computer:'M3 4H21V16H3ZM9 20H15M12 16V20M8 8L6 10L8 12M16 8L18 10L16 12M13 7L11 13',
design:'M12 3L21 12L12 21L3 12ZM12 3V12H21M3 12H12V21',
});
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('footer .identity').prepend($('.brand').cloneNode(true))


const courses=collegeStreams.map(s=>s.name),options=arr=>arr.map(x=>'<option>'+x+'</option>').join('');
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function book(preference=state.stream){show(`<h2>Plan your counselling session</h2><p>Preview only. Your details won’t be sent or stored.</p><form><label>First name<input required maxlength="50" pattern=".*\\S.*" autocomplete="given-name"></label><label>Mobile number<input type="tel" required pattern="[0-9]{10}" placeholder="10-digit Indian number"></label><label>Interested in<select><option>Still deciding</option>${options(courses)}</select></label><label>Preferred time<select><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><button class="btn">Review request</button></form>`)
let f=content.querySelector('form');f.elements[2].value=preference||'Still deciding';f.onsubmit=e=>{e.preventDefault();let values=Array.from(f.elements,x=>x.value);f.hidden=true;let review=document.createElement('article');review.innerHTML='<br><h3>Session request</h3><p style="white-space:pre-line"></p><br><button class="link">Edit details</button> &nbsp; <button class="btn" onclick="modal.close()">Close preview</button>';review.querySelector('p').textContent=values.join('\n')+'No appointment has been booked.';review.querySelector('button').onclick=()=>{review.remove();f.hidden=false};content.append(review)}}
function notice(){show('<h2>Admissions disclaimer</h2><p>This design preview uses fictional college profiles and illustrative images. Check eligibility, fees and deadlines with the relevant college. Counselling requests are for demonstration only.</p>')}


const motion=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);
const state={stream:courses.includes(params.get('stream'))?params.get('stream'):'',branch:'',city:'',type:'',fee:'',exam:'',q:params.get('q')||'',sort:'recommended',savedOnly:params.get('saved')==='1',page:1};
const filterKeys=['stream','branch','city','type','fee','exam','q'];
function getStored(key){try{return JSON.parse(localStorage.getItem(key)||'[]').filter(Number.isInteger)}catch{return []}}
let saved=new Set([...getStored('shortlist'),...getStored('college-extra-saved')].filter(id=>collegeCatalogue[id])),compare=new Set();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const feeText=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})+' lakh';
const allBranches=[...new Set(collegeStreams.flatMap(s=>s.branches))];
const cities=[...new Set(collegeCatalogue.map(c=>c.city))].sort();
const exams=[...new Set(collegeCatalogue.flatMap(c=>c.exams))].sort();
let toastTimeout;
function toast(text){const el=$('#college-toast');el.textContent=text;el.classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('visible'),2500)}
function selectOptions(el,items,placeholder,value){el.innerHTML='<option value="">'+placeholder+'</option>'+items.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');el.value=value}
function syncControls(){
 selectOptions($('#filter-stream'),courses,'All streams',state.stream);
 selectOptions($('#filter-branch'),state.stream?collegeStreams.find(s=>s.name===state.stream).branches:allBranches,'All branches / courses',state.branch);
 selectOptions($('#filter-city'),cities,'All cities',state.city);
 selectOptions($('#filter-exam'),exams,'All entrance exams',state.exam);
 $('#filter-fee').value=state.fee;$('#sort').value=state.sort;
 document.querySelectorAll('input[name="college-type"]').forEach(x=>x.checked=x.value===state.type);
 $('#search-college').value=state.q;$('#directory-search').value=state.q;['stream','branch','city','fee','exam'].forEach(k=>$('#filter-'+k).classList.toggle('has-selection',!!state[k]));
}
function updateURL(){let p=new URLSearchParams();if(state.stream)p.set('stream',state.stream);if(state.q)p.set('q',state.q);if(state.savedOnly)p.set('saved','1');history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash)}
function goDirectory(){document.getElementById('directory').scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'})}
function setFilter(key,value,scroll=false){state[key]=value;if(key==='stream'){state.branch='';state.savedOnly=false}state.page=1;syncControls();render();if(scroll)goDirectory()}
function reset(){filterKeys.forEach(k=>state[k]='');state.sort='recommended';state.savedOnly=false;state.page=1;syncControls();render()}
function matches(c){const branches=state.stream?(c.programs[state.stream]||[]):Object.values(c.programs).flat();const haystack=[c.name,c.city,c.state,c.type,...Object.keys(c.programs),...Object.values(c.programs).flat(),...c.exams,...(c.programs.Engineering?['BTech','B.Tech','BE','B.E.']:[]),...(Object.values(c.programs).flat().includes('Computer Science')?['CSE']:[]),...(Object.values(c.programs).flat().includes('Electronics (ECE)')?['Electronics','ECE']:[])].join(' ').toLowerCase();const q=state.q.trim().toLowerCase();return (!state.stream||!!c.programs[state.stream])&&(!state.branch||branches.includes(state.branch))&&(!state.city||c.city===state.city)&&(!state.type||c.type===state.type)&&(!state.fee||c.fee<=Number(state.fee))&&(!state.exam||c.exams.includes(state.exam))&&(!state.savedOnly||saved.has(c.id))&&(!q||q.split(/\s+/).every(word=>haystack.includes(word)))}
const categoryIcons=['engineering','medical','management','law','computer','design'];
function renderCategories(){
 const track=$('#stream-tabs');
 if(!track.children.length){
  track.innerHTML=collegeStreams.map((stream,i)=>'<button class="stream-tile" aria-pressed="false" data-stream="'+esc(stream.name)+'" style="--stream-delay:'+i*60+'ms"><div class="stream-card-top"><span class="stream-mark">'+icon(categoryIcons[i])+'</span><span class="stream-state">'+icon('check')+'</span></div><div class="stream-card-body"><strong>'+esc(stream.name)+'</strong><span class="stream-count">'+collegeCatalogue.filter(c=>c.programs[stream.name]).length+' colleges</span></div></button>').join('');
  track.querySelectorAll('[data-stream]').forEach(b=>b.onclick=()=>setFilter('stream',state.stream===b.dataset.stream?'':b.dataset.stream,true));
 }
 track.querySelectorAll('[data-stream]').forEach(b=>b.setAttribute('aria-pressed',String(state.stream===b.dataset.stream)));
 $('#all-streams').setAttribute('aria-pressed',String(!state.stream));$('#all-stream-count').textContent=collegeCatalogue.length;
}
function card(c,i){const branches=(state.stream?c.programs[state.stream]:Object.values(c.programs).flat())||[];const tags=state.branch?[state.branch,...branches.filter(b=>b!==state.branch)]:branches;return '<article class="directory-card" style="--stagger:'+i*65+'ms"><div class="directory-photo"><button class="cover-button" aria-label="View '+esc(c.name)+'" onclick="profile('+c.id+')"><img src="campus'+c.image+'.webp" alt="Illustrative campus of '+esc(c.name)+'" loading="lazy"></button><span class="college-type">'+c.type+'</span><button class="college-save" aria-label="'+(saved.has(c.id)?'Remove from shortlist: ':'Save college: ')+esc(c.name)+'" aria-pressed="'+saved.has(c.id)+'" onclick="toggleSave('+c.id+')">'+icon('bookmark')+'</button></div><div class="directory-card-body"><div class="college-location">'+icon('pin')+esc(c.city+', '+c.state)+'</div><button class="college-name" onclick="profile('+c.id+')">'+esc(c.name)+'</button><div class="college-programs">'+tags.slice(0,3).map(t=>'<span>'+esc(t)+'</span>').join('')+(tags.length>3?'<span>+'+(tags.length-3)+' more</span>':'')+'</div><div class="college-facts"><div><small>Example annual fee</small><strong>'+feeText(c.fee)+'</strong></div><div><small>Streams</small><strong>'+Object.keys(c.programs).length+' available</strong></div></div><div class="college-card-actions"><button class="college-details" onclick="profile('+c.id+')">View details</button><button class="college-compare" aria-pressed="'+compare.has(c.id)+'" onclick="toggleCompare('+c.id+')">'+icon(compare.has(c.id)?'check':'compare')+(compare.has(c.id)?'Added':'Compare')+'</button></div></div></article>'}
function render(){
 renderCategories();
 const list=collegeCatalogue.filter(matches);
 if(state.sort==='fee-asc')list.sort((a,b)=>a.fee-b.fee);if(state.sort==='fee-desc')list.sort((a,b)=>b.fee-a.fee);if(state.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 const pageSize=6,pages=Math.max(1,Math.ceil(list.length/pageSize));state.page=Math.min(state.page,pages);const start=(state.page-1)*pageSize;
 $('#directory-title').textContent=state.savedOnly?'Your shortlist':state.stream?state.stream+' colleges':'All colleges';
 $('#result-count').textContent=list.length?(start+1)+'–'+Math.min(start+pageSize,list.length)+' of '+list.length+' sample colleges':'No colleges found';
 $('#college-grid').innerHTML=list.length?list.slice(start,start+pageSize).map(card).join(''):'<div class="empty-state">'+icon(state.savedOnly?'bookmark':'search')+'<h3>'+(state.savedOnly?'Your shortlist is empty':'No matching colleges')+'</h3><p>'+(state.savedOnly?'Save campuses using the bookmark on each college card.':'Try a different keyword or clear some filters.')+'</p><button class="college-action" onclick="reset()">Explore all colleges</button></div>';
 $('#pagination').innerHTML=pages>1?'<button aria-label="Previous page" '+(state.page===1?'disabled':'')+' onclick="setPage('+(state.page-1)+')">‹</button>'+Array.from({length:pages},(_,i)=>'<button aria-label="Page '+(i+1)+'" aria-current="'+(state.page===i+1?'page':'false')+'" onclick="setPage('+(i+1)+')">'+(i+1)+'</button>').join('')+'<button aria-label="Next page" '+(state.page===pages?'disabled':'')+' onclick="setPage('+(state.page+1)+')">›</button>':'';
 const chips=filterKeys.filter(k=>state[k]).map(k=>'<button data-remove="'+k+'" aria-label="Remove '+esc(k)+' filter">'+esc(k==='fee'?'Up to ₹'+state[k]+' lakh':state[k])+' <span>×</span></button>').join('');
 $('#active-filters').innerHTML=chips;$('#filter-chip-row').hidden=!chips;document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>setFilter(b.dataset.remove,''));
 const count=filterKeys.filter(k=>state[k]).length;
 $('#filter-count').textContent=count||'';$('#filter-summary').textContent=count?count+' active · '+list.length+' matches':list.length+' colleges available';
 $('#academic-count').textContent=[state.stream,state.branch].filter(Boolean).length||'';
 $('#location-count').textContent=[state.city,state.type].filter(Boolean).length||'';
 $('#budget-count').textContent=state.fee?'1':'';$('#exam-count').textContent=state.exam?'1':'';
 $('#apply-filters').textContent='Show '+list.length+(list.length===1?' college':' colleges');$('#reset-filters').disabled=!count&&!state.savedOnly&&state.sort==='recommended';
 $('#saved-filter').setAttribute('aria-pressed',state.savedOnly);$('#saved-count').textContent=saved.size;$('.saved').innerHTML=icon('bookmark')+(saved.size?'<b>'+saved.size+'</b>':'');
 updateURL();renderTray()
}
function setPage(n){state.page=Math.max(1,n);render();goDirectory()}
function toggleSave(id){const add=!saved.has(id);if(add)saved.add(id);else saved.delete(id);localStorage.setItem('shortlist',JSON.stringify([...saved].filter(x=>x<6)));localStorage.setItem('college-extra-saved',JSON.stringify([...saved].filter(x=>x>=6)));render();toast(add?'College saved to your shortlist':'College removed from shortlist');if(modal.open&&modal.dataset.profile!==undefined)profile(Number(modal.dataset.profile))}
function shortlist(){state.savedOnly=true;state.page=1;filterKeys.forEach(k=>state[k]='');syncControls();render();goDirectory()}
function toggleCompare(id){if(compare.has(id))compare.delete(id);else if(compare.size>=3){toast('You can compare up to three colleges.');return}else compare.add(id);render();toast(compare.has(id)?'College added to comparison':'College removed from comparison')}
function renderTray(){const ids=[...compare];$('#compare-tray').hidden=!ids.length;$('#compare-caption').textContent=ids.length+' of 3 colleges selected';$('#compare-items').innerHTML=ids.map(id=>'<button class="compare-chip" aria-label="Remove '+esc(collegeCatalogue[id].name)+' from comparison" onclick="toggleCompare('+id+')">'+esc(collegeCatalogue[id].name)+' <span>×</span></button>').join('');const openBtn=$('#open-compare');openBtn.disabled=ids.length<2;openBtn.textContent=ids.length<2?'Select 1 more':'Compare now ('+ids.length+')';document.body.classList.toggle('has-compare',ids.length>0)}
function profile(id){const c=collegeCatalogue[id];if(!c)return;modal.classList.remove('wide-dialog');show('<div class="profile-photo"><img src="campus'+c.image+'.webp" alt="Illustrative campus"></div><h2>'+esc(c.name)+'</h2><p>'+esc(c.city+', '+c.state)+' · '+c.type+' · Sample profile</p><div class="profile-fee"><strong>'+feeText(c.fee)+'</strong><small>Example annual tuition</small></div><h3>Courses and streams</h3>'+Object.entries(c.programs).map(([k,v])=>'<div class="profile-group"><strong>'+esc(k)+'</strong><p>'+v.map(esc).join(' · ')+'</p></div>').join('')+'<h3>Example entry routes</h3><p>'+c.exams.map(esc).join(' · ')+'</p><p class="profile-note">Illustrative details only. Confirm fees, eligibility and entry routes with the actual institution.</p><div class="profile-buttons"><button class="college-action" onclick="bookProfile('+id+')">Discuss admission</button><button class="college-compare" onclick="toggleSave('+id+')">'+icon('bookmark')+(saved.has(id)?'Saved — remove':'Save college')+'</button></div>');modal.dataset.profile=id}
function openCompare(){let cs=[...compare].map(i=>collegeCatalogue[i]);if(cs.length<2)return;delete modal.dataset.profile;modal.classList.add('wide-dialog');const rows=[['Location',c=>c.city+', '+c.state],['College type',c=>c.type],['Example annual tuition',c=>feeText(c.fee)],['Streams',c=>Object.keys(c.programs).join(' · ')],['Courses',c=>Object.values(c.programs).flat().join(' · ')],['Example entry routes',c=>c.exams.join(' · ')]];show('<h2>Compare colleges</h2><p>Illustrative profiles and example tuition, for design demonstration.</p><div class="comparison-scroll"><table><thead><tr><th>College</th>'+cs.map(c=>'<th><img src="campus'+c.image+'.webp" alt=""><strong>'+esc(c.name)+'</strong></th>').join('')+'</tr></thead><tbody>'+rows.map(([l,f])=>'<tr><th>'+l+'</th>'+cs.map(c=>'<td>'+esc(f(c))+'</td>').join('')+'</tr>').join('')+'<tr><th>Details</th>'+cs.map(c=>'<td><button class="college-link" onclick="profile('+c.id+')">View details</button></td>').join('')+'</tr></tbody></table></div><button class="college-action" onclick="book()">Talk to a counsellor</button>')}
function explore(i){setFilter('stream',['Medical','Engineering','Management'][i],true)}
function privacy(){delete modal.dataset.profile;modal.classList.remove('wide-dialog');show('<h2>Privacy & local data</h2><p>Your shortlist and checklist are stored in this browser. Counselling requests are a local preview.</p><button class="college-action" onclick="clearLocal()">Clear saved selections</button>')}
function clearLocal(){saved.clear();localStorage.removeItem('shortlist');localStorage.removeItem('college-extra-saved');for(let i=0;i<5;i++)localStorage.removeItem('task'+i);modal.close();render()}
modal.addEventListener('close',()=>{delete modal.dataset.profile;modal.classList.remove('wide-dialog')});
const originalBook=book;book=function(preference=state.stream){delete modal.dataset.profile;modal.classList.remove('wide-dialog');originalBook(preference)}
const originalNotice=notice;notice=function(){delete modal.dataset.profile;modal.classList.remove('wide-dialog');originalNotice()}
$('#search-form').onsubmit=e=>{e.preventDefault();setFilter('q',$('#search-college').value.trim(),true)};
let searchTimer;
function handleSearch(e){clearTimeout(searchTimer);const input=e.target,other=input.id==='directory-search'?$('#search-college'):$('#directory-search');other.value=input.value;state.q=input.value.trim();state.page=1;searchTimer=setTimeout(render,200)}
$('#search-college').oninput=handleSearch;$('#directory-search').oninput=handleSearch;
$('#directory-search').addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(searchTimer);render()}});
document.querySelectorAll('[data-search]').forEach(b=>b.onclick=()=>{reset();setFilter('q',b.dataset.search,true)});
$('#all-streams').onclick=()=>{setFilter('stream','',true)};$('#reset-filters').onclick=reset;$('#clear-active').onclick=reset;
['stream','branch','city','fee','exam'].forEach(k=>$('#filter-'+k).onchange=e=>setFilter(k,e.target.value));document.querySelectorAll('input[name="college-type"]').forEach(el=>el.onchange=()=>{if(el.checked)setFilter('type',el.value)});$('#sort').onchange=e=>setFilter('sort',e.target.value);
$('#saved-filter').onclick=()=>{if(state.savedOnly){state.savedOnly=false;state.page=1;render()}else shortlist()};$('#clear-compare').onclick=()=>{compare.clear();render()};$('#open-compare').onclick=openCompare;
function drawer(open){const panel=$('#directory-filters');panel.classList.toggle('drawer-open',open);$('#filter-scrim').hidden=!open;document.body.classList.toggle('filter-open',open);$('#mobile-filter').setAttribute('aria-expanded',open);if(open){panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');$('#close-filters').focus()}else{panel.removeAttribute('role');panel.removeAttribute('aria-modal');if(innerWidth<=900)$('#mobile-filter').focus()}}
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!document.body.classList.contains('filter-open'))return;const focusable=[...$('#directory-filters').querySelectorAll('button:not(:disabled),select,input,summary')].filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
$('#mobile-filter').setAttribute('aria-expanded','false');$('#mobile-filter').onclick=()=>drawer(true);$('#close-filters').onclick=()=>drawer(false);$('#filter-scrim').onclick=()=>drawer(false);$('#apply-filters').onclick=()=>{drawer(false);goDirectory()};addEventListener('resize',()=>{if(innerWidth>900&&document.body.classList.contains('filter-open'))drawer(false)});
function sticky(){$('header').classList.toggle('solid',scrollY>40)}addEventListener('scroll',sticky,{passive:true});sticky();
$('.menu').setAttribute('aria-expanded','false');$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',String(nav.classList.toggle('open')));document.addEventListener('click',e=>{if(!e.target.closest('header')){nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.body.classList.contains('filter-open'))drawer(false);nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}});
$('#featured-track').innerHTML=[3,0,4,2,1,5].map(id=>{const c=collegeCatalogue[id];return '<button class="feature-card" onclick="profile('+id+')"><img src="campus'+c.image+'.webp" alt="Illustrative campus" loading="lazy"><div><small>'+esc(c.city)+'</small><strong>'+esc(c.name)+'</strong><span>'+Object.keys(c.programs).length+' academic streams</span></div></button>'}).join('');
function featureScroll(dir){const track=$('#featured-track');track.scrollBy({left:dir*(track.firstElementChild.offsetWidth+18),behavior:motion.matches?'instant':'smooth'})}$('#feature-prev').onclick=()=>featureScroll(-1);$('#feature-next').onclick=()=>featureScroll(1);
const track=$('#featured-track');function featureButtons(){$('#feature-prev').disabled=track.scrollLeft<2;$('#feature-next').disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2}track.addEventListener('scroll',featureButtons,{passive:true});new ResizeObserver(featureButtons).observe(track);
document.querySelectorAll('.college-faq details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)document.querySelectorAll('.college-faq details').forEach(x=>{if(x!==el)x.open=false})}));
syncControls();render();if(params.get('saved')==='1'||params.has('stream')||params.has('q'))requestAnimationFrame(goDirectory);

function bookProfile(id){const c=collegeCatalogue[id];book(c.programs[state.stream]?state.stream:Object.keys(c.programs)[0])}
