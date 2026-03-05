console.log("Website Loaded");

// Dropdown menu (desktop)
const menuBtn = document.getElementById("menuBtn");
const menuDropdown = document.getElementById("menuDropdown");

if (menuBtn && menuDropdown) {
  function closeMenu() {
    menuDropdown.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !menuDropdown.hidden;
    menuDropdown.hidden = isOpen;
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  // Close when clicking outside
  document.addEventListener("click", closeMenu);

  // Close when clicking a link
  menuDropdown.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "a") closeMenu();
  });
}

// Forms: open email with prefilled quote request
const QUOTE_EMAIL = "summit_earthworks@hotmail.com";

function wireForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const job = (data.get("job") || "").toString().trim();
    const location = (data.get("location") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const subject = "Summit Earthworks – Quote Request";
    const body =
      `Summit Earthworks Quote Request\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Job: ${job}\n` +
      `Location: ${location}\n\n` +
      `Details: ${message || "-"}`;

    const mailto = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

wireForm("quoteForm");
wireForm("quoteForm2");

// Footer year
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.14 }
);
reveals.forEach((el) => io.observe(el));

// Animated counters (runs once when stats appear)
const counters = document.querySelectorAll("[data-count]");
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;

      const el = e.target;
      const target = parseInt(el.getAttribute("data-count"), 10);
      const duration = 900;
      const start = performance.now();
      const suffix = target === 100 ? "%" : "";

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const val = Math.floor(t * target);
        el.textContent = val.toString() + suffix;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target.toString() + suffix;
      }

      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  },
  { threshold: 0.3 }
);

counters.forEach((c) => counterIO.observe(c));
