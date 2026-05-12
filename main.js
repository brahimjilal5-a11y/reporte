// ─── Scroll Reveal ───────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ─── Budget Tabs ─────────────────────────────────────────────────────────────
const tabs = document.querySelectorAll('.budget-tab');
const cards = document.querySelectorAll('.dest-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all') {
        card.style.display = '';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        const badge = card.querySelector('.card-budget-badge');
        const match = badge && badge.classList.contains(`badge-${filter}`);
        card.style.opacity = match ? '1' : '0.25';
        card.style.pointerEvents = match ? '' : 'none';
      }
    });
  });
});


// ─── Search Filter ───────────────────────────────────────────────────────────
const searchInput = document.getElementById('destinationSearch');
const budgetSelect = document.getElementById('budgetSelect');

function filterCards() {
  const query = searchInput?.value.toLowerCase() || '';
  const budget = budgetSelect?.value || 'all';

  cards.forEach(card => {
    const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const region = card.querySelector('.card-region')?.textContent.toLowerCase() || '';
    const badge = card.querySelector('.card-budget-badge');
    const cardBudget = badge ? (
      badge.classList.contains('badge-low') ? 'low' :
      badge.classList.contains('badge-medium') ? 'medium' : 'high'
    ) : '';

    const matchText = name.includes(query) || region.includes(query);
    const matchBudget = budget === 'all' || cardBudget === budget;

    card.style.opacity = (matchText && matchBudget) ? '1' : '0.2';
    card.style.pointerEvents = (matchText && matchBudget) ? '' : 'none';
  });
}

searchInput?.addEventListener('input', filterCards);
budgetSelect?.addEventListener('change', filterCards);


// ─── Hero parallax ───────────────────────────────────────────────────────────
const heroImg = document.querySelector('.hero-right img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const scrolled = window.pageYOffset;
  heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.08}px)`;
}, { passive: true });


// ─── Nav scroll effect ───────────────────────────────────────────────────────
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 60
    ? 'rgba(250,246,238,0.97)'
    : 'rgba(250,246,238,0.85)';
}, { passive: true });


// ─── Newsletter form ─────────────────────────────────────────────────────────
const form = document.querySelector('.newsletter-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button');
  btn.textContent = '✓ Inscrit !';
  btn.style.background = '#4A6741';
  setTimeout(() => {
    btn.textContent = "S'inscrire";
    btn.style.background = '';
    form.reset();
  }, 3000);
});


// ─── Budget category click → scroll to destinations ──────────────────────────
document.querySelectorAll('.budget-cat').forEach(cat => {
  cat.addEventListener('click', () => {
    const filter = cat.dataset.budget;
    document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      tabs.forEach(t => t.classList.remove('active'));
      const target = document.querySelector(`.budget-tab[data-filter="${filter}"]`);
      target?.classList.add('active');
      target?.click();
    }, 600);
  });
});


// ─── Card hover: show description ────────────────────────────────────────────
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.querySelector('.card-body p')?.style &&
      (card.querySelector('.card-body p').style.color = '#1A1208');
  });
  card.addEventListener('mouseleave', () => {
    const p = card.querySelector('.card-body p');
    if (p) p.style.color = '';
  });
});

console.log('🌍 Voyage Budget 2026 — loaded');
