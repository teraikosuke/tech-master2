// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Smooth scroll for in-page anchors
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id && id.length > 1) {
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      menu?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  }
});

// Generate fun avatar colors
const avatars = document.querySelectorAll('.av');
avatars.forEach((el) => {
  const ch = (el.getAttribute('data-i') || 'A').charCodeAt(0);
  const hue = (ch * 17) % 360;
  const hue2 = (hue + 140) % 360;
  el.style.setProperty('--c1', `hsl(${hue} 80% 65%)`);
  el.style.setProperty('--c2', `hsl(${hue2} 90% 60%)`);
});

// Contact form handler (no backend; on-page success)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const required = ['name','email','subject','message'];
    for (const key of required) {
      if (!fd.get(key) || String(fd.get(key)).trim() === '') {
        alert('必須項目を入力してください。');
        return;
      }
    }
    const result = document.getElementById('form-result');
    if (result) {
      result.textContent = '送信が完了しました。担当より折り返しご連絡いたします（デモ表示）。';
    }
    form.reset();
  });
}

// Highlight current nav item when pages are separate files
const links = document.querySelectorAll('.primary-nav a[href]');
const path = location.pathname.split('/').pop() || 'index.html';
links.forEach((a) => {
  const href = a.getAttribute('href');
  if (!href) return;
  if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) {
    a.classList.add('active');
  }
});

// FAQ toggles
document.querySelectorAll('.faq .faq-q')?.forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    item?.classList.toggle('open');
  });
});

// Animate hero chromatic ring distortion (TOP only)
(function animateSonic() {
  const noise = document.getElementById('sonic-noise');
  const disp = document.getElementById('sonic-disp');
  if (!noise || !disp) return;
  let t = 0;
  function tick() {
    t += 0.008;
    const bf = 0.004 + Math.abs(Math.sin(t)) * 0.012; // baseFrequency oscillation
    const sc = 22 + Math.abs(Math.sin(t * 0.7)) * 46; // displacement scale
    noise.setAttribute('baseFrequency', bf.toFixed(4));
    disp.setAttribute('scale', sc.toFixed(1));
    requestAnimationFrame(tick);
  }
  tick();
})();

// Subtle starfield background (global)
(function starfield() {
  try {
    const canvas = document.createElement('canvas');
    canvas.className = 'starfield';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars = [];
    let dpr = Math.max(1, window.devicePixelRatio || 1);
    let width = 0, height = 0;

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createStars() {
      const count = Math.min(320, Math.ceil((width * height) / 12000));
      stars = new Array(count).fill(0).map(() => ({
        x: Math.random() * (width * dpr),
        y: Math.random() * (height * dpr),
        r: rand(0.3, 1.1) * dpr,
        base: rand(0.35, 0.8),
        spd: rand(0.25, 0.8),
        phase: rand(0, Math.PI * 2),
        hue: rand(205, 250) // bluish-white to match accent
      }));
    }

    function resize() {
      dpr = Math.max(1, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      createStars();
    }

    let t = 0;
    function frame() {
      t += 0.016; // ~60fps time step
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const a = s.base * (0.65 + 0.35 * Math.sin(t * s.spd + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 90%, 85%, ${a})`;
        ctx.shadowBlur = 12 * dpr;
        ctx.shadowColor = `hsla(${s.hue}, 100%, 60%, ${a * 0.8})`;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    requestAnimationFrame(frame);
  } catch (e) {
    // Fail silently if canvas is not supported.
  }
})();
