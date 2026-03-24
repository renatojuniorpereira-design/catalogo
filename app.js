// ========================================
// BAIANO UTILIDADES - CATÁLOGO DIGITAL
// Versão 2.0 - Limpa e Funcional
// ========================================

console.log('🏪 Baiano Utilidades - Carregando...');

// ========================================
// DADOS PADRÃO
// ========================================

var DEFAULT_PRODUCTS = [
    { id: 1, name: 'Caderno Universitário 200 folhas', price: 29.90, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', category: 'papelaria', description: 'Caderno capa dura com 200 folhas pautadas' },
    { id: 2, name: 'Kit Canetas Coloridas 12 unidades', price: 15.90, image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', category: 'papelaria', description: 'Kit com 12 canetas coloridas ponta fina' },
    { id: 3, name: 'Organizador de Mesa', price: 45.00, image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400', category: 'utilidades', description: 'Organizador multiuso em acrílico' },
    { id: 4, name: 'Guarda-Sol Praia Grande', price: 89.90, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', category: 'praia', description: 'Guarda-sol grande com proteção UV' },
    { id: 5, name: 'Cadeira de Praia Dobrável', price: 65.00, image: 'https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=400', category: 'praia', description: 'Cadeira dobrável com 4 posições' },
    { id: 6, name: 'Caixa Organizadora Transparente', price: 35.00, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', category: 'utilidades', description: 'Caixa organizadora 20L' },
    { id: 7, name: 'Lápis de Cor 24 cores', price: 22.50, image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', category: 'papelaria', description: 'Lápis de cor profissional' },
    { id: 8, name: 'Boia Inflável Unicórnio', price: 55.00, image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=400', category: 'praia', description: 'Boia gigante formato unicórnio' },
    { id: 9, name: 'Calculadora Científica', price: 49.90, image: 'https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=400', category: 'papelaria', description: 'Calculadora 240 funções' },
    { id: 10, name: 'Kit Ferramentas 25 peças', price: 79.90, image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400', category: 'utilidades', description: 'Kit completo com 25 peças' },
    { id: 11, name: 'Lanterna Recarregável LED', price: 39.90, image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400', category: 'outros', description: 'Lanterna LED recarregável USB' },
    { id: 12, name: 'Mochila Escolar Resistente', price: 89.90, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', category: 'outros', description: 'Mochila impermeável com compartimentos' }
];

var DEFAULT_CATEGORIES = [
    { id: 1, name: 'Papelaria', slug: 'papelaria', icon: 'fa-pencil' },
    { id: 2, name: 'Utilidades', slug: 'utilidades', icon: 'fa-toolbox' },
    { id: 3, name: 'Praia', slug: 'praia', icon: 'fa-umbrella-beach' },
    { id: 4, name: 'Outros', slug: 'outros', icon: 'fa-box' }
];

// ========================================
// ESTADO DA APLICAÇÃO
// ========================================

var state = {
    products: [],
    categories: [],
    cart: [],
    currentCategory: 'todos',
    searchTerm: ''
};

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCategories();
    loadCart();
    
    renderCategories();
    renderProducts();
    updateCartUI();
    setupEventListeners();
    
    console.log('✅ Catálogo carregado! Produtos:', state.products.length);
});

// ========================================
// CARREGAR DADOS
// ========================================

function loadProducts() {
    try {
        var saved = localStorage.getItem('catalogo_products');
        if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed && parsed.length > 0) {
                state.products = parsed;
                return;
            }
        }
    } catch (e) {
        console.warn('Erro ao carregar produtos:', e);
    }
    state.products = DEFAULT_PRODUCTS.slice();
}

function loadCategories() {
    try {
        var saved = localStorage.getItem('catalogo_categories');
        if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed && parsed.length > 0) {
                state.categories = parsed;
                return;
            }
        }
    } catch (e) {
        console.warn('Erro ao carregar categorias:', e);
    }
    state.categories = DEFAULT_CATEGORIES.slice();
}

function loadCart() {
    try {
        var saved = localStorage.getItem('catalogo_cart');
        if (saved) {
            state.cart = JSON.parse(saved);
        }
    } catch (e) {
        state.cart = [];
    }
}

function saveCart() {
    localStorage.setItem('catalogo_cart', JSON.stringify(state.cart));
}

// ========================================
// RENDERIZAR CATEGORIAS
// ========================================

function renderCategories() {
    var container = document.getElementById('categories');
    if (!container) return;
    
    var html = '<button onclick="filterCategory(\'todos\')" class="cat-btn flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all bg-brand-600 text-white" data-cat="todos">Todos</button>';
    
    state.categories.forEach(function(cat) {
        html += '<button onclick="filterCategory(\'' + cat.slug + '\')" class="cat-btn flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all bg-brand-200 text-brand-800 hover:bg-brand-300" data-cat="' + cat.slug + '"><i class="fas ' + cat.icon + ' mr-1"></i>' + cat.name + '</button>';
    });
    
    container.innerHTML = html;
}

// ========================================
// RENDERIZAR PRODUTOS
// ========================================

function renderProducts() {
    var container = document.getElementById('products');
    var empty = document.getElementById('empty');
    
    if (!container) return;
    
    // Filtrar produtos
    var filtered = state.products.filter(function(p) {
        var matchCat = state.currentCategory === 'todos' || p.category === state.currentCategory;
        var matchSearch = p.name.toLowerCase().indexOf(state.searchTerm.toLowerCase()) !== -1;
        return matchCat && matchSearch;
    });
    
    if (filtered.length === 0) {
        container.innerHTML = '';
        if (empty) empty.classList.remove('hidden');
        return;
    }
    
    if (empty) empty.classList.add('hidden');
    
    var html = '';
    filtered.forEach(function(p) {
        html += '<div class="product-card bg-white rounded-2xl shadow-md overflow-hidden">';
        html += '<div class="aspect-square overflow-hidden bg-gray-100 relative">';
        html += '<img src="' + p.image + '" alt="' + p.name + '" class="w-full h-full object-cover" onerror="this.src=\'https://via.placeholder.com/300x300?text=Sem+Imagem\'">';
        html += '<span class="absolute top-2 left-2 bg-brand-500 text-white text-xs px-2 py-1 rounded-full">' + capitalize(p.category) + '</span>';
        html += '</div>';
        html += '<div class="p-3">';
        html += '<h3 class="font-semibold text-gray-800 text-sm mb-1 line-clamp-2">' + p.name + '</h3>';
        if (p.description) {
            html += '<p class="text-gray-500 text-xs mb-2 line-clamp-2">' + p.description + '</p>';
        }
        html += '<div class="flex items-center justify-between">';
        html += '<span class="text-brand-600 font-bold text-lg">' + formatCurrency(p.price) + '</span>';
        html += '<div class="flex gap-1">';
        html += '<button onclick="shareProduct(' + p.id + ')" class="bg-green-500 hover:bg-green-600 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90" title="Compartilhar"><i class="fab fa-whatsapp"></i></button>';
        html += '<button onclick="addToCart(' + p.id + ')" class="bg-brand-500 hover:bg-brand-600 text-white w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90"><i class="fas fa-plus"></i></button>';
        html += '</div>';
        html += '</div></div></div>';
    });
    
    container.innerHTML = html;
}

// ========================================
// FILTROS E BUSCA
// ========================================

function filterCategory(slug) {
    state.currentCategory = slug;
    
    // Atualizar botões
    document.querySelectorAll('.cat-btn').forEach(function(btn) {
        if (btn.dataset.cat === slug) {
            btn.classList.remove('bg-brand-200', 'text-brand-800');
            btn.classList.add('bg-brand-600', 'text-white');
        } else {
            btn.classList.remove('bg-brand-600', 'text-white');
            btn.classList.add('bg-brand-200', 'text-brand-800');
        }
    });
    
    renderProducts();
}

function quickSearch(term) {
    var input = document.getElementById('search-input');
    if (input) input.value = term;
    state.searchTerm = term;
    renderProducts();
    
    var products = document.getElementById('products');
    if (products) products.scrollIntoView({ behavior: 'smooth' });
}

function setupEventListeners() {
    var input = document.getElementById('search-input');
    var timeout;
    
    if (input) {
        input.addEventListener('input', function() {
            clearTimeout(timeout);
            var value = this.value;
            timeout = setTimeout(function() {
                state.searchTerm = value;
                renderProducts();
            }, 300);
        });
    }
    
    // ESC para fechar carrinho
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeCart();
    });
}

// ========================================
// CARRINHO
// ========================================

function addToCart(id) {
    var product = state.products.find(function(p) { return p.id === id; });
    if (!product) return;
    
    var existing = state.cart.find(function(item) { return item.id === id; });
    
    if (existing) {
        existing.quantity++;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showToast(product.name + ' adicionado!');
    
    if ('vibrate' in navigator) navigator.vibrate(50);
}

function removeFromCart(id) {
    state.cart = state.cart.filter(function(item) { return item.id !== id; });
    saveCart();
    updateCartUI();
    renderCartItems();
}

function updateQuantity(id, delta) {
    var item = state.cart.find(function(item) { return item.id === id; });
    if (!item) return;
    
    item.quantity += delta;
    
    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }
    
    saveCart();
    updateCartUI();
    renderCartItems();
}

function getCartTotal() {
    return state.cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
}

function getCartCount() {
    return state.cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);
}

function updateCartUI() {
    var count = getCartCount();
    var total = getCartTotal();
    
    // Badge no header
    var countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = count;
        countEl.classList.toggle('hidden', count === 0);
    }
    
    // Total no modal
    var totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = formatCurrency(total);
    
    // Botão flutuante
    var floatBtn = document.getElementById('cart-float');
    var floatTotal = document.getElementById('cart-float-total');
    
    if (floatBtn) floatBtn.classList.toggle('hidden', count === 0);
    if (floatTotal) floatTotal.textContent = formatCurrency(total);
}

function renderCartItems() {
    var container = document.getElementById('cart-items');
    if (!container) return;
    
    if (state.cart.length === 0) {
        container.innerHTML = '<div class="text-center py-12 text-gray-400"><i class="fas fa-shopping-cart text-5xl mb-4"></i><p class="text-lg">Seu carrinho está vazio</p><p class="text-sm mt-2">Adicione produtos para continuar</p></div>';
        return;
    }
    
    var html = '';
    state.cart.forEach(function(item) {
        html += '<div class="flex gap-3 mb-4 p-3 bg-gray-50 rounded-xl">';
        html += '<img src="' + item.image + '" class="w-20 h-20 rounded-lg object-cover" onerror="this.src=\'https://via.placeholder.com/100?text=Img\'">';
        html += '<div class="flex-1">';
        html += '<h4 class="font-semibold text-gray-800 text-sm line-clamp-1">' + item.name + '</h4>';
        html += '<p class="text-brand-600 font-bold">' + formatCurrency(item.price) + '</p>';
        html += '<div class="flex items-center gap-2 mt-2">';
        html += '<button onclick="updateQuantity(' + item.id + ', -1)" class="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition"><i class="fas fa-minus text-xs"></i></button>';
        html += '<span class="font-semibold w-6 text-center">' + item.quantity + '</span>';
        html += '<button onclick="updateQuantity(' + item.id + ', 1)" class="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition"><i class="fas fa-plus text-xs"></i></button>';
        html += '<button onclick="removeFromCart(' + item.id + ')" class="ml-auto text-red-500 hover:text-red-600"><i class="fas fa-trash"></i></button>';
        html += '</div></div></div>';
    });
    
    container.innerHTML = html;
}

function openCart() {
    renderCartItems();
    document.getElementById('cart-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cart-modal').classList.add('hidden');
    document.body.style.overflow = '';
}

// ========================================
// WHATSAPP
// ========================================

function finalizarPedido() {
    if (state.cart.length === 0) {
        showToast('Adicione produtos ao carrinho!');
        return;
    }
    
    var msg = '*NOVO PEDIDO - ' + CONFIG.storeName + '*\n\n';
    msg += '*Itens do Pedido:*\n';
    msg += '--------------------------\n\n';
    
    state.cart.forEach(function(item, i) {
        var subtotal = item.price * item.quantity;
        msg += (i + 1) + '. *' + item.name + '*\n';
        msg += '   ' + item.quantity + 'x ' + formatCurrency(item.price) + ' = ' + formatCurrency(subtotal) + '\n\n';
    });
    
    msg += '--------------------------\n';
    msg += '*TOTAL: ' + formatCurrency(getCartTotal()) + '*\n\n';
    msg += 'Aguardo confirmacao!';
    
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
    
    showToast('Redirecionando para WhatsApp...');
}

// Compartilhar produto individual via WhatsApp
function shareProduct(id) {
    var product = state.products.find(function(p) { return p.id === id; });
    if (!product) return;
    
    var msg = '*' + CONFIG.storeName + '*\n\n';
    msg += '*' + product.name + '*\n';
    if (product.description) {
        msg += product.description + '\n';
    }
    msg += '*Preco: ' + formatCurrency(product.price) + '*\n\n';
    msg += 'Confira nosso catalogo completo!\n';
    msg += window.location.href;
    
    var url = 'https://wa.me/?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
    
    showToast('Compartilhando produto...');
}

// Compartilhar o catalogo
function shareCatalog() {
    var msg = '*' + CONFIG.storeName + '*\n\n';
    msg += 'Confira nosso catalogo digital!\n';
    msg += 'Faca seu pedido direto pelo WhatsApp!\n\n';
    msg += window.location.href;
    
    // Tentar usar a API nativa de compartilhamento primeiro
    if (navigator.share) {
        navigator.share({
            title: CONFIG.storeName,
            text: 'Confira nosso catálogo digital!',
            url: window.location.href
        }).catch(function() {
            // Se falhar, usar WhatsApp
            shareViaWhatsApp(msg);
        });
    } else {
        shareViaWhatsApp(msg);
    }
}

function shareViaWhatsApp(msg) {
    var url = 'https://wa.me/?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
    showToast('Compartilhando catálogo...');
}

// Contato direto via WhatsApp
function contactWhatsApp() {
    var msg = 'Ola! Vi o catalogo da *' + CONFIG.storeName + '* e gostaria de mais informacoes.';
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
}

// ========================================
// UTILITÁRIOS
// ========================================

function formatCurrency(value) {
    return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showToast(message) {
    var toast = document.getElementById('toast');
    var msg = document.getElementById('toast-message');
    
    if (!toast || !msg) return;
    
    msg.textContent = message;
    toast.classList.add('toast-show');
    
    setTimeout(function() {
        toast.classList.remove('toast-show');
    }, 2500);
}

// Exportar funções globais
window.filterCategory = filterCategory;
window.quickSearch = quickSearch;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.openCart = openCart;
window.closeCart = closeCart;
window.finalizarPedido = finalizarPedido;
window.shareProduct = shareProduct;
window.shareCatalog = shareCatalog;
window.contactWhatsApp = contactWhatsApp;
