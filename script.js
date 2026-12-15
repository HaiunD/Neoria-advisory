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

// Year
const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
