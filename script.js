// MENU LATERAL
const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");

// Abrir/fechar menu ao clicar no botão
menuToggle.addEventListener("click", () => {
  sideMenu.classList.toggle("open");
});

// Fechar menu ao clicar no botão de fechar
closeMenu.addEventListener("click", () => {
  sideMenu.classList.remove("open");
});

// Fechar menu ao clicar em link
document.querySelectorAll(".side-menu a").forEach(link => {
  link.addEventListener("click", () => sideMenu.classList.remove("open"));
});

// Fechar menu ao rolar
document.addEventListener("scroll", () => sideMenu.classList.remove("open"));

// EFEITOS VISUAIS (estilo Batocera) nos cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = "0 0 15px #00e5ff";
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = "none";
  });
});
