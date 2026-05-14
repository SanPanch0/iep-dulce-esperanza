/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 600);
  }, 1200);
});

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  document.querySelectorAll('.nav-toggle span').forEach(s => s.classList.toggle('open'));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ===== SLIDER ===== */
const track = document.getElementById('sliderTrack');
const slides = track.querySelectorAll('.slide');
const prevBtn = document.getElementById('sliderPrev');
const nextBtn = document.getElementById('sliderNext');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let autoSlideInterval;
const totalSlides = slides.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Slide ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll('button');

function goToSlide(index) {
  currentSlide = index;
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

function nextSlide() {
  goToSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
  goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextSlide, 5000);
}

nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goToSlide(i); resetAutoSlide(); });
});

// Touch support for slider
let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
track.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) { nextSlide(); } else { prevSlide(); }
    resetAutoSlide();
  }
}, { passive: true });

resetAutoSlide();

/* ===== STATS COUNTER ===== */
function animateStats() {
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      stat.textContent = current + '+';
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateStats();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

/* ===== SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll(
  '.nosotros-card, .taller-card, .estimulacion-item, .galeria-item, .blog-card, .contacto-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

/* ===== LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentGalleryIndex = 0;
let galleryImages = [];

function openLightbox(index) {
  currentGalleryIndex = index;
  const img = galleryImages[index];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = img.caption;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.galeria-item').forEach((item, index) => {
  const img = item.querySelector('img');
  const title = item.querySelector('.galeria-info h4')?.textContent || '';
  const desc = item.querySelector('.galeria-info p')?.textContent || '';
  galleryImages.push({ src: img.src, caption: `${title} — ${desc}` });

  item.addEventListener('click', () => openLightbox(index));
});

function changeLightbox(dir) {
  currentGalleryIndex = (currentGalleryIndex + dir + galleryImages.length) % galleryImages.length;
  const img = galleryImages[currentGalleryIndex];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = img.caption;
}

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
});

lightboxPrev.addEventListener('click', () => changeLightbox(-1));
lightboxNext.addEventListener('click', () => changeLightbox(1));

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') lightboxClose.click();
  if (e.key === 'ArrowLeft') changeLightbox(-1);
  if (e.key === 'ArrowRight') changeLightbox(1);
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightboxClose.click();
});

/* ===== CHATBOT ===== */
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.getElementById('chatbotOpen');
const chatbotCloseBtn = document.getElementById('chatbotClose');
const chatbotBody = document.getElementById('chatbotBody');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotQButtons = document.querySelectorAll('.chatbot-q-btn');

const chatbotResponses = {
  horarios: 'Nuestros horarios de atención son de <b>Lunes a Viernes de 8:00 am a 1:00 pm</b>. Atención personalizada de 2:00 pm a 4:00 pm. ¿Te gustaría agendar una visita?',
  matricula: '¡La matrícula está abierta todo el año! Los requisitos son: DNI del niño/a, DNI de los padres, 2 fotos tamaño carnet y recibo de luz. ¿Quieres que te enviemos más información?',
  talleres: 'Ofrecemos talleres de: <b>Música, Danza, Pintura, Psicomotricidad, Inglés, Juegos Didácticos, Lectura Infantil y Expresión Artística</b>. Todos incluidos en nuestra propuesta educativa.',
  ubicacion: 'Estamos ubicados en <b>ADV Los Perales de Alto Qosqo Mz B Lt 1</b>. ¡Estaremos encantados de recibirte!',
  edades: 'Aceptamos niños desde <b>1 año y medio hasta 5 años</b> en nuestros programas de estimulación temprana y educación inicial.',
  contacto: 'Puedes llamarnos al <b>+51 944566294</b>, escribirnos a contacto@dulceesperanza.edu.pe o visitarnos en ADV Los Perales de Alto Qosqo Mz B Lt 1. Nuestra directora es la Lic. Erika Béjar Ichillumpa.',
  mensualidades: 'Contamos con mensualidades accesibles y promociones especiales por matrícula anticipada. Contáctanos al <b>+51 944566294</b> para recibir información detallada de nuestros costos.'
};

function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `chatbot-msg ${type}`;
  const now = new Date();
  const time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  msg.innerHTML = `<div class="chatbot-msg-content"><p>${text}</p></div><span class="chatbot-time">${time}</span>`;
  chatbotBody.appendChild(msg);
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function handleUserMessage(message) {
  const msg = message.toLowerCase().trim();
  addMessage(message, 'user');

  setTimeout(() => {
    let response = '¡Gracias por tu mensaje! Para una atención más personalizada, escríbenos al WhatsApp. 😊';

    if (msg.includes('horario') || msg.includes('hora')) response = chatbotResponses.horarios;
    else if (msg.includes('matric') || msg.includes('inscrip') || msg.includes('requisito')) response = chatbotResponses.matricula;
    else if (msg.includes('taller') || msg.includes('actividad')) response = chatbotResponses.talleres;
    else if (msg.includes('ubic') || msg.includes('direc') || msg.includes('mapa') || msg.includes('lugar') || msg.includes('donde')) response = chatbotResponses.ubicacion;
    else if (msg.includes('edad') || msg.includes('año') || msg.includes('bebé') || msg.includes('peque')) response = chatbotResponses.edades;
    else if (msg.includes('contacto') || msg.includes('teléfono') || msg.includes('correo') || msg.includes('email') || msg.includes('llamar')) response = chatbotResponses.contacto;
    else if (msg.includes('mensualidad') || msg.includes('costo') || msg.includes('precio') || msg.includes('pago') || msg.includes('pensión') || msg.includes('cuota')) response = chatbotResponses.mensualidades;

    addMessage(response, 'bot');
  }, 500);
}

chatbotQButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const q = btn.getAttribute('data-q');
    if (chatbotResponses[q]) {
      const labels = {
        horarios: '¿Cuáles son los horarios?',
        matricula: 'Información sobre matrícula',
        talleres: '¿Qué talleres ofrecen?',
        ubicacion: '¿Dónde están ubicados?',
        edades: '¿Qué edades aceptan?',
        contacto: 'Información de contacto',
        mensualidades: '¿Cuánto cuesta?'
      };
      handleUserMessage(labels[q]);
    }
  });
});

function sendInputMessage() {
  const msg = chatbotInput.value.trim();
  if (!msg) return;
  handleUserMessage(msg);
  chatbotInput.value = '';
}

chatbotSend.addEventListener('click', sendInputMessage);
chatbotInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendInputMessage(); });

chatbotToggle.addEventListener('click', () => {
  chatbot.classList.add('active');
  chatbotToggle.classList.add('hidden');
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
});

chatbotCloseBtn.addEventListener('click', () => {
  chatbot.classList.remove('active');
  chatbotToggle.classList.remove('hidden');
});

/* ===== CONTACT FORM ===== */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const message = document.getElementById('formMessage').value.trim();

  if (!name || !email || !message) {
    alert('Por favor, completa todos los campos obligatorios.');
    return;
  }

  const btn = this.querySelector('.form-submit');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Mensaje enviado';
    btn.style.background = 'var(--verde-pastel)';
    alert('¡Gracias por contactarnos! Te responderemos a la brevedad posible.');
    this.reset();
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 2000);
  }, 1500);
});

/* ===== SMOOTH ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});
