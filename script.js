/* =========================================================
   AW FLEET & SERVICES — script.js
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '221772882009'; // +221 77 288 20 09, format international sans "+"
  var DEFAULT_MESSAGE = "Bonjour AW FLEET, je souhaite obtenir un devis pour vos services.";

  function buildWhatsAppUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  // ---------- Set default WhatsApp links ----------
  document.addEventListener('DOMContentLoaded', function () {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    var waLinks = [
      document.getElementById('header-cta'),
      document.getElementById('hero-cta'),
      document.getElementById('contact-whatsapp-direct')
    ];
    waLinks.forEach(function (link) {
      if (link) link.href = buildWhatsAppUrl(DEFAULT_MESSAGE);
    });

    initNavToggle();
    initScrollReveal();
    initContactForm();
  });

  // ---------- Mobile nav ----------
  function initNavToggle() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Scroll reveal animations ----------
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      observer.observe(el);
    });
  }

  // ---------- Contact form ----------
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successBox = document.getElementById('form-success');
    var successLink = document.getElementById('form-whatsapp-link');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = form.name.value.trim();
      var company = form.company.value.trim();
      var phone = form.phone.value.trim();
      var email = form.email.value.trim();
      var need = form.need.value.trim();

      var lines = [
        'Bonjour AW FLEET, je souhaite obtenir un devis.',
        'Nom : ' + name
      ];
      if (company) lines.push('Entreprise : ' + company);
      lines.push('Téléphone : ' + phone);
      if (email) lines.push('Email : ' + email);
      lines.push('Besoin : ' + need);

      var message = lines.join('\n');

      successLink.href = buildWhatsAppUrl(message);
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

      form.querySelector('.btn-block').setAttribute('disabled', 'true');
    });
  }
})();
