let lastScrollTop = 0;
const navbar = document.querySelector('header');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > navbar.clientHeight) {
        navbar.classList.add('nav-hidden');
    }
    else if (scrollTop < lastScrollTop) {
        navbar.classList.remove('nav-hidden');
    }
    lastScrollTop = scrollTop;
});

const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});
