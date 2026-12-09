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

        // 4. シャープな気泡リングのカーソル追従
        const cursorGlow = document.querySelector('.cursor-glow');
        if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
            let mouseX = -999;
            let mouseY = -999;
            let currentX = -999;
            let currentY = -999;

            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX - 9; // 幅18pxの半分を引いてカーソル先端に中心合わせ
                mouseY = e.clientY - 9;
            }, { passive: true });

            // リンクやボタンにカーソルが乗ったときの反応
            const interactiveEls = document.querySelectorAll('a, button');
            interactiveEls.forEach((el) => {
                el.addEventListener('mouseenter', () => cursorGlow.classList.add('is-hover'));
                el.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-hover'));
            });

            const animateGlow = () => {
                // 少しだけ水中の粘性を感じる滑らかな追従（数値を上げるとよりキビキビ動く）
                currentX += (mouseX - currentX) * 0.18;
                currentY += (mouseY - currentY) * 0.18;
                cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
                requestAnimationFrame(animateGlow);
            };
            animateGlow();
        }
    }

    // 2. スクロール連動の出現アニメーション（Scroll Reveal）
    const revealTargets = document.querySelectorAll('.reveal-up');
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
                rootMargin: '0px 0px -10% 0px',
                threshold: 0.08
            }
        );

        revealTargets.forEach((el) => observer.observe(el));
    }

    // 3. 泡のパララックス（スクロール視差）
    const bubbles = document.querySelectorAll('.bubble-ring');
    if (bubbles.length) {
        const bubbleData = Array.from(bubbles).map((el) => {
            const size = el.offsetWidth || 60;
            // 大きい丸ほど手前（係数大）、小さい丸ほど奥（係数小）
            const speed = size >= 110 ? -0.18 : size >= 60 ? -0.11 : -0.05;
            return { el, speed };
        });

        let ticking = false;

        const updateParallax = () => {
            const scrollY = window.scrollY;
            bubbleData.forEach(({ el, speed }) => {
                const offset = Math.round(scrollY * speed * 10) / 10;
                el.style.setProperty('--parallax-y', `${offset}px`);
            });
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
});