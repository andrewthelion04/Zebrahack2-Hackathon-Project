document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = navLinks.classList.toggle('show');
        
        if (isOpen) {
            hamburger.textContent = 'X';
        } else {
            hamburger.textContent = '\u2630';
        }
    });

    const navLinksItems = document.querySelectorAll('.sticky-navbar a');
    const currentPath = window.location.pathname;

    navLinksItems.forEach(link => {
        if (link.href.includes(currentPath)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});