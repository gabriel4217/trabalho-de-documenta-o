<?php
session_start();
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechStore - Loja de Tecnologia</title>
    <link rel="stylesheet" href="indexEstilo.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body>
                <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <!-- logo -->
                <div class="logo">
                    <h1>Shop<span>EX</span></h1>
                </div>
                <!-- searchbar -->
                <div class="search-bar">
                    <input type="text" id="searchInput" placeholder="Buscar produtos...">
                    <button id="searchBtn"><i class="fas fa-search"></i></button>
                </div>
                
                <div class="header-icons">
    <div class="user-action">
        <i class="far fa-user-circle"></i>
        <a href="login.php" class="criar-conta-link">criar conta</a>  
    </div> 
   
                        <!-- carrinho -->
    <div class="cart-container-wrapper" id="cartIcon">
        <div class="cart-button-green">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-label">Carrinho</span>
            <span class="cart-count-badge" id="cartCount">0</span>
        </div>
    </div>

    
</div>
            </div> 
                        <!-- categorias -->
            <nav class="nav-menu">
                <ul>
                    <li><a href="#" data-category="all">Início</a></li>
                    <li><a href="#" data-category="periferico">perifericos</a></li>
                    <li><a href="#" data-category="hardware">hardware</a></li>
                    <li><a href="#" data-category="notebooks">PCs</a></li>
                    <li><a href="#" data-category="acessorios">Acessórios</a></li>
                </ul>
            </nav>
        
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <h2>Bem vindo ao <span>ShopEX</span></h2>
                
            </div>
        </div>
    </section>

    <!-- Products Section -->
    <main class="container">
        <div class="section-header">
            <h2>Mais Populares</h2>
            <a href="#" class="view-all" id="viewAllBtn">Ver todos <i class="fas fa-arrow-right"></i></a>
        </div>

        <div class="products-grid" id="productsGrid">
            <!-- Produtos serão inseridos via JavaScript -->
        </div>

        <!-- Categorias Section -->
        <div class="section-header">
            <h2>Categorias Populares</h2>
        </div>

        <div class="categories-grid">
            <div class="category-card" data-category="periferico">
                <i class="fas fa-mobile-alt "></i>
                <img src="imagem/image (2).png" alt="" >
                <h3>perifericos</h3>
                <p>+50 modelos</p>
            </div>
            <div class="category-card" data-category="acessorio">
                <i class="fas fa-laptop"></i>
                <img src="imagem/acessórios1.jpg" alt="" >
                <h3>acessório</h3>
                <p>+30 modelos</p>
            </div>
            <div class="category-card" data-category="hardware">
                <i class="fas fa-headphones"></i>
                <img src="imagem/image (3).png" alt="" >
                <h3>hardware</h3>
                <p>+100 itens</p>
            </div>
            <div class="category-card" data-category="notebooks">
                <i class="fas fa-tablet-alt"></i>
                <img src="imagem/unnamed.jpg" alt="" >
                <h3>Pc</h3>
                <p>+20 modelos</p>
            </div>
        </div>
    </main>


    

    <!-- Modal do Carrinho -->
    <div id="cartModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-shopping-cart"></i> Meu Carrinho</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <div id="cartItems">
                    <!-- Itens do carrinho serão inseridos aqui -->
                </div>
                <div id="cartEmpty" class="cart-empty">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Seu carrinho está vazio</p>
                    <button class="btn-primary" id="continueShoppingBtn">Continuar Comprando</button>
                </div>
            </div>
            <div class="modal-footer" id="cartFooter" style="display: none;">
                <div class="cart-summary">
                    <div class="cart-total">
                        <span>Total:</span>
                        <span id="cartTotal">R$ 0,00</span>
                    </div>
                    <button class="btn-checkout" id="checkoutBtn">Finalizar Compra</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Toast de notificação -->
    <div id="toast" class="toast">
        <i class="fas fa-check-circle"></i>
        <span id="toastMessage">Produto adicionado ao carrinho!</span>
    </div>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-section">
                    <h4>Sobre a TechStore</h4>
                    <p>Loja de tecnologia com os melhores produtos e preços do mercado.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>

                <div class="footer-section">
                    <h4>Institucional</h4>
                    <ul>
                        <li><a href="#">Sobre Nós</a></li>
                        <li><a href="#">Trabalhe Conosco</a></li>
                        <li><a href="#">Política de Privacidade</a></li>
                        <li><a href="#">Termos de Uso</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h4>Atendimento</h4>
                    <ul>
                        <li><a href="#">Central de Ajuda</a></li>
                        <li><a href="#">Fale Conosco</a></li>
                        <li><a href="#">Trocas e Devoluções</a></li>
                        <li><a href="#">Formas de Pagamento</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h4>Formas de Pagamento</h4>
                    <div class="payment-methods">
                        <i class="fab fa-cc-visa"></i>
                        <i class="fab fa-cc-mastercard"></i>
                        <i class="fab fa-cc-amex"></i>
                        <i class="fab fa-cc-paypal"></i>
                        <i class="fas fa-barcode"></i>
                        <i class="fas fa-money-bill-wave"></i>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2024 TechStore - Todos os direitos reservados.</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
