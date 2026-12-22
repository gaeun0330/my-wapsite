const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  siteNav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".intro__content, .portrait-card, .section-heading, .project-card, .timeline-item, .contact h2, .contact-link",
);

if ("IntersectionObserver" in window && !reducedMotion) {
  document.body.classList.add("motion-ready");
  revealTargets.forEach((element) => element.setAttribute("data-reveal", ""));
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealTargets.forEach((element) => observer.observe(element));

  const hero = document.querySelector(".hero");
  const heroTitle = document.querySelector(".hero__title");
  const heroShapes = document.querySelectorAll(".hero__shape");
  const timeline = document.querySelector(".timeline");
  const marquee = document.querySelector(".work-marquee__track");
  let scrollFrame = 0;
  let lastScrollY = window.scrollY;
  let lastScrollTime = performance.now();
  let scrollDirection = 1;
  let settleTimer;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  function updateScrollMotion() {
    scrollFrame = 0;
    const viewportHeight = window.innerHeight;
    const now = performance.now();
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - lastScrollY;
    const elapsed = Math.max(now - lastScrollTime, 1);
    lastScrollY = currentScrollY;
    lastScrollTime = now;

    if (hero && heroTitle) {
      const progress = clamp(currentScrollY / Math.max(hero.offsetHeight, 1), 0, 1);
      heroTitle.style.transform = `translate3d(0, ${progress * -7}vh, 0) scale(${1 - progress * 0.1})`;
      heroTitle.style.opacity = String(1 - progress * 0.45);
      heroShapes.forEach((shape, index) => {
        shape.style.setProperty("--scroll-shift", `${progress * (index ? -38 : 28)}px`);
      });
    }

    if (timeline) {
      const bounds = timeline.getBoundingClientRect();
      const progress = clamp((viewportHeight - bounds.top) / (bounds.height + viewportHeight), 0, 1);
      timeline.style.setProperty("--timeline-progress", progress);
    }

    if (marquee && Math.abs(scrollDelta) > 0) {
      scrollDirection = Math.sign(scrollDelta);
      const velocity = Math.abs(scrollDelta / elapsed);
      const speed = clamp(1 + velocity * 0.035, 1, 3.5);
      marquee.style.animationDuration = `${28 / speed}s`;
      marquee.style.animationDirection = scrollDirection < 0 ? "reverse" : "normal";
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        marquee.style.animationDuration = "28s";
      }, 180);
    }
  }

  function requestScrollMotion() {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
  }

  window.addEventListener("scroll", requestScrollMotion, { passive: true });
  window.addEventListener("resize", requestScrollMotion);
  requestScrollMotion();

  const contact = document.querySelector(".contact__inner");
  if (contact && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pointerFrame = 0;
    contact.addEventListener("pointermove", (event) => {
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      pointerFrame = window.requestAnimationFrame(() => {
        const bounds = contact.getBoundingClientRect();
        const x = (event.clientX - bounds.left - bounds.width / 2) * 0.045;
        const y = (event.clientY - bounds.top - bounds.height / 2) * 0.045;
        contact.style.setProperty("--pointer-x", `${x}px`);
        contact.style.setProperty("--pointer-y", `${y}px`);
      });
    });
    contact.addEventListener("pointerleave", () => {
      contact.style.setProperty("--pointer-x", "0px");
      contact.style.setProperty("--pointer-y", "0px");
    });
  }
}
