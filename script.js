(() => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const field = document.querySelector(".hero-art");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 760px)");
  if (!field || reduced.matches) return;

  let frame = 0;
  const update = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const rect = field.getBoundingClientRect();
      const centerOffset = window.innerHeight / 2 - rect.top - rect.height / 2;
      field.querySelectorAll("[data-parallax-speed]").forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed || 0);
        layer.style.transform = `translate3d(0, ${centerOffset * speed * (mobile.matches ? 0.42 : 1)}px, 0)`;
      });
    });
  };
  const clear = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    field.querySelectorAll("[data-parallax-speed]").forEach((layer) => layer.style.removeProperty("transform"));
  };
  const motionChange = (event) => event.matches ? clear() : update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  reduced.addEventListener("change", motionChange);
  update();
  window.addEventListener("pagehide", () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    reduced.removeEventListener("change", motionChange);
    clear();
  }, { once: true });
})();

