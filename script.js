/* ---------- Respect reduced motion ---------- */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('reduced-motion');
}

/* ---------- AOS init ---------- */
AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });

/* ---------- Theme toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
function setTheme(mode){
  if(mode === 'light'){ root.classList.add('light'); } else { root.classList.remove('light'); }
  localStorage.setItem('ocean-theme', mode);
}
setTheme(localStorage.getItem('ocean-theme') || 'dark');
themeToggle.addEventListener('click', () => {
  setTheme(root.classList.contains('light') ? 'dark' : 'light');
});

/* ---------- Nav scroll state ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 500);
});

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---------- Scroll to top ---------- */
document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

/* ---------- Typing effect ---------- */
const phrases = ["An Innovative Engineer", "AI & Data Science Enthusiast", "Public Speaker & Team Lead"];
let pIndex = 0, cIndex = 0, deleting = false;
const typedEl = document.getElementById('typedText');
function typeLoop(){
  const current = phrases[pIndex];
  if(!deleting){
    cIndex++;
    typedEl.textContent = current.slice(0, cIndex);
    if(cIndex === current.length){ deleting = true; setTimeout(typeLoop, 1500); return; }
  } else {
    cIndex--;
    typedEl.textContent = current.slice(0, cIndex);
    if(cIndex === 0){ deleting = false; pIndex = (pIndex + 1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

/* ---------- Skill rings ---------- */
const ringSkills = [
  { label:'Python', value:88 },
  { label:'C Programming', value:80 },
  { label:'Research & Docs', value:85 }
];
const ringGrid = document.getElementById('ringGrid');
ringSkills.forEach(s => {
  const wrap = document.createElement('div');
  wrap.className = 'glass ring-card';
  wrap.setAttribute('data-aos','zoom-in');
  wrap.innerHTML = `
    <div class="ring">
      <svg viewBox="0 0 110 110">
        <circle class="track" cx="55" cy="55" r="48"></circle>
        <circle class="prog" cx="55" cy="55" r="48" data-value="${s.value}"></circle>
      </svg>
      <div class="ring-value">${s.value}%</div>
    </div>
    <div class="ring-label">${s.label}</div>`;
  ringGrid.appendChild(wrap);
});

/* ---------- Skill bars ---------- */
const barSkills = [
  { label:'Problem Solving & Analytical Thinking', value:92 },
  { label:'Public Speaking & Presentation', value:90 },
  { label:'Leadership & Team Coordination', value:87 },
  { label:'Sales & Marketing Strategy', value:78 }
];
const barContainer = document.getElementById('barSkills');
barSkills.forEach(s => {
  const row = document.createElement('div');
  row.setAttribute('data-aos','fade-up');
  row.innerHTML = `
    <div class="bar-skill-head"><span>${s.label}</span><span>${s.value}%</span></div>
    <div class="bar-track"><div class="bar-fill" data-value="${s.value}"></div></div>`;
  barContainer.appendChild(row);
});

/* ---------- Animate on view (rings + bars) ---------- */
const CIRC = 2 * Math.PI * 48;
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      if(el.classList.contains('prog')){
        const val = parseFloat(el.dataset.value);
        const offset = CIRC - (val/100) * CIRC;
        el.style.strokeDashoffset = offset;
      }
      if(el.classList.contains('bar-fill')){
        el.style.width = el.dataset.value + '%';
      }
      observer.unobserve(el);
    }
  });
}, { threshold: 0.4 });
setTimeout(() => {
  document.querySelectorAll('.ring .prog').forEach(el => observer.observe(el));
  document.querySelectorAll('.bar-fill').forEach(el => observer.observe(el));
}, 300);

/* ---------- Contact form (front-end only) ---------- */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('formNote').textContent = 'Thank you — your message has been received. I\'ll get back to you shortly.';
  this.reset();
});
