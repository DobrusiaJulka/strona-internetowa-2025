document.addEventListener('DOMContentLoaded', () => {
    // --- FILTROWANIE PRODUKTÓW ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const shopItems = document.querySelectorAll('.shop-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Usunięcie klasy active ze wszystkich przycisków
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            shopItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => item.classList.add('visible'), 10);
                } else {
                    item.style.display = 'none';
                    item.classList.remove('visible');
                }
            });
        });
    });

    // --- MODAL (PODGLĄD PRODUKTU) ---
    const modal = document.getElementById('product-modal');
    const closeModal = document.querySelector('.close-modal');
    const productCards = document.querySelectorAll('.product-card');

    // Elementy wewnątrz modala do podmiany
    const modalImg = modal.querySelector('.modal-left img');
    const modalTitle = modal.querySelector('.modal-title');
    const modalPrice = modal.querySelector('.modal-price');
    const modalDesc = modal.querySelector('.modal-description');

    productCards.forEach(card => {
        // Kliknięcie w kartę (poza przyciskiem, jeśli by istniał osobny) otwiera modal
        card.addEventListener('click', () => {
            const img = card.querySelector('img').src;
            const title = card.querySelector('h3').innerText;
            const price = card.querySelector('.price').innerText;
            // Możesz dodać atrybut data-description w HTML, tutaj przykładowy tekst:
            const desc = card.getAttribute('data-description') || "Ten wyjątkowy model biżuterii został wykonany z najwyższej próby kruszców, łącząc klasyczną elegancję z nowoczesnym designem. Idealny dodatek na każdą okazję.";

            modalImg.src = img;
            modalTitle.innerText = title;
            modalPrice.innerText = price;
            modalDesc.innerText = desc;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Blokada scrolla
        });
    });

    // Zamykanie modala
    const closeBox = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeModal.addEventListener('click', closeBox);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeBox();
    });

    // --- HAMBURGER MENU (Dla urządzeń mobilnych) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
});