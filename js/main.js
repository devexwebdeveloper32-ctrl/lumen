(function () {
  "use strict";

  const sections = SECTIONS;
  const byId = (id) => document.getElementById(id);
  const room = byId("room");
  const content = byId("section-content");
  const panel = byId("content-panel");
  const handle = byId("cord-handle");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let language = "ar";
  let activeIndex = 0;
  let soundEnabled = false;
  let audioContext;
  let toastTimer;
  let flickerTimer;
  let pointerStartY = null;
  let suppressClick = false;
  let pullTimes = [];
  let partyTimer;

  try {
    const savedLanguage = localStorage.getItem("lumen-language");
    if (savedLanguage === "ar" || savedLanguage === "en") language = savedLanguage;
  } catch (error) {
    console.warn("LUMEN could not read the saved language preference.", error);
  }

  function t() {
    return TRANSLATIONS[language];
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function rich(value) {
    return escapeHtml(value).replace(/&lt;em&gt;/g, "<em>").replace(/&lt;\/em&gt;/g, "</em>");
  }

  function sectionText(section) {
    return t()[section.content];
  }

  function heading(section, data) {
    return '<div class="section-heading"><p class="eyebrow">' + escapeHtml(data.eyebrow) + '</p><h1>' +
      rich(data.title || t()[section.title.split(".")[0]].title) + '</h1>' +
      (data.role ? '<p class="role-title">' + escapeHtml(data.role) + '</p>' : "") +
      (data.body ? '<p class="section-lede">' + escapeHtml(data.body) + '</p>' : "") + "</div>";
  }

  function renderIntro(section, data) {
    return heading(section, data) +
      '<button class="text-link intro-link" type="button" data-action="next"><span>' + escapeHtml(data.cta) +
      '</span><span aria-hidden="true">↗</span></button><p class="handwritten-note">' + escapeHtml(data.note) + "</p>";
  }

  function renderExperience(section, data) {
    const timeline = data.timeline.map((item, index) =>
      '<article class="timeline-item"><span class="timeline-dot">' + String(index + 1).padStart(2, "0") +
      '</span><div><p class="timeline-time">' + escapeHtml(item.time) + '</p><h3>' + escapeHtml(item.title) +
      '</h3><p>' + escapeHtml(item.text) + "</p></div></article>").join("");
    const tags = data.tags.map((tag) => '<span class="tag">' + escapeHtml(tag) + "</span>").join("");
    return heading(section, data) + '<div class="timeline">' + timeline + '</div><div class="tag-row">' + tags + "</div>";
  }

  function contactLinks(data) {
    const internationalPhone = CONTACT.countryCode.replace(/\s+/g, "") + CONTACT.phone.replace(/\s+/g, "").replace(/^0/, "");
    const whatsapp = "https://wa.me/" + internationalPhone + "?text=" + encodeURIComponent(data.whatsappMessage);
    const mailSubject = language === "ar" ? "مرحبًا أحمد، لنتحدث عن مشروع" : "Hi Ahmad, let's talk about a project";
    const mailBody = language === "ar" ? "مرحبًا أحمد،\n\nشاهدت معرض أعمالك وأود التحدث معك عن فكرة مشروع." : "Hi Ahmad,\n\nI saw your portfolio and would love to talk about a project idea.";
    return { phone: CONTACT.phone.replace(/\s+/g, ""), whatsapp, mailto: "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(mailSubject) + "&body=" + encodeURIComponent(mailBody), sms: "sms:+" + internationalPhone };
  }

  function renderContact(section, data) {
    const links = contactLinks(data);
    const action = (href, className, label, icon, external) =>
      '<a class="contact-action ' + className + '" href="' + escapeHtml(href) + '"' +
      (external ? ' target="_blank" rel="noopener noreferrer"' : "") + '><span class="contact-action__icon" aria-hidden="true">' +
      icon + '</span><span>' + escapeHtml(label) + '</span><span class="contact-action__arrow" aria-hidden="true">↗</span></a>';
    return heading(section, data) +
      '<div class="contact-actions">' +
      action(links.whatsapp, "contact-action--whatsapp", data.whatsapp, "◌", true) +
      action(links.mailto, "contact-action--mail", data.emailButton, "✉", false) +
      action(links.sms, "contact-action--sms", data.sms, "▤", false) + "</div>" +
      '<div class="contact-details"><div class="contact-detail"><div><span class="detail-label">' + escapeHtml(data.phoneLabel) +
      '</span><a class="detail-value" href="' + escapeHtml(links.sms) + '">' + escapeHtml(links.phone) +
      '</a></div><button class="copy-button" type="button" data-copy="' + escapeHtml(links.phone) + '">' + escapeHtml(data.copy) +
      '</button></div><div class="contact-detail"><div><span class="detail-label">' + escapeHtml(data.emailLabel) +
      '</span><a class="detail-value" href="' + escapeHtml("mailto:" + CONTACT.email) + '">' + escapeHtml(CONTACT.email) +
      '</a></div><button class="copy-button" type="button" data-copy="' + escapeHtml(CONTACT.email) + '">' + escapeHtml(data.copy) +
      "</button></div></div>";
  }

  function renderAchievements(section, data) {
    const stats = data.stats.map((stat) =>
      '<div class="stat-card"><strong class="counter" data-target="' + stat.value + '">' + stat.value +
      '</strong><span class="stat-suffix">' + escapeHtml(stat.suffix) + '</span><span class="stat-label">' +
      escapeHtml(stat.label) + "</span></div>").join("");
    const cards = data.cards.map((card) =>
      '<article class="glass-card achievement-card"><span class="card-index">' + escapeHtml(card.icon) +
      '</span><h3>' + escapeHtml(card.title) + '</h3><p>' + escapeHtml(card.text) + "</p></article>").join("");
    return heading(section, data) + '<div class="stats-row">' + stats + '</div><div class="card-grid card-grid--three">' + cards + "</div>";
  }

  function renderSkills(section, data) {
    const groups = data.groups.map((group, index) =>
      '<article class="glass-card skill-group"><div class="skill-group__head"><span class="card-index">0' + (index + 1) +
      '</span><h3>' + escapeHtml(group.name) + '</h3></div><div class="chip-row">' +
      group.items.map((item) => '<span class="skill-chip">' + escapeHtml(item) + "</span>").join("") + "</div></article>").join("");
    return heading(section, data) + '<div class="skill-grid">' + groups + "</div>";
  }

  function renderProjects(section, data) {
    const project = data.featured;
    return heading(section, data) + '<article class="glass-card project-card"><div class="project-card__top"><span class="project-mark" aria-hidden="true">✳</span><span class="project-type">' +
      escapeHtml(project.type) + '</span></div><h2>' + escapeHtml(project.title) + '</h2><p>' + escapeHtml(project.text) +
      '</p><div class="chip-row project-tech">' + project.tech.map((item) => '<span class="skill-chip">' + escapeHtml(item) +
      "</span>").join("") + '</div><div class="project-actions"><a class="button button--primary" href="' +
      escapeHtml(project.href) + '">' + escapeHtml(project.view) + ' <span aria-hidden="true">↗</span></a><a class="button button--quiet" href="' +
      escapeHtml(project.githubHref) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(project.github) + ' <span aria-hidden="true">↗</span></a></div></article><p class="fine-print">' +
      escapeHtml(data.note) + "</p>";
  }

  function renderServices(section, data) {
    const cards = data.cards.map((card) =>
      '<article class="glass-card service-card"><span class="service-icon" aria-hidden="true">' + escapeHtml(card.icon) +
      '</span><h3>' + escapeHtml(card.title) + '</h3><p>' + escapeHtml(card.text) + "</p></article>").join("");
    return heading(section, data) + '<div class="card-grid card-grid--two">' + cards + "</div>";
  }

  function renderAbout(section, data) {
    const facts = data.facts.map((fact) =>
      '<div class="fact-row"><span>' + escapeHtml(fact.label) + '</span><strong>' + escapeHtml(fact.value) + "</strong></div>").join("");
    return heading(section, data) + '<div class="about-note"><span class="quote-mark" aria-hidden="true">“</span><p>' +
      escapeHtml(data.body) + '</p></div><div class="facts-list">' + facts + "</div>";
  }

  function renderJourney(section, data) {
    const steps = data.steps.map((step, index) =>
      '<article class="journey-step"><span class="journey-node">' + (index + 1) + '</span><div class="journey-copy"><span class="journey-state">' +
      escapeHtml(step.state) + '</span><h3>' + escapeHtml(step.title) + '</h3><p>' + escapeHtml(step.text) + "</p></div></article>").join("");
    return heading(section, data) + '<div class="journey-track">' + steps + "</div>";
  }

  const renderers = {
    intro: renderIntro,
    experience: renderExperience,
    contact: renderContact,
    achievements: renderAchievements,
    skills: renderSkills,
    projects: renderProjects,
    services: renderServices,
    about: renderAbout,
    journey: renderJourney
  };

  function makeDots() {
    const navigation = byId("color-navigation");
    navigation.innerHTML = sections.map((section, index) =>
      '<button class="color-dot" type="button" data-index="' + index + '" style="--dot-color:' + section.color +
      '" aria-label="' + escapeHtml(t().a11y.jumpTo.replace("{name}", t().sectionNames[section.id] || section.name)) + '" title="' +
      escapeHtml(t().a11y.jumpTo.replace("{name}", t().sectionNames[section.id] || section.name)) + '"><span class="sr-only">' + escapeHtml(t().sectionNames[section.id] || section.name) +
      "</span></button>").join("");
  }

  function updateSection(index, animate) {
    activeIndex = (index + sections.length) % sections.length;
    const section = sections[activeIndex];
    const data = sectionText(section);
    room.style.setProperty("--accent", section.color);
    room.style.setProperty("--glow", section.glowColor);
    room.dataset.theme = section.id;
    room.classList.remove("is-lit");
    if (animate && !prefersReducedMotion.matches) {
      panel.classList.add("is-changing");
      window.setTimeout(() => panel.classList.remove("is-changing"), 420);
    }
    content.innerHTML = renderers[section.content](section, data);
    byId("panel-index").textContent = String(activeIndex + 1).padStart(2, "0");
    byId("panel-kicker").textContent = t().sectionLabel;
    byId("section-count").textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(sections.length).padStart(2, "0");
    byId("scene-caption").textContent = t().sceneCaption;
    byId("bottom-note").textContent = t().bottomNote;
    byId("bottom-status").textContent = t().bottomStatus;
    byId("hint-text").textContent = t().hint + " ✨";
    byId("sound-label").textContent = soundEnabled ? t().soundOn : t().soundOff;
    byId("language-toggle").textContent = language === "ar" ? "EN" : "عربي";
    byId("language-toggle").setAttribute("aria-label", t().a11y.switchLanguage);
    byId("sound-toggle").setAttribute("aria-label", t().a11y.switchSound);
    byId("cord-handle").setAttribute("aria-label", t().a11y.pull);
    document.querySelector(".stage").setAttribute("aria-label", t().lampScene);
    document.querySelector(".lamp title").textContent = t().lampTitle;
    document.querySelector(".wordmark").setAttribute("aria-label", t().home);
    navigationLanguage();
    makeDots();
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "ar" ? "LUMEN — أحمد، مطور ويب" : "LUMEN — Ahmad, Web Developer";
    document.querySelector('meta[name="description"]').setAttribute("content", t().metaDescription);
    const currentDot = byId("color-navigation").querySelector('[data-index="' + activeIndex + '"]');
    currentDot.classList.add("is-active");
    currentDot.setAttribute("aria-current", "step");
    const scrollPanel = byId("panel-scroll");
    scrollPanel.scrollTop = 0;
    if (section.id === "achievements" && !prefersReducedMotion.matches) animateCounters();
    if (section.id === "intro" && !prefersReducedMotion.matches) room.classList.add("is-lit");
  }

  function navigationLanguage() {
    byId("color-navigation").setAttribute("aria-label", t().chooseColor);
  }

  function animateCounters() {
    content.querySelectorAll(".counter").forEach((counter) => {
      const target = Number(counter.dataset.target);
      const start = performance.now();
      const duration = 800;
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        counter.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1 && !prefersReducedMotion.matches) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    });
  }

  function playClick() {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("LUMEN sound is unavailable in this browser.");
      return;
    }
    try {
      audioContext = audioContext || new AudioContextClass();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(640, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(380, audioContext.currentTime + 0.075);
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.12);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.13);
    } catch (error) {
      console.warn("LUMEN could not play the cord sound.", error);
    }
  }

  function triggerPartyMode() {
    const now = Date.now();
    pullTimes = pullTimes.filter((time) => now - time < 3000);
    pullTimes.push(now);
    if (pullTimes.length < 10) return;
    pullTimes = [];
    window.clearTimeout(partyTimer);
    room.classList.remove("party-mode");
    void room.offsetWidth;
    room.classList.add("party-mode");
    partyTimer = window.setTimeout(() => room.classList.remove("party-mode"), 3000);
  }

  function pullCord() {
    playClick();
    triggerPartyMode();
    byId("pull-hint").classList.add("is-hidden");
    handle.classList.remove("is-pulled");
    room.classList.remove("is-flickering");
    void room.offsetWidth;
    handle.classList.add("is-pulled");
    room.classList.add("is-flickering");
    window.clearTimeout(flickerTimer);
    flickerTimer = window.setTimeout(() => {
      updateSection(activeIndex + 1, true);
      room.classList.remove("is-flickering");
      handle.classList.remove("is-pulled");
    }, prefersReducedMotion.matches ? 0 : 210);
  }

  function showToast(message) {
    const toast = byId("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function fallbackCopy(text) {
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } finally {
      temporary.remove();
    }
    return copied;
  }

  async function copyText(text) {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (error) {
        console.warn("LUMEN clipboard access was unavailable; using the manual-copy fallback.", error);
      }
    }
    if (!copied) copied = fallbackCopy(text);
    showToast(copied ? t().contact.copied : t().contact.copyError);
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    try {
      localStorage.setItem("lumen-language", language);
    } catch (error) {
      console.warn("LUMEN could not save the language preference.", error);
    }
    updateSection(activeIndex, false);
  }

  function createDust() {
    const dust = byId("dust");
    for (let index = 0; index < 18; index += 1) {
      const particle = document.createElement("span");
      particle.className = "dust-particle";
      particle.style.setProperty("--x", (12 + ((index * 37) % 76)) + "%");
      particle.style.setProperty("--y", (8 + ((index * 53) % 78)) + "%");
      particle.style.setProperty("--delay", (index * -0.83) + "s");
      particle.style.setProperty("--duration", (7 + (index % 5)) + "s");
      dust.appendChild(particle);
    }
  }

  handle.addEventListener("click", () => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    pullCord();
  });
  handle.addEventListener("pointerdown", (event) => {
    pointerStartY = event.clientY;
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener("pointermove", (event) => {
    if (pointerStartY === null) return;
    const distance = Math.max(0, Math.min(68, event.clientY - pointerStartY));
    handle.style.setProperty("--drag-y", distance + "px");
  });
  handle.addEventListener("pointerup", (event) => {
    if (pointerStartY === null) return;
    const distance = event.clientY - pointerStartY;
    pointerStartY = null;
    handle.style.removeProperty("--drag-y");
    if (distance > 12) {
      suppressClick = true;
      pullCord();
    }
  });
  handle.addEventListener("pointercancel", () => {
    pointerStartY = null;
    handle.style.removeProperty("--drag-y");
  });

  byId("color-navigation").addEventListener("click", (event) => {
    const dot = event.target.closest("[data-index]");
    if (!dot) return;
    byId("pull-hint").classList.add("is-hidden");
    updateSection(Number(dot.dataset.index), true);
  });
  byId("language-toggle").addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));
  byId("sound-toggle").addEventListener("click", (event) => {
    soundEnabled = !soundEnabled;
    event.currentTarget.setAttribute("aria-pressed", String(soundEnabled));
    byId("sound-label").textContent = soundEnabled ? t().soundOn : t().soundOff;
    if (soundEnabled) playClick();
  });
  content.addEventListener("click", (event) => {
    const next = event.target.closest('[data-action="next"]');
    if (next) {
      byId("pull-hint").classList.add("is-hidden");
      updateSection(activeIndex + 1, true);
      return;
    }
    const copy = event.target.closest("[data-copy]");
    if (copy) copyText(copy.dataset.copy);
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping = target.matches("input, textarea, select, [contenteditable='true']");
    if (isTyping || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      byId("pull-hint").classList.add("is-hidden");
      updateSection(activeIndex + 1, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      byId("pull-hint").classList.add("is-hidden");
      updateSection(activeIndex - 1, true);
    } else if ((event.key === " " || event.key === "Enter") && target === document.body) {
      event.preventDefault();
      pullCord();
    }
  });

  if (!prefersReducedMotion.matches && window.matchMedia("(hover: hover)").matches) {
    room.addEventListener("pointermove", (event) => {
      const rect = room.getBoundingClientRect();
      room.style.setProperty("--pointer-x", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
      room.style.setProperty("--pointer-y", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    });
  }
  if (!prefersReducedMotion.matches && "DeviceOrientationEvent" in window) {
    window.addEventListener("deviceorientation", (event) => {
      if (event.gamma === null || event.beta === null) return;
      room.style.setProperty("--pointer-x", Math.max(-1, Math.min(1, event.gamma / 40)).toFixed(3));
      room.style.setProperty("--pointer-y", Math.max(-1, Math.min(1, (event.beta - 35) / 55)).toFixed(3));
    }, { passive: true });
  }

  createDust();
  updateSection(0, false);
})();
