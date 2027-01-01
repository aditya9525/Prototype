(() => {
  const wrap = document.querySelector('.nav-courses');
  if (!wrap) return;
  const trigger = wrap.querySelector('.nav-drop');
  const menu = wrap.querySelector('.mega-menu');

  const catalog = [
    { name: 'ENGINEERING COURSES', stream: 'Engineering', degrees: ['Diploma', 'B.Tech', 'M.Tech.'] },
    { name: 'MEDICAL COURSES', stream: 'Medical', degrees: ['MBBS', 'BHMS', 'BAMS', 'BDS', 'BUMS', 'BPT'] },
    { name: 'MANAGEMENT COURSES', stream: 'Management', degrees: ['BBA', 'MBA', 'PGDM'] },
    { name: 'COMMERCE COURSES', stream: 'Management', degrees: ['B.Com', 'M.Com'] },
    { name: 'IT COURSES', stream: 'Computer Science', degrees: ['BCA', 'MCA'] },
    { name: 'LAW COURSES', stream: 'Law', degrees: ['BA LLB', 'BBA LLB', 'LLB', 'LLM'] },
    { name: 'PARAMEDICAL COURSES', stream: 'Medical', degrees: ['BMLT', 'DMLT', 'BRIT', 'BHM', 'B.OCT'] },
    { name: 'PHARMACY COURSES', stream: 'Medical', degrees: ['B.Pharma', 'D.Pharma', 'M.Pharma'] },
    { name: 'SCIENCE COURSES', stream: '', degrees: ['B.Sc Food Technology', 'B.Sc Biotechnology', 'B.Sc Forensic Science', 'B.Sc Agriculture'] },
    { name: 'DESIGNING COURSES', stream: 'Design', degrees: ['B.Design', 'B.Sc Fashion Design'] },
    { name: 'ARTS COURSES', stream: '', degrees: ['BJMC', 'MJMC', 'BHMCT'] },
    { name: 'NURSING COURSES', stream: 'Medical', degrees: ['B.Sc Nursing', 'GNM', 'ANM'] }
  ];

  let closeTimer, pinned = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function degreeUrl(cat, deg) {
    const p = new URLSearchParams();
    if (cat.stream) p.set('stream', cat.stream);
    else p.set('q', deg);
    return 'colleges.html?' + p.toString();
  }

  function renderMenu() {
    menu.innerHTML = `<div class="wrap mega-cols">
      ${catalog.map(c => `<div class="mega-group">
        <div class="mega-title">${esc(c.name)}</div>
        <div class="mega-links">${c.degrees.map(d => `<a class="mega-link-item" href="${degreeUrl(c, d)}">${esc(d)}</a>`).join('')}</div>
      </div>`).join('')}
    </div>`;
  }

  function setOpen(open) {
    clearTimeout(closeTimer);
    if (!open) pinned = false;
    if (open && !menu.children.length) renderMenu();
    menu.hidden = !open;
    wrap.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', e => {
    e.stopPropagation();
    const opening = menu.hidden;
    pinned = opening;
    setOpen(opening);
  });

  wrap.addEventListener('mouseenter', () => {
    clearTimeout(closeTimer);
    if (innerWidth > 1190) setOpen(true);
  });

  menu.addEventListener('mouseenter', () => {
    clearTimeout(closeTimer);
  });

  wrap.addEventListener('mouseleave', () => {
    if (innerWidth > 1190 && !pinned) closeTimer = setTimeout(() => setOpen(false), 350);
  });

  document.addEventListener('click', e => {
    if (!wrap.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setOpen(false);
  });
})();
