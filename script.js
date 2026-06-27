/* =============================================
   NEXCRAFT CREATIVE STUDIO — script.js
   ============================================= */

/* ---- PROGRESS BAR ---- */
window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
});

/* ---- NAV: shrink on scroll + active link ---- */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Shrink nav on scroll
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Highlight active nav link
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 130) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
});

/* ---- HAMBURGER / MOBILE MENU ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Close mobile menu on outside click
mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    }
});

/* ---- SCROLL REVEAL ---- */
const revealObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ---- SKILL BARS: animate on scroll ---- */
const skillObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target;
            const targetWidth = fill.getAttribute('data-width');
            setTimeout(() => { fill.style.width = targetWidth + '%'; }, 200);
            skillObs.unobserve(fill);
        }
    });
}, { threshold: 0.4 });

document.querySelectorAll('.skill-fill').forEach(bar => skillObs.observe(bar));

/* ---- PORTFOLIO FILTER TABS ---- */
const filterBtns  = document.querySelectorAll('.filter-btn');
const portItems   = document.querySelectorAll('.port-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        portItems.forEach(item => {
            const itemFilter = item.getAttribute('data-filter');
            if (filter === 'all' || itemFilter === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

/* ---- SERVICE CARDS: subtle 3D tilt ---- */
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 6;
        const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 6;
        card.style.transform = `translateY(-3px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* ---- LIGHTBOX ---- */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightbox-img');
const lightboxTitle   = document.getElementById('lightbox-title');
const lightboxDesc    = document.getElementById('lightbox-desc');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxOverlay = lightbox.querySelector('.lightbox-overlay');

function openLightbox(src, alt, title, desc) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxTitle.textContent = title || '';
    lightboxDesc.textContent  = desc  || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 400);
}

// Open lightbox on portfolio item click
document.querySelectorAll('.port-item').forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    const open = () => {
        const img   = item.querySelector('img');
        const title = item.dataset.title || item.querySelector('.port-info h3')?.textContent || '';
        const desc  = item.dataset.desc  || item.querySelector('.port-info p')?.textContent  || '';
        openLightbox(img.src, img.alt, title, desc);
    };

    item.addEventListener('click', open);
    item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
});

/* ---- BACK TO TOP ---- */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---- HERO STAGGER ANIMATION ON LOAD ---- */
window.addEventListener('DOMContentLoaded', () => {
    const heroEls = [
        '.hero-tag',
        '.hero-title',
        '.hero-divider',
        '.hero-subtitle',
        '.hero-cta',
        '.hero-stats'
    ];
    heroEls.forEach((selector, i) => {
        const el = document.querySelector(selector);
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.7s ease ${i * 0.1 + 0.1}s, transform 0.7s ease ${i * 0.1 + 0.1}s`;
        requestAnimationFrame(() => {
            setTimeout(() => {
                el.style.opacity = '';
                el.style.transform = '';
            }, 50);
        });
    });
});