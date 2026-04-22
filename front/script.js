// 1. BANCO DE DADOS
const products = [
    { id: 1, 
        name: "Water Cooler", 
        description: "Water Cooler Pichau Aqua 120X, ARGB,120mm, Branco, PCH-AQA120X-WH01", 
        price: 812.99, 
        oldPrice: 1647.67, 
        category: "hardware", 
        badge: "Novo", 
        rating: 4.5, 
        reviews: 124, 
        image: "imagem/watercooler.jpg" 
    },
    { id: 2, 
        name: "Headset Gamer", 
        description: "Headset Gamer Havit H2015 Pro, Drivers 53mm , 5 Modos Wireless/Wired/BT/3.5mm/USB-C, multiplataforma, Preto, H2015-PRO-BK", 
        price: 249.99, 
        oldPrice: 341.16, 
        category: "periferico", 
        badge: "-15%", 
        rating: 4.5, 
        reviews: 89, 
        image: "imagem/headset_1.jpg" 
    },
    { id: 3, 
        name: "controle gamer", 
        description: "Controle Gamer Redragon Rift G710, USB, PC/PS3, Preto, G710", 
        price: 119.90, 
        oldPrice: 182.90, 
        category: "acessorios", 
        badge: null, rating: 5, 
        reviews: 256, 
        image: "imagem/acessórios1.jpg" 
    },
    { id: 4, 
        name: "Placa mãe", 
        description: "Placa Mae Gigabyte B550M Aorus Elite, DDR4,Socket AMD AM4, M-ATX, Chipset AMD B550,B550M-AORUS-ELITE", 
        price: 739.99, 
        oldPrice: 1247.05, 
        category: "hardware", 
        badge: "Mais Vendido", 
        rating: 4.5, 
        reviews: 342, 
        image: "imagem/placa_mãe1.jpg" 
    },
    { id: 5, 
        name: "Mousepad", 
        description: "Mousepad Gamer TGT K50M, Grande, 500x500x3mm, Preto, TGT-K50M-GRB01", 
        price: 29.99, 
        oldPrice: 59.99, 
        category: "periferico", 
        badge: "-24%", 
        rating: 4, 
        reviews: 67, 
        image: "imagem/mousepad_gamer1.jpg" 
    },
    { id: 6, 
        name: "Memória ram", 
        description: "Memoria Indilinx Magic I, 8GB (1x8GB), DDR4, 3200MHz, C19, Preto, IND-MD4P32SP08X", 
        price: 389.99, 
        oldPrice: 541.16, 
        category: "hardware", 
        badge: "Oferta", 
        rating: 4.5, 
        reviews: 178, 
        image: "imagem/memoria1.jpg" 
    },
    { id: 7, 
        name: "Fonte cooler master", 
        description: "Fonte Cooler Master MWE Gold 750 V3, 750W, Full Modular, ATX 3.1, 80 Plus Gold, Preto, MPX-7503-AFAG-2EBBR", 
        price: 599.99, 
        oldPrice: 899.99, 
        category: "hardware", 
        badge: "-20%", 
        rating: 4, 
        reviews: 234, 
        image: "imagem/fonte_cooler1.jpg" 
    },
    { id: 8, 
        name: "Placa de vídeo gigabyte radeon RX 7600", 
        description: "Placa de Video Gigabyte Radeon RX 7600 Gaming OC, 8GB, GDDR6, 128-bit, GV-R76GAMING-OC-8GD", 
        price: 1579.99, 
        oldPrice: 2704.71, 
        category: "hardware", 
        badge: "Gamer", 
        rating: 5, 
        reviews: 156, 
        image: "imagem/placa_de_video1.jpg" 
    },
    { id: 9, 
        name: "PC gamer", 
        description: "PC Gamer Pichau Kimaris II, Intel Core Ultra 5 225, GeForce RTX 5050 8GB, 16GB DDR5, SSD M.2 480GB", 
        price: 6509.14, 
        oldPrice: 11092.58, 
        category: "notebooks", 
        badge: "-25%", 
        rating: 5, 
        reviews: 156, 
        image: "imagem/PCs1.jpg" 
    }
];

const users = [
    { login: "paulo", password: "123", nome: "Paulo" },
    { login: "paulo2", password: "1234", nome: "Paulo Ricardo" }
];



// 2. FUNÇÕES DE SESSÃO (LOGIN/LOGOUT)
function handleUserSession() {
    const nomeSalvo = localStorage.getItem('usuarioAtivo');
    const containerIcones = document.querySelector('.header-icons');
    const displayBoasVindas = document.querySelector('.hero-content h2');

    if (nomeSalvo) {
        if (displayBoasVindas) {
            displayBoasVindas.innerHTML = `Bem-vindo de volta, <span>${nomeSalvo}</span>!`;
        }
        
        if (containerIcones && !document.getElementById('btnLogout')) {
            const logoutLink = document.createElement('a');
            logoutLink.href = "#";
            logoutLink.id = "btnLogout";
            logoutLink.innerHTML = "Sair";
            logoutLink.style.cssText = "color: #e74c3c; margin-left: 15px; font-size: 14px; text-decoration: none; font-weight: bold; cursor: pointer; vertical-align: middle;";

            containerIcones.appendChild(logoutLink);

            logoutLink.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('usuarioAtivo');
                window.location.href = "index.php";
            });
        }
    }
}

// 3. FUNÇÕES DO CARRINHO
function loadCart() {
    const savedCart = localStorage.getItem('techstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) cartCountElement.textContent = totalItems;
}

// 4. INICIALIZAÇÃO E EVENTOS
document.addEventListener('DOMContentLoaded', () => {
    handleUserSession();
    loadCart();

    // Lógica do formulário de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const loginVal = document.getElementById('loginInput').value;
            const senhaVal = document.getElementById('senhaInput').value;

            const user = users.find(u => u.login === loginVal && u.password === senhaVal);

            if (user) {
                localStorage.setItem('usuarioAtivo', user.nome);
                window.location.href = "index.php";
            } else {
                alert("Usuário ou senha inválidos!");
            }
        });
    }
});


// Carrinho de compras
let cart = [];

// Carregar carrinho do localStorage
function loadCart() {
    const savedCart = localStorage.getItem('techstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Salvar carrinho no localStorage
function saveCart() {
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
}

// Adicionar produto ao carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }

    saveCart();
    updateCartDisplay();
    showToast(`${product.name} adicionado ao carrinho!`);
}

// Remover produto do carrinho
function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showToast(`${product.name} removido do carrinho!`);
}

// Atualizar quantidade do produto
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartDisplay();
    }
}

// Calcular total do carrinho
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Atualizar contador do carrinho
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Formatar preÃ§o
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',');
}

// Gerar estrelas de avaliaÃ§Ã£o
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Renderizar produtos na pÃ¡gina
function renderProducts(filterCategory = 'all', searchTerm = '') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    let filteredProducts = products;

    // Filtrar por categoria
    if (filterCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === filterCategory);
    }

    // Filtrar por busca
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="text-align: center; padding: 60px;">
                <i class="fas fa-box-open" style="font-size: 64px; color: #ccc; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #999;">Nenhum produto encontrado</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}"
                     onerror="this.src='https://placehold.co/300x300/f0f0f0/666?text=Imagem+nÃ£o+disponÃ­vel'"
                     style="width: 100%; height: auto; border-radius: 5px;">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="price">
                    <span class="current-price">R$ ${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="old-price">R$ ${formatPrice(product.oldPrice)}</span>` : ''}
                </div>
                <div class="rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews} avaliaÃ§Ãµes)</span>
                </div>
                <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

// Atualizar display do carrinho
function updateCartDisplay() {
    updateCartCount();

    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalElement = document.getElementById('cartTotal');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
    } else {
        cartItemsContainer.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        cartItemsContainer.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${product ? product.image : ''}" alt="${item.name}"
                         style="width: 80px; height: 80px; object-fit: cover; border-radius: 5px;"
                         onerror="this.src='https://placehold.co/80x80/f0f0f0/666?text=Erro'">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">R$ ${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-subtotal">
                    <strong>R$ ${formatPrice(item.price * item.quantity)}</strong>
                </div>
            </div>
        `}).join('');

        const total = calculateTotal();
        cartTotalElement.textContent = `R$ ${formatPrice(total)}`;
    }
}

// Mostrar toast de notificaÃ§Ã£o
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.style.display = 'flex';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Abrir modal do carrinho
function openCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Fechar modal do carrinho
function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Finalizar compra
function checkout() {
    if (cart.length === 0) {
        showToast('Seu carrinho estÃ¡ vazio!');
        return;
    }

    const total = calculateTotal();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const confirmMessage = `Compra finalizada com sucesso!\n\nTotal de itens: ${totalItems}\nTotal: R$ ${formatPrice(total)}\n\nObrigado por comprar na TechStore!`;
    alert(confirmMessage);

    cart = [];
    saveCart();
    updateCartDisplay();
    closeCartModal();
    showToast('Compra finalizada com sucesso!');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderProducts();

    // Buscar produtos
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    const performSearch = () => {
        const searchTerm = searchInput.value;
        renderProducts('all', searchTerm);
    };

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Categorias do menu
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            if (searchInput) {
                renderProducts(category, searchInput.value);
            } else {
                renderProducts(category, '');
            }
        });
    });

    // Categorias da grid
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            if (searchInput) {
                renderProducts(category, searchInput.value);
            } else {
                renderProducts(category, '');
            }
        });
    });

    // BotÃ£o "Ver todos"
    const viewAllBtn = document.getElementById('viewAllBtn');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', (e) => {
            e.preventDefault();
            renderProducts('all', '');
            if (searchInput) {
                searchInput.value = '';
            }
        });
    }

    // BotÃ£o do hero
    const heroShopBtn = document.getElementById('heroShopBtn');
    if (heroShopBtn) {
        heroShopBtn.addEventListener('click', () => {
            renderProducts('ofertas', '');
            window.scrollTo({ top: 600, behavior: 'smooth' });
        });
    }

    // Modal do carrinho
    const cartIcon = document.getElementById('cartIcon');
    const closeModal = document.querySelector('.close');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openCartModal();
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeCartModal);
    }

    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', closeCartModal);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('cartModal');
        if (e.target === modal) {
            closeCartModal();
        }
    });

    // Newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            showToast(`Obrigado pelo cadastro, ${email}!`);
            newsletterForm.reset();
        });
    }
});