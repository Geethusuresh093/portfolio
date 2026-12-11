// =====================================================
// LIVE PROJECT LINKS (keys match data-key in index.html)
// =====================================================
const LIVE_LINKS = {
  regal: 'https://regalaluminium.in/',
  beesec: 'https://beesecdoors.com/',
  okins: 'https://okinslab.in/',
  pvs: 'https://pvslanguageacademy.com/',
  loon: 'https://loontechnologies.in/',
  woodlook: 'https://www.woodlooktradingco.com/'
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* "Visit here" buttons open the live site */
let toastTimer;
function toast(message) {
  const box = $('.toast');
  box.textContent = message;
  box.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('show'), 3000);
}
$$('.visit').forEach((link) => {
  const url = LIVE_LINKS[link.dataset.key];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      toast('The live link for this project is not added yet.');
    });
  }
});


/* Mobile menu */
const menuBtn = $('.menu-btn');
const menu = $('.menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

/* Scroll: progress bar, active menu item, timeline fill */
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = `scaleX(${scrollY / max})`;

  let current = 'home';
  $$('main > section').forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  if (scrollY >= max - 2) current = 'contact';
  $$('.nav a').forEach((a) => a.classList.toggle('active', a.hash === '#' + current));

}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Reveal on scroll */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      observer.unobserve(en.target);
    }
  });
}, { threshold: 0.1 });
$$('.reveal').forEach((el) => observer.observe(el));

/* Scrolling skills strip */
const tech = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap', 'Python', 'Django', 'MySQL', 'Git'];
const group = '<ul>' + tech.map((t) => `<li>${t}</li>`).join('') + '</ul>';
$('.ticker div').innerHTML = group + group;

/* Headings "decode" when they come into view */
if (!calm) {
  const glyphs = '01<>/{}[]#';
  const decoder = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, text = el.textContent;
      decoder.unobserve(el);
      el.setAttribute('aria-label', text);
      let step = 0;
      const timer = setInterval(() => {
        step += 0.5;
        el.textContent = [...text].map((c, i) =>
          i < step || c === ' ' ? c : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
        if (step >= text.length) clearInterval(timer);
      }, 40);
    });
  }, { threshold: 1 });
  $$('h2').forEach((h) => decoder.observe(h));
}

/* Soft light that follows the pointer on dark sections and skill boxes */
$$('section.dark, .skill').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', e.clientX - r.left + 'px');
    el.style.setProperty('--y', e.clientY - r.top + 'px');
  });
});

/* Typing text */
const words = ['e-commerce stores', 'product catalogs', 'responsive interfaces', 'fast business websites'];
if (!calm) {
  let w = 0, n = words[0].length, deleting = true;
  const type = () => {
    n += deleting ? -1 : 1;
    $('#typed').textContent = words[w].slice(0, n);
    let wait = deleting ? 35 : 70;
    if (!deleting && n === words[w].length) { deleting = true; wait = 1600; }
    else if (deleting && n === 0) { deleting = false; w = (w + 1) % words.length; }
    setTimeout(type, wait);
  };
  setTimeout(type, 1800);
}

/* Contact form opens the visitor's email app */
$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const subject = encodeURIComponent('Portfolio enquiry from ' + $('#name').value);
  const body = encodeURIComponent($('#message').value);
  location.href = `mailto:geethusureshk004@gmail.com?subject=${subject}&body=${body}`;
});

/* Loading screen */
const loader = $('.loader');
if (calm) loader.remove();
else {
  let p = 0;
  const load = setInterval(() => {
    p = Math.min(100, p + 4);
    $('#percent').textContent = p;
    loader.style.setProperty('--p', p / 100);
    if (p === 100) { clearInterval(load); loader.classList.add('done'); }
  }, 28);
}

/* Cursor ring (mouse only) */
if (!calm && matchMedia('(pointer: fine)').matches) {
  const ring = $('.cursor-ring');
  addEventListener('pointermove', (e) => {
    ring.classList.add('on');
    ring.style.translate = `${e.clientX}px ${e.clientY}px`;
    ring.classList.toggle('grow', !!e.target.closest('a, button, input, textarea'));
  });
  /* buttons lean towards the mouse */
  $$('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.15}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
  /* 3D tilt */
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg');
      el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - 0.5) * -9 + 'deg');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

/* Moving network of dots behind the hero */
const net = $('#network');
const ctx = net.getContext('2d');
let nodes = [], W, H, visible = true;
const pointer = { x: -999, y: -999 };
function sizeNetwork() {
  W = net.width = net.clientWidth;
  H = net.height = net.clientHeight;
  nodes = Array.from({ length: Math.min(80, Math.floor(W / 16)) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5
  }));
}
function line(a, b, max) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d > max) return;
  ctx.strokeStyle = `rgba(201, 242, 39, ${(1 - d / max) * 0.35})`;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}
function drawNetwork() {
  if (visible) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(201, 242, 39, .6)';
    nodes.forEach((n, i) => {
      if (!calm) { n.x += n.vx; n.y += n.vy; }
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
      for (let k = i + 1; k < nodes.length; k++) line(n, nodes[k], 120);
      line(n, pointer, 180);
    });
  }
  if (!calm) requestAnimationFrame(drawNetwork);
}
sizeNetwork();
drawNetwork();
addEventListener('resize', () => { sizeNetwork(); if (calm) drawNetwork(); });
$('.hero').addEventListener('pointermove', (e) => {
  const r = net.getBoundingClientRect();
  pointer.x = e.clientX - r.left;
  pointer.y = e.clientY - r.top;
});
$('.hero').addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });
new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(net);

/* Run something once when an element comes into view */
function onceVisible(el, run) {
  new IntersectionObserver(([en], obs) => {
    if (en.isIntersecting) { obs.disconnect(); run(); }
  }, { threshold: 0.4 }).observe(el);
}

/* Counting numbers */
if (!calm) $$('[data-count]').forEach((el) => {
  const end = Number(el.dataset.count);
  el.textContent = 0;
  onceVisible(el, () => {
    let n = 0;
    const t = setInterval(() => {
      el.textContent = ++n;
      if (n >= end) clearInterval(t);
    }, 1000 / end);
  });
});

/* Code window: types, waits 1 second, then types again */
const code = $('#code');
const source = code.textContent;
const paint = (text) => text.replace(/</g, '&lt;').replace(/'[^'\n]*'?/g, '<em>$&</em>');
code.innerHTML = paint(source);
if (!calm) {
  const holdHeight = () => {
    const box = code.parentElement;
    box.style.minHeight = '';
    const current = code.innerHTML;
    code.innerHTML = paint(source);
    box.style.minHeight = box.offsetHeight + 'px';
    code.innerHTML = current;
  };
  document.fonts.ready.then(holdHeight);
  addEventListener('resize', holdHeight);
  let n = 0;
  const write = () => {
    n += 1;
    code.innerHTML = paint(source.slice(0, n));
    if (n < source.length) setTimeout(write, 30);
    else setTimeout(() => { n = 0; write(); }, 1000);
  };
  onceVisible($('.terminal'), write);
}

/* Large moving words */
const word = '<span>Frontend developer</span><span>E-commerce</span><span>React and Django</span><span>Responsive design</span>';
$('.band div').innerHTML = word.repeat(2);

/* Back to top button */
addEventListener('scroll', () => $('.to-top').classList.toggle('show', scrollY > 700), { passive: true });
