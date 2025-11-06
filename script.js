









// script.js — Funcionalidade completa para Criativos Mova (Otimizada)

// ===============================
//        NAVBAR EFEITOS E SCROLL
// ===============================

function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navbarMenu');
    
    let lastScrollTop = 0;
    const scrollThreshold = 60; // Ponto de partida para o efeito de "scrolled"
    const hideThreshold = 100; // Ponto para começar a esconder a navbar

    /**
     * Gerencia o encolhimento/borda da navbar ao rolar (scrolled)
     * e o comportamento de esconder/mostrar (hide-on-scroll).
     */
    function handleScroll() {
        const currentScrollTop = window.scrollY || document.documentElement.scrollTop;

        // 1. Efeito de Encolhimento/Borda (scrolled class)
        if (currentScrollTop > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 2. Hide-on-scroll (Esconder ao rolar para baixo)
        if (currentScrollTop > hideThreshold) {
            if (currentScrollTop > lastScrollTop) {
                // Rolando para baixo: Esconde a navbar
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Rolando para cima: Mostra a navbar
                navbar.style.transform = 'translateY(0)';
            }
        } else {
             // Garante que a navbar está visível no topo da página
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
    }

    // Inicializa a verificação de scroll
    window.addEventListener('scroll', handleScroll);
    
    // Força a verificação ao carregar para aplicar a classe 'scrolled'
    // caso o usuário recarregue a página já scrollada
    handleScroll(); 
}


// ===============================
//        MENU HAMBÚRGUER (MOBILE)
// ===============================

function menuMobile() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navbarMenu');
    // Seleciona todos os links que têm o atributo 'data-nav-link'
    const links = navLinks.querySelectorAll('[data-nav-link]');

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Acessibilidade: Atualiza o estado ARIA
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Bloqueia a rolagem do corpo quando o menu está aberto
        document.body.style.overflow = isExpanded ? 'hidden' : 'auto';
    });

    // Fecha o menu mobile após clicar em um link de âncora
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = 'auto'; // Restaura a rolagem
        });
    });
}


// ===============================
//        MODAL LIGHTBOX
// ===============================

function iniciarModal() {
    // Seletores ajustados para IDs e classes do seu HTML
    const modal = document.getElementById('image-modal');
    if (!modal) return; // Segurança caso o modal não exista

    const modalImg = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const closeBtn = modal.querySelector('.modal-close');
    
    const galleryItems = document.querySelectorAll('.galeria-item.modal-trigger');

    // Função auxiliar para fechar o modal
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        // Foca no item de onde veio para melhor acessibilidade
        // (Seria ideal salvar o elemento de foco antes de abrir)
    }

    // Função auxiliar para abrir o modal
    function openModal(item) {
        const imgSrc = item.getAttribute('data-img');
        // Usamos o alt da imagem interna como fallback, se a legenda 'p' falhar
        const captionElement = item.querySelector('.galeria-caption p');
        const altText = item.querySelector('img').alt;
        const captionText = captionElement ? captionElement.textContent : altText; 
        
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false'); // Acessibilidade
        modalImg.src = imgSrc;
        modalImg.alt = captionText; // A imagem no modal também tem alt
        modalCaption.innerHTML = captionText;
        
        document.body.style.overflow = 'hidden';
        closeBtn.focus(); // Coloca o foco no botão de fechar para usabilidade
    }
    
    // Evento de abertura (clique ou Enter/Espaço no teclado)
    galleryItems.forEach(item => {
        item.addEventListener('click', () => openModal(item));
        
        // Permite abrir via teclado (para os elementos com tabindex="0" no HTML)
        item.addEventListener('keydown', (e) => {
             if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(item);
            }
        });
    });

    // Eventos de Fechamento
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}


// ===============================
//        INICIALIZAÇÃO GERAL
// ===============================
window.addEventListener('DOMContentLoaded', () => {
    initNavbarEffects(); // Inicia o efeito de scroll e hide-on-scroll
    menuMobile();        // Inicia o menu hamburguer
    iniciarModal();      // Inicia o lightbox 3D
});

document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carrossel-imagens");
  if (!track) return;

  const items = Array.from(track.children);
  const originalCount = items.length;
  if (originalCount === 0) return;

  const prependClones = items.map((n) => n.cloneNode(true));
  const appendClones = items.map((n) => n.cloneNode(true));

  appendClones.forEach((n) => track.appendChild(n));
  prependClones.reverse().forEach((n) => track.insertBefore(n, track.firstChild));

  let itemFullWidth = 0;
  const calcWidths = () => {
    const first = track.querySelector("img");
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).gap || 15);
    itemFullWidth = first.getBoundingClientRect().width + gap;
  };

  const setInitialScroll = () => {
    calcWidths();
    track.scrollLeft = itemFullWidth * originalCount;
  };

  window.addEventListener("load", setInitialScroll);
  window.addEventListener("resize", () => setTimeout(setInitialScroll, 150));

  // ===== LOOP INFINITO =====
  let ticking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      window.requestAnimationFrame(() => {
        const maxScroll = itemFullWidth * (originalCount * 3);
        const leftBoundary = itemFullWidth * 0.5;
        const rightBoundary = maxScroll - itemFullWidth * 0.5;

        if (track.scrollLeft <= leftBoundary) {
          track.scrollLeft += itemFullWidth * originalCount;
        } else if (track.scrollLeft >= rightBoundary) {
          track.scrollLeft -= itemFullWidth * originalCount;
        }
        ticking = false;
      });
      ticking = true;
    },
    { passive: true }
  );

  // ===== ARRASTAR + INÉRCIA =====
  let isDragging = false;
  let startX = 0;
  let scrollStart = 0;
  let pointerId = null;
  let velocity = 0;
  let lastX = 0;
  let lastTime = 0;
  let momentumID;

  const applyMomentum = () => {
    cancelAnimationFrame(momentumID);
    const decay = 0.95; // desaceleração
    const step = () => {
      if (Math.abs(velocity) < 0.2) return;
      track.scrollLeft -= velocity;
      velocity *= decay;
      momentumID = requestAnimationFrame(step);
    };
    step();
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDragging = true;
    pointerId = e.pointerId;
    track.setPointerCapture(pointerId);
    startX = e.clientX;
    scrollStart = track.scrollLeft;
    track.classList.add("grabbing");
    track.style.scrollBehavior = "auto";
    cancelAnimationFrame(momentumID);
    velocity = 0;
    lastX = e.clientX;
    lastTime = performance.now();
  };

  const onPointerMove = (e) => {
    if (!isDragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    track.scrollLeft = scrollStart - dx;

    // calcula velocidade
    const now = performance.now();
    const deltaTime = now - lastTime;
    if (deltaTime > 0) {
      velocity = (e.clientX - lastX) / deltaTime * 10; // ajuste de sensibilidade
      lastX = e.clientX;
      lastTime = now;
    }
  };

  const onPointerUp = (e) => {
    if (!isDragging) return;
    isDragging = false;
    try { track.releasePointerCapture(pointerId); } catch {}
    track.classList.remove("grabbing");
    track.style.scrollBehavior = "smooth";
    applyMomentum();
  };

  track.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);

  // ===== BLOQUEIA ARRASTO DE IMAGEM =====
  track.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  // ===== INICIALIZA =====
  setInitialScroll();
});




