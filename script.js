// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }});
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Animated counters
const countUp = (el)=>{
  const target = +el.dataset.target;
  const dur = 1400, start = performance.now();
  const tick = (now)=>{
    const p = Math.min((now-start)/dur,1);
    const ease = 1-Math.pow(1-p,3);
    el.textContent = Math.round(target*ease);
    if(p<1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const statIo = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ countUp(e.target); statIo.unobserve(e.target);}});
},{threshold:.6});
document.querySelectorAll('.stat-num').forEach(el=>statIo.observe(el));

// Métiers : clic = carte bleue + détail ; reclic = referme
const metierCards = document.querySelectorAll('.metier-card');
const openMetier = (card, scroll) => {
  const already = card.classList.contains('is-active');
  metierCards.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-selected','false'); });
  document.querySelectorAll('.metier-panel').forEach(p => p.hidden = true);
  if (already && !scroll) return;
  card.classList.add('is-active'); card.setAttribute('aria-selected','true');
  const panel = document.getElementById(card.dataset.panel);
  if (panel) { panel.hidden = false; if (scroll) card.scrollIntoView({behavior:'smooth', block:'start'}); }
};
metierCards.forEach(card => card.addEventListener('click', () => openMetier(card, false)));
const fromHash = () => {
  const card = location.hash && document.querySelector('.metier-card' + location.hash);
  if (card) { card.classList.add('visible'); openMetier(card, true); }
};
window.addEventListener('hashchange', fromHash); fromHash();

// Year
const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
