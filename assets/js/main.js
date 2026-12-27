document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  // Header, scroll progress and back-to-top
  const nav = $(".site-nav"), line = $(".progress-line"), top = $(".to-top");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", scrollY > 40);
    line.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    top.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0 }));

  // Reveal content as it scrolls into view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("in"));

  // Clicking the hero circle pauses or resumes the rotating text
  const seal = $(".seal"); if (seal) seal.addEventListener("click", () => seal.classList.toggle("paused"));

  // Program tabs (mouse, touch and arrow keys)
  const tabs = $$('[role="tab"]');
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus(); select(next);
    });
  });

  // Project filter
  $$("[data-filter]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    $$("article.soft-card").forEach((card) => {
      const show = btn.dataset.filter === "All" || card.querySelector(".eyebrow").textContent === btn.dataset.filter;
      card.parentElement.hidden = !show;
      if (show) card.parentElement.classList.add("in");
    });
  }));

  $$("[data-demo-form]").forEach((form) => form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    if (message) message.textContent = "Thank you. This is a frontend demonstration; connect a secure backend before collecting or sending submissions.";
    form.reset();
  }));
});
