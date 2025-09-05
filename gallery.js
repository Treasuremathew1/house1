const menuBar = document.querySelector('.menu-bar');
const navbarContent = document.querySelector('.navbar-content');

menuBar.addEventListener('click', () => {
    navbarContent.classList.toggle('show-navbar');
});