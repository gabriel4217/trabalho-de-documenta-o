<?php
session_start();
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - ShopEX</title>
    <link rel="stylesheet" href="indexEstilo.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body> 
    <header class="header">
        <div class="container">
            <div class="header-content">
                <!-- logo -->
                <div class="logo">
                    <h1>Shop<span>EX</span></h1>
                </div>
                <!-- barra de pesquisa -->
                <div class="search-bar">
                    <input type="text" id="searchInput" placeholder="Buscar produtos...">
                    <button id="searchBtn"><i class="fas fa-search"></i></button>
                </div>
                <!-- icones -->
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

    <main id="login-section" style="padding: 60px 20px; min-height: 70vh; display: flex; justify-content: center; align-items: center;">
        <div class="login-card" style="background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); width: 100%; max-width: 400px; border: 1px solid #eee;">
            <h2 style="margin-bottom: 25px; text-align: center; color: #333;">Acesse sua Conta</h2>
            
            <form id="loginForm">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">Login</label>
                    <input type="text" id="loginInput" placeholder="Digite seu usuário" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box;">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: bold;">Senha</label>
                    <input type="password" id="senhaInput" placeholder="Digite sua senha" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box;">
                </div>

                <button type="submit" style="width: 100%; padding: 14px; background: #2ecc71; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: bold; transition: 0.3s;">
                    Entrar na Loja
                </button>
                
                <p style="text-align: center; margin-top: 15px; font-size: 14px; color: #666;">
                    Não tem conta? <a href="#" style="color: #3498db; text-decoration: none;">Cadastre-se</a>
                </p>
            </form>
        </div>
    </main>
    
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