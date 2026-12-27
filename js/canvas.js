/**
 * SUBTLE ARCHITECTURAL MERIDIAN CANVAS
 * Calm, understated geometric background tailored for an executive academic portal.
 */
(function initMeridianCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  let t = 0;

  function palette() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      line: isDark ? "rgba(212, 168, 79, 0.09)" : "rgba(14, 34, 61, 0.055)",
      arc: isDark ? "rgba(212, 168, 79, 0.14)" : "rgba(154, 112, 38, 0.10)",
      node: isDark ? "rgba(212, 168, 79, 0.35)" : "rgba(154, 112, 38, 0.28)"
    };
  }

  function resize() {
    if (!canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const p = palette();

    // Subtle orthogonal architectural grid lines
    const grid = 96;
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = grid; x < width; x += grid) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = grid; y < height; y += grid) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Delicate meridian compass arcs anchored on the right
    const cx = width * 0.92;
    const cy = height * 0.26;
    ctx.strokeStyle = p.arc;
    [160, 260, 360].forEach((radius, idx) => {
      const drift = reducedMotion ? 0 : Math.sin(t * 0.3 + idx) * 6;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + drift, Math.PI * 0.55, Math.PI * 1.45);
      ctx.stroke();
    });

    // Small brass intersection nodes
    const nodes = [
      { x: grid * 2, y: grid },
      { x: grid * 4, y: grid * 2 },
      { x: width - grid * 2, y: grid * 3 }
    ];
    ctx.fillStyle = p.node;
    nodes.forEach((n, idx) => {
      if (n.x > 0 && n.x < width && n.y > 0 && n.y < height) {
        const pulse = reducedMotion ? 2.5 : 2.2 + Math.sin(t * 0.8 + idx * 2) * 0.6;
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function loop() {
    if (!isVisible || reducedMotion) return;
    t += 0.014;
    draw();
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("themechange", draw);

  if ("ResizeObserver" in window && canvas.parentElement) {
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
  }

  if ("IntersectionObserver" in window && canvas.parentElement) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          loop();
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas.parentElement);
  }

  resize();
  if (!reducedMotion) {
    cancelAnimationFrame(rafId);
    loop();
  }
})();
