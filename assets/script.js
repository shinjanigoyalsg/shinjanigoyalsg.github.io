// Mobile nav toggle, smooth anchor scrolling, AI command palette, role-lens switcher, modal & scroll reveal
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('mobile-menu-btn');
  const panel = document.getElementById('mobile-panel');
  const openIcon = document.getElementById('menu-open');
  const closeIcon = document.getElementById('menu-close');

  const setMenuOpen = (expanded) => {
    if (!btn || !panel) return;
    panel.classList.toggle('hidden', !expanded);
    if (openIcon) openIcon.classList.toggle('hidden', expanded);
    if (closeIcon) closeIcon.classList.toggle('hidden', !expanded);
    btn.setAttribute('aria-expanded', String(expanded));
    btn.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
  };

  if (btn && panel) {
    setMenuOpen(false);
    btn.addEventListener('click', () => {
      setMenuOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
      setMenuOpen(false);
    });
  });

  // Command Palette + deterministic client-side AI recruiter search
  const commandMenu = document.getElementById('command-menu');
  const commandTrigger = document.getElementById('command-menu-trigger');
  const commandSearch = document.getElementById('command-menu-search');
  const aiResultsContainer = document.getElementById('command-ai-results');
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  document.querySelectorAll('[data-shortcut="command"]').forEach((hint) => {
    hint.textContent = isMac ? '⌘ K' : 'Ctrl K';
  });

  const aiIndex = [
    {
      keywords: ['fhir', 'interoperability', 'interop', 'hl7', 'api', 'payer'],
      title: 'FHIR & Interoperability Architecture',
      answer: 'Architected 20+ FHIR interoperability solutions across Blue Cross, commercial, Medicare, and Medicaid plans with sub-500ms API response times.',
      target: 'projects/fhir-interoperability.html'
    },
    {
      keywords: ['cms', '9115f', '57f', 'compliance', 'hipaa', 'mandate', 'regulation'],
      title: 'CMS Interop Compliance (9115F & 57F)',
      answer: 'Led 100% CMS Rule 9115F and 57F compliance across 50+ go-lives covering Patient Access, Provider Directory, and Payer-to-Payer APIs.',
      target: 'projects/cms-compliance.html'
    },
    {
      keywords: ['portfolio', '35m', '20m', 'budget', 'revenue', 'cotiviti', 'edifecs'],
      title: '$35M+ Portfolio & Executive Leadership',
      answer: 'Directs a $35M+ portfolio across 40+ accounts at Cotiviti (previously $20M+ at Edifecs) leading 60+ implementation specialists, architects, and PMs.',
      target: '#impact'
    },
    {
      keywords: ['cloud', 'saas', 'aws', 'azure', 'migration', 'cost', '30%'],
      title: 'Healthcare Cloud & SaaS Transformation',
      answer: 'Directed SaaS migration of 10+ legacy payer platforms to AWS/Azure, reducing migration timelines by 20% and infrastructure costs by 30%.',
      target: 'projects/cloud-transformation.html'
    },
    {
      keywords: ['edi', '837', '835', '834', '27x', 'gateway', 'transaction', 'x12'],
      title: 'EDI Gateway & Real-Time Transactions',
      answer: 'Engineered real-time EDI gateway systems (837, 835, 834, 27x) achieving sub-2-second turnaround and centralized payer-provider onboarding.',
      target: 'projects/edi-gateway.html'
    },
    {
      keywords: ['award', 'ceo', 'recognition', 'mentor', '40+', 'team', 'leadership'],
      title: 'CEO Excellence Awards & Mentorship',
      answer: 'Two-time CEO Excellence Award winner (2022–2024, 2024–2025) and mentored 40+ professionals into healthcare interoperability SMEs.',
      target: '#publications'
    },
    {
      keywords: ['contact', 'email', 'phone', 'linkedin', 'hire', 'resume'],
      title: 'Contact & Resume',
      answer: 'Reach Shinjani at shinjanigoyalsg@gmail.com or +1 425-615-4767, or open the print-ready resume.',
      target: 'resume.html'
    }
  ];

  const renderAIResults = (query) => {
    if (!aiResultsContainer) return;
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) {
      aiResultsContainer.hidden = true;
      aiResultsContainer.innerHTML = '';
      return;
    }

    const terms = q.split(/\s+/);
    const scored = aiIndex
      .map((item) => {
        let score = 0;
        terms.forEach((term) => {
          if (item.keywords.some((k) => k.includes(term) || term.includes(k))) score += 3;
          if (item.title.toLowerCase().includes(term)) score += 2;
          if (item.answer.toLowerCase().includes(term)) score += 1;
        });
        return { ...item, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (!scored.length) {
      aiResultsContainer.hidden = true;
      aiResultsContainer.innerHTML = '';
      return;
    }

    aiResultsContainer.innerHTML = scored
      .map(
        (item) =>
          `<a class="command-ai-item" href="${item.target}"><strong>${item.title}</strong><p>${item.answer}</p></a>`
      )
      .join('');
    aiResultsContainer.hidden = false;
    aiResultsContainer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setCommandMenuOpen(false));
    });
  };

  const setCommandMenuOpen = (isOpen, prefill = '') => {
    if (!commandMenu) return;
    commandMenu.hidden = !isOpen;
    if (isOpen) {
      if (commandSearch) {
        commandSearch.value = prefill;
        commandSearch.focus();
        const q = prefill.toLowerCase();
        commandMenu.querySelectorAll('[data-command]').forEach((item) => {
          item.hidden = q ? !item.textContent.toLowerCase().includes(q) : false;
        });
        renderAIResults(prefill);
      }
    } else if (commandSearch) {
      commandSearch.value = '';
      commandMenu.querySelectorAll('[data-command]').forEach((item) => {
        item.hidden = false;
      });
      if (aiResultsContainer) {
        aiResultsContainer.hidden = true;
        aiResultsContainer.innerHTML = '';
      }
    }
  };

  window.openCommandPalette = (prefill = '') => setCommandMenuOpen(true, prefill);

  commandTrigger?.addEventListener('click', () => setCommandMenuOpen(true));
  commandMenu?.addEventListener('click', (event) => {
    if (event.target === commandMenu) setCommandMenuOpen(false);
  });
  commandSearch?.addEventListener('input', () => {
    const query = commandSearch.value.toLowerCase();
    commandMenu.querySelectorAll('[data-command]').forEach((item) => {
      item.hidden = !item.textContent.toLowerCase().includes(query);
    });
    renderAIResults(commandSearch.value);
  });
  commandMenu?.querySelectorAll('[data-command]').forEach((item) => {
    item.addEventListener('click', () => setCommandMenuOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setCommandMenuOpen(commandMenu?.hidden !== false);
    }
    if (event.key === 'Escape') setCommandMenuOpen(false);
  });

  // Role-Lens Switcher (Dynamic Recruiter View)
  document.querySelectorAll('.lens-btn').forEach((lensBtn) => {
    lensBtn.addEventListener('click', () => {
      const lens = lensBtn.dataset.lens;

      document.querySelectorAll('.lens-btn').forEach((b) => {
        b.classList.toggle('active', b === lensBtn);
        b.setAttribute('aria-selected', b === lensBtn ? 'true' : 'false');
      });

      document.querySelectorAll('[data-tags]').forEach((card) => {
        const tags = card.dataset.tags.split(' ');
        const match = lens === 'all' || tags.includes(lens);
        card.classList.toggle('is-dimmed', !match);
        card.classList.toggle('is-highlighted', lens !== 'all' && match);
      });
    });
  });

  // "Built with AI Workflows" modal
  const aiModal = document.getElementById('ai-build-modal');
  const aiModalOpen = document.getElementById('ai-build-trigger');
  const aiModalClose = document.getElementById('ai-build-close');
  if (aiModal && aiModalOpen) {
    aiModalOpen.addEventListener('click', () => { aiModal.hidden = false; });
    aiModalClose?.addEventListener('click', () => { aiModal.hidden = true; });
    aiModal.addEventListener('click', (event) => {
      if (event.target === aiModal) aiModal.hidden = true;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !aiModal.hidden) aiModal.hidden = true;
    });
  }

  // Scroll-reveal micro-animations
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.glass-card, .exp-card, .kpi-card, .cs-flow-step, .cs-grid article');
  if (!prefersReduced && 'IntersectionObserver' in window) {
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
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // CSS 3D cursor-tilt + specular glow (rAF-throttled, desktop only)
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!prefersReduced && canHover) {
    document.querySelectorAll('.glass-card, .exp-card, .kpi-card, .cs-flow-step').forEach((card) => {
      card.classList.add('tilt-3d');
      let rafId = null;
      card.addEventListener('pointermove', (event) => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          const rotateY = ((px - 0.5) * 10).toFixed(2);
          const rotateX = ((0.5 - py) * 10).toFixed(2);
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
          rafId = null;
        });
      });
      card.addEventListener('pointerleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.style.transform = '';
      });
    });
  }
});
