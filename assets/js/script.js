document.addEventListener("DOMContentLoaded", () => {
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    // ── 1. HERO ANIMATIONS ──
    gsap.set(".visibility-hidden-on-load", { autoAlpha: 1 });

    const introTl = gsap.timeline({ delay: 0.5 });
    introTl
        .from("#logoBlock", { y: -20, opacity: 0, duration: 0.8, ease: "power2.out" })
        .from(".hero-text-anim", { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }, "-=0.6")
        .from(".gsap-btn", { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }, "-=0.6")
        .from("#heroImageHoverArea", { y: -30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .from(".social-icon-anim", { x: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "-=0.6")
        .from(".bottom-block-anim", { y: 15, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, "-=0.5");

    // ── 2. MENU ──
    const desktopBtn = document.getElementById('desktopMenuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('overlay');
    let isMenuOpen = false;

    if (desktopBtn && sideMenu && overlay) {
        const menuTl = gsap.timeline({ paused: true });
        menuTl
            .to(overlay, { opacity: 1, duration: 0.3, onStart: () => overlay.classList.remove('hidden') }, 0)
            .to(".line1", { y: 6, rotation: 45, duration: 0.3, ease: "power2.inOut" }, 0)
            .to(".line2", { opacity: 0, duration: 0.3 }, 0)
            .to(".line3", { y: -6, rotation: -45, duration: 0.3, ease: "power2.inOut" }, 0)
            .to(sideMenu, { x: 0, duration: 0.5, ease: "power4.out" }, ">")
            .fromTo(".nav-item",
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
                "-=0.2"
            );

        const openMenu = () => { isMenuOpen = true; menuTl.play(); };
        const closeMenu = () => {
            isMenuOpen = false;
            menuTl.reverse().then(() => {
                if (!isMenuOpen) overlay.classList.add('hidden');
            });
        };

        desktopBtn.addEventListener('click', () => isMenuOpen ? closeMenu() : openMenu());
        if (closeBtn) closeBtn.addEventListener('click', closeMenu);
        overlay.addEventListener('click', closeMenu);
    }

    // ── 3. HERO HOVER & CUSTOM CURSOR ──
    const heroWrapper = document.getElementById('heroWrapper');
    const heroImgHover = document.getElementById('heroImageHover');
    const heroImageHoverArea = document.getElementById('heroImageHoverArea');
    const logoBlock = document.getElementById('logoBlock');

    if (heroWrapper && heroImgHover) {
        heroWrapper.addEventListener('mouseenter', () => {
            gsap.to(heroImgHover, { opacity: 1, duration: 0.35, ease: "power2.out" });
        });
        heroWrapper.addEventListener('mouseleave', () => {
            gsap.to(heroImgHover, { opacity: 0, duration: 0.35, ease: "power2.out" });
        });
    }

    if (logoBlock && heroImageHoverArea) {
        const cursorClone = logoBlock.cloneNode(true);
        cursorClone.id = 'logoCursorClone';
        Object.assign(cursorClone.style, {
            position: 'fixed', top: '0', left: '0',
            pointerEvents: 'none', zIndex: '9999',
            opacity: '0', display: 'none',
            transformOrigin: 'center center'
        });
        cursorClone.querySelectorAll('*').forEach(c => c.style.pointerEvents = 'none');
        document.body.appendChild(cursorClone);

        const xTo = gsap.quickTo(cursorClone, "x", { duration: 0.6, ease: "power2.out" });
        const yTo = gsap.quickTo(cursorClone, "y", { duration: 0.6, ease: "power2.out" });

        window.addEventListener("mousemove", (e) => {
            if (cursorClone.style.display !== 'none') { xTo(e.clientX); yTo(e.clientY); }
        });

        heroImageHoverArea.addEventListener("mouseenter", (e) => {
            cursorClone.style.display = 'flex';
            gsap.set(cursorClone, { x: e.clientX, y: e.clientY, xPercent: -50, yPercent: -50 });
            gsap.to(cursorClone, { opacity: 1, scale: 1, duration: 0.4 });
        });

        heroImageHoverArea.addEventListener("mouseleave", () => {
            gsap.to(cursorClone, {
                opacity: 0, scale: 0.9, duration: 0.4,
                onComplete: () => { cursorClone.style.display = 'none'; }
            });
        });
    }

    // ── 4. SCRUB TEXT ──
    const scrubTextElement = document.querySelector('.scrub-text');
    if (scrubTextElement) {
        const words = scrubTextElement.innerText.split(' ');
        scrubTextElement.innerHTML = '';
        words.forEach(word => {
            const span = document.createElement('span');
            span.innerText = word + ' ';
            span.style.color = '#D1D5DB';
            scrubTextElement.appendChild(span);
        });
        const spans = scrubTextElement.querySelectorAll('span');
        gsap.to(spans, {
            color: '#111827',
            stagger: 0.05,
            scrollTrigger: {
                trigger: '.about-content-col',
                start: "top 70%",
                end: "bottom 70%",
                scrub: 0.8,
            }
        });
    }

    // ── 5. ABOUT SECTION ──
    const aboutSection = document.querySelector(".about-section");
    if (aboutSection) {
        const sectionTl = gsap.timeline({
            scrollTrigger: { trigger: ".about-section", start: "top 70%" }
        });
        sectionTl
            .from(".about-image-col", { x: -40, opacity: 0, duration: 0.8, ease: "power2.out" })
            .from([".about-content-col h3", ".about-desc", ".about-btn"], {
                y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power2.out"
            }, "-=0.6")
            .from(".stat-card", {
                y: 40, opacity: 0, duration: 0.7, ease: "power2.out",
                stagger: {
                    each: 0.12,
                    onStart: function () {
                        const card = this.targets()[0];
                        const h3 = card.querySelector('h3');
                        if (h3 && !h3.dataset.counted) {
                            h3.dataset.counted = "true";
                            const originalHTML = h3.innerHTML;
                            const numMatch = originalHTML.match(/^(\s*)(\d+)([\s\S]*)/);
                            if (numMatch) {
                                const prefix = numMatch[1];
                                const targetVal = parseInt(numMatch[2]);
                                const suffix = numMatch[3];
                                const obj = { val: 0 };
                                gsap.to(obj, {
                                    val: targetVal, duration: 1.5, ease: "power2.out",
                                    onUpdate: () => { h3.innerHTML = prefix + Math.floor(obj.val) + suffix; }
                                });
                            }
                        }
                    }
                }
            }, "-=0.5");
    }

    // ── 6. WEAPONS ──
    if (document.querySelector(".design-weapons-section")) {
        gsap.timeline({ scrollTrigger: { trigger: ".design-weapons-section", start: "top 75%" } })
            .from(".weapon-content-anim", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" })
            .from(".weapon-card-anim", { y: 35, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "-=0.6");
    }

    // ── 7. SERVICES ──
    if (document.querySelector(".design-services-section")) {
        gsap.timeline({ scrollTrigger: { trigger: ".design-services-section", start: "top 75%" } })
            .from(".service-text-anim", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" })
            .from(".service-image-anim", { scale: 0.97, y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")
            .from(".service-card-anim", { y: 35, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, "-=0.6");
    }

    // ── 8. WORKFLOW ──
    if (document.querySelector(".design-workflow-section")) {
        gsap.timeline({ scrollTrigger: { trigger: ".design-workflow-section", start: "top 75%" } })
            .from(".workflow-text-anim", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" })
            .from(".workflow-card-anim", { y: 35, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, "-=0.5");
    }

    // ── 9. TESTIMONIALS ──
    if (document.querySelector(".testimonials-section")) {
        gsap.timeline({ scrollTrigger: { trigger: ".testimonials-section", start: "top 75%" } })
            .from(".testimonial-text-anim", { y: 25, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" })
            .from("#testimonial-slider", { y: 25, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.5");
    }

    // ── 10. FOOTER ──
    if (document.querySelector("footer")) {
        gsap.timeline({ scrollTrigger: { trigger: "footer", start: "top 85%" } })
            .from(".footer-anim", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" });
    }

    // ── 11. FILTER TAB (filter-btn + project-card) ──
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length && projectCards.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category') || '';
                    const match = filterValue === 'all' || category.includes(filterValue);

                    if (match) {
                        card.style.display = 'flex';
                        gsap.fromTo(card,
                            { opacity: 0, scale: 0.95 },
                            { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
                        );
                    } else {
                        gsap.to(card, {
                            opacity: 0, scale: 0.95, duration: 0.2, ease: "power2.in",
                            onComplete: () => { card.style.display = 'none'; }
                        });
                    }
                });

                if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
            });
        });
    }

    // ── 12. SPLIDE SLIDER ──
    const testimonialSlider = document.getElementById('testimonial-slider');
    if (testimonialSlider && typeof Splide !== 'undefined') {
        const splide = new Splide('#testimonial-slider', {
            type: 'loop',
            drag: 'free',
            focus: 'center',
            perPage: 3,
            gap: '24px',
            arrows: false,
            pagination: false,
            autoScroll: {
                speed: 1,
                pauseOnHover: true,
                pauseOnFocus: true,
            },
            breakpoints: {
                1280: { perPage: 3, gap: '24px' },
                1024: { perPage: 2.5, gap: '16px' },
                768:  { perPage: 1.8, gap: '16px' },
                480:  { perPage: 1.2, gap: '12px' },
            }
        });

        if (window.splide && window.splide.Extensions) {
            splide.mount(window.splide.Extensions);
        } else {
            splide.mount();
        }
    }

    // ── 13. GSAP BUTTON ANIMATION ──
    document.querySelectorAll('.gsap-btn').forEach(btn => {
        const scratchOverlay = btn.querySelector('.scratch-overlay');
        const tl = gsap.timeline({ paused: true });

        tl.to(btn, {
            duration: 0.1, x: "random(-2, 2)", y: "random(-1, 1)",
            rotation: "random(-1, 1)", repeat: -1, yoyo: true, ease: "none"
        });

        if (scratchOverlay) {
            tl.to(scratchOverlay, {
                duration: 0.2, opacity: 1, scale: 1.2,
                skewX: "random(-10, 10)", repeat: -1, yoyo: true, ease: "power1.inOut"
            }, 0);
        }

        btn.addEventListener('mouseenter', () => {
            tl.play();
            const svg = btn.querySelector('svg');
            if (svg) gsap.to(svg, { y: 3, duration: 0.3, yoyo: true, repeat: -1, ease: "power1.inOut" });
        });

        btn.addEventListener('mouseleave', () => {
            tl.pause();
            gsap.to(btn, { x: 0, y: 0, rotation: 0, duration: 0.3, ease: "back.out(2)" });
            if (scratchOverlay) gsap.to(scratchOverlay, { opacity: 0, duration: 0.2 });
            const svg = btn.querySelector('svg');
            if (svg) { gsap.killTweensOf(svg); gsap.to(svg, { y: 0, duration: 0.3 }); }
        });
    });

}); // End DOMContentLoaded

// ── LENIS ──
if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.3,
    });

    if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
    }

    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
}