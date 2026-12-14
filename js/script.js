document.addEventListener('DOMContentLoaded', () => {
    // 1. ハンバーガーメニュー開閉
    const toggleBtn = document.getElementById('nav-toggle');
    const headerNav = document.getElementById('header-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (toggleBtn && headerNav) {
        toggleBtn.addEventListener('click', () => {
            const isOpen = headerNav.classList.toggle('is-open');
            toggleBtn.classList.toggle('is-active', isOpen);
            toggleBtn.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                headerNav.classList.remove('is-open');
                toggleBtn.classList.remove('is-active');
                toggleBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. スクロール連動の出現アニメーション（負荷分散版）
    const revealTargets = document.querySelectorAll('.reveal-up, .genre-tags');
    if (revealTargets.length) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -18% 0px',
                threshold: 0.12
            }
        );

        revealTargets.forEach((el) => observer.observe(el));
    }

    // 3. 泡のパララックス（スクロール視差）
    const bubbles = document.querySelectorAll('.bubble-ring');
    if (bubbles.length) {
        const bubbleData = Array.from(bubbles).map((el) => {
            const size = el.offsetWidth || 60;
            const speed = size >= 110 ? -0.18 : size >= 60 ? -0.11 : -0.05;
            return { el, speed };
        });

        let ticking = false;
        let lastScrollY = -1;

        const updateParallax = () => {
            const scrollY = window.scrollY;
            if (scrollY !== lastScrollY) {
                lastScrollY = scrollY;
                for (let i = 0; i < bubbleData.length; i++) {
                    const { el, speed } = bubbleData[i];
                    const offset = Math.round(scrollY * speed);
                    el.style.setProperty('--parallax-y', `${offset}px`);
                }
            }
            ticking = false;
        };

        window.addEventListener(
            'scroll',
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateParallax);
                    ticking = true;
                }
            },
            { passive: true }
        );

        updateParallax();
    }

    // 4. カーソル追従（静止時は自動停止）
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
        let mouseX = -999;
        let mouseY = -999;
        let currentX = -999;
        let currentY = -999;
        let isAnimating = false;

        const animateGlow = () => {
            const dx = mouseX - currentX;
            const dy = mouseY - currentY;

            if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
                currentX = mouseX;
                currentY = mouseY;
                cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
                isAnimating = false;
                return;
            }

            currentX += dx * 0.18;
            currentY += dy * 0.18;
            cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            requestAnimationFrame(animateGlow);
        };

        window.addEventListener(
            'mousemove',
            (e) => {
                mouseX = e.clientX - 9;
                mouseY = e.clientY - 9;
                if (!isAnimating) {
                    isAnimating = true;
                    requestAnimationFrame(animateGlow);
                }
            },
            { passive: true }
        );

        const interactiveEls = document.querySelectorAll('a, button');
        interactiveEls.forEach((el) => {
            el.addEventListener('mouseenter', () => cursorGlow.classList.add('is-hover'));
            el.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-hover'));
        });
    }
});