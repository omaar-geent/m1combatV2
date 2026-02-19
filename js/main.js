/* M1 Combat - Main JavaScript V2 */

document.addEventListener('DOMContentLoaded', () => {
    
    // === NAVBAR SCROLL ===
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const current= window.scrollY;
        if (current > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = current;
    });
    
    // === MOBILE MENU ===
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });
        
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // === SMOOTH SCROLL ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });
    
    // === COUNTER ANIMATION ===
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const update = () => {
            current += step;
            if (current < target) {
                el.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        };
        update();
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
    
    // === FAQ ACCORDION ===
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', () => {
            document.querySelectorAll('.faq-item').forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });
    
    // === GALLERY LIGHTBOX ===
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;
            
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox-close">&times;</button>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            lightbox.addEventListener('click', () => {
                lightbox.remove();
                document.body.style.overflow = '';
            });
        });
    });
    
    // === SCROLL REVEAL ===
    const reveals = document.querySelectorAll('.section-title, .corso-card, .team-card, .faq-item, .philosophy-card');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });
    
    // === FORM HANDLING ===
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const original = btn.textContent;
            
            btn.textContent = 'INVIATO ✓';
            btn.style.background = '#22C55E';
            
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                this.reset();
            }, 3000);
        });
    }
    
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Area Riservata in fase di attivazione.\\nContatta la segreteria per maggiori informazioni.');
        });
    }
    
    // === WHATSAPP PULSE ===
    const waBtn = document.querySelector('.whatsapp-float');
    if (waBtn) {
        setInterval(() => {
            waBtn.style.transform = 'scale(1.15)';
            setTimeout(() => waBtn.style.transform = 'scale(1)', 200);
        }, 4000);
    }
    
    // === VIDEO FALLBACK ===
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.addEventListener('error', () => {
            heroVideo.style.display = 'none';
            document.querySelector('.hero-video-overlay').style.background = 
                'linear-gradient(135deg, rgba(127,29,29,0.4), rgba(10,10,10,0.95))';
        });
    }
    
    console.log('🥊 M1 Combat V2 loaded');
    
    // Force autoplay on mobile
    const heroVid = document.querySelector('.hero-video');
    if (heroVid) {
        heroVid.play().catch(function() {});
    }
});
