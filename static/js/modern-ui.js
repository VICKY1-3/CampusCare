document.addEventListener("DOMContentLoaded", function () {
    const EASE_OUT_CUBIC = (t) => 1 - Math.pow(1 - t, 3);

    /* 0A. Option 1: Glassmorphic Curtain Splash (once per session or via ?launch=1) */
    const splash = document.getElementById("campusLaunchSplash");
    if (splash) {
        const params = new URLSearchParams(window.location.search);
        const forceLaunch = params.get("launch") === "1";
        const alreadyLaunched = sessionStorage.getItem("campuscare_launched") === "1";

        if (forceLaunch || !alreadyLaunched) {
            splash.hidden = false;
            sessionStorage.setItem("campuscare_launched", "1");

            setTimeout(() => {
                splash.classList.add("is-leaving");
                setTimeout(() => {
                    splash.remove();
                }, 600);
            }, 1500);
        } else {
            splash.remove();
        }
    }

    /* 0B. Option 3: Subtle Cursor Spotlight Glow on Auth Screens */
    const authWrapper = document.querySelector(".auth-mesh-bg");
    if (authWrapper) {
        window.addEventListener("pointermove", (e) => {
            const x = ((e.clientX / window.innerWidth) * 100).toFixed(1);
            const y = ((e.clientY / window.innerHeight) * 100).toFixed(1);
            authWrapper.style.setProperty("--spot-x", `${x}%`);
            authWrapper.style.setProperty("--spot-y", `${y}%`);
        }, { passive: true });
    }

    /* 1. Animated KPI Number Counters (supports integers & percentages like "58%") */
    function animateCounter(el, duration = 700) {
        const raw = el.textContent.trim();
        const match = raw.match(/^([^\d.-]*)([\d.,]+)(.*)$/);
        if (!match) return;

        const prefix = match[1];
        const numericStr = match[2].replace(/,/g, "");
        const suffix = match[3];
        const target = parseFloat(numericStr);
        if (isNaN(target) || target === 0) return;

        const isFloat = numericStr.includes(".");
        const startTime = performance.now();

        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = target * EASE_OUT_CUBIC(progress);

            el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = raw;
            }
        }
        requestAnimationFrame(tick);
    }

    document.querySelectorAll(".kpi-value").forEach((el) => animateCounter(el));

    /* 2. Auto-Stagger Dashboard Rows & Arrows */
    document.querySelectorAll(".complaint-row, .admin-complaint-row, tbody tr").forEach((row, idx) => {
        if (idx < 15) {
            row.classList.add("stagger-row");
            row.style.animationDelay = `${0.06 + idx * 0.03}s`;
        }
    });

    /* Wrap trailing arrows (→ or ↗) inside buttons/links so they nudge smoothly */
    document.querySelectorAll("a.btn, button.btn").forEach((btn) => {
        if (btn.querySelector(".arrow, .arrow-nudge")) return;
        btn.innerHTML = btn.innerHTML.replace(/([→↗])/g, '<span class="arrow-nudge">$1</span>');
    });

    /* 3. Sliding Pill Indicator for Filter Chips (excludes Bootstrap .nav-pills) */
    function initSlidingPillGroup(container, itemSelector, activeSelector) {
        if (!container) return;
        const items = Array.from(container.querySelectorAll(itemSelector));
        if (items.length < 2) return;

        container.classList.add("sliding-pill-group");
        const glider = document.createElement("span");
        glider.className = "sliding-pill-glider";
        container.prepend(glider);

        function moveGlider(activeEl, instant = false) {
            if (!activeEl) return;
            if (instant) glider.style.transition = "none";

            glider.style.width = `${activeEl.offsetWidth}px`;
            glider.style.height = `${activeEl.offsetHeight}px`;
            glider.style.transform = `translate(${activeEl.offsetLeft}px, ${activeEl.offsetTop}px)`;

            if (instant) {
                glider.getBoundingClientRect();
                glider.style.transition = "";
            }
        }

        const initialActive = container.querySelector(activeSelector) || items[0];
        moveGlider(initialActive, true);

        items.forEach((item) => {
            item.addEventListener("click", () => {
                requestAnimationFrame(() => {
                    const current = container.querySelector(activeSelector) || item;
                    moveGlider(current, false);
                });
            });
        });

        window.addEventListener("resize", () => {
            const current = container.querySelector(activeSelector) || items[0];
            moveGlider(current, true);
        });
    }

    document.querySelectorAll("[data-sliding-pills]:not(.nav-pills)").forEach((group) => {
        initSlidingPillGroup(group, "[data-pill-item]", ".active");
    });

    /* 4. Slide-In Toast Notifications with Auto-Dismiss */
    document.querySelectorAll(".campus-toast").forEach((toast, idx) => {
        const closeBtn = toast.querySelector("[data-toast-close]");
        const dismiss = () => {
            toast.classList.add("is-hiding");
            setTimeout(() => toast.remove(), 260);
        };

        if (closeBtn) closeBtn.addEventListener("click", dismiss);
        setTimeout(dismiss, 4500 + idx * 400);
    });
});