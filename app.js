const $ = s => document.querySelector(s), nav = $('header nav'), modal = $('dialog'), content = $('#content'), stream = $('#stream'), branch = $('#branch'), query = $('#query')
const icons = { book: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20', wallet: 'M20 8V6H5Q2 6 3 9V19Q3 21 6 21H21V8H6M4 6L18 2V6M21 12H15V17H21', file: 'M14 2H5V22H20V8L14 2V8H20M8 15L11 18 16 12', pin: 'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10', bookmark: 'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z', menu: 'M3 6H21M3 12H21M3 18H21', search: 'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16L21 22', headset: 'M3 14V11a9 9 0 1 1 18 0V16Q21 21 15 21H12M3 12H7V18H4Q3 18 3 17ZM21 12H17V18H20', cap: 'M1 9L12 4 23 9 12 14Z M5 11V16Q12 21 19 16V11M23 9V16' }
const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)))
$('footer .identity').prepend($('.brand').cloneNode(true))
const courses = ['Engineering', 'Medical', 'Management', 'Law', 'Computer Science', 'Design'], subjects = [['Computer Science', 'Mechanical', 'Civil'], ['MBBS', 'BDS', 'Nursing'], ['BBA', 'MBA'], ['BA LLB', 'BBA LLB'], ['BCA', 'MCA'], ['Visual Design', 'Product Design']]
const colleges = [['Cedar Valley Institute', 'Bengaluru', [0, 2, 4, 5], '₹1.8L – ₹3.2L / yr'], ['Whitefield University', 'Chennai', [1, 3, 2], '₹2.4L – ₹6.5L / yr'], ['Greenview College', 'Pune', [0, 4, 5], '₹1.6L – ₹2.9L / yr'], ['Eastbridge University', 'Kolkata', [1, 3, 4], '₹1.5L – ₹5.8L / yr'], ['Lakecrest Institute', 'Hyderabad', [0, 2, 5], '₹2.1L – ₹3.6L / yr'], ['Aravalli College', 'Jaipur', [1, 2, 3], '₹1.4L – ₹4.9L / yr']]
const options = arr => arr.map(x => '<option>' + x + '</option>').join('')
stream.innerHTML = '<option value="">All streams</option>' + options(courses)
const streamIcons = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-9.33-9A5.4 5.4 0 0 1 12 6.09 5.4 5.4 0 0 1 21.33 12C19 16.65 12 21 12 21z"/><path d="M8 12h2l1.2-2.2 1.8 4.4L14.2 12H16"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5 21h14M4 7h16"/><path d="M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20M9 9l-2 2 2 2M15 9l2 2-2 2"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>'
]
$('.courses').innerHTML = courses.map((s, i) => {
  const count = colleges.filter(([, , ids]) => ids.includes(i)).length
  return `<button style="--wait:${i * 75}ms" onclick="filterBy('${s}');location.hash='colleges'"><div class="stream-top"><span class="stream-ico">${streamIcons[i]}</span><div class="stream-badges"><span class="stream-num">0${i + 1}</span><span class="stream-count">${count} colleges</span></div></div><div class="stream-body"><strong>${s}</strong><small>${subjects[i].join(' · ')}</small></div><span class="stream-go">Explore stream <span aria-hidden="true">→</span></span></button>`
}).join('')
function filterBy(s) { query.value = ''; stream.value = s; change() }
function change() { branch.innerHTML = '<option value="">All branches & courses</option>' + options(stream.value ? subjects[courses.indexOf(stream.value)] : subjects.flat()); render() }
stream.onchange = change; branch.onchange = query.oninput = render
let saved = JSON.parse(localStorage.getItem('shortlist') || '[]')
function toggle(i) { saved = saved.includes(i) ? saved.filter(x => x !== i) : [...saved, i]; localStorage.setItem('shortlist', JSON.stringify(saved)); syncSaved(); if (modal.open) profile(i) }
function syncSaved() {
  const savedTotal = saved.length + JSON.parse(localStorage.getItem('college-extra-saved') || '[]').length; $('#total').textContent = savedTotal
  document.querySelectorAll('.save').forEach(x => x.setAttribute('aria-pressed', saved.includes(Number(x.dataset.id))))
  $('.saved').innerHTML = icon('bookmark') + (savedTotal ? '<b>' + savedTotal + '</b>' : '')
}
function render() {
  syncSaved()
  const matches = []
  $('#results').innerHTML = colleges.map(([name, city, ids, fee], i) => {
    const searchPool = (name + ' ' + city + ' ' + ids.map(j => courses[j]).join(' ') + ' ' + ids.flatMap(j => subjects[j]).join(' ')).toLowerCase()
    if (!searchPool.includes(query.value.trim().toLowerCase()) || !ids.some(j => (!stream.value || courses[j] === stream.value) && (!branch.value || subjects[j].includes(branch.value)))) return ''
    matches.push({ city, ids })
    let chosen = ids.includes(courses.indexOf(stream.value)) ? [courses.indexOf(stream.value)] : ids
    let programs = chosen.flatMap(j => subjects[j])
    let labels = branch.value ? [branch.value] : stream.value ? programs : ids.map(j => subjects[j][0])
    return `<article class="card" style="--wait:${i * 70}ms"><div class="photo"><img src="campus${i}.webp" alt=""><span class="place glass">${icon('pin')}${city}</span><button class="save" data-id="${i}" aria-label="Save ${name}" aria-pressed="${saved.includes(i)}" onclick="toggle(${i})">${icon('bookmark')}</button></div><div class="pad"><h3>${name}</h3><div class="labels">${labels.slice(0, 3).map(t => '<span>' + t + '</span>').join('')}</div><div class="card-meta"><span class="card-fee">${fee}</span><button class="card-action" onclick="profile(${i})">View courses <span aria-hidden="true">→</span></button></div></div></article>`
  }).join('') || '<p>No matches. Try another city or reset the filters.</p>'
  const branches = new Set(matches.flatMap(({ ids }) => ids.filter(id => !stream.value || courses[id] === stream.value).flatMap(id => subjects[id])).filter(name => !branch.value || branch.value === name))
  const counts = [matches.length, branches.size, new Set(matches.map(item => item.city)).size]
  $('#found').textContent = counts[0] + (counts[0] === 1 ? ' college' : ' colleges')
  document.querySelectorAll('#stats .metric').forEach((el, i) => {
    const val = counts[i], number = el.querySelector('strong')
    const nouns = [['College', 'Colleges'], ['Course', 'Courses'], ['City', 'Cities']]
    if (number.dataset.value === String(val)) return
    number.dataset.value = val
    number.textContent = val
    el.querySelector('span').textContent = nouns[i][val === 1 ? 0 : 1]
    el.setAttribute('aria-label', val + ' ' + el.querySelector('span').textContent)
    if (el.closest('.counting')) bounceStat(el, i)
  })
}

change()
function show(html) { content.innerHTML = html; if (!modal.open) modal.showModal(); modal.scrollTop = 0 }
function profile(i) { let [name, city, ids] = colleges[i]; show('<h2>' + name + '</h2><p>' + city + ' · Sample courses</p>' + ids.map(j => '<br><strong>' + courses[j] + '</strong><p>' + subjects[j].join(' · ') + '</p>').join('') + '<button class="btn" onclick="book()">Discuss courses</button>') }
function shortlist() { location.href = 'colleges.html?saved=1' }
function book(preference = stream.value) {
  show(`<h2>Plan your counselling session</h2><p>Preview only. Your details won’t be sent or stored.</p><form><label>First name<input required maxlength="50" pattern=".*\\S.*" autocomplete="given-name"></label><label>Mobile number<input type="tel" required pattern="[0-9]{10}" placeholder="10-digit Indian number"></label><label>Interested in<select><option>Still deciding</option>${options(courses)}</select></label><label>Preferred time<select><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><button class="btn">Review request</button></form>`)
  let f = $('form'); f.elements[2].value = preference || 'Still deciding'; f.onsubmit = e => { e.preventDefault(); let values = Array.from(f.elements, x => x.value); f.hidden = true; let review = document.createElement('article'); review.innerHTML = '<br><h3>Session request</h3><p style="white-space:pre-line"></p><br><button class="link">Edit details</button> &nbsp; <button class="btn" onclick="modal.close()">Close preview</button>'; review.querySelector('p').textContent = values.join('\n') + 'No appointment has been booked.'; review.querySelector('button').onclick = () => { review.remove(); f.hidden = false }; content.append(review) }
}
$('#tasks').innerHTML = ['Collect school marksheets', 'Prepare photo and signature scans', 'Keep ID documents ready', 'Save entrance scorecards if required', 'Check deadlines and application fees'].map((x, i) => `<label><input type="checkbox" ${localStorage['task' + i] === 'true' ? 'checked' : ''}>${x}</label>`).join('')
function update() { let n = $('#tasks').querySelectorAll(':checked').length; $('#arc').style.strokeDashoffset = 100 - 20 * n; $('#percent').textContent = n * 20 + '%'; $('#count').textContent = n === 5 ? 'All five items ready' : n + ' of 5 complete' }
update()
document.addEventListener('click', e => { if (!e.target.closest('header')) nav.classList.remove('open') })
let observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show') }), { rootMargin: '0px 0px 60px' })
document.querySelectorAll('section:not(.hero)').forEach(el => { el.classList.add('reveal'); observer.observe(el) })
function highlight() { nav.querySelectorAll('a[href^="#"]').forEach(a => { const section = $(a.hash); if (section) a.classList.toggle('active', section.getBoundingClientRect().top <= 140 && section.getBoundingClientRect().bottom > 140) }) }
addEventListener('scroll', highlight); highlight()
const featured = ['Medical', 'Engineering', 'Management'], titles = ['Medicine', 'Engineering', 'Management'], motion = matchMedia('(prefers-reduced-motion: reduce)')
let current = 0, paused = motion.matches, elapsed = 0, last = performance.now()
function explore(i = current) { filterBy(featured[i]); location.hash = 'colleges' }
$('.choices').innerHTML = featured.map((name, i) => `<button class="glass" onclick="slide(${i})" aria-pressed="${i === 0}"><img src="slide${i}.webp" alt="">${name}</button>`).join('')
const pauseBtn = $('#pause'), numEl = $('#num'), bar = $('.line div'), hero = $('.hero')
function slide(i) {
  current = (i + 3) % 3; elapsed = 0
  document.querySelectorAll('.scene img').forEach((x, k) => x.classList.toggle('on', k === current))
  document.querySelectorAll('.choices button').forEach((x, k) => x.setAttribute('aria-pressed', k === current))
  if (numEl) numEl.textContent = '0' + (current + 1)
  let title = $('#field'); title.textContent = titles[current]; title.classList.toggle('long', current !== 0)
  if (!motion.matches) title.animate([{ opacity: 0, transform: 'translateY(24px)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' })
}
function playback() {
  if (pauseBtn) {
    pauseBtn.innerHTML = '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="' + (paused ? 'M6 3L21 12 6 21Z' : 'M5 4H10V20H5ZM14 4H19V20H14Z') + '"/></svg>'
    pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow')
  }
  hero.classList.toggle('paused', paused)
}
if (pauseBtn) pauseBtn.onclick = () => { paused = !paused; playback() }
playback()
let inView = true
new IntersectionObserver(e => inView = e[0].isIntersecting).observe(hero)
function loop(t) {
  if (inView && !paused && !modal.open && !document.hidden) { elapsed += Math.min(100, t - last); if (elapsed >= 6800) slide(current + 1) }
  last = t; if (bar) bar.style.transform = 'scaleX(' + elapsed / 6800 + ')'; requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
let start
hero.addEventListener('touchstart', e => start = e.touches[0], { passive: true })
hero.addEventListener('touchend', e => { let end = e.changedTouches[0], d = start.clientX - end.clientX; if (Math.abs(d) > 60 && Math.abs(d) > Math.abs(end.clientY - start.clientY)) slide(current + Math.sign(d)) })
function sticky() { $('header').classList.toggle('solid', scrollY > 40) }
addEventListener('scroll', sticky); sticky()
function privacy() { show('<h2>Privacy & local data</h2><p>Your shortlist and checklist are stored in this browser. Clear them here to remove your saved selections. The counselling preview does not send your form details.</p><button class="btn" onclick="clearLocal()">Clear saved selections</button>') }
function clearLocal() { saved = []; localStorage.removeItem('shortlist'); localStorage.removeItem('college-extra-saved'); document.querySelectorAll('#tasks input').forEach((x, i) => { x.checked = false; localStorage.removeItem('task' + i) }); update(); render(); modal.close() }
function notice() { show('<h2>Admissions disclaimer</h2><p>This design preview uses fictional college profiles and illustrative images. Check eligibility, fees and deadlines with the relevant college. Counselling requests are for demonstration only.</p>') }
function budget() {
  show('<h2>Yearly college costs</h2><p>Enter estimated amounts in rupees.</p>' + ['Annual tuition', 'Monthly housing and meals', 'Monthly travel', 'Annual books and supplies'].map((name, i) => '<label>' + name + '<input type="number" inputmode="decimal" min="0" placeholder="₹ 0" data-months="' + (i === 1 || i === 2 ? 12 : 1) + '"></label>').join('') + '<div class="estimate">Estimated annual total <strong aria-live="polite">₹0</strong></div>')
  const costs = [...content.querySelectorAll('input')]
  costs.forEach(x => x.oninput = () => { $('.estimate strong').textContent = costs.some(y => y.valueAsNumber < 0) ? 'Enter positive amounts' : '₹' + costs.reduce((sum, y) => sum + Number(y.value) * Number(y.dataset.months), 0).toLocaleString('en-IN', { maximumFractionDigits: 2 }) })
}
document.querySelectorAll('.answers details').forEach(item => item.addEventListener('toggle', () => {
  if (item.open) document.querySelectorAll('.answers details').forEach(other => { if (item !== other) other.open = false })
}))

const prep = $('.prep'), tasks = [...document.querySelectorAll('#tasks input')]
let counterFrame
function rollPercent(start, end) {
  cancelAnimationFrame(counterFrame)
  if (motion.matches) { $('#percent').textContent = end + '%'; return }
  const begin = performance.now()
  function frame(t) {
    const progress = Math.min(1, Math.max(0, (t - begin) / 620))
    $('#percent').textContent = Math.round(start + (end - start) * (1 - (1 - progress) ** 3)) + '%'
    if (progress < 1) counterFrame = requestAnimationFrame(frame)
  }
  counterFrame = requestAnimationFrame(frame)
}
tasks.forEach((input, i) => {
  input.parentElement.style.setProperty('--order', i)
  input.onchange = () => {
    const start = parseInt($('#percent').textContent)
    localStorage['task' + i] = input.checked
    update()
    const end = tasks.filter(x => x.checked).length * 20
    rollPercent(start, end)
    if (!motion.matches) {
      $('.ring').animate([{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], { duration: 460 })
      if (input.checked) fireTask(input, end === 100)
    }
  }
})
const sectionsObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const section = entry.target
    if (entry.intersectionRatio >= .15 && !section.classList.contains('in-motion')) {
      section.classList.add('in-motion')
      if (section.id === 'checklist') {
        const end = tasks.filter(x => x.checked).length * 20
        rollPercent(0, end)
        if (!motion.matches) $('#arc').animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 100 - end }], { duration: 620, easing: 'ease-out' })
      }
    } else if (!entry.isIntersecting) section.classList.remove('in-motion')
  }
}, { threshold: [0, .15] })
sectionsObserver.observe($('#checklist'))
sectionsObserver.observe($('#cta'))

function bounceStat(el, index) {
  const number = el.querySelector('strong'), goal = Number(number.dataset.value)
  cancelAnimationFrame(el.raf)
  if (motion.matches) { number.textContent = goal; return }
  const delay = index * 115
  el.style.setProperty('--delay', delay + 'ms')
  const start = performance.now() + delay
  const count = t => {
    const p = Math.min(1, Math.max(0, (t - start) / 760))
    number.textContent = Math.round(goal * (1 - (1 - p) ** 2))
    if (p < 1) el.raf = requestAnimationFrame(count)
  }
  el.raf = requestAnimationFrame(count)
  for (const target of [number, el.querySelector('svg')]) {
    target.animate([
      { transform: 'translateY(16px) scale(.7)', opacity: 0 },
      { transform: 'translateY(-12px) scale(1.08)', opacity: 1, offset: .35 },
      { transform: 'translateY(3px) scale(.96)', offset: .56 },
      { transform: 'translateY(-4px) scale(1.03)', offset: .77 },
      { transform: 'none', opacity: 1 }
    ], { duration: 880, delay, fill: 'backwards', easing: 'ease-out' })
  }
}
const statObserver = new IntersectionObserver(([entry]) => {
  if (entry.intersectionRatio >= .38 && !entry.target.classList.contains('counting')) {
    entry.target.classList.add('counting')
    entry.target.querySelectorAll('.metric').forEach(bounceStat)
  } else if (!entry.isIntersecting) entry.target.classList.remove('counting')
}, { threshold: [0, .38] })
statObserver.observe($('#stats'))

const fromAbout = new URLSearchParams(location.search); if (fromAbout.has('stream') && courses.includes(fromAbout.get('stream'))) filterBy(fromAbout.get('stream')); if (fromAbout.get('action') === 'shortlist') shortlist(); if (fromAbout.has('action') || fromAbout.has('stream')) history.replaceState(null, '', location.pathname + location.hash);

const aidSchemes = [
  {
    tag: 'National Merit Loan',
    title: 'PM-Vidyalaxmi Education Loan',
    stats: [['Up to ₹10L', 'Loan coverage for designated institutions'], ['3% – 100%', 'Interest concession for eligible incomes']],
    points: [
      'Merit-based institutional funding without requiring collateral or a third-party guarantor.',
      'Open across income brackets for students securing admission to recognised institutions.',
      'Families earning up to ₹8 lakh/year can qualify for a 3% interest subsidy, with full moratorium relief under ₹4.5 lakh (CSIS).'
    ]
  },
  {
    tag: 'State Credit Support',
    title: 'Bihar Student Credit Card (BSCC)',
    stats: [['Up to ₹4L', 'Covers tuition & academic expenses'], ['1% – 4%', 'Concessional simple interest rate']],
    points: [
      'Available for eligible general, technical and professional degree programmes.',
      '4% simple interest for general applicants; reduced to 1% for women, transgender and differently-abled students.',
      'Requires Bihar domicile along with verified admission and academic records.'
    ]
  },
  {
    tag: 'State & Central Grant',
    title: 'Post-Matric Scholarship (SC / ST / OBC / EBC)',
    stats: [['Tuition + Stipend', 'Fee & maintenance allowance support'], ['₹2.5L / yr', 'Typical family income ceiling']],
    points: [
      'Designed for SC, ST, BC and EBC students continuing higher studies after Class 10.',
      'Helps cover compulsory institution fees alongside maintenance allowances.',
      'Apply via official government scholarship portals with income, caste and admission documents.'
    ]
  }
]
const aidPanel = $('#aid-panel')
let activeAid = -1, aidAnim
function renderAid(s) {
  aidPanel.innerHTML = `<div class="aid-content"><div class="aid-kicker"><span class="aid-pill">${s.tag}</span></div><h3>${s.title}</h3><div class="aid-stat-strip">${s.stats.map(([v, l]) => `<div class="aid-stat"><strong>${v}</strong><span>${l}</span></div>`).join('')}</div><ul class="aid-points">${s.points.map(p => `<li>${p}</li>`).join('')}</ul><button class="aid-cta" onclick="book()">Check eligibility with a counsellor <span aria-hidden="true">→</span></button></div>`
}
function showAid(i, animate = true) {
  if (!aidPanel || i === activeAid) return
  activeAid = i
  document.querySelectorAll('.aid-tab').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)))
  const s = aidSchemes[i]
  if (!animate || motion.matches || !aidPanel.firstElementChild) {
    renderAid(s)
    return
  }
  if (aidAnim) aidAnim.cancel()
  const currentEl = aidPanel.firstElementChild
  aidAnim = currentEl.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 130, easing: 'ease-out', fill: 'forwards' })
  aidAnim.onfinish = () => {
    if (activeAid !== i) return
    renderAid(s)
    aidAnim = aidPanel.firstElementChild.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'cubic-bezier(.22, 1, .36, 1)' })
  }
}
document.querySelectorAll('.aid-tab').forEach(b => b.onclick = () => showAid(Number(b.dataset.aid), true))
showAid(0, false)

const testimonials = [
  { init: 'AM', name: 'Aarav Mehta', role: 'B.Tech Aspirant · Pune', tag: 'Engineering Shortlist', quote: 'Comparing tuition, hostel costs and branch options side by side saved us weeks of confusion before counselling.' },
  { init: 'SN', name: 'Sunita Nair', role: 'Parent · Bengaluru', tag: '1-to-1 Counselling', quote: 'Our counsellor helped us narrow down three realistic medical and allied-health options well within our family budget.' },
  { init: 'RK', name: 'Rohit Kumar', role: 'BCA Student · Patna', tag: 'BSCC Loan Guidance', quote: 'Getting clarity on the Bihar Student Credit Card documents and interest concession made my admission stress-free.' },
  { init: 'RV', name: 'Riya Verma', role: 'BBA LLB Applicant · Jaipur', tag: 'Checklist & Deadlines', quote: 'Having my college shortlist, fee estimates and application checklist in one place kept every deadline on track.' },
  { init: 'AK', name: 'Ananya Kulkarni', role: 'MBA Candidate · Hyderabad', tag: 'Management Admissions', quote: 'The stream comparison and honest fee breakdown helped me pick a campus with strong placements and zero hidden surprises.' }
]
const testiTrack = $('#testi-track'), testiDots = $('#testi-dots'), testiPrev = $('#testi-prev'), testiNext = $('#testi-next')
if (testiTrack) {
  testiTrack.innerHTML = testimonials.map(t => `<article class="testi-card"><div class="testi-meta"><span class="testi-stars" aria-label="5 out of 5 stars">★★★★★</span><span class="testi-tag">${t.tag}</span></div><p>“${t.quote}”</p><div class="testi-author"><span class="testi-avatar" aria-hidden="true">${t.init}</span><div><strong>${t.name}</strong><small>${t.role}</small></div></div></article>`).join('')
  const stepSize = () => (testiTrack.firstElementChild?.offsetWidth || 320) + 22
  const pageCount = () => {
    const visible = innerWidth > 1020 ? 3 : innerWidth > 680 ? 2 : 1
    return Math.max(1, testimonials.length - visible + 1)
  }
  let testiTimer
  function syncTesti() {
    const idx = Math.min(pageCount() - 1, Math.round(testiTrack.scrollLeft / stepSize()))
    if (testiDots.children.length !== pageCount()) {
      testiDots.innerHTML = Array.from({ length: pageCount() }, (_, k) => `<button type="button" aria-label="Go to testimonial ${k + 1}" aria-current="${k === idx}" onclick="goTesti(${k})"></button>`).join('')
    } else {
      [...testiDots.children].forEach((d, k) => d.setAttribute('aria-current', String(k === idx)))
    }
    testiPrev.disabled = testiTrack.scrollLeft < 4
    testiNext.disabled = testiTrack.scrollLeft + testiTrack.clientWidth >= testiTrack.scrollWidth - 4
  }
  window.goTesti = k => testiTrack.scrollTo({ left: k * stepSize(), behavior: motion.matches ? 'instant' : 'smooth' })
  testiPrev.onclick = () => testiTrack.scrollBy({ left: -stepSize(), behavior: motion.matches ? 'instant' : 'smooth' })
  function advanceTesti() {
    if (testiTrack.scrollLeft + testiTrack.clientWidth >= testiTrack.scrollWidth - 4) goTesti(0)
    else testiTrack.scrollBy({ left: stepSize(), behavior: motion.matches ? 'instant' : 'smooth' })
  }
  testiNext.onclick = advanceTesti
  testiTrack.addEventListener('scroll', syncTesti, { passive: true })
  addEventListener('resize', syncTesti)
  syncTesti()
  if (!motion.matches) {
    const startAuto = () => { clearInterval(testiTimer); testiTimer = setInterval(advanceTesti, 5200) }
    startAuto()
    testiTrack.closest('#testimonials').addEventListener('mouseenter', () => clearInterval(testiTimer))
    testiTrack.closest('#testimonials').addEventListener('mouseleave', startAuto)
  }
}