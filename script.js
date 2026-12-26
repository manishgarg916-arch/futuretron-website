(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. Product Category Data (no fabricated SKUs or claims)
     --------------------------------------------------------- */
  const CATEGORIES = {
    cabinets: {
      tag: '01 / Chassis',
      title: 'Computer Cabinets',
      image: 'assets/cat-cabinets.jpg',
      alt: 'Minimalist matte-charcoal tempered glass and perforated mesh ATX computer cabinet',
      summary:
        'Clean-lined desktop chassis built around practical airflow, tidy cable management, and tempered glass presentation—suited for both everyday retail builds and enthusiast gaming setups.',
      specs: [
        'ATX and mATX compatible chassis formats',
        'Perforated front mesh and direct intake airflow focus',
        'Tempered glass side panels with clean interior clearance',
        'Straightforward cable routing space for faster repeat assembly',
        'Available for channel orders and private-label packaging discussions'
      ],
      buyers: ['PC Builders', 'System Integrators', 'Retail Dealers', 'OEM / Private Label']
    },
    'gaming-pcs': {
      tag: '02 / Systems',
      title: 'Gaming PCs',
      image: 'assets/cat-gaming-pcs.jpg',
      alt: 'Custom assembled desktop workstation for gaming and creation on a warm oak desk',
      summary:
        'Performance-oriented desktop systems assembled with balanced cooling, clean wiring, and dependable everyday components for gamers, editors, and studio workstations.',
      specs: [
        'Custom-balanced configurations across gaming and creator tiers',
        'Clean internal routing and verified thermal layout',
        'Ready for retail counter showcases or client-specific build quotes',
        'Straightforward discussion on component pairing and lead times'
      ],
      buyers: ['Gaming Cafes & Arenas', 'Retail Stores', 'Studios & Creators', 'System Integrators']
    },
    hardware: {
      tag: '03 / Components',
      title: 'Computer Hardware',
      image: 'assets/cat-hardware.jpg',
      alt: 'Overhead flat-lay of matte-black desktop RAM, NVMe SSD heatsink, CPU cooler, fan, and braided cables',
      summary:
        'Core desktop build components and accessories—including memory, storage, cooling, and everyday peripherals—sourced for dependable fitment and repeat channel orders.',
      specs: [
        'Essential desktop components for new builds and upgrades',
        'Cooling fans, heatsinks, and clean build accessories',
        'Sourced with compatibility and practical serviceability in mind',
        'Bulk, mixed-category, and recurring dealer enquiry support'
      ],
      buyers: ['Dealers & Distributors', 'System Integrators', 'Upgrade Centres', 'Corporate IT Buyers']
    },
    surveillance: {
      tag: '04 / Security',
      title: 'CCTV & Surveillance',
      image: 'assets/cat-surveillance.jpg',
      alt: 'Minimalist matte-white dome IP camera and anthracite weatherproof bullet CCTV camera on concrete ledge',
      summary:
        'Dependable security cameras and monitoring hardware tailored for residential properties, retail storefronts, offices, and small commercial installations.',
      specs: [
        'Compact dome and outdoor-ready bullet camera formats',
        'Suited for home, shopfloor, warehouse, and office monitoring',
        'Coordinated alongside computing hardware for integrated projects',
        'Open for dealer stocking and brand/OEM sourcing conversations'
      ],
      buyers: ['Security Installers', 'Retail & Office Projects', 'Channel Dealers', 'OEM Buyers']
    }
  };

  /* ---------------------------------------------------------
     2. Header Scroll Elevation & Mobile Menu Drawer
     --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenuTargets = document.querySelectorAll('[data-close-menu]');

  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      if (mobileMenu.hidden) {
        openMobileMenu();
      } else {
        closeMobileMenu();
      }
    });

    closeMenuTargets.forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  /* ---------------------------------------------------------
     3. Accessible Product Detail Slide-Over Drawer
     --------------------------------------------------------- */
  const drawerRoot = document.getElementById('category-drawer');
  const drawerPanel = drawerRoot ? drawerRoot.querySelector('.drawer-panel') : null;
  const drawerTag = document.getElementById('drawer-tag');
  const drawerImg = document.getElementById('drawer-img');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSummary = document.getElementById('drawer-summary');
  const drawerSpecs = document.getElementById('drawer-specs');
  const drawerBuyers = document.getElementById('drawer-buyers');
  const drawerEnquireBtn = document.getElementById('drawer-enquire-btn');
  let activeCategoryKey = null;
  let lastFocusedTrigger = null;

  function openDrawer(categoryKey, triggerEl) {
    const data = CATEGORIES[categoryKey];
    if (!data || !drawerRoot || !drawerPanel) return;

    activeCategoryKey = categoryKey;
    lastFocusedTrigger = triggerEl || document.activeElement;

    drawerTag.textContent = data.tag;
    drawerImg.src = data.image;
    drawerImg.alt = data.alt;
    drawerTitle.textContent = data.title;
    drawerSummary.textContent = data.summary;

    drawerSpecs.innerHTML = '';
    data.specs.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      drawerSpecs.appendChild(li);
    });

    drawerBuyers.innerHTML = '';
    data.buyers.forEach((buyer) => {
      const span = document.createElement('span');
      span.className = 'drawer-chip';
      span.textContent = buyer;
      drawerBuyers.appendChild(span);
    });

    drawerEnquireBtn.textContent = `Request line sheet for ${data.title} \u2192`;

    drawerRoot.hidden = false;
    document.body.style.overflow = 'hidden';
    drawerPanel.focus();
  }

  function closeDrawer() {
    if (!drawerRoot || drawerRoot.hidden) return;
    drawerRoot.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.product-card[data-category]').forEach((card) => {
    const key = card.getAttribute('data-category');
    card.addEventListener('click', () => openDrawer(key, card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDrawer(key, card);
      }
    });
  });

  if (drawerRoot) {
    drawerRoot.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });
  }

  if (drawerEnquireBtn) {
    drawerEnquireBtn.addEventListener('click', () => {
      const data = CATEGORIES[activeCategoryKey];
      closeDrawer();
      if (data) {
        prefillContactForm(
          'Products',
          `Please share current line sheet and availability details for ${data.title}.`
        );
      }
    });
  }

  /* Global Escape handler for drawer & mobile menu */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (drawerRoot && !drawerRoot.hidden) {
        closeDrawer();
      } else if (mobileMenu && !mobileMenu.hidden) {
        closeMobileMenu();
      }
    }
  });

  /* ---------------------------------------------------------
     4. OEM 4-Step Interactive Accordion
     --------------------------------------------------------- */
  const accordionItems = document.querySelectorAll('#oem-accordion .accordion-item');
  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      accordionItems.forEach((other) => {
        const otherTrigger = other.querySelector('.accordion-trigger');
        const otherPanel = other.querySelector('.accordion-panel');
        other.classList.remove('is-open');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });

  /* ---------------------------------------------------------
     5. Partner Track Role Switcher (Accessible Tabs)
     --------------------------------------------------------- */
  const partnerTabs = Array.from(document.querySelectorAll('.partner-tab[role="tab"]'));
  const partnerPanels = Array.from(document.querySelectorAll('.partner-panel[role="tabpanel"]'));

  function activateTab(tabToActivate, shouldFocus) {
    const targetId = tabToActivate.getAttribute('aria-controls');

    partnerTabs.forEach((tab) => {
      const selected = tab === tabToActivate;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    partnerPanels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });

    if (shouldFocus) {
      tabToActivate.focus();
    }
  }

  partnerTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % partnerTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + partnerTabs.length) % partnerTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = partnerTabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(partnerTabs[nextIndex], true);
      }
    });
  });

  /* ---------------------------------------------------------
     6. Enquiry Interest Select & Prefill Helper
     --------------------------------------------------------- */
  const interestSelect = document.getElementById('interest');
  const messageField = document.getElementById('message');
  const contactSection = document.getElementById('contact');
  const nameField = document.getElementById('name');

  function syncInterest(value) {
    if (interestSelect) {
      interestSelect.value = value;
    }
  }

  function prefillContactForm(interestValue, starterMessage) {
    if (interestValue) {
      syncInterest(interestValue);
    }
    if (messageField && starterMessage) {
      messageField.value = starterMessage;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      if (nameField) nameField.focus({ preventScroll: true });
    }, 450);
  }

  document.querySelectorAll('[data-prefill-interest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const interest = btn.getAttribute('data-prefill-interest');
      const msg = btn.getAttribute('data-prefill-message');
      prefillContactForm(interest, msg);
    });
  });

  /* ---------------------------------------------------------
     7. Enquiry Form Submission (/api/enquiry + Graceful Preview)
     --------------------------------------------------------- */
  const form = document.getElementById('enquiry-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  function buildBriefText(payload) {
    const lines = [
      'Enquiry for Futuretron Tech India Private Limited',
      '-----------------------------------------------',
      `Interest: ${payload.interest}`,
      `Name: ${payload.name}`,
      `Work Email: ${payload.email}`
    ];
    if (payload.company) lines.push(`Company & City: ${payload.company}`);
    if (payload.phone) lines.push(`Phone / WhatsApp: ${payload.phone}`);
    lines.push('', 'Requirement Brief:', payload.message || '(Not specified)');
    return lines.join('\n');
  }

  function showStatus(type, title, bodyHtml, briefText) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.hidden = false;
    formStatus.innerHTML = `<span class="status-title">${title}</span><div>${bodyHtml}</div>`;

    if (briefText) {
      const actions = document.createElement('div');
      actions.className = 'status-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-primary btn-sm';
      copyBtn.textContent = 'Copy enquiry brief';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(briefText);
          copyBtn.textContent = 'Copied to clipboard';
        } catch {
          const temp = document.createElement('textarea');
          temp.value = briefText;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          copyBtn.textContent = 'Copied to clipboard';
        }
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy enquiry brief';
        }, 2500);
      });

      const mailLink = document.createElement('a');
      mailLink.className = 'btn btn-outline btn-sm';
      const subject = encodeURIComponent(`Futuretron Enquiry — ${interestSelect ? interestSelect.value : 'General'}`);
      const body = encodeURIComponent(briefText);
      mailLink.href = `mailto:support@futuretron.in?subject=${subject}&body=${body}`;
      mailLink.textContent = 'Email support@futuretron.in';

      actions.appendChild(copyBtn);
      actions.appendChild(mailLink);
      formStatus.appendChild(actions);
    }
  }

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const payload = {
        name: (form.elements.name.value || '').trim(),
        email: (form.elements.email.value || '').trim(),
        company: (form.elements.company.value || '').trim(),
        phone: (form.elements.phone.value || '').trim(),
        interest: (form.elements.interest.value || 'Dealer / Distributor').trim(),
        message: (form.elements.message.value || '').trim()
      };

      if (!payload.name || !payload.email) {
        showStatus(
          'is-error',
          'Missing required details',
          'Please enter your name and work email address so we can respond to your enquiry.'
        );
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(payload.email)) {
        showStatus(
          'is-error',
          'Check your email address',
          'Please enter a valid work email address (for example, you@company.com).'
        );
        return;
      }

      const originalBtnLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending enquiry...';

      const briefText = buildBriefText(payload);

      try {
        const response = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          showStatus(
            'is-success',
            'Enquiry received',
            'Thank you. Your details have been submitted to Futuretron Tech India Private Limited. Our team will follow up at the email provided.',
            briefText
          );
          form.reset();
          syncInterest('Dealer / Distributor');
        } else {
          const result = await response.json().catch(() => null);
          if (result && result.error) {
            const safeError = String(result.error)
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');
            showStatus(
              'is-error',
              'Could not send right now',
              `${safeError} You can copy your enquiry brief below or email <strong>support@futuretron.in</strong> directly.`,
              briefText
            );
          } else {
            showStatus(
              'is-preview',
              'Enquiry formatted — ready to send',
              'Copy your structured enquiry brief below or email <strong>support@futuretron.in</strong> directly.',
              briefText
            );
          }
        }
      } catch {
        showStatus(
          'is-preview',
          'Preview mode — enquiry brief ready',
          'This page is running locally without the live <code>/api/enquiry</code> backend. Copy your formatted brief below or open it in your email app to share it immediately.',
          briefText
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnLabel;
      }
    });
  }

  /* ---------------------------------------------------------
     8. Subtle Scroll Reveal Animations
     --------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.product-card, .principle-card, .oem-media, .accordion-item, .company-card, .enquiry-card'
  );

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
})();
