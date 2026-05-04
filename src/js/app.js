// Neo ValidOps — App JS
// Mobile navigation toggle
(function() {
  'use strict';

  var burger = document.getElementById('nav-burger');
  var mobileNav = document.getElementById('mobile-nav');

  if (burger && mobileNav) {
    burger.addEventListener('click', function() {
      mobileNav.classList.toggle('open');
    });
    // Close on outside click
    document.addEventListener('click', function(e) {
      if (!burger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
      }
    });
  }

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Contact form submit handler (no-op — replace with real backend)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var btn = document.getElementById('contact-submit');
      if (btn) {
        btn.textContent = 'Message sent';
        btn.style.opacity = '0.7';
        btn.disabled = true;
      }
    });
  }
})();