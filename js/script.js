/* ========================================
   ESSENCE ESTÉTICA - JAVASCRIPT
   Vanilla JavaScript (ES6+)
   ======================================== */

// ========== ESPERA O DOM CARREGAR COMPLETAMENTE ==========
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initStickyHeader();
  initCarousel();
  initGallery();
  initFAQ();
  initContactForm();
  initBackToTop();
  initScrollAnimations();
});

// ========== MENU MOBILE (HAMBURGER) ==========
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle menu ao clicar no hamburger
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Previne scroll do body quando menu está aberto
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha menu ao clicar em um link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Fecha menu ao clicar fora dele
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Ignora links com apenas "#"
      if (href === '#') return;

      e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========== HEADER STICKY COM EFEITO AO SCROLL ==========
function initStickyHeader() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Adiciona classe 'scrolled' quando rolar mais de 100px
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

// ========== CAROUSEL DE DEPOIMENTOS ==========
function initCarousel() {
  const container = document.getElementById('carouselContainer');
  const slides = container.querySelectorAll('.depoimento-card');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const indicators = document.querySelectorAll('#carouselIndicators .indicator');

  let currentSlide = 0;
  let autoPlayInterval;

  // Função para mostrar slide específico
  function showSlide(index) {
    // Remove classe active de todos os slides
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Garante que o índice esteja dentro dos limites
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Adiciona classe active ao slide e indicador atual
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  // Próximo slide
  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // Slide anterior
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Event listeners para botões
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  // Event listeners para indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
      resetAutoPlay();
    });
  });

  // Auto-play (opcional - 5 segundos)
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // Inicia auto-play
  startAutoPlay();

  // Pausa auto-play quando o mouse está sobre o carousel
  container.addEventListener('mouseenter', stopAutoPlay);
  container.addEventListener('mouseleave', startAutoPlay);

  // Navegação por teclado (acessibilidade)
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoPlay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoPlay();
    }
  });
}

// ========== GALERIA ANTES E DEPOIS ==========
function initGallery() {
  const container = document.getElementById('galeriaContainer');
  const slides = container.querySelectorAll('.galeria-slide');
  const prevBtn = document.getElementById('galeriaPrev');
  const nextBtn = document.getElementById('galeriaNext');
  const indicators = document.querySelectorAll('#galeriaIndicators .indicator');

  let currentSlide = 0;

  // Função para mostrar slide específico
  function showSlide(index) {
    // Remove classe active de todos os slides
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Garante que o índice esteja dentro dos limites
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Adiciona classe active ao slide e indicador atual
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  // Event listeners para botões
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });

  // Event listeners para indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
    });
  });

  // Navegação por teclado (acessibilidade)
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      showSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
      showSlide(currentSlide + 1);
    }
  });
}

// ========== FAQ ACCORDION ==========
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      // Verifica se está aberto
      const isOpen = question.getAttribute('aria-expanded') === 'true';

      // Fecha todas as outras perguntas (opcional - remove para permitir múltiplas abertas)
      faqItems.forEach(otherItem => {
        const otherQuestion = otherItem.querySelector('.faq-question');
        const otherAnswer = otherItem.querySelector('.faq-answer');

        if (otherItem !== item) {
          otherQuestion.setAttribute('aria-expanded', 'false');
          otherAnswer.classList.remove('active');
        }
      });

      // Toggle da pergunta clicada
      if (isOpen) {
        question.setAttribute('aria-expanded', 'false');
        answer.classList.remove('active');
      } else {
        question.setAttribute('aria-expanded', 'true');
        answer.classList.add('active');
      }
    });

    // Navegação por teclado (Enter e Space)
    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
}

// ========== VALIDAÇÃO E ENVIO DO FORMULÁRIO ==========
function initContactForm() {
  const form = document.getElementById('contatoForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Limpa mensagens de erro anteriores
    clearErrors();

    // Validação
    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const telefone = document.getElementById('telefone');

    let isValid = true;

    // Valida nome (obrigatório, mínimo 3 caracteres)
    if (nome.value.trim().length < 3) {
      showError('nomeError', 'Por favor, digite seu nome completo (mínimo 3 caracteres)');
      isValid = false;
    }

    // Valida email (obrigatório e formato válido)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      showError('emailError', 'Por favor, digite um e-mail válido');
      isValid = false;
    }

    // Valida telefone (obrigatório, mínimo 10 dígitos)
    const telefoneDigits = telefone.value.replace(/\D/g, '');
    if (telefoneDigits.length < 10) {
      showError('telefoneError', 'Por favor, digite um telefone válido (mínimo 10 dígitos)');
      isValid = false;
    }

    // Se formulário válido, simula envio
    if (isValid) {
      // Desabilita botão durante envio
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

      // Simula envio (em produção, aqui seria uma requisição AJAX/Fetch)
      setTimeout(() => {
        // Limpa formulário
        form.reset();

        // Mostra mensagem de sucesso
        showFeedback('success', 'Mensagem enviada com sucesso! Em breve entraremos em contato.');

        // Reabilita botão
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensagem';

        // Remove mensagem após 5 segundos
        setTimeout(() => {
          feedback.className = 'form-feedback';
          feedback.textContent = '';
        }, 5000);
      }, 1500);
    }
  });

  // Função para mostrar erro
  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;

    // Adiciona borda vermelha no campo
    const input = errorElement.previousElementSibling;
    if (input) {
      input.style.borderColor = '#e74c3c';
    }
  }

  // Função para limpar erros
  function clearErrors() {
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
      error.textContent = '';
    });

    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.style.borderColor = '';
    });

    feedback.className = 'form-feedback';
    feedback.textContent = '';
  }

  // Função para mostrar feedback
  function showFeedback(type, message) {
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
  }

  // Remove erro ao digitar
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const errorId = input.id + 'Error';
      const errorElement = document.getElementById(errorId);
      if (errorElement) {
        errorElement.textContent = '';
      }
    });
  });

  // Máscara de telefone
  const telefoneInput = document.getElementById('telefone');
  telefoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length <= 11) {
      value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
      value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    }

    e.target.value = value;
  });
}

// ========== BOTÃO VOLTAR AO TOPO ==========
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');

  // Mostra/esconde botão baseado no scroll
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Volta ao topo ao clicar
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========== ANIMAÇÕES AO SCROLL (INTERSECTION OBSERVER) ==========
function initScrollAnimations() {
  // Elementos que terão animação ao scroll
  const animateElements = document.querySelectorAll(
    '.servico-card, .diferencial-item, .depoimento-card, .faq-item, .sobre-content, .sobre-image'
  );

  // Configuração do Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in', 'visible');
        // Para de observar após animar (melhora performance)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Adiciona classe inicial e observa cada elemento
  animateElements.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
  });
}

// ========== PREVENÇÃO DE FOUC (Flash Of Unstyled Content) ==========
window.addEventListener('load', () => {
  document.body.style.visibility = 'visible';
});

// ========== LAZY LOADING DE IMAGENS (Opcional - já há loading="lazy" no HTML) ==========
// Se precisar de suporte a navegadores mais antigos, descomente:
/*
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }
}
*/

// ========== DETECÇÃO DE CLIQUE EM BOTÃO WHATSAPP (Analytics opcional) ==========
const whatsappButton = document.querySelector('.whatsapp-float');
if (whatsappButton) {
  whatsappButton.addEventListener('click', () => {
    // Aqui você pode adicionar tracking de analytics
    console.log('WhatsApp button clicked');
    // Exemplo: gtag('event', 'click', { event_category: 'Contact', event_label: 'WhatsApp' });
  });
}

// ========== TRATAMENTO DE ERROS GLOBAL (Opcional) ==========
window.addEventListener('error', (e) => {
  console.error('Error occurred:', e.message);
  // Em produção, você pode enviar para um serviço de log
});

// ========== CONSOLE LOG (Remove em produção) ==========
console.log('%c Essence Estética ', 'background: #C9A067; color: #fff; padding: 8px 16px; font-size: 16px; font-weight: bold;');
console.log('%c Site desenvolvido com HTML5, CSS3 e JavaScript Vanilla ', 'color: #666; font-size: 12px;');
