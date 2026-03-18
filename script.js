let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentLanguage = localStorage.getItem('language') || 'pl';

const translations = {
    pl: {
        pageTitle: 'Lublin Burgers - Najlepsze burgery w mieście',
        navMenu: 'Menu',
        navGallery: 'Galeria',
        navAbout: 'O nas',
        navContact: 'Kontakt',
        menuToggle: 'Menu',
        heroTitle: 'Najlepsze Burgery w Lublinie',
        heroText: 'Smaczne, świeże i przygotowane z pasją na każde zamówienie',
        heroCta: 'Sprawdź Menu',
        menuTitle: 'Nasze Menu',
        galleryTitle: 'Nasza Galeria',
        aboutTitle: 'O Nas',
        aboutSubtitle: 'Tradycja Smaku od 2015 roku',
        aboutText: 'W Lublin Burgers stawiamy na najwyższą jakość składników i tradycyjne, sprawdzone przepisy. Każdy nasz burger jest przygotowywany z dbałością o detale i pasją do dobrego jedzenia.',
        aboutList1: '✓ Świeże, naturalne składniki',
        aboutList2: '✓ Przygotowanie na zamówienie',
        aboutList3: '✓ Bułki pieczone każdego dnia',
        aboutList4: '✓ Mięso od lokalnych dostawców',
        contactTitle: 'Kontakt i Lokalizacja',
        openingHours: 'Godziny Otwarcia',
        openingHoursValue: 'Poniedziałek - Niedziela<br>11:00 - 22:00',
        address: 'Adres',
        phone: 'Telefon',
        email: 'Email',
        reviewsTitle: 'Opinie Naszych Klientów',
        footerLine1: '© 2026 Lublin Burgers. Wszystkie prawa zastrzeżone.',
        footerLine2: 'Przygotowujemy pyszne burgery z pasją i dbałością o każdy szczegół.',
        cartTitle: 'Twój Koszyk',
        cartTotal: 'Razem:',
        placeOrder: 'Złóż Zamówienie',
        cartEmpty: 'Koszyk jest pusty',
        remove: 'Usuń',
        orderPlaced: 'Zamówienie złożone!',
        productLabel: 'Produkty',
        thanks: 'Dziękujemy!',
        cartEmptyAlert: 'Koszyk jest pusty!',
        addedToCartSuffix: 'dodane do koszyka!'
    },
    en: {
        pageTitle: 'Lublin Burgers - Best burgers in town',
        navMenu: 'Menu',
        navGallery: 'Gallery',
        navAbout: 'About',
        navContact: 'Contact',
        menuToggle: 'Menu',
        heroTitle: 'The Best Burgers in Lublin',
        heroText: 'Tasty, fresh, and made with passion for every order',
        heroCta: 'See Menu',
        menuTitle: 'Our Menu',
        galleryTitle: 'Our Gallery',
        aboutTitle: 'About Us',
        aboutSubtitle: 'Flavor Tradition Since 2015',
        aboutText: 'At Lublin Burgers, we focus on top-quality ingredients and trusted recipes. Every burger is prepared with attention to detail and a passion for great food.',
        aboutList1: '✓ Fresh, natural ingredients',
        aboutList2: '✓ Made to order',
        aboutList3: '✓ Buns baked fresh daily',
        aboutList4: '✓ Meat from local suppliers',
        contactTitle: 'Contact and Location',
        openingHours: 'Opening Hours',
        openingHoursValue: 'Monday - Sunday<br>11:00 AM - 10:00 PM',
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        reviewsTitle: 'Customer Reviews',
        footerLine1: '© 2026 Lublin Burgers. All rights reserved.',
        footerLine2: 'We prepare delicious burgers with passion and attention to every detail.',
        cartTitle: 'Your Cart',
        cartTotal: 'Total:',
        placeOrder: 'Place Order',
        cartEmpty: 'Your cart is empty',
        remove: 'Remove',
        orderPlaced: 'Order placed!',
        productLabel: 'Items',
        thanks: 'Thank you!',
        cartEmptyAlert: 'Your cart is empty!',
        addedToCartSuffix: 'added to cart!'
    }
};

const filterLabels = {
    pl: {
        all: '🍽️ Wszystkie',
        burgers: '🍔 Burgery',
        wraps: '🌯 Wrapy',
        snacks: '🍟 Przekąski'
    },
    en: {
        all: '🍽️ All',
        burgers: '🍔 Burgers',
        wraps: '🌯 Wraps',
        snacks: '🍟 Snacks'
    }
};

const menuDescriptionsEn = {
    1: 'Classic burger with beef, lettuce, and tomato',
    2: 'Our signature burger with double beef and crispy bacon',
    3: 'Spicy burger with jalapenos, cheddar, and chili sauce',
    4: 'Triple cheese burger with three types of cheese',
    5: 'Vegetarian burger with onion, lettuce, and mushrooms',
    6: 'Burger with extra bacon and cheddar cheese',
    7: 'Wrap with roasted chicken, lettuce, and Caesar dressing',
    8: 'Wrap with beef, bacon, and BBQ sauce',
    9: 'Vegetable wrap with a light yogurt sauce',
    10: 'Crispy fries with house seasoning',
    11: 'Golden onion rings in crunchy coating',
    12: '8 pieces of crispy chicken nuggets',
    13: 'Nachos served with guacamole and dip'
};

const menuData = [
    { id: 1, name: 'Classic Burger', description: 'Klasyczny burger z mięsem wołowym, sałatą i pomidorem', price: 19.99, category: 'burgers', image: 'https://loremflickr.com/800/600/burger?lock=11' },
    { id: 2, name: 'Lublin Special', description: 'Nasz specjalny burger z dwiema porcjami mięsa i bekonem', price: 27.99, category: 'burgers', image: 'https://loremflickr.com/800/600/burger,bacon?lock=12' },
    { id: 3, name: 'Spicy King', description: 'Ostry burger z jalapenos, cheddarem i sosem chili', price: 24.99, category: 'burgers', image: 'https://loremflickr.com/800/600/spicy,burger?lock=13' },
    { id: 4, name: 'Cheese Master', description: 'Burger z trzema rodzajami sera', price: 25.99, category: 'burgers', image: 'https://loremflickr.com/800/600/cheeseburger?lock=14' },
    { id: 5, name: 'Veggie Delight', description: 'Burger wegetariański z cebulą, sałatą i grzybami', price: 21.99, category: 'burgers', image: 'https://loremflickr.com/800/600/veggie,burger?lock=15' },
    { id: 6, name: 'Bacon Lover', description: 'Burger z podwójną porcją bekonu i chedarem', price: 26.99, category: 'burgers', image: 'https://loremflickr.com/800/600/burger,bacon?lock=16' },
    { id: 7, name: 'Chicken Wrap', description: 'Wrap z pieczonym kurczakiem, sałatą i dressingiem cezara', price: 18.99, category: 'wraps', image: 'https://loremflickr.com/800/600/chicken,wrap?lock=21' },
    { id: 8, name: 'BBQ Wrap', description: 'Wrap z wołowiną, bekonem i sosem BBQ', price: 22.99, category: 'wraps', image: 'https://loremflickr.com/800/600/beef,wrap?lock=22' },
    { id: 9, name: 'Veggie Wrap', description: 'Wrap z warzywami i lekkim sosem jogurtowym', price: 16.99, category: 'wraps', image: 'https://loremflickr.com/800/600/veggie,wrap?lock=23' },
    { id: 10, name: 'Golden Fries', description: 'Chrupiące frytki z przyprawami', price: 9.99, category: 'snacks', image: 'https://loremflickr.com/800/600/fries?lock=31' },
    { id: 11, name: 'Onion Rings', description: 'Krążki cebulowe w chrupiącej panierce', price: 11.99, category: 'snacks', image: 'https://loremflickr.com/800/600/onion,rings?lock=32' },
    { id: 12, name: 'Chicken Nuggets', description: '8 szt. chrupiących nuggetsów z kurczaka', price: 10.99, category: 'snacks', image: 'https://loremflickr.com/800/600/chicken,nuggets?lock=33' },
    { id: 13, name: 'Nachos', description: 'Chipsy z guacamole i sosem', price: 12.99, category: 'snacks', image: 'https://loremflickr.com/800/600/nachos?lock=34' }
];

const galleryData = [
    { shortcode: 'CdlK0nHo_5r' },
    { shortcode: 'DVRv4DeDJC7' },
    { shortcode: 'DU1dWGkjGfg' },
    { shortcode: 'DUoulATiJdO' },
    { shortcode: 'DUaaFw5jAcg' },
    { shortcode: 'DUYAk5bDJyE' },
    { shortcode: 'DUX7symjMSl' },
    { shortcode: 'DUTmzR7DE-m' },
    { shortcode: 'DTOEoraDJ2-' },
    { shortcode: 'DS3hvRACGa6' },
    { shortcode: 'DSmqgPDjF_8' },
    { shortcode: 'DSYbc5_jApM' }
];

const reviewsData = [
    {
        text: {
            pl: 'Najlepsze burgery w Lublinie! Mięso zawsze świeże i smaczne. Polecam!',
            en: 'The best burgers in Lublin! The meat is always fresh and tasty. Highly recommended!'
        },
        author: 'Michał Kowalski',
        rating: 5
    },
    {
        text: {
            pl: 'Szybka obsługa, pyszne jedzenie i przystępne ceny. Wrócimy na pewno!',
            en: 'Fast service, delicious food, and fair prices. We will definitely come back!'
        },
        author: 'Anna Nowak',
        rating: 5
    },
    {
        text: {
            pl: 'Super miejsce na szybki obiad. Burgery przygotowywane na zamówienie są zawsze gorące i świeże.',
            en: 'Great place for a quick lunch. Burgers made to order are always hot and fresh.'
        },
        author: 'Piotr Zając',
        rating: 5
    },
    {
        text: {
            pl: 'Uwielbiam ich specjalnego burgera! Dokładnie to, czego szukałam.',
            en: 'I love their signature burger! Exactly what I was looking for.'
        },
        author: 'Maria Lewandowska',
        rating: 5
    },
    {
        text: {
            pl: 'Polecam wszystkim moim znajomym. Tak dobrych burgerów trudno szukać gdzie indziej.',
            en: 'I recommend it to all my friends. It is hard to find burgers this good elsewhere.'
        },
        author: 'Tomasz Wójcik',
        rating: 5
    },
    {
        text: {
            pl: 'Czysty lokal, miła obsługa i niezawodnie pyszne jedzenie!',
            en: 'Clean place, friendly service, and consistently delicious food!'
        },
        author: 'Ewa Kuczmierz',
        rating: 5
    }
];

function t(key) {
    return translations[currentLanguage][key] || key;
}

function formatPrice(price) {
    return `${price.toFixed(2)} ${currentLanguage === 'en' ? 'PLN' : 'zł'}`;
}

function getLocalizedDescription(item) {
    if (currentLanguage === 'en') {
        return menuDescriptionsEn[item.id] || item.description;
    }
    return item.description;
}

function applyLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    const navLinks = document.querySelectorAll('#navMenu a');
    if (navLinks.length >= 4) {
        navLinks[0].textContent = t('navMenu');
        navLinks[1].textContent = t('navGallery');
        navLinks[2].textContent = t('navAbout');
        navLinks[3].textContent = t('navContact');
    }

    document.getElementById('menuToggle').textContent = t('menuToggle');

    document.querySelector('.hero h1').textContent = t('heroTitle');
    document.querySelector('.hero p').textContent = t('heroText');
    document.querySelector('.hero .cta-button').textContent = t('heroCta');

    document.querySelector('#menu h2').textContent = t('menuTitle');
    document.querySelector('#gallery h2').textContent = t('galleryTitle');
    document.querySelector('#about h2').textContent = t('aboutTitle');
    document.querySelector('.about-text h3').textContent = t('aboutSubtitle');
    document.querySelector('.about-text p').textContent = t('aboutText');

    const aboutItems = document.querySelectorAll('.about-list li');
    if (aboutItems.length >= 4) {
        aboutItems[0].textContent = t('aboutList1');
        aboutItems[1].textContent = t('aboutList2');
        aboutItems[2].textContent = t('aboutList3');
        aboutItems[3].textContent = t('aboutList4');
    }

    document.querySelector('#contact h2').textContent = t('contactTitle');
    const contactTitles = document.querySelectorAll('.contact-info h3');
    if (contactTitles.length >= 4) {
        contactTitles[0].textContent = t('openingHours');
        contactTitles[1].textContent = t('address');
        contactTitles[2].textContent = t('phone');
        contactTitles[3].textContent = t('email');
    }

    const openingHours = document.querySelector('.contact-info h3 + p');
    if (openingHours) {
        openingHours.innerHTML = t('openingHoursValue');
    }

    document.querySelector('.reviews h2').textContent = t('reviewsTitle');

    const footerLines = document.querySelectorAll('.footer p');
    if (footerLines.length >= 2) {
        footerLines[0].textContent = t('footerLine1');
        footerLines[1].textContent = t('footerLine2');
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const filter = btn.getAttribute('data-filter');
        btn.textContent = filterLabels[currentLanguage][filter] || filter;
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLanguage);
    });

    const activeFilter = document.querySelector('.filter-btn.active');
    renderMenu(activeFilter ? activeFilter.getAttribute('data-filter') : 'all');
    renderGallery();
    renderReviews();
    updateCartModalTexts();
}

function setupLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            applyLanguage(this.getAttribute('data-lang'));
        });
    });
}

function updateCartModalTexts() {
    const cartModal = document.getElementById('cartModal');
    if (!cartModal) return;

    const title = cartModal.querySelector('.modal-header h2');
    const totalLabel = cartModal.querySelector('.summary-row span');
    const orderButton = cartModal.querySelector('.order-btn');

    if (title) title.textContent = t('cartTitle');
    if (totalLabel) totalLabel.textContent = t('cartTotal');
    if (orderButton) orderButton.textContent = t('placeOrder');

    renderCart();
}

document.addEventListener('DOMContentLoaded', function() {
    setupLanguageSwitcher();
    applyLanguage(currentLanguage);
    setupMenuFilters();
    setupMobileMenu();
    setupGalleryCarousel();
    updateCartCount();
});

function renderMenu(category) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    const filteredMenu = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);

    filteredMenu.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.setAttribute('role', 'button');
        menuItem.setAttribute('tabindex', '0');
        menuItem.setAttribute('aria-label', `${item.name} - podgląd zdjęcia`);
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <div class="menu-item-title">${item.name}</div>
                <div class="menu-item-description">${getLocalizedDescription(item)}</div>
                <div class="menu-item-footer">
                    <div class="menu-item-price">${formatPrice(item.price)}</div>
                </div>
            </div>
        `;

        menuItem.addEventListener('click', () => {
            openMenuImagePopup(item);
        });

        menuItem.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openMenuImagePopup(item);
            }
        });

        menuGrid.appendChild(menuItem);
    });
}

function openMenuImagePopup(item) {
    const imageModal = document.getElementById('menuImageModal') || createMenuImageModal();
    const modalImage = imageModal.querySelector('.menu-image-preview');
    const modalCaption = imageModal.querySelector('.menu-image-caption');

    modalImage.src = item.image;
    modalImage.alt = item.name;
    modalCaption.textContent = item.name;
    imageModal.classList.add('active');
}

function closeMenuImagePopup() {
    const imageModal = document.getElementById('menuImageModal');
    if (imageModal) {
        imageModal.classList.remove('active');
    }
}

function createMenuImageModal() {
    const modal = document.createElement('div');
    modal.id = 'menuImageModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content menu-image-modal-content">
            <button class="close-btn menu-image-close-btn" onclick="closeMenuImagePopup()" aria-label="Zamknij podgląd zdjęcia">&times;</button>
            <img class="menu-image-preview" src="" alt="">
            <p class="menu-image-caption"></p>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item instagram-post';
        galleryItem.innerHTML = `
            <iframe
                class="instagram-embed"
                src="https://www.instagram.com/p/${item.shortcode}/embed"
                loading="lazy"
                frameborder="0"
                scrolling="no"
                allowtransparency="true"
                title="Instagram post ${item.shortcode}">
            </iframe>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

function setupGalleryCarousel() {
    const galleryGrid = document.getElementById('galleryGrid');
    const prevButton = document.getElementById('galleryPrev');
    const nextButton = document.getElementById('galleryNext');

    if (!galleryGrid || !prevButton || !nextButton) return;

    const getScrollStep = () => {
        const firstCard = galleryGrid.querySelector('.gallery-item');
        if (!firstCard) return 320;
        const cardWidth = firstCard.getBoundingClientRect().width;
        return Math.max(260, cardWidth + 16);
    };

    prevButton.addEventListener('click', () => {
        galleryGrid.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });

    nextButton.addEventListener('click', () => {
        galleryGrid.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
    });
}

function renderReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    reviewsGrid.innerHTML = '';

    reviewsData.forEach(review => {
        const reviewText = typeof review.text === 'object' ? review.text[currentLanguage] : review.text;
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        reviewCard.innerHTML = `
            <div class="review-rating">${'⭐'.repeat(review.rating)}</div>
            <div class="review-text">"${reviewText}"</div>
            <div class="review-author">- ${review.author}</div>
        `;
        reviewsGrid.appendChild(reviewCard);
    });
}

function addToCart(itemId) {
    const item = menuData.find(p => p.id === itemId);
    const cartItem = cart.find(c => c.id === itemId);
    
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${item.name} ${t('addedToCartSuffix')}`);
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = total;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function setupMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-filter');
            renderMenu(category);
        });
    });
}

function viewCart() {
    const cartModal = document.getElementById('cartModal') || createCartModal();
    renderCart();
    cartModal.classList.add('active');
}

function createCartModal() {
    const modal = document.createElement('div');
    modal.id = 'cartModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${t('cartTitle')}</h2>
                <button class="close-btn" onclick="closeCart()">&times;</button>
            </div>
            <div id="cartItems" class="cart-items"></div>
            <div class="cart-summary">
                <div class="summary-row">
                    <span>${t('cartTotal')}</span>
                    <span id="cartTotal" style="font-weight: bold; font-size: 18px;">${formatPrice(0)}</span>
                </div>
                <button class="order-btn" onclick="placeOrder()">${t('placeOrder')}</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<p style="text-align: center; padding: 20px; color: #666;">${t('cartEmpty')}</p>`;
        document.getElementById('cartTotal').textContent = formatPrice(0);
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-total">${formatPrice(itemTotal)}</div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">${t('remove')}</button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    document.getElementById('cartTotal').textContent = formatPrice(total);
}

function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCart();
        }
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert(t('cartEmptyAlert'));
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');
    
    alert(`${t('orderPlaced')}\n\n${t('productLabel')}: ${items}\n${t('cartTotal')} ${formatPrice(total)}\n\n${t('thanks')}`);
    
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    closeCart();
}

function closeCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('active');
    }
}

document.addEventListener('click', function(event) {
    const cartModal = document.getElementById('cartModal');
    const imageModal = document.getElementById('menuImageModal');
    if (cartModal && event.target === cartModal) {
        closeCart();
    }

    if (imageModal && event.target === imageModal) {
        closeMenuImagePopup();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMenuImagePopup();
    }
});

function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('a');

    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar')) {
            navMenu.classList.remove('active');
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
