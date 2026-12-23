// 햄버거 메뉴
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// 메뉴를 고르면 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});