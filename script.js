(() => {
  "use strict";

  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const storageKey = "vvd-language";

  function setLanguage(language) {
    const lang = language === "mr" ? "mr" : "en";
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-en][data-mr]").forEach((element) => {
      // Do not replace a parent element's contents when it contains functional
      // child elements such as mailto:/tel: links.
      if (element.children.length > 0) return;
      element.textContent = element.dataset[lang];
    });

    if (languageToggle) {
      languageToggle.textContent = lang === "en" ? "मराठी" : "English";
      languageToggle.setAttribute(
        "aria-label",
        lang === "en" ? "Switch to Marathi" : "Switch to English"
      );
      languageToggle.setAttribute("aria-pressed", String(lang === "mr"));
    }

    try { localStorage.setItem(storageKey, lang); } catch (_) {}
  }

  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      setLanguage(document.documentElement.lang === "mr" ? "en" : "mr");
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  // Homepage photo slideshow: auto-advance, arrows and dot navigation.
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroDots = Array.from(document.querySelectorAll(".hero-dot"));
  const previousPhoto = document.querySelector(".hero-prev");
  const nextPhoto = document.querySelector(".hero-next");
  if (heroSlides.length && heroDots.length === heroSlides.length) {
    let currentPhoto = 0;
    let slideshowTimer;
    const showPhoto = (index) => {
      currentPhoto = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === currentPhoto));
      heroDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentPhoto);
        if (i === currentPhoto) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };
    const restartSlideshow = () => {
      window.clearInterval(slideshowTimer);
      slideshowTimer = window.setInterval(() => showPhoto(currentPhoto + 1), 4500);
    };
    previousPhoto?.addEventListener("click", () => { showPhoto(currentPhoto - 1); restartSlideshow(); });
    nextPhoto?.addEventListener("click", () => { showPhoto(currentPhoto + 1); restartSlideshow(); });
    heroDots.forEach((dot, i) => dot.addEventListener("click", () => { showPhoto(i); restartSlideshow(); }));
    const hero = document.querySelector(".hero-slideshow");
    hero?.addEventListener("mouseenter", () => window.clearInterval(slideshowTimer));
    hero?.addEventListener("mouseleave", restartSlideshow);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) window.clearInterval(slideshowTimer);
      else restartSlideshow();
    });
    restartSlideshow();
  }

  const siteSearch = document.getElementById("siteSearch");
  const siteSearchInput = document.getElementById("siteSearchInput");
  if (siteSearch && siteSearchInput) {
    siteSearch.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = siteSearchInput.value.trim().toLocaleLowerCase();
      if (!query) return;
      const candidates = Array.from(document.querySelectorAll("main h1, main h2, main h3, main p, main a, main li"));
      const match = candidates.find((element) => element.textContent.toLocaleLowerCase().includes(query));
      if (match) {
        match.scrollIntoView({ behavior: "smooth", block: "center" });
        match.setAttribute("tabindex", "-1");
        match.focus({ preventScroll: true });
      } else {
        siteSearchInput.setCustomValidity("No matching content found on this page.");
        siteSearchInput.reportValidity();
        siteSearchInput.addEventListener("input", () => siteSearchInput.setCustomValidity(""), { once: true });
      }
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  let preferred = "en";
  try { preferred = localStorage.getItem(storageKey) || "en"; } catch (_) {}
  setLanguage(preferred);
})();

// Welcome poster: open automatically on each fresh visit to the home page.
(function(){
  const splash=document.getElementById('welcomeSplash');
  if(!splash) return;
  const close=()=>{splash.style.display='none';document.body.classList.remove('welcome-open');};
  document.body.classList.add('welcome-open');
  document.getElementById('welcomeClose')?.addEventListener('click',close);
  document.getElementById('welcomeContinue')?.addEventListener('click',close);
  splash.querySelectorAll('[data-close-welcome]').forEach(el=>el.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&splash.style.display!=='none')close();});
})();
