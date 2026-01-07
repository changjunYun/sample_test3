document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar & Scroll Spy
    const header = document.querySelector('header');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu ul li a');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Header Style
        if (scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');

        // Scroll Spy
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; 
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection) && currentSection !== '') {
                link.classList.add('active');
            }
        });
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Intersection Observer (Scroll Animations)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));

    // 3. Scroll Sequence Logic
    const track = document.querySelector('.sequence-track');
    const images = document.querySelectorAll('.seq-img');
    const texts = document.querySelectorAll('.seq-text-group');
    const totalItems = images.length;

    if (track && images.length > 0) {
        window.addEventListener('scroll', () => {
            const trackTop = track.offsetTop;
            const trackHeight = track.offsetHeight - window.innerHeight;
            const scrollTop = window.scrollY;
            
            let progress = (scrollTop - trackTop) / trackHeight;
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;

            const index = Math.floor(progress * (totalItems - 0.1));

            images.forEach((img, idx) => {
                if (idx === index) {
                    img.classList.add('active');
                    texts[idx].classList.add('active');
                } else {
                    img.classList.remove('active');
                    texts[idx].classList.remove('active');
                }
            });
        });
    }
});