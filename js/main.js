/**
 * StoryCast: Voices of Africa — Main JavaScript
 * Handles navigation, form validation, and scroll animations.
 */

(function () {
  'use strict';

  /* --- Mobile Navigation --- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  const navOverlay = document.querySelector('.site-nav__overlay');
  const navClose = document.querySelector('.site-nav__close');
  const navLinks = document.querySelectorAll('.site-nav__link');

  function openNav() {
    siteNav.classList.add('is-open');
    navOverlay.classList.add('is-visible');
    navToggle.setAttribute('aria-expanded', 'true');
    navOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    siteNav.classList.remove('is-open');
    navOverlay.classList.remove('is-visible');
    navToggle.setAttribute('aria-expanded', 'false');
    navOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeNav() : openNav();
    });

    if (navClose) {
      navClose.addEventListener('click', closeNav);
    }

    if (navOverlay) {
      navOverlay.addEventListener('click', closeNav);
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* --- Fade-in on Scroll --- */
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* --- Feedback Form Validation --- */
  const feedbackForm = document.getElementById('feedback-form');

  if (feedbackForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formSuccess = document.getElementById('form-success');

    function showError(input, errorId, message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      input.setAttribute('aria-invalid', 'true');
      const errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('is-visible');
      }
    }

    function clearError(input, errorId) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      const errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.classList.remove('is-visible');
      }
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateField(input, errorId, validator) {
      const isValid = validator(input.value.trim());
      if (isValid) {
        clearError(input, errorId);
      } else {
        showError(input, errorId, getErrorMessage(input.id));
      }
      return isValid;
    }

    function getErrorMessage(fieldId) {
      const messages = {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address.',
        message: 'Please enter a message of at least 10 characters.'
      };
      return messages[fieldId] || 'This field is required.';
    }

    nameInput.addEventListener('blur', function () {
      validateField(nameInput, 'name-error', function (val) { return val.length > 0; });
    });

    emailInput.addEventListener('blur', function () {
      validateField(emailInput, 'email-error', validateEmail);
    });

    messageInput.addEventListener('blur', function () {
      validateField(messageInput, 'message-error', function (val) { return val.length >= 10; });
    });

    feedbackForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const isNameValid = validateField(nameInput, 'name-error', function (val) { return val.length > 0; });
      const isEmailValid = validateField(emailInput, 'email-error', validateEmail);
      const isMessageValid = validateField(messageInput, 'message-error', function (val) { return val.length >= 10; });

      if (isNameValid && isEmailValid && isMessageValid) {
        formSuccess.classList.add('is-visible');
        feedbackForm.reset();
        [nameInput, emailInput, messageInput].forEach(function (input) {
          input.classList.remove('is-valid', 'is-invalid');
          input.removeAttribute('aria-invalid');
        });
        formSuccess.focus();
      } else {
        const firstInvalid = feedbackForm.querySelector('.is-invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });

    feedbackForm.addEventListener('reset', function () {
      formSuccess.classList.remove('is-visible');
      [nameInput, emailInput, messageInput].forEach(function (input) {
        input.classList.remove('is-valid', 'is-invalid');
        input.removeAttribute('aria-invalid');
      });
      document.querySelectorAll('.form-error').forEach(function (el) {
        el.classList.remove('is-visible');
      });
    });
  }
})();
