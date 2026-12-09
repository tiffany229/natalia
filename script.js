/**
 * NATALIA — MANHATTAN, NEW YORK CITY
 * Interactivity: 18+ Gate, Mobile Navigation, Lightbox with Swipe Gestures,
 * Rate Pre-Selection, Exclusive FAQ Accordion, Screening Switcher & Web3Forms.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     01. 18+ AGE GATE VERIFICATION
     -------------------------------------------------------------------------- */
  const ageGate = document.getElementById('age-gate');
  const enterSiteBtn = document.getElementById('enter-site-btn');
  const AGE_KEY = 'natalia_nyc_age_verified';

  if (ageGate && enterSiteBtn) {
    if (localStorage.getItem(AGE_KEY) === 'true') {
      ageGate.classList.add('hidden');
      document.body.classList.remove('gate-active');
    } else {
      document.body.classList.add('gate-active');
    }

    enterSiteBtn.addEventListener('click', () => {
      localStorage.setItem(AGE_KEY, 'true');
      ageGate.classList.add('hidden');
      document.body.classList.remove('gate-active');
    });
  }

  /* --------------------------------------------------------------------------
     02. MOBILE NAVIGATION
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const siteNav = document.getElementById('site-nav');

  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenuBtn.classList.toggle('active');
      siteNav.classList.toggle('open');
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
      });
    });
  }

  /* --------------------------------------------------------------------------
     03. INTERACTIVE RATE CARD -> FORM PRE-FILL
     -------------------------------------------------------------------------- */
  const durationSelect = document.getElementById('bf-duration');
  document.querySelectorAll('.select-rate-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedRate = btn.getAttribute('data-rate');
      if (durationSelect && selectedRate) {
        durationSelect.value = selectedRate;
        durationSelect.dispatchEvent(new Event('change'));
        durationSelect.classList.remove('field-highlight');
        void durationSelect.offsetWidth;
        durationSelect.classList.add('field-highlight');
      }
    });
  });

  /* --------------------------------------------------------------------------
     04. FULLSCREEN LIGHTBOX WITH SWIPE SUPPORT
     -------------------------------------------------------------------------- */
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentGalleryIndex = 0;
  const galleryItems = Array.from(galleryCards).map((card) => {
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-title')?.textContent || 'Natalia';
    const sub = card.querySelector('.gallery-sub')?.textContent || 'Manhattan Lookbook';
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : 'Natalia',
      caption: `${title} — ${sub}`
    };
  });

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryItems.length}`;

    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function stepLightbox(step) {
    openLightbox(currentGalleryIndex + step);
  }

  galleryCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(idx);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  window.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* --------------------------------------------------------------------------
     05. EXCLUSIVE FAQ ACCORDION
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.removeAttribute('open');
        });
      }
    });
  });

  /* --------------------------------------------------------------------------
     06. SCREENING VERIFICATION SWITCHER
     -------------------------------------------------------------------------- */
  const screeningOptions = document.querySelectorAll('.screening-option');
  const panelsMap = {
    'Companion References': document.getElementById('cond-refs'),
    'Photo ID / LinkedIn': document.getElementById('cond-ids'),
    'Past Meeting': document.getElementById('cond-past'),
    'Other Verification': document.getElementById('cond-other')
  };

  screeningOptions.forEach((label) => {
    const radio = label.querySelector('input[type="radio"]');
    if (!radio) return;

    radio.addEventListener('change', () => {
      screeningOptions.forEach((opt) => opt.classList.remove('active'));
      label.classList.add('active');

      Object.values(panelsMap).forEach((p) => {
        if (p) p.classList.remove('active');
      });

      const targetPanel = panelsMap[radio.value];
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  /* --------------------------------------------------------------------------
     07. STRICT VALIDATION & WEB3FORMS SUBMISSION
     -------------------------------------------------------------------------- */
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const form = document.getElementById('main-booking-form');
  const status = document.getElementById('booking-status');
  if (!form || !status) return;

  function getTodayLocalISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  const dateInput = document.getElementById('bf-date');
  if (dateInput) {
    const syncMinDate = () => {
      dateInput.min = getTodayLocalISO();
    };
    syncMinDate();
    dateInput.addEventListener('focus', syncMinDate);
  }

  // Sync Web3Forms Access Key from .env.local if present locally
  fetch('.env.local')
    .then((res) => (res.ok ? res.text() : ''))
    .then((text) => {
      if (!text) return;
      const match = text.match(/WEB3FORMS_ACCESS_KEY=([^\r\n]+)/);
      if (match && match[1]) {
        const keyVal = match[1].trim();
        if (keyVal && keyVal !== 'your_web3forms_access_key_here' && keyVal !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
          const keyInput = form.querySelector('input[name="access_key"]');
          if (keyInput) {
            keyInput.value = keyVal;
            keyInput.defaultValue = keyVal;
          }
        }
      }
    })
    .catch(() => {});

  const validationRules = [
    {
      id: 'bf-first',
      label: 'First Name',
      validate: (val) => val.trim().length > 0,
      errorMessage: 'First name is required.'
    },
    {
      id: 'bf-last',
      label: 'Last Name',
      validate: (val) => val.trim().length > 0,
      errorMessage: 'Last name is required.'
    },
    {
      id: 'bf-email',
      label: 'Email Address',
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      errorMessage: (val) =>
        val.trim().length === 0
          ? 'Email address is required.'
          : 'Please enter a valid email address.'
    },
    {
      id: 'bf-phone',
      label: 'Phone Number',
      validate: (val) => val.trim().length >= 7,
      errorMessage: 'Please enter a valid phone number.'
    },
    {
      id: 'bf-date',
      label: 'Preferred Date',
      validate: (val) => {
        const trimmed = val.trim();
        return trimmed.length > 0 && trimmed >= getTodayLocalISO();
      },
      errorMessage: (val) =>
        val.trim().length === 0
          ? 'Please select a preferred date.'
          : 'Preferred date cannot be in the past.'
    },
    {
      id: 'bf-time',
      label: 'Preferred Time',
      validate: (val) => val.trim().length > 0,
      errorMessage: 'Please enter a preferred time.'
    },
    {
      id: 'bf-duration',
      label: 'Time Together (Rate)',
      validate: (val) => val.trim().length > 0,
      errorMessage: 'Please select a rate / duration.'
    },
    {
      id: 'bf-payment-method',
      label: 'Payment Method',
      validate: (val) => val.trim().length > 0,
      errorMessage: 'Please select your preferred payment method.'
    }
  ];

  validationRules.forEach((rule) => {
    const el = document.getElementById(rule.id);
    if (!el) return;
    const wrap = el.closest('.field-wrap');

    const clearError = () => {
      if (el.classList.contains('field-error')) {
        el.classList.remove('field-error');
        if (wrap) {
          const errSpan = wrap.querySelector('.field-error-text');
          if (errSpan) errSpan.remove();
        }
      }
      if (!form.querySelector('.field-error') && status.classList.contains('error')) {
        status.style.display = 'none';
        status.className = 'form-status';
        status.innerHTML = '';
      }
    };

    el.addEventListener('input', clearError);
    el.addEventListener('change', clearError);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('booking-submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Confidential Reservation';

    form.querySelectorAll('.field-error-text').forEach((span) => span.remove());
    form.querySelectorAll('.field-error').forEach((input) => input.classList.remove('field-error'));

    const errors = [];
    let firstInvalidEl = null;

    validationRules.forEach((rule) => {
      const el = document.getElementById(rule.id);
      if (!el) return;

      const val = el.value || '';
      if (!rule.validate(val)) {
        el.classList.add('field-error');
        const wrap = el.closest('.field-wrap');
        if (wrap) {
          const errSpan = document.createElement('span');
          errSpan.className = 'field-error-text';
          errSpan.textContent =
            typeof rule.errorMessage === 'function' ? rule.errorMessage(val) : rule.errorMessage;
          wrap.appendChild(errSpan);
        }
        errors.push(rule.label);
        if (!firstInvalidEl) firstInvalidEl = el;
      }
    });

    if (errors.length > 0) {
      status.className = 'form-status error';
      status.style.display = 'block';
      status.innerHTML = `
        <div class="status-error-box">
          <div class="status-error-header">
            <span class="status-error-icon">!</span>
            <span>Please Complete Required Fields</span>
          </div>
          <p class="status-error-text">
            Please fill in: <strong>${errors.join(', ')}</strong>.
          </p>
        </div>
      `;

      if (firstInvalidEl) {
        firstInvalidEl.focus();
        firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Transmitting Confidential Reservation...';
    }

    status.className = 'form-status';
    status.style.display = 'none';
    status.innerHTML = '';

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData);
    const accessKey = String(payload.access_key || '').trim();

    let delivered = false;
    let errorDetail = '';

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      errorDetail = 'Web3Forms access key is not configured yet. Please add your Web3Forms key for janehoe711@proton.me in .env.local or index.html, or email janehoe711@proton.me directly.';
    } else {
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(() => ({}));
        if (response.ok && data.success) {
          delivered = true;
        } else {
          errorDetail = data.message || 'Unable to submit right now. Please email janehoe711@proton.me directly.';
        }
      } catch {
        errorDetail = 'Network error while transmitting reservation. Please email janehoe711@proton.me directly.';
      }
    }

    if (!delivered) {
      status.className = 'form-status error';
      status.style.display = 'block';
      status.innerHTML = `
        <div class="status-error-box">
          <div class="status-error-header">
            <span class="status-error-icon">!</span>
            <span>Submission Notice</span>
          </div>
          <p class="status-error-text">${escapeHTML(errorDetail)}</p>
        </div>
      `;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
      return;
    }

    const guestName = escapeHTML((payload.first_name || 'Guest').trim());
    const chosenRate = escapeHTML((payload.duration || 'Private Appointment').trim());

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('btn-submitted-success');
      submitBtn.textContent = '✓ RESERVATION SUBMITTED';
    }

    status.className = 'form-status success';
    status.style.display = 'block';
    status.innerHTML = `
      <div class="status-success-box">
        <div class="status-check-circle">✓</div>
        <div class="status-header-row">Confidential Reservation Transmitted!</div>
        <p class="status-desc-text">
          Thank you, <strong>${guestName}</strong>. Your inquiry for <strong>${chosenRate}</strong> has been sent to <a href="mailto:janehoe711@proton.me" style="color:var(--rose-light);text-decoration:underline;">janehoe711@proton.me</a>.
        </p>
        <div class="status-footer-note">
          Direct Concierge: <a href="mailto:janehoe711@proton.me" style="color:var(--rose-light);">janehoe711@proton.me</a> • Manhattan, New York City
        </div>
      </div>
    `;

    const toast = document.getElementById('toast-success');
    if (toast) {
      toast.classList.add('active');
      setTimeout(() => toast.classList.remove('active'), 5500);
    }

    form.reset();

    const defaultRefRadio = form.querySelector('input[name="screening_method"][value="Companion References"]');
    if (defaultRefRadio) {
      defaultRefRadio.checked = true;
      defaultRefRadio.dispatchEvent(new Event('change'));
    }

    status.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-submitted-success');
        submitBtn.textContent = originalBtnText;
      }
    }, 5500);
  });
});
