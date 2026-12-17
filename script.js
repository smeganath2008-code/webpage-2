/* ===== Extra animations: script.js kadaisila paste pannunga ===== */
(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 1. Scroll progress bar
    const bar = document.createElement("div");
    bar.style.cssText =
        "position:fixed;top:0;left:0;height:4px;width:0;z-index:400;" +
        "background:linear-gradient(90deg,#4385ff,#a66bff,#35d6ed)";
    document.body.appendChild(bar);
    addEventListener("scroll", () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (scrollY / max) * 100 + "%";
    }, { passive: true });

    // 2. Stats count up (50+, 1000+)
    document.querySelectorAll(".hero-stats strong").forEach(el => {
        const match = el.textContent.trim().match(/^(\d+)\+$/);
        if (!match) return;
        const end = Number(match[1]);
        const start = performance.now();
        const step = now => {
            const p = Math.min((now - start) / 1800, 1);
            el.textContent = Math.round(end * p) + "+";
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });

    // 3. Product card 3D tilt (mouse)
    productGrid.addEventListener("mousemove", e => {
        const card = e.target.closest(".product-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
            `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-8px)`;
    });
    productGrid.addEventListener("mouseout", e => {
        const card = e.target.closest(".product-card");
        if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });

    // 4. Phone photo cart ku parakkum + cart bounce
    productGrid.addEventListener("click", e => {
        const btn = e.target.closest(".add-btn");
        if (!btn) return;
        const img = btn.closest(".product-card").querySelector("img");
        const from = img.getBoundingClientRect();
        const to = document.getElementById("cartBtn").getBoundingClientRect();

        const fly = img.cloneNode();
        fly.style.cssText =
            `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;` +
            `height:${from.height}px;object-fit:contain;z-index:350;pointer-events:none;border-radius:16px`;
        document.body.appendChild(fly);

        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        fly.animate(
            [{ translate: "0 0", scale: 1, opacity: 1 },
             { translate: `${dx}px ${dy}px`, scale: 0.1, opacity: 0.4 }],
            { duration: 800, easing: "ease-in" }
        ).onfinish = () => {
            fly.remove();
            cartCount.style.display = "inline-block";
            cartCount.animate([{ scale: 1 }, { scale: 1.8 }, { scale: 1 }], 400);
        };
    });
})();
