document.addEventListener('DOMContentLoaded', () => {
    
    // --- Obsługa menu mobilnego ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animacja ikony hamburgera
        const bars = document.querySelectorAll('.bar');
        if(navLinks.classList.contains('active')) {
            bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });

    // --- Animacje przy scrollowaniu (Scroll Reveal) ---
    // Pobierz wszystkie elementy, które mają być animowane
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');

    const observerOptions = {
        threshold: 0.15, // Element musi być widoczny w 15% żeby animacja ruszyła
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            // Dodaj klasę 'visible', która zmienia opacity i transform w CSS
            entry.target.classList.add('visible');
            
            // Przestań obserwować ten element po animacji
            observer.unobserve(entry.target);
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- Efekt Parallax dla Hero (opcjonalny, subtelny) ---
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-content');
        const blobs = document.querySelectorAll('.blob');
        
        if (heroContent) {
            // Przesuwaj tekst wolniej niż resztę strony
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 700);
        }

        // Subtelne przesuwanie blobow
        blobs.forEach((blob, index) => {
            const speed = index === 0 ? 0.2 : -0.2;
            blob.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Obsługa menu mobilnego ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const bars = document.querySelectorAll('.bar');
            if(navLinks.classList.contains('active')) {
                bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
                bars[1].style.opacity = "0";
                bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
            } else {
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            }
        });
    }

    // --- 2. Scroll Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));

    // --- 3. Filtrowanie Produktów (tylko na stronie sklepu) ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const shopItems = document.querySelectorAll('.shop-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Usuń klasę active ze wszystkich przycisków
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                shopItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                        item.classList.add('fade-in-up'); // Dodaj animację przy pojawianiu
                        setTimeout(() => item.classList.add('visible'), 10);
                    } else {
                        item.classList.add('hide');
                        item.classList.remove('visible');
                    }
                });
            });
        });
    }

    // --- 4. FAQ Accordion (tylko na stronie kontakt) ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });
});