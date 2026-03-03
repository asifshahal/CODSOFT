/* ============================================================
   PORTFOLIO — MAIN.JS
   Mohamed Asif Shahal S
   ============================================================ */
'use strict';

/* ============================================================
   0.  ADMIN DATA LOADER — reads from localStorage (set by admin.html)
   ============================================================ */
(function applyAdminData() {
  const DATA_KEY = 'portfolioData';
  let d;
  try { d = JSON.parse(localStorage.getItem(DATA_KEY)); } catch (e) { d = null; }
  if (!d) return; // no saved data → use hardcoded HTML as-is

  /* Helper */
  const setText = (sel, val) => { const el = document.querySelector(sel); if (el && val) el.textContent = val; };
  const setAttr = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); };
  const setHref = (sel, val) => setAttr(sel, 'href', val);
  const setAll = (sel, val) => document.querySelectorAll(sel).forEach(el => { if (val) el.textContent = val; });
  const setAllHref = (sel, val) => document.querySelectorAll(sel).forEach(el => { if (val) el.href = val; });

  /* ---- Personal Info ---- */
  const i = d.info || {};
  if (i.name) { setText('h1.hero-name', i.name); setAll('title', i.name + ' | Portfolio'); }
  if (i.tagline) setText('.hero-tagline', i.tagline);
  if (i.projectsCount) setText('.stat-1 .stat-num', i.projectsCount);
  if (i.skillsCount) setText('.stat-2 .stat-num', i.skillsCount);

  // Social links (hero + contact + footer — all share same hrefs)
  const socials = [
    { cls: 'fa-github', url: i.github },
    { cls: 'fa-linkedin-in', url: i.linkedin },
    { cls: 'fa-instagram', url: i.instagram },
    { cls: 'fa-x-twitter', url: i.twitter },
  ];
  socials.forEach(({ cls, url }) => {
    if (!url) return;
    document.querySelectorAll(`a:has(.${cls})`).forEach(a => a.href = url);
  });

  /* ---- About section ---- */
  const a = d.about || {};
  const aboutPs = document.querySelectorAll('.about-text > p');
  if (aboutPs[0] && a.p1) aboutPs[0].innerHTML = a.p1;
  if (aboutPs[1] && a.p2) aboutPs[1].innerHTML = a.p2;
  if (aboutPs[2] && a.p3) aboutPs[2].innerHTML = a.p3;
  if (a.goal) { const gp = document.querySelector('.goal-content p'); if (gp) gp.innerHTML = a.goal; }

  // Info grid items
  const infoItems = document.querySelectorAll('.info-item strong');
  if (infoItems[0] && i.location) infoItems[0].textContent = i.location;
  if (infoItems[1] && i.degree) infoItems[1].textContent = i.degree;
  if (infoItems[2] && i.status) infoItems[2].textContent = i.status;
  if (infoItems[3] && a.web3) infoItems[3].textContent = a.web3;

  /* ---- Typing roles ---- */
  if (d.roles && d.roles.length) {
    window.__adminRoles = d.roles; // picked up by initTyping below
  }

  /* ---- Skills section ---- */
  if (d.skills && d.skills.length) {
    const skillColors = { cyan: 'pill-cyan', purple: 'pill-purple', gold: 'pill-gold' };
    const skillIcons = { cyan: 'fa-terminal', purple: 'fa-wrench', gold: 'fa-star' };
    const container = document.querySelector('.skills-groups');
    if (container) {
      container.innerHTML = '';
      d.skills.forEach(grp => {
        const colorClass = skillColors[grp.color] || 'pill-cyan';
        const iconClass = grp.icon || skillIcons[grp.color] || 'fa-code';
        const pills = grp.items.map(item =>
          `<span class="pill ${colorClass}"><i class="fa-solid ${iconClass}"></i> ${item}</span>`
        ).join('');
        container.innerHTML += `
          <div class="skill-group fade-in">
            <div class="skill-group-header">
              <i class="fa-solid ${iconClass}"></i>
              <h3>${grp.category}</h3>
            </div>
            <div class="skill-pills">${pills}</div>
          </div>`;
      });
    }
  }

  /* ---- Projects section ---- */
  if (d.projects && d.projects.length) {
    const grid = document.querySelector('.projects-grid');
    if (grid) {
      grid.innerHTML = '';
      d.projects.forEach(proj => {
        const stackSpans = (proj.stack || '').split(',').map(s =>
          `<span>${s.trim()}</span>`).join('');
        grid.innerHTML += `
          <div class="project-card fade-in">
            <div class="project-card-header">
              <div class="project-type-icon"><i class="fa-solid ${proj.icon || 'fa-folder'}"></i></div>
              <div class="project-links">
                <a href="${proj.github || '#'}" target="_blank" aria-label="GitHub" class="project-icon-btn"><i class="fab fa-github"></i></a>
                <a href="${proj.live || '#'}" target="_blank" aria-label="Live" class="project-icon-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
            <h3>${proj.title}</h3>
            <p>${proj.desc}</p>
            <div class="project-stack">${stackSpans}</div>
          </div>`;
      });
    }
  }

  /* ---- Contact section ---- */
  const c = d.contact || {};
  const contactDetails = document.querySelectorAll('.contact-detail-item strong');
  if (contactDetails[0] && c.email) contactDetails[0].textContent = c.email;
  if (contactDetails[1] && c.location) contactDetails[1].textContent = c.location;
  if (contactDetails[2] && c.availability) contactDetails[2].textContent = c.availability;
})();



/* ---- HELPERS --------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================================================
   1.  NAVBAR — scroll style + active link highlight
   ============================================================ */
(function initNavbar() {
  const navbar = $('#navbar');
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');

  // Scroll -> add "scrolled" class for frosted-glass effect
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    // Determine active section via IntersectionObserver fallback position check
    let currentId = '';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 100) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ============================================================
   2.  HAMBURGER — mobile menu toggle
   ============================================================ */
(function initHamburger() {
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when any nav link is clicked
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

/* ============================================================
   3.  FADE-IN ON SCROLL
   ============================================================ */
(function initFadeIn() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger siblings slightly
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Add stagger delays to grid children
  ['.projects-grid', '.services-grid', '.about-cards', '.skills-groups'].forEach(selector => {
    const grid = $(selector);
    if (!grid) return;
    $$('.fade-in', grid).forEach((el, i) => {
      el.dataset.delay = i * 80;
    });
  });

  $$('.fade-in').forEach(el => observer.observe(el));
})();

/* ============================================================
   4.  TYPING ANIMATION — hero role cycler
   ============================================================ */
(function initTyping() {
  const el = $('#typingText');
  if (!el) return;

  const roles = window.__adminRoles || [
    'Full-Stack Developer',
    'Web Developer',
    'UI/UX Designer',
    'Video Editor',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      el.textContent = currentRole.slice(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
      if (charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 1800; // pause before deleting
      }
    } else {
      el.textContent = currentRole.slice(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // pause before typing next
      }
    }

    setTimeout(type, typingSpeed);
  }

  type();
})();

/* ============================================================
   5.  PROFILE IMAGE — fallback if image 404
   ============================================================ */
(function initProfileImage() {
  const img = $('#profileImg');
  const fallback = $('#avatarFallback');
  if (!img || !fallback) return;

  function showFallback() {
    img.setAttribute('data-error', 'true');
    fallback.style.display = 'flex';
  }

  img.addEventListener('error', showFallback);

  // If already broken (cached 404)
  if (img.complete && img.naturalWidth === 0) showFallback();
})();

/* ============================================================
   6.  TESTIMONIAL SLIDER
   ============================================================ */
(function initTestimonials() {
  const track = $('#testimonialsTrack');
  const dots = $$('.dot');
  const prevBtn = $('#prevTestimonial');
  const nextBtn = $('#nextTestimonial');
  if (!track) return;

  const slides = $$('.testimonial-slide', track);
  const total = slides.length;
  let current = 0;
  let autoInterval = null;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn?.addEventListener('click', () => { clearInterval(autoInterval); goTo(current - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { clearInterval(autoInterval); goTo(current + 1); startAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(autoInterval);
      goTo(parseInt(dot.dataset.index, 10));
      startAuto();
    });
  });

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      clearInterval(autoInterval);
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      startAuto();
    }
  });

  function startAuto() {
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }
  startAuto();
})();

/* ============================================================
   7.  CONTACT FORM — validation + mailto fallback
   ============================================================ */
(function initContactForm() {
  const form = $('#contactForm');
  if (!form) return;

  const nameInput = $('#name');
  const emailInput = $('#email');
  const messageInput = $('#message');
  const submitBtn = $('#submitBtn');
  const successMsg = $('#formSuccess');

  function showError(fieldId, msg) {
    const errEl = $(`#${fieldId}Error`);
    if (errEl) errEl.textContent = msg;
  }
  function clearErrors() {
    ['name', 'email', 'message'].forEach(id => {
      const errEl = $(`#${id}Error`);
      if (errEl) errEl.textContent = '';
    });
  }

  function validate() {
    let valid = true;
    clearErrors();

    if (!nameInput.value.trim()) {
      showError('name', 'Name is required.');
      valid = false;
    }
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError('email', 'Email is required.');
      valid = false;
    } else if (!emailRx.test(emailInput.value.trim())) {
      showError('email', 'Please enter a valid email.');
      valid = false;
    }
    if (!messageInput.value.trim()) {
      showError('message', 'Message cannot be empty.');
      valid = false;
    }
    return valid;
  }

  // Clear error on input
  [nameInput, emailInput, messageInput].forEach(input => {
    input?.addEventListener('input', () => {
      const errEl = $(`#${input.id}Error`);
      if (errEl) errEl.textContent = '';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = ($('#subject')?.value.trim()) || 'Portfolio Contact';
    const message = messageInput.value.trim();

    // Build mailto link
    const mailtoUrl = `mailto:asifshahal@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    // Show success UI
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending…</span> <i class="fa-solid fa-spinner fa-spin"></i>';

    setTimeout(() => {
      successMsg.style.display = 'flex';
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
      window.location.href = mailtoUrl;

      setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
    }, 800);
  });

  // Honeypot-style spam: block rapid submissions
  let lastSubmit = 0;
  form.addEventListener('submit', () => {
    const now = Date.now();
    if (now - lastSubmit < 3000) { /* silently block */ return; }
    lastSubmit = now;
  }, true);
})();

/* ============================================================
   8.  SMOOTH SCROLL for links
   ============================================================ */
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
