/* ================================================================
   Main JavaScript - Portfolio App Logic & Data Population
   Modern minimal redesign for Backend & Distributed Systems Engineer
   ================================================================ */

// Global data storage
var portfolioData = {};

// ===== INITIALIZE APP =====
document.addEventListener('DOMContentLoaded', function () {
  portfolioData = typeof PORTFOLIO_DATA !== 'undefined' ? PORTFOLIO_DATA : {};
  initNavigation();
  initThemeToggle();
  initScrollProgress();
  initResumeLink();
  populateHero();
  populateSystemsWork();
  populateExperience();
  populateEducation();
  populateSkills();
  populateAchievements();
  initBackToTop();
  initModal();

  // Signal that dynamic content is ready for animations
  document.dispatchEvent(new CustomEvent('portfolioDataReady'));
});

// ===== 1. NAVIGATION =====
function initNavigation() {
  var navbar = document.getElementById('navbar');
  var navMenu = document.getElementById('nav-menu');
  var mobileToggle = document.getElementById('mobile-toggle');
  var navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect — add .scrolled class
  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
      mobileToggle.focus();
    }
  });

  // Close mobile menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('active');
      if (mobileToggle) {
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Open navigation menu');
      }
      document.body.style.overflow = '';
    });
  });

  // Active link detection on scroll
  var sections = document.querySelectorAll('.section, .hero');
  var observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  // Smooth scroll for all anchor links (offset for fixed navbar)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.getElementById(targetId.slice(1));
      if (targetEl) {
        e.preventDefault();
        var offsetTop = targetEl.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

function initResumeLink() {
  var resumeLink = document.getElementById('resume-link');
  var personal = portfolioData.personal || {};
  if (resumeLink && personal.resume) {
    resumeLink.setAttribute('href', personal.resume);
  }
}

// ===== 2. THEME TOGGLE =====
function initThemeToggle() {
  var themeToggle = document.getElementById('theme-toggle');
  var html = document.documentElement;

  // Restore saved preference
  var savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = html.getAttribute('data-theme');
      var next = current === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    var nextTheme = theme === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', 'Switch to ' + nextTheme + ' mode');
    toggle.setAttribute('title', 'Switch to ' + nextTheme + ' mode');
  }
}

// ===== 3. SCROLL PROGRESS =====
function initScrollProgress() {
  var progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        var scrollTop = window.scrollY;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + '%';
        progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ===== 4. POPULATE HERO =====
function populateHero() {
  var personal = portfolioData.personal;
  var stats = portfolioData.stats;
  if (!personal) return;

  // Set tagline
  var bioEl = document.getElementById('bio');
  if (bioEl) bioEl.textContent = personal.bio || personal.tagline || '';

  // Set stats
  var statMap = {
    'stat-gate': stats ? 'AIR ' + stats.gate_rank : null,
    'stat-cgpa': stats ? stats.cgpa : null,
    'stat-projects': stats ? stats.core_projects : null,
    'stat-internships': stats ? stats.internships : null
  };
  Object.keys(statMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el && statMap[id]) el.textContent = statMap[id];
  });

  // Build social links
  var socialContainer = document.getElementById('social-links');
  if (socialContainer && personal.social) {
    var socialConfig = [
      { key: 'github', icon: 'fab fa-github', label: 'GitHub' },
      { key: 'linkedin', icon: 'fab fa-linkedin', label: 'LinkedIn' },
      { key: 'credly', icon: 'fas fa-certificate', label: 'Credly' }
    ];

    socialContainer.innerHTML = socialConfig
      .filter(function (s) { return personal.social[s.key]; })
      .map(function (s) {
        return '<a href="' + personal.social[s.key] + '" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '">' +
          '<i class="' + s.icon + '" aria-hidden="true"></i><span>' + s.label + '</span>' +
          '</a>';
      }).join('');
  }
}

// ===== 5. POPULATE SYSTEMS WORK =====
function populateSystemsWork() {
  var projects = portfolioData.systemsProjects;
  if (!projects) return;

  var grid = document.getElementById('systems-grid');
  if (!grid) return;

  grid.innerHTML = projects.map(function (project) {
    var tagsHtml = (project.tags || []).map(function (tag) {
      return '<span class="system-tag">' + escapeHtml(tag) + '</span>';
    }).join('');

    var linksHtml = '';
    if (project.github) {
      linksHtml += '<a href="' + project.github + '" class="system-link" target="_blank" rel="noopener" aria-label="View ' + escapeHtml(project.title) + ' on GitHub">' +
        '<i class="fab fa-github" aria-hidden="true"></i> Code</a>';
    }
    if (project.demo) {
      linksHtml += '<a href="' + project.demo + '" class="system-link" target="_blank" rel="noopener" aria-label="Live demo of ' + escapeHtml(project.title) + '">' +
        '<i class="fas fa-external-link-alt" aria-hidden="true"></i> Demo</a>';
    }

    var iconMap = {
      'minidb': 'fas fa-database',
      'streamflow': 'fas fa-broadcast-tower',
      'vectorflow': 'fas fa-project-diagram'
    };

    return '<article class="system-card" data-project="' + project.id + '" tabindex="0">' +
      '<header class="system-card-header">' +
        '<div class="system-card-icon" aria-hidden="true"><i class="' + (iconMap[project.id] || 'fas fa-code') + '"></i></div>' +
        '<span class="system-card-category">' + formatCategory(project.category) + '</span>' +
      '</header>' +
      '<h3 class="system-card-title">' + escapeHtml(project.title) + '</h3>' +
      '<p class="system-card-subtitle">' + escapeHtml(project.subtitle) + '</p>' +
      '<p class="system-card-description">' + escapeHtml(project.description) + '</p>' +
      '<div class="system-card-tags" role="list" aria-label="Technologies">' + tagsHtml + '</div>' +
      '<footer class="system-card-footer">' +
        '<div class="system-card-links">' + linksHtml + '</div>' +
        '<button class="system-card-expand" aria-label="View architecture details for ' + escapeHtml(project.title) + '" data-project-id="' + project.id + '">' +
          '<i class="fas fa-expand" aria-hidden="true"></i>' +
        '</button>' +
      '</footer>' +
      '</article>';
  }).join('');

  // Add click handlers for expand buttons
  grid.querySelectorAll('.system-card-expand').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var projectId = btn.getAttribute('data-project-id');
      openProjectModal(projectId);
    });
  });

  // Also allow clicking the card to expand
  grid.querySelectorAll('.system-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (!e.target.closest('.system-link, .system-card-expand')) {
        var projectId = card.getAttribute('data-project');
        openProjectModal(projectId);
      }
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target !== card) return;
        e.preventDefault();
        var projectId = card.getAttribute('data-project');
        openProjectModal(projectId);
      }
    });
  });
}

function formatCategory(cat) {
  var map = {
    'storage': 'Storage Engine',
    'messaging': 'Event Streaming',
    'search': 'Vector Search'
  };
  return map[cat] || cat;
}

// ===== 6. POPULATE EXPERIENCE =====
function populateExperience() {
  var experience = portfolioData.experience;
  if (!experience) return;

  var timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = experience.map(function (exp) {
    var impactHtml = '';
    if (exp.impact && exp.impact.length > 0) {
      impactHtml = '<div class="timeline-impact">' +
        '<h4 class="timeline-impact-title">Key Impact</h4>' +
        '<ul class="timeline-impact-list">' +
        exp.impact.map(function (item) {
          return '<li class="impact-item"><i class="fas fa-check-circle impact-icon" aria-hidden="true"></i>' + escapeHtml(item) + '</li>';
        }).join('') +
        '</ul></div>';
    }

    var tasksHtml = '';
    if (exp.responsibilities && exp.responsibilities.length > 0) {
      tasksHtml = '<div class="timeline-tasks">' +
        '<h4 class="timeline-tasks-title">Responsibilities</h4>' +
        '<ul class="timeline-tasks-list">' +
        exp.responsibilities.map(function (r) {
          return '<li class="task-item"><span class="task-bullet" aria-hidden="true"></span>' + escapeHtml(r) + '</li>';
        }).join('') +
        '</ul></div>';
    }

    var techHtml = (exp.technologies || []).map(function (tech) {
      return '<span class="tech-tag">' + escapeHtml(tech) + '</span>';
    }).join('');

    var logoHtml = exp.logo ?
      '<img src="' + exp.logo + '" class="company-logo" alt="" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '<div class="cert-initial" style="display:none;width:48px;height:48px;border-radius:50%;background:var(--color-primary);color:var(--color-text-inverse);display:flex;align-items:center;justify-content:center;font-weight:700;">' + exp.company.charAt(0) + '</div>'
      : '<div class="cert-initial" style="width:48px;height:48px;border-radius:50%;background:var(--color-primary);color:var(--color-text-inverse);display:flex;align-items:center;justify-content:center;font-weight:700;">' + exp.company.charAt(0) + '</div>';

    return '<div class="timeline-item">' +
      '<div class="timeline-dot" aria-hidden="true"></div>' +
      '<div class="timeline-content">' +
        '<div class="timeline-header">' +
          logoHtml +
          '<div class="timeline-info">' +
            '<h3 class="timeline-company">' + escapeHtml(exp.company) + '</h3>' +
            '<p class="timeline-role">' + escapeHtml(exp.role) + ' (' + escapeHtml(exp.type) + ')</p>' +
            '<p class="timeline-period">' + escapeHtml(exp.duration) + ' | ' + escapeHtml(exp.location) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="timeline-description">' + escapeHtml(exp.description) + '</p>' +
        impactHtml +
        tasksHtml +
        '<div class="timeline-tech" role="list" aria-label="Technologies">' + techHtml + '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ===== 7. POPULATE EDUCATION =====
function populateEducation() {
  var education = portfolioData.education;
  if (!education) return;

  var grid = document.getElementById('education-grid');
  if (!grid) return;

  grid.innerHTML = education.map(function (entry) {
    var details = [];
    if (entry.cgpa) {
      details.push('<span class="education-detail"><i class="fas fa-award" aria-hidden="true"></i><span class="education-cgpa">CGPA: ' + entry.cgpa + '/' + (entry.cgpa_scale || '10') + '</span></span>');
    }
    if (entry.duration) {
      details.push('<span class="education-detail"><i class="fas fa-calendar" aria-hidden="true"></i>' + escapeHtml(entry.duration) + '</span>');
    }

    var logoHtml = entry.logo ?
      '<img src="' + entry.logo + '" alt="" style="width:48px;height:48px;border-radius:var(--radius-md);object-fit:contain;background:var(--color-bg-subtle);border:1px solid var(--color-border);" onerror="this.style.display=\'none\'">'
      : '<div class="education-icon" aria-hidden="true"><i class="fas fa-graduation-cap"></i></div>';

    return '<article class="education-card">' +
      '<div class="education-header">' +
        logoHtml +
        '<span class="education-period">' + escapeHtml(entry.duration) + '</span>' +
      '</div>' +
      '<h3 class="education-degree">' + escapeHtml(entry.degree) + '</h3>' +
      '<p class="education-university">' + escapeHtml(entry.university) + '</p>' +
      '<div class="education-details">' + details.join('') + '</div>' +
    '</article>';
  }).join('');
}

// ===== 8. POPULATE SKILLS =====
function populateSkills() {
  var skills = portfolioData.skills;
  if (!skills) return;

  var grid = document.getElementById('skills-grid');
  if (!grid) return;

  var categories = [
    { key: 'storage', title: 'Storage & Database Internals', icon: 'fas fa-database' },
    { key: 'distributed', title: 'Distributed Systems', icon: 'fas fa-sitemap' },
    { key: 'messaging', title: 'Messaging & Event Streaming', icon: 'fas fa-broadcast-tower' },
    { key: 'languages', title: 'Core Languages', icon: 'fas fa-code' },
    { key: 'runtime', title: 'Runtime & Systems', icon: 'fas fa-microchip' },
    { key: 'infrastructure', title: 'Infrastructure & Observability', icon: 'fas fa-server' }
  ];

  grid.innerHTML = categories.map(function (cat) {
    var items = skills[cat.key] || [];
    if (items.length === 0) return '';

    var pillsHtml = items.map(function (skill) {
      return '<span class="skill-pill">' + escapeHtml(skill) + '</span>';
    }).join('');

    return '<div class="skill-category">' +
      '<div class="skill-category-header">' +
        '<div class="skill-category-icon" aria-hidden="true"><i class="' + cat.icon + '"></i></div>' +
        '<h3 class="skill-category-title">' + escapeHtml(cat.title) + '</h3>' +
      '</div>' +
      '<div class="skill-pills" role="list" aria-label="' + escapeHtml(cat.title) + '">' + pillsHtml + '</div>' +
    '</div>';
  }).join('');
}

// ===== 8. POPULATE ACHIEVEMENTS =====
function populateAchievements() {
  var achievements = portfolioData.achievements;
  var certifications = portfolioData.certifications;

  // Achievement cards
  if (achievements) {
    var grid = document.getElementById('achievements-grid');
    if (grid) {
      grid.innerHTML = achievements.map(function (ach) {
        var linkHtml = ach.link
          ? '<a href="' + ach.link + '" class="achievement-link" target="_blank" rel="noopener">' +
            '<i class="fas fa-file-pdf" aria-hidden="true"></i> ' + escapeHtml(ach.link_text || 'View Certificate') + '</a>'
          : '';
        return '<div class="achievement-card">' +
          '<div class="achievement-icon" aria-hidden="true"><i class="fas fa-' + ach.icon + '"></i></div>' +
          '<div class="achievement-content">' +
            '<h3 class="achievement-title">' + escapeHtml(ach.title) + '</h3>' +
            '<p class="achievement-description">' + escapeHtml(ach.description) + '</p>' +
            linkHtml +
            '<span class="achievement-date">' + escapeHtml(ach.date) + '</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }

  // Certification cards
  if (certifications) {
    var certsContainer = document.getElementById('certifications-grid');
    if (certsContainer) {
      certsContainer.innerHTML = certifications.map(function (cert) {
        var iconHtml = cert.icon
          ? '<img src="' + cert.icon + '" alt="' + escapeHtml(cert.issuer) + '" class="cert-icon" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
          : '';

        var initialHtml = '<div class="cert-initial"' + (cert.icon ? ' style="display:none"' : '') + '>' + escapeHtml(cert.issuer.charAt(0)) + '</div>';

        return '<div class="cert-card">' +
          '<div class="cert-icon-wrap">' + iconHtml + initialHtml + '</div>' +
          '<div class="cert-details">' +
            '<h4>' + escapeHtml(cert.name) + '</h4>' +
            '<p>' + escapeHtml(cert.issuer) + (cert.score ? ' &middot; Score: ' + escapeHtml(cert.score) : '') + (cert.date ? ' &middot; ' + escapeHtml(cert.date) : '') + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }
}

// ===== 9. BACK TO TOP =====
function initBackToTop() {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        if (window.scrollY > 300) {
          btn.classList.add('visible');
        } else {
          btn.classList.remove('visible');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 10. MODAL =====
var currentModalProject = null;
var previousModalFocus = null;

function initModal() {
  var modal = document.getElementById('project-modal');
  var closeBtn = document.getElementById('modal-close');
  var overlay = modal.querySelector('.modal-overlay');
  var previousFocus = null;

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    currentModalProject = null;
    modal.removeEventListener('keydown', trapFocus);
    previousFocus = modal._previousFocus;
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
  }

  function trapFocus(e) {
    if (e.key === 'Tab') {
      var focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      var firstElement = focusableElements[0];
      var lastElement = focusableElements[focusableElements.length - 1];

      if (!focusableElements.length) {
        e.preventDefault();
        closeBtn.focus();
      } else if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
  modal.addEventListener('keydown', trapFocus);
}

function openProjectModal(projectId) {
  var modal = document.getElementById('project-modal');
  var body = document.getElementById('modal-body');
  var project = findProject(projectId);
  if (!project) return;

  currentModalProject = project;
  modal._previousFocus = document.activeElement;

  var categoryColors = {
    'storage': { accent: 'var(--color-primary)', accentBg: 'var(--color-primary-bg)' },
    'messaging': { accent: 'var(--color-accent-cool)', accentBg: 'var(--color-accent-cool-bg)' },
    'search': { accent: 'var(--color-accent-warm)', accentBg: 'var(--color-accent-warm-bg)' }
  };
  var colors = categoryColors[project.category] || categoryColors.storage;

  var tagsHtml = (project.tags || []).map(function (tag) {
    return '<span class="modal-tag">' + escapeHtml(tag) + '</span>';
  }).join('');

  var linksHtml = '';
  if (project.github) {
    linksHtml += '<a href="' + project.github + '" class="modal-link primary" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> View on GitHub</a>';
  }
  if (project.demo) {
    linksHtml += '<a href="' + project.demo + '" class="modal-link outline" target="_blank" rel="noopener"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Live Demo</a>';
  }

  var decisionsHtml = '';
  if (project.designDecisions && project.designDecisions.length > 0) {
    decisionsHtml = project.designDecisions.map(function (d) {
      return '<div class="design-decision"><div class="design-decision-title">' + escapeHtml(d.title) + '</div><div class="design-decision-detail">' + escapeHtml(d.detail) + '</div></div>';
    }).join('');
  }

  var tradeoffsHtml = '';
  if (project.tradeoffs && project.tradeoffs.length > 0) {
    tradeoffsHtml = project.tradeoffs.map(function (t) {
      return '<div class="tradeoff-item"><i class="fas fa-exclamation-triangle tradeoff-icon" aria-hidden="true"></i>' + escapeHtml(t) + '</div>';
    }).join('');
  }

  body.innerHTML =
    '<header class="modal-header">' +
      '<span class="modal-category" style="color:' + colors.accent + ';background:' + colors.accentBg + ';">' + formatCategory(project.category) + '</span>' +
      '<h2 class="modal-title">' + escapeHtml(project.title) + '</h2>' +
      '<p class="modal-subtitle">' + escapeHtml(project.subtitle) + '</p>' +
    '</header>' +
    '<section class="modal-section">' +
      '<h3 class="modal-section-title">Overview</h3>' +
      '<p class="modal-description">' + escapeHtml(project.description) + '</p>' +
    '</section>' +
    '<section class="modal-section">' +
      '<h3 class="modal-section-title">Architecture</h3>' +
      '<div class="modal-architecture">' + escapeHtml(project.architecture) + '</div>' +
    '</section>' +
    (decisionsHtml ? '<section class="modal-section"><h3 class="modal-section-title">Design Decisions</h3><div class="modal-design-decisions">' + decisionsHtml + '</div></section>' : '') +
    (tradeoffsHtml ? '<section class="modal-section"><h3 class="modal-section-title">Trade-offs & Future Work</h3><div class="modal-tradeoffs">' + tradeoffsHtml + '</div></section>' : '') +
    '<section class="modal-section">' +
      '<h3 class="modal-section-title">Technologies</h3>' +
      '<div class="modal-tags">' + tagsHtml + '</div>' +
    '</section>' +
    (linksHtml ? '<section class="modal-section"><h3 class="modal-section-title">Links</h3><div class="modal-links">' + linksHtml + '</div></section>' : '');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Focus management
  var closeBtn = document.getElementById('modal-close');
  setTimeout(function () { closeBtn.focus(); }, 50);
}

function findProject(id) {
  var projects = portfolioData.systemsProjects || [];
  return projects.find(function (p) { return p.id === id; });
}

// ===== UTILITIES =====
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
