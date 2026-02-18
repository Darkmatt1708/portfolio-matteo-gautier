// ============================================================
// NAV — burger mobile
// ============================================================
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Fermer au clic sur un lien
navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

// ============================================================
// SCROLL — reveal des éléments
// ============================================================
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// ============================================================
// SKILLS — animation des barres au scroll
// ============================================================
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Petit délai pour rendre l'animation visible
            setTimeout(() => entry.target.classList.add('animated'), 100);
        }
    });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ============================================================
// JOURNEY — navigation des étapes
// ============================================================
const journeyBtns = document.querySelectorAll('.journey-nav-item');
const journeyEntries = document.querySelectorAll('.journey-entry');

journeyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Désactiver tout
        journeyBtns.forEach(b => b.classList.remove('active'));
        journeyEntries.forEach(e => e.classList.remove('active'));

        // Activer le bon
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.target);
        if (target) target.classList.add('active');
    });
});

// ============================================================
// CONTACT — formulaire (simulation)
// ============================================================
const form = document.getElementById('contactForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit span');
    const original = btn.textContent;
    btn.textContent = 'Envoi…';

    await new Promise(r => setTimeout(r, 1200));

    btn.textContent = 'Envoyé ✓';
    form.reset();

    setTimeout(() => { btn.textContent = original; }, 3000);
});

// ============================================================
// SMOOTH SCROLL — offset pour la nav fixe
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    });
});
