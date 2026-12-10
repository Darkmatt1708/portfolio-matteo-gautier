document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // NAV — burger mobile
    // ============================================================
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');

    if (burger) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('open');
            navLinks.classList.toggle('open');
        });
    }

    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                burger.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }

    // ============================================================
    // JOURNEY — Navigation & Scroll Spy
    // ============================================================
    const journeyBtns = document.querySelectorAll('.journey-nav-item');
    const journeyEntries = document.querySelectorAll('.journey-entry');

    journeyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = btn.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const offset = 180;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = targetElement.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const journeyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                journeyBtns.forEach(b => b.classList.remove('active'));
                journeyEntries.forEach(e => e.classList.remove('active'));

                entry.target.classList.add('active');
                const activeNav = document.querySelector(`.journey-nav-item[data-target="${entry.target.id}"]`);
                if (activeNav) activeNav.classList.add('active');
            }
        });
    }, { rootMargin: '-30% 0px -45% 0px', threshold: 0 });

    journeyEntries.forEach(entry => journeyObserver.observe(entry));

    // ============================================================
    // SCROLL — reveal des éléments au scroll
    // ============================================================
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));

    // ============================================================
    // SKILLS — animation des barres
    // ============================================================
    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('animated'), 200);
            }
        });
    }, { threshold: 0.5 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    // ============================================================
    // SMOOTH SCROLL — Ancres globales
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href === "#" || link.classList.contains('journey-nav-item')) return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        });
    });

    // ============================================================
    // EMAILJS — Formulaire de contact
    // ============================================================
    emailjs.init("3qRT6R7npz503R5TC");

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const btn = this.querySelector('.form-btn');
            btn.innerText = "Envoi en cours...";

            emailjs.sendForm('service_ohm9z4k', 'template_0wpwc9o', this)
                .then(function () {
                    alert('Message envoyé avec succès !');
                    btn.innerText = "Envoyer le message";
                    contactForm.reset();
                }, function (error) {
                    alert("Erreur lors de l'envoi, réessaie plus tard.");
                    btn.innerText = "Envoyer le message";
                    console.log('FAILED...', error);
                });
        });
    }

});