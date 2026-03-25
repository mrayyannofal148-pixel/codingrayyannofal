// Mobile Navbar Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

// Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255,255,255,0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(255,255,255,0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Contact Form Validation - Language aware
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type=\"text\"]').value.trim();
    const email = contactForm.querySelector('input[type=\"email\"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();
    if (name && email && message) {
        alert('Thank you! Your message has been sent. (Demo)');
        contactForm.reset();
    } else {
        alert('Please fill all fields.');
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Language Toggle - Icon with function
const navContainer = document.querySelector('.nav-container');
const langToggle = document.createElement('button');
langToggle.id = 'lang-toggle';
langToggle.className = 'theme-toggle lang-toggle';
langToggle.innerHTML = '🌐';
langToggle.title = 'Toggle Language (EN/ID)';
navContainer.appendChild(langToggle);

let currentLang = localStorage.getItem('language') || 'en';

const translations = {
  en: {
    'nav-home': 'Home',
    'nav-about': 'About',
    'nav-skills': 'Skills',
    'nav-projects': 'Projects',
    'nav-contact': 'Contact',
    'hero-btn-projects': 'View Projects',
    'hero-btn-contact': 'Contact Me',
    'section-about': 'About Me',
    'skill-gaming': 'Gaming',
    'skill-design': 'Design',
    'skill-webdev': 'Web Dev',
    'btn-send': 'Send Message',
    'form-name': 'Your Name',
    'form-email': 'Your Email',
    'form-message': 'Your Message',
    'footer': '&copy; 2026 M. Rayyan Nofal. All rights reserved.'
  },
  id: {
    'nav-home': 'Beranda',
    'nav-about': 'Tentang',
    'nav-skills': 'Keterampilan',
    'nav-projects': 'Proyek',
    'nav-contact': 'Kontak',
    'hero-btn-projects': 'Lihat Proyek',
    'hero-btn-contact': 'Hubungi Saya',
    'section-about': 'Tentang Saya',
    'skill-gaming': 'Gaming',
    'skill-design': 'Desain',
    'skill-webdev': 'Web Dev',
    'btn-send': 'Kirim Pesan',
    'form-name': 'Nama Anda',
    'form-email': 'Email Anda',
    'form-message': 'Pesan Anda',
    'footer': '&copy; 2026 M. Rayyan Nofal. Hak cipta dilindungi.'
  }
};

function updateLanguage() {
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.dataset.translate;
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
  const formName = document.querySelector('input[type=\"text\"]');
  const formEmail = document.querySelector('input[type=\"email\"]');
  const formMsg = document.querySelector('textarea');
  const btnSend = document.querySelector('button[type=\"submit\"]');
  const footerP = document.querySelector('footer p');
  if (formName) formName.placeholder = translations[currentLang]['form-name'];
  if (formEmail) formEmail.placeholder = translations[currentLang]['form-email'];
  if (formMsg) formMsg.placeholder = translations[currentLang]['form-message'];
  if (btnSend) btnSend.textContent = translations[currentLang]['btn-send'];
  if (footerP) footerP.innerHTML = translations[currentLang]['footer'];
}

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'id' : 'en';
  localStorage.setItem('language', currentLang);
  langToggle.style.transform = 'rotate(360deg)';
  setTimeout(() => langToggle.style.transform = '', 300);
  updateLanguage();
});

updateLanguage();

