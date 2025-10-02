// ===== CONFIGURACIÓN INICIAL =====
console.log('🚀 LogicFastWeb - Versión Moderna Cargada');

// ===== VARIABLES GLOBALES =====
let isScrolling = false;
let lastScrollY = 0;
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('#nav-toggle');

// ===== UTILIDADES =====
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
};

// ===== NAVEGACIÓN INTELIGENTE =====
class SmartNavigation {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    this.init();
  }

  init() {
    this.handleScroll();
    this.handleSmoothScroll();
    this.handleActiveSection();
    this.handleMobileMenu();
  }

  handleScroll() {
    const handleNavbarScroll = throttle(() => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        this.navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
      } else {
        this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        this.navbar.style.boxShadow = 'none';
      }
      
      // Auto-hide navbar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        this.navbar.style.transform = 'translateY(-100%)';
      } else {
        this.navbar.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
    }, 16);

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  }

  handleSmoothScroll() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        if (href.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          const targetSection = document.getElementById(targetId);
          
          if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
            
            // Cerrar menú móvil si está abierto
            if (navToggle) {
              navToggle.checked = false;
            }
            
            // Actualizar URL sin recargar
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  handleActiveSection() {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentSection = entry.target.id;
          
          // Remover clase activa de todos los enlaces
          this.navLinks.forEach(link => {
            link.classList.remove('active');
          });
          
          // Agregar clase activa al enlace correspondiente
          const activeLink = document.querySelector(`[href="#${currentSection}"]`);
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }, observerOptions);

    this.sections.forEach(section => {
      observer.observe(section);
    });
  }

  handleMobileMenu() {
    if (navToggle) {
      navToggle.addEventListener('change', () => {
        document.body.style.overflow = navToggle.checked ? 'hidden' : '';
      });
    }

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
      if (navToggle && navToggle.checked && 
          !e.target.closest('.nav-container')) {
        navToggle.checked = false;
        document.body.style.overflow = '';
      }
    });
  }
}

// ===== ANIMACIONES DE ENTRADA =====
class ScrollAnimations {
  constructor() {
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.animateCounters();
    this.setupParallaxEffects();
  }

  setupIntersectionObserver() {
    const animateElements = document.querySelectorAll(
      '.service-card, .tech-card, .hero-content, .hero-image'
    );

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          
          // Agregar clase de animación
          entry.target.classList.add('animate-in');
          
          // Desconectar después de animar
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      observer.observe(element);
    });
  }

  animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
      threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  animateCounter(element) {
    const text = element.textContent;
    const hasPercent = text.includes('%');
    const number = parseInt(text.replace(/[^\d]/g, ''));
    
    if (isNaN(number)) return;

    let current = 0;
    const increment = number / 60; // 60 frames para 1 segundo
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= number) {
        current = number;
        clearInterval(timer);
      }
      
      element.textContent = hasPercent ? 
        `${Math.floor(current)}%` : 
        text.replace(/\d+/, Math.floor(current));
    }, 16);
  }

  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-particles');
    
    const handleParallax = throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      parallaxElements.forEach(element => {
        element.style.transform = `translateY(${rate}px)`;
      });
    }, 16);

    window.addEventListener('scroll', handleParallax, { passive: true });
  }
}

// ===== EFECTOS INTERACTIVOS =====
class InteractiveEffects {
  constructor() {
    this.init();
  }

  init() {
    this.setupCardHoverEffects();
    this.setupButtonEffects();
    this.setupCursorEffects();
    this.setupFloatingElements();
  }

  setupCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .tech-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        this.createRippleEffect(e);
      });
      
      card.addEventListener('mousemove', (e) => {
        this.updateCardTilt(e, card);
      });
      
      card.addEventListener('mouseleave', (e) => {
        this.resetCardTilt(card);
      });
    });
  }

  createRippleEffect(e) {
    const card = e.currentTarget;
    const ripple = document.createElement('div');
    
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(99, 102, 241, 0.1)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = (e.clientX - card.offsetLeft) + 'px';
    ripple.style.top = (e.clientY - card.offsetTop) + 'px';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.pointerEvents = 'none';
    
    card.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  updateCardTilt(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  }

  resetCardTilt(card) {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }

  setupButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        this.createButtonRipple(e);
      });
    });
  }

  createButtonRipple(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  setupCursorEffects() {
    // Solo en dispositivos de escritorio
    if (window.innerWidth > 1024) {
      const cursor = document.createElement('div');
      cursor.className = 'custom-cursor';
      document.body.appendChild(cursor);
      
      document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      });
      
      // Efectos especiales en elementos interactivos
      const interactiveElements = document.querySelectorAll('a, button, .service-card, .tech-card');
      
      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
          cursor.classList.add('cursor-hover');
        });
        
        element.addEventListener('mouseleave', () => {
          cursor.classList.remove('cursor-hover');
        });
      });
    }
  }

  setupFloatingElements() {
    const floatingElements = document.querySelectorAll('.hero-card');
    
    floatingElements.forEach(element => {
      this.animateFloating(element);
    });
  }

  animateFloating(element) {
    let start = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - start;
      const y = Math.sin(elapsed * 0.001) * 10;
      
      element.style.transform = `perspective(1000px) rotateY(-5deg) translateY(${y}px)`;
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }
}

// ===== OPTIMIZACIÓN DE RENDIMIENTO =====
class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
    this.optimizeScrollPerformance();
  }

  lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => {
      imageObserver.observe(img);
    });
  }

  preloadCriticalResources() {
    const criticalResources = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
      'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];

    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = resource;
      document.head.appendChild(link);
    });
  }

  optimizeScrollPerformance() {
    let ticking = false;
    
    const updateScrollEffects = () => {
      // Aquí van todos los efectos de scroll
      ticking = false;
    };
    
    const requestScrollUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  }
}

// ===== GESTIÓN DE FORMULARIOS =====
class FormManager {
  constructor() {
    this.init();
  }

  init() {
    this.setupContactForm();
    this.setupFormValidation();
  }

  setupContactForm() {
    const contactButtons = document.querySelectorAll('[href*="mailto"], [href*="tel"]');
    
    contactButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        // Tracking de eventos de contacto
        this.trackContactEvent(button.href);
        
        // Feedback visual
        this.showContactFeedback(button);
      });
    });
  }

  setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        if (!this.validateForm(form)) {
          e.preventDefault();
          this.showValidationErrors(form);
        }
      });
    });
  }

  validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });
    
    return isValid;
  }

  showValidationErrors(form) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.textContent = 'Por favor, completa todos los campos requeridos.';
    
    form.insertBefore(errorMessage, form.firstChild);
    
    setTimeout(() => {
      errorMessage.remove();
    }, 5000);
  }

  trackContactEvent(href) {
    // Analytics tracking
    console.log('Contact event:', href);
  }

  showContactFeedback(button) {
    const originalText = button.textContent;
    button.textContent = '¡Contactando...';
    button.style.opacity = '0.7';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.style.opacity = '1';
    }, 2000);
  }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }

  // Inicializar todas las clases
  new SmartNavigation();
  new ScrollAnimations();
  new InteractiveEffects();
  new PerformanceOptimizer();
  new FormManager();
  
  console.log('✅ Todas las funcionalidades inicializadas correctamente');
});

// ===== CSS DINÁMICO PARA EFECTOS =====
const dynamicStyles = `
  .custom-cursor {
    position: fixed;
    width: 20px;
    height: 20px;
    background: rgba(99, 102, 241, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
  }
  
  .cursor-hover {
    transform: scale(1.5);
    background: rgba(99, 102, 241, 0.8);
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .animate-in {
    animation: fadeInUp 0.6s ease forwards;
  }
  
  .form-error {
    background: #fee2e2;
    color: #dc2626;
    padding: 1rem;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    border-left: 4px solid #dc2626;
  }
  
  .error {
    border-color: #dc2626 !important;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1) !important;
  }
`;

// Inyectar estilos dinámicos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// ===== SERVICE WORKER PARA PWA (OPCIONAL) =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registrado: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registro falló: ', registrationError);
      });
  });
}

// ===== MANEJO DE ERRORES GLOBALES =====
window.addEventListener('error', (e) => {
  console.error('Error global capturado:', e.error);
});

// ===== EXPORTAR FUNCIONES PARA USO EXTERNO =====
window.LogicFastWeb = {
  version: '2.0.0',
  utils: {
    debounce,
    throttle
  },
  reinit: () => {
    // Función para reinicializar si es necesario
    location.reload();
  }
};