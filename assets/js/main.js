/**
 * LONDON GLOBES — Bespoke World Globemakers
 * Interactive behaviors & form management
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initSmoothScroll();
  initVintageInquiryPrefill();
  initInquiryForm();
});

/* --------------------------------------------------------------------------
   Header Scroll State
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    nav.classList.toggle('active');
  });

  // Close nav when clicking a link
  const navLinks = nav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   Smooth Anchor Scrolling
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Vintage Globe "Inquire about this piece" button prefill
   -------------------------------------------------------------------------- */
function initVintageInquiryPrefill() {
  const vintageButtons = document.querySelectorAll('.btn-inquire-vintage');
  const serviceSelect = document.getElementById('inquiry-service');
  const messageInput = document.getElementById('inquiry-message');
  const formSection = document.getElementById('inquire');

  vintageButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const globeTitle = btn.getAttribute('data-globe-title') || 'Curated Vintage Globe';

      if (serviceSelect) {
        serviceSelect.value = 'vintage';
      }

      if (messageInput) {
        messageInput.value = `I am interested in acquiring or learning more about the ${globeTitle}. Please advise on current availability, provenance documents, and insured delivery options.`;
      }

      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (messageInput) messageInput.focus();
        }, 600);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Inquiry Form Handling & Mailto Integration
   -------------------------------------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById('globe-inquiry-form');
  const successBox = document.getElementById('form-success-box');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('inquiry-name')?.value.trim();
    const email = document.getElementById('inquiry-email')?.value.trim();
    const phone = document.getElementById('inquiry-phone')?.value.trim() || 'Not provided';
    const service = document.getElementById('inquiry-service')?.value;
    const diameter = document.getElementById('inquiry-diameter')?.value || 'Not specified';
    const destination = document.getElementById('inquiry-destination')?.value.trim() || 'Not specified';
    const message = document.getElementById('inquiry-message')?.value.trim();

    if (!name || !email || !message) {
      alert('Please fill in your name, email address, and inquiry message.');
      return;
    }

    // Compose mailto fallback string for direct client dispatch
    const subject = encodeURIComponent(`London Globes Inquiry: ${service.toUpperCase()} - ${name}`);
    const bodyContent = 
`Dear London Globes Studio,

Name: ${name}
Email: ${email}
Phone: ${phone}
Inquiry Type: ${service}
Preferred Globe Diameter: ${diameter}
Destination Country/City: ${destination}

Details & Cartography Requirements:
${message}

Sent via londonglobes.com`;

    const mailtoUrl = `mailto:inquiries@londonglobes.com?subject=${subject}&body=${encodeURIComponent(bodyContent)}`;

    // Show visual confirmation on screen
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Preparing Dispatch...';
    }

    setTimeout(() => {
      if (successBox) {
        successBox.style.display = 'block';
        successBox.innerHTML = `
          <h4 style="color: #E5C77A; margin-bottom: 8px; font-family: var(--font-serif); font-size: 1.35rem;">Inquiry Registered</h4>
          <p style="margin-bottom: 12px; color: #FAF7F2;">Thank you, ${escapeHtml(name)}. Your commissioning details have been recorded. Our London atelier will review your requirements and respond within 24–48 hours.</p>
          <p style="font-size: 0.8125rem; color: rgba(250, 247, 242, 0.75);">If your default email client did not automatically launch, you may also email us directly at <a href="${mailtoUrl}" style="color: #E5C77A; text-decoration: underline;">inquiries@londonglobes.com</a>.</p>
        `;
      }

      // Trigger user's mail client
      window.location.href = mailtoUrl;

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Commission Inquiry';
      }
    }, 500);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
