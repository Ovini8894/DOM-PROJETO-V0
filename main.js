// ========================================
// ARQUIVO JAVASCRIPT - BARBEARIA DOM LOURENÇO
// Funcionalidades interativas do site
//
// FUNÇÕES PRINCIPAIS:
// - Menu mobile (hamburguer)
// - Scroll suave para seções
// - Botão voltar ao topo
// - Header fixo com efeito ao rolar
// - Animação de entrada dos elementos
// - Modal da galeria (zoom nas imagens)
// ========================================

// ========================================
// MENU MOBILE (HAMBURGUER)
// Abre e fecha o menu em dispositivos móveis
// ========================================
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const nav = document.getElementById("nav")
const navLinks = document.querySelectorAll(".nav-link")

// Função para alternar o menu mobile
function toggleMobileMenu() {
  nav.classList.toggle("active")

  // Anima o botão hamburguer (transforma em X)
  const spans = mobileMenuBtn.querySelectorAll("span")
  if (nav.classList.contains("active")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)"
    spans[1].style.opacity = "0"
    spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
  } else {
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  }
}

// Event listener para o botão do menu mobile
mobileMenuBtn.addEventListener("click", toggleMobileMenu)

// Fecha o menu ao clicar em um link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("active")) {
      toggleMobileMenu()
    }
  })
})

// ========================================
// SCROLL SUAVE PARA SEÇÕES
// Animação suave ao clicar nos links do menu
// ========================================
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()

    const targetId = link.getAttribute("href")
    const targetSection = document.querySelector(targetId)

    if (targetSection) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = targetSection.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// ========================================
// BOTÃO VOLTAR AO TOPO
// Mostra/esconde o botão e volta ao topo ao clicar
// ========================================
const scrollTopBtn = document.getElementById("scrollTop")

// Mostra o botão quando rolar 300px para baixo
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("show")
  } else {
    scrollTopBtn.classList.remove("show")
  }
})

// Volta ao topo ao clicar no botão
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// ========================================
// HEADER COM EFEITO AO ROLAR
// Adiciona sombra ao header quando rolar a página
// ========================================
const header = document.getElementById("header")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)"
  } else {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)"
  }
})

// ========================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// Elementos aparecem ao entrar na viewport
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observa os cards de serviços, galeria e contato
const animatedElements = document.querySelectorAll(".service-card, .galeria-item, .contato-card")
animatedElements.forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// ========================================
// MODAL DA GALERIA (ZOOM NAS IMAGENS)
// Abre modal ao clicar nas imagens da galeria
// ========================================
const galeriaItems = document.querySelectorAll(".galeria-item")
const modal = document.getElementById("modalGaleria")
const modalImg = document.getElementById("modalImg")
const modalClose = document.getElementById("modalClose")

// Adiciona evento de clique em cada item da galeria
galeriaItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img")
    modal.classList.add("show")
    modalImg.src = img.src
    modalImg.alt = img.alt
    // Previne scroll do body quando modal está aberto
    document.body.style.overflow = "hidden"
  })
})

// Fecha o modal ao clicar no X
modalClose.addEventListener("click", () => {
  modal.classList.remove("show")
  document.body.style.overflow = "auto"
})

// Fecha o modal ao clicar fora da imagem
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show")
    document.body.style.overflow = "auto"
  }
})

// Fecha o modal ao pressionar ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) {
    modal.classList.remove("show")
    document.body.style.overflow = "auto"
  }
})

// ========================================
// PROTEÇÃO CONTRA CLIQUE DIREITO NAS IMAGENS
// (Opcional) Descomente se quiser proteger as imagens
// ========================================
/*
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        alert('Imagem protegida!');
    });
});
*/

// ========================================
// CONSOLE LOG DE INICIALIZAÇÃO
// Mensagem no console quando o site carregar
// ========================================
console.log("🔥 Barbearia Dom Lourenço - Site carregado com sucesso!")
console.log("📱 WhatsApp: (34) 9 9634-0151")
console.log("📸 Instagram: @barbeariadomlourenco")
