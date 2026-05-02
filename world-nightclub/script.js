/* =============================================
   WORLD NIGHTCLUB — script.js
   ============================================= */

// ─── Navbar scroll effect ─────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


// ─── Mobile nav toggle ────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


// ─── Active nav link on scroll ───────────────
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));


// ─── Scroll-reveal animations ─────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function addReveal(selector, stagger = false) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    if (stagger) el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });
}

addReveal('.about-text, .about-visual');
addReveal('.event-card', true);
addReveal('.gallery-item', true);
addReveal('.vip-card', true);
addReveal('.contact-info, .contact-form-wrap');
addReveal('.section-title, .section-label, .section-desc');


// ─── Gallery lightbox ─────────────────────────
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const label = item.querySelector('.gallery-overlay span')?.textContent || '';
    const bg    = item.style.background;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <div class="lightbox-content">
        <div class="lightbox-img" style="background:${bg};">
          <p>${label}</p>
        </div>
        <button class="lightbox-close" aria-label="Close">&times;</button>
      </div>`;

    const style = document.createElement('style');
    style.textContent = `
      .lightbox-overlay {
        position:fixed; inset:0; z-index:9999;
        background:rgba(0,0,0,.85); backdrop-filter:blur(8px);
        display:flex; align-items:center; justify-content:center;
        padding:24px; animation:lb-in .2s ease;
      }
      @keyframes lb-in { from{opacity:0} to{opacity:1} }
      .lightbox-content { position:relative; max-width:800px; width:100%; }
      .lightbox-img {
        width:100%; aspect-ratio:16/9; border-radius:12px;
        display:flex; align-items:center; justify-content:center;
      }
      .lightbox-img p {
        font-family:'Bebas Neue',sans-serif; font-size:48px;
        color:rgba(255,255,255,.5); letter-spacing:.08em;
      }
      .lightbox-close {
        position:absolute; top:-20px; right:-20px;
        width:40px; height:40px; border-radius:50%;
        background:#ff2d78; border:none; color:#fff;
        font-size:22px; cursor:pointer; display:flex;
        align-items:center; justify-content:center;
        transition:transform .2s;
      }
      .lightbox-close:hover { transform:scale(1.1); }
    `;
    document.head.appendChild(style);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
      document.body.removeChild(overlay);
      document.head.removeChild(style);
      document.body.style.overflow = '';
    };
    overlay.querySelector('.lightbox-close').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, { once: true });
  });
});


// ─── Contact form ─────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');

  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    formSuccess.hidden = false;
    btn.textContent = 'Send Message';
    btn.disabled = false;

    setTimeout(() => { formSuccess.hidden = true; }, 5000);
  }, 1200);
});


// ─── Newsletter form ──────────────────────────
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input');
  const btn   = newsletterForm.querySelector('button');

  btn.textContent = '✓';
  btn.style.background = '#2d6a4f';
  input.value = '';

  setTimeout(() => {
    btn.textContent = 'Join';
    btn.style.background = '';
  }, 3000);
});


// ─── Smooth-scroll polyfill (for older browsers) ─
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


// ─── Ticker duplicate for seamless loop ──────
(function() {
  const ticker = document.querySelector('.ticker');
  if (!ticker) return;
  const span = ticker.querySelector('span');
  if (!span) return;
  ticker.appendChild(span.cloneNode(true));
})();


// ─── Parallax orbs on hero ────────────────────
const orbs = document.querySelectorAll('.hero-orb');

window.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 12;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
}, { passive: true });