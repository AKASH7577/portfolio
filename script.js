// ============================================
//   AKASH SHINDE PORTFOLIO – script.js
// ============================================


// ---- 1. Navbar: scroll effect ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ---- 2. Mobile Nav Toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});


// ---- 3. Scroll Fade-In Animation ----
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target); // only animate once
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(el => fadeObserver.observe(el));


// ---- 4. Typing Effect for Hero Role ----
const roles = [
  'Backend Developer',
  'Java & Spring Boot',
  'Flutter App Developer',
  'AI Integration Engineer',
];

const roleEl    = document.getElementById('roleText');
let roleIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
let typingSpeed = 80;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    roleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 45;
  } else {
    roleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 80;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    typingSpeed = 1800; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 400;
  }

  setTimeout(typeRole, typingSpeed);
}

setTimeout(typeRole, 600);


// ---- 5. Active Nav Highlight on Scroll ----
const sections   = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinkEls.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--text)';
        }
      });
    }
  });
});


// ---- 6. Smooth scroll with navbar offset ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ---- 7. Scroll-to-top button ----
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---- 8. Copy Email button ----
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const textToCopy = btn.getAttribute('data-copy');

    navigator.clipboard.writeText(textToCopy).then(() => {
      btn.classList.add('copied');
      // Change icon to checkmark temporarily
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;

      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
      }, 2000);
    }).catch(() => {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = textToCopy;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    });
  });
});


// ---- 9. Contact Form (mailto fallback) ----
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (!name || !email || !message) {
      formNote.style.color = '#f87171';
      formNote.textContent = 'Please fill in all fields.';
      return;
    }

    // Build a mailto link as a simple fallback
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body    = encodeURIComponent(`Hi Akash,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
    const mailto  = `mailto:akashshind1275@email.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;

    formNote.style.color = 'var(--green)';
    formNote.textContent = '✓ Opening your email client...';

    // Reset form after a moment
    setTimeout(() => {
      contactForm.reset();
      formNote.textContent = '';
    }, 3000);
  });
}


// ---- 10. Stagger animation delays for grid cards ----
function staggerCards(selector, delayMs = 70) {
  document.querySelectorAll(selector).forEach((card, i) => {
    card.style.transitionDelay = `${i * delayMs}ms`;
  });
}

staggerCards('.skill-group',  70);
staggerCards('.project-card', 80);
staggerCards('.cert-card',    60);
staggerCards('.edu-card',     60);
staggerCards('.contact-card', 60);