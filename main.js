/* Small, dependency-free interactions. */
(() => {
  const header = document.getElementById("site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header gains a surface once the page scrolls. */
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Reveal sections on entry. Falls back to visible if unsupported. */
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* Copy email with graceful fallback + visible confirmation. */
  const copyBtn = document.querySelector(".copy-btn");
  if (copyBtn) {
    const label = copyBtn.querySelector(".copy-btn__text");
    const original = label ? label.textContent : "Copy email";
    let timer;

    const flash = (text, ok) => {
      clearTimeout(timer);
      copyBtn.classList.toggle("is-copied", ok);
      if (label) label.textContent = text;
      timer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (label) label.textContent = original;
      }, 2000);
    };

    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        flash("Copied", true);
      } catch {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(field);
        flash(ok ? "Copied" : "Press Ctrl+C", ok);
      }
    });
  }

  /* Keep the copyright year current. */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
