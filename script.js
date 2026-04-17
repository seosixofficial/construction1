/* ===================================================
   CAF CONSTRUCTION — Interactive Script
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            // Trigger hero animations after preloader
            setTimeout(initHeroAnimations, 300);
        }, 1500);
    });

    // Fallback: hide preloader after 3s even if images fail
    setTimeout(() => {
        preloader.classList.add('loaded');
        setTimeout(initHeroAnimations, 300);
    }, 3000);

    // ========== CUSTOM CURSOR ==========
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follower
    function animateCursor() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .service-card, .project-card, input, textarea');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });

    // Click effect for cursor
    document.addEventListener('mousedown', () => {
        cursor.classList.add('active');
    });
    document.addEventListener('mouseup', () => {
        cursor.classList.remove('active');
    });

    // ========== HERO PARTICLES ==========
    const particlesContainer = document.getElementById('hero-particles');
    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ========== HERO TEXT ANIMATION ==========
    function initHeroAnimations() {
        const words = document.querySelectorAll('.title-word');
        words.forEach((word, i) => {
            setTimeout(() => {
                word.classList.add('visible');
            }, i * 200);
        });

        // Fade up other hero elements
        setTimeout(() => {
            document.querySelectorAll('.hero-subtitle, .hero-cta-group').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        }, words.length * 200 + 200);

        // Hero image
        const heroImage = document.querySelector('.hero-image');
        setTimeout(() => {
            heroImage.classList.add('visible');
        }, 600);
    }

    // Initial state for hero elements
    document.querySelectorAll('.hero-subtitle, .hero-cta-group').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    // ========== NAVBAR SCROLL ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    let prevScrollPos = 0;

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Navbar background
        if (scrollPos > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top visibility
        if (scrollPos > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        prevScrollPos = scrollPos;
    });

    // Back to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== HAMBURGER MENU ==========
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ========== ACTIVE NAV LINK ON SCROLL ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ========== SCROLL REVEAL ANIMATIONS ==========
    const animElements = document.querySelectorAll('.anim-fade-up, .anim-fade-right, .anim-fade-left, .anim-scale-in');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // ========== COUNTER ANIMATION ==========
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easing = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easing * target);

            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach((counter, i) => {
                    setTimeout(() => animateCounter(counter), i * 150);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ========== TESTIMONIAL SLIDER ==========
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    let currentSlide = 0;
    let autoSlideTimer;

    function showSlide(index) {
        testimonials.forEach((card, i) => {
            card.classList.remove('active');
            card.style.transform = i < index ? 'translateX(-60px)' : 'translateX(60px)';
        });
        dots.forEach(d => d.classList.remove('active'));

        testimonials[index].classList.add('active');
        testimonials[index].style.transform = 'translateX(0)';
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % testimonials.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + testimonials.length) % testimonials.length;
        showSlide(prev);
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            showSlide(parseInt(dot.dataset.index));
            resetAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    }

    startAutoSlide();

    // ========== PARALLAX HERO IMAGE ==========
    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
            const translateY = window.scrollY * 0.15;
            if (heroImg) {
                heroImg.style.transform = `translateY(${translateY}px)`;
            }
        }
    });

    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const offsetTop = targetEl.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== CONTACT FORM HANDLER ==========
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('contact-submit');
        const originalText = submitBtn.querySelector('.btn-text').textContent;

        submitBtn.querySelector('.btn-text').textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate submission
        setTimeout(() => {
            submitBtn.querySelector('.btn-text').textContent = 'Message Sent! ✓';
            submitBtn.style.background = '#22c55e';

            setTimeout(() => {
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2500);
        }, 1500);
    });

    // ========== NEWSLETTER FORM ==========
    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const btn = document.getElementById('newsletter-submit');

        btn.textContent = '✓';
        btn.style.background = '#22c55e';

        setTimeout(() => {
            btn.textContent = '→';
            btn.style.background = '';
            emailInput.value = '';
        }, 2000);
    });

    // ========== TILT EFFECT ON PROJECT CARDS ==========
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ========== TEXT TYPING EFFECT FOR SECTION TAGS ==========
    const tagObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tag = entry.target;
                const text = tag.textContent;
                tag.textContent = '';
                tag.style.opacity = '1';

                let charIndex = 0;
                function typeChar() {
                    if (charIndex < text.length) {
                        tag.textContent += text[charIndex];
                        charIndex++;
                        setTimeout(typeChar, 40);
                    }
                }
                typeChar();
                tagObserver.unobserve(tag);
            }
        });
    }, { threshold: 0.8 });

    document.querySelectorAll('.section-tag').forEach(tag => {
        tagObserver.observe(tag);
    });

    // ========== IMAGE LAZY LOADING WITH FADE ==========
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });

    // ========== MAGNETIC EFFECT ON CTA BUTTONS ==========
    const magneticBtns = document.querySelectorAll('.btn-primary, .nav-cta');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
});
