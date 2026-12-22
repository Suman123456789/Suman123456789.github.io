document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => preloader && preloader.classList.add("is-done"));

  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".site-nav a[data-nav]")];
  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 180;
    let current = sections[0]?.id;
    sections.forEach((s) => { if (pos >= s.offsetTop) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`));
  }, { passive: true });

  const filterBtns = [...document.querySelectorAll(".filter-btn")];
  const thumbs = [...document.querySelectorAll(".masonry-gallery .thumb")];
  const applyFilter = (category) => {
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === category));
    thumbs.forEach((thumb) => {
      const match = category === "all" || thumb.dataset.category === category;
      thumb.style.display = match ? "" : "none";
    });
  };
  filterBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));
  document.querySelectorAll("[data-filter]").forEach((el) => {
    if (!el.classList.contains("filter-btn")) {
      el.addEventListener("click", () => applyFilter(el.dataset.filter));
    }
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbPlay = document.getElementById("lbPlay");
  const triggers = [...document.querySelectorAll(".gallery-trigger")];
  let index = 0;
  let timer = null;

  const visibleTriggers = () => triggers.filter((t) => t.closest(".thumb").style.display !== "none");
  const showAt = (i) => {
    const list = visibleTriggers();
    if (!list.length) return;
    index = (i + list.length) % list.length;
    const item = list[index];
    lbImg.src = item.dataset.full;
    lbImg.alt = item.dataset.caption;
    lbCaption.textContent = item.dataset.caption;
  };
  const stopSlide = () => { clearInterval(timer); timer = null; if (lbPlay) lbPlay.textContent = "Play Slideshow"; };

  triggers.forEach((t) => t.addEventListener("click", (e) => {
    e.preventDefault();
    const list = visibleTriggers();
    index = Math.max(0, list.indexOf(t));
    showAt(index);
    lightbox.hidden = false;
  }));

  document.getElementById("lbClose")?.addEventListener("click", () => { stopSlide(); lightbox.hidden = true; });
  document.getElementById("lbPrev")?.addEventListener("click", () => showAt(index - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => showAt(index + 1));
  lbPlay?.addEventListener("click", () => {
    if (timer) return stopSlide();
    lbPlay.textContent = "Pause Slideshow";
    timer = setInterval(() => showAt(index + 1), 3200);
  });

  const form = document.getElementById("bookingForm");
  const status = document.getElementById("formStatus");
  const waNumber = "919535215702";
  const buildMsg = () => {
    const fd = new FormData(form);
    return `Hi Murari Studios,\nName: ${fd.get("name")}\nEmail: ${fd.get("email")}\nSession: ${fd.get("shootType")}\nNotes: ${fd.get("message")}`;
  };
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = "Please fill in all required fields.";
      return;
    }
    status.textContent = "Enquiry validated! Use 'Send via WhatsApp' to message Murari Studios directly.";
  });
  document.getElementById("sendWhatsApp")?.addEventListener("click", () => {
    if (!form.checkValidity()) return form.reportValidity();
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(buildMsg())}`, "_blank", "noopener,noreferrer");
  });
});
