/* ════════════════════════════════════════
   GRE – Gerência Regional de Educação
   script.js – Interações e dados dinâmicos
   ════════════════════════════════════════ */

'use strict';

/* ─── DADOS DOS MUNICÍPIOS ───────────────── */
const municipios = [
  { nome: 'Queimadas',               escolas: 3, sede: true  },
  { nome: 'Fagundes',                escolas: 2, sede: false },
  { nome: 'Caturité',                escolas: 1, sede: false },
  { nome: 'Boqueirão',               escolas: 2, sede: false },
  { nome: 'Cabaceiras',              escolas: 2, sede: false },
  { nome: 'Barra de Santana',        escolas: 1, sede: false },
  { nome: 'Barra de São Miguel',     escolas: 1, sede: false },
  { nome: 'Umbuzeiro',               escolas: 1, sede: false },
  { nome: 'Gado Bravo',              escolas: 1, sede: false },
  { nome: 'Aroeiras',                escolas: 2, sede: false },
  { nome: 'Natuba',                  escolas: 2, sede: false },
  { nome: 'Santa Cecília',           escolas: 1, sede: false },
  { nome: 'Alcantil',                escolas: 1, sede: false },
  { nome: 'Riacho de Santo Antônio', escolas: 1, sede: false },
  { nome: 'São Domingos do Cariri',  escolas: 1, sede: false },
];

/* ─── RENDER MUNICÍPIOS ──────────────────── */
function renderMunicipios(lista) {
  const grid = document.getElementById('municipiosGrid');
  if (!grid) return;

  grid.innerHTML = lista.length
    ? lista.map(m => `
        <div class="col-sm-6 col-md-4 col-lg-3 municipio-item">
          <div class="municipio-card">
            <div class="municipio-icon">
              <i class="bi bi-geo-fill"></i>
            </div>
            <div>
              <div class="municipio-name">${m.nome}${m.sede ? ' <span class="municipio-sede-badge">Sede</span>' : ''}</div>
              <div class="municipio-escolas">${m.escolas} escola${m.escolas > 1 ? 's' : ''}</div>
            </div>
          </div>
        </div>`)
      .join('')
    : `<div class="col-12 text-center py-4 text-muted">
         <i class="bi bi-search fs-3 d-block mb-2"></i>
         Nenhum município encontrado.
       </div>`;
}

/* ─── BUSCA MUNICÍPIOS ───────────────────── */
function initMunicipioSearch() {
  const input = document.getElementById('municipioSearch');
  if (!input) return;

  renderMunicipios(municipios);

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const filtered = municipios.filter(m =>
      m.nome.toLowerCase().includes(q)
    );
    renderMunicipios(filtered);
    // reanimar cards
    document.querySelectorAll('.municipio-item').forEach((el, i) => {
      el.style.animationDelay = `${i * 0.04}s`;
      el.classList.add('pop-in');
    });
  });
}

/* ─── NAVBAR SCROLL ──────────────────────── */
function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Fechar menu mobile ao clicar em link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navbarNav');
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
    });
  });
}

/* ─── ACTIVE NAV LINK on SCROLL ─────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => observer.observe(s));
}

/* ─── HERO FADE-UP ──────────────────────── */
function initHeroFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  els.forEach(el => obs.observe(el));
}

/* ─── AOS-LIKE SCROLL ANIMATIONS ────────── */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ─── FORMULÁRIO DE CONTATO ──────────────── */
function initContactForm() {
  const btn = document.getElementById('btnEnviar');
  const toastEl = document.getElementById('toastMsg');
  const toastBody = document.getElementById('toastBody');

  if (!btn || !toastEl) return;

  btn.addEventListener('click', () => {
    // Animação de loading
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span> Enviando...`;
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;

      // Exibe toast
      toastBody.textContent = '✅ Mensagem enviada com sucesso! Em breve entraremos em contato.';
      toastEl.classList.remove('bg-danger');
      toastEl.style.background = 'var(--color-secondary)';
      const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
      toast.show();

      // Limpa campos
      document.querySelectorAll('.gre-input').forEach(f => { f.value = ''; });
    }, 1400);
  });
}

/* ─── COUNTER ANIMATION ──────────────────── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1600;
  const step = target / (duration / 16);

  const tick = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString('pt-BR') + suffix;
    if (start < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initCounters() {
  const counters = [
    { selector: '.stat-number', values: [2003, 15, 98], suffixes: ['', '+', '%'] }
  ];

  const statNumbers = document.querySelectorAll('.stat-number');
  const targets = [2003, 15, 98];
  const suffixes = ['', '+', '%'];

  if (!statNumbers.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNumbers.forEach((el, i) => {
          animateCounter(el, targets[i], suffixes[i]);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const section = document.getElementById('sobre');
  if (section) observer.observe(section);
}

/* ─── SMOOTH SCROLL OFFSET ──────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── BACK TO TOP ────────────────────────── */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    width: 44px; height: 44px;
    background: var(--color-primary); color: var(--color-white);
    border: none; border-radius: 50%; font-size: 1.1rem;
    cursor: pointer; z-index: 999;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 14px rgba(0,0,0,.2);
    opacity: 0; transition: opacity 0.3s ease, transform 0.3s ease;
    transform: translateY(12px);
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity = show ? '1' : '0';
    btn.style.transform = show ? 'translateY(0)' : 'translateY(12px)';
    btn.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── INIT ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initActiveNav();
  initHeroFadeUp();
  initScrollAnimations();
  initMunicipioSearch();
  initContactForm();
  initCounters();
  initSmoothScroll();
  initBackToTop();

  console.log('%c GRE – Gerência Regional de Educação', 'color:#003366;font-weight:bold;font-size:14px;');
  console.log('%c Página institucional carregada com sucesso ✓', 'color:#009739;');
});