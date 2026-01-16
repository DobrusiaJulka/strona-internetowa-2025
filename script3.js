document.addEventListener('DOMContentLoaded', () => {
    // --- MODAL DLA BLOGA ---
    const blogModal = document.getElementById('blog-modal');
    const closeBlogModal = blogModal.querySelector('.close-modal');
    const blogArticles = document.querySelectorAll('.blog-card, .featured-post');

    const bModalImg = blogModal.querySelector('.modal-left img');
    const bModalTitle = blogModal.querySelector('.modal-title');
    const bModalDate = blogModal.querySelector('.modal-date');
    const bModalText = blogModal.querySelector('.modal-text');

    blogArticles.forEach(article => {
        article.addEventListener('click', (e) => {
            // Zapobiegamy otwarciu jeśli kliknięto bezpośrednio w link (opcjonalnie)
            if (e.target.classList.contains('btn') || e.target.classList.contains('link-underlined')) {
                e.preventDefault();
            }

            const img = article.querySelector('img').src;
            const title = article.querySelector('h2, h4').innerText;
            const date = article.querySelector('.date').innerText;
            // Pobieramy pełną treść z atrybutu data-full-content
            const fullContent = article.getAttribute('data-full-content') || "Pełna treść artykułu nie jest jeszcze dostępna. Zapraszamy do lektury wkrótce!";

            bModalImg.src = img;
            bModalTitle.innerText = title;
            bModalDate.innerText = date;
            bModalText.innerText = fullContent;

            blogModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Zamykanie modali (uniwersalne)
    const closeAllModals = () => {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        document.body.style.overflow = 'auto';
    };

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) closeAllModals();
    });

    // --- HAMBURGER MENU ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }
});