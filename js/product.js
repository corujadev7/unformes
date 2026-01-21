// Product Page JavaScript - Shopify Version

// State
let productData = null;
let selectedVariant = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const mainProductImage = document.getElementById('mainProductImage');
const productTitle = document.getElementById('productTitle');
const thumbnailsContainer = document.getElementById('thumbnailsContainer');
const sizeSelectorsContainer = document.getElementById('sizeSelectorsContainer');
const totalPriceElement = document.getElementById('totalPrice');
const addToCartBtn = document.getElementById('addToCartBtn');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const breadcrumbCategory = document.getElementById('breadcrumbCategory');
const breadcrumbProduct = document.getElementById('breadcrumbProduct');

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Página de produto carregando...');
    await loadProductData();
    updateCartCount();
    initEventListeners();
});

// Load product data from URL parameter - Shopify version
async function loadProductData() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
   

    if (!productId) {
        alert('Nenhum ID de produto encontrado na URL');
        window.location.href = 'index.html';
        return;
    }

    try {
        // Load all products data
        console.log('Carregando dados do JSON...');
        const response = await fetch('./data/01.json');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('JSON carregado com sucesso, total de produtos:', data.products ? data.products.length : 0);

        // Find the product by ID - convertendo para string para comparação
        const product = data.products.find(p => p.id.toString() === productId.toString());

        console.log('Produto encontrado:', product);

        if (product) {
            productData = product;
            selectedVariant = product.variants && product.variants[0] ? product.variants[0] : null;
            renderProduct();
        } else {
            console.error(`Produto com ID ${productId} não encontrado`);
            // If product not found, redirect to home
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Erro ao carregar produto:', error);
        // Redirect to home if there's an error
        window.location.href = 'index.html';
    }
}

// Render product details - Shopify version
function renderProduct() {
    if (!productData) return;

    console.log('Renderizando produto:', productData.title);

    // Set page title
    document.title = `${productData.title} - Focus Uniformes`;

    // Set breadcrumb
    breadcrumbProduct.textContent = productData.title;
    breadcrumbCategory.textContent = productData.product_type || 'Produtos';

    // Set product title
    productTitle.textContent = productData.title;

    // Set main image (first image or placeholder)
    const firstImage = productData.images && productData.images[0] ? productData.images[0].src : 'https://via.placeholder.com/800x800';
    mainProductImage.src = firstImage;
    mainProductImage.alt = productData.title;

    // Render thumbnails if multiple images exist
    if (productData.images && productData.images.length > 0) {
        thumbnailsContainer.innerHTML = productData.images.map((image, index) => `
            <button class="thumbnail ${index === 0 ? 'active' : ''} w-20 h-20 md:w-24 md:h-24 flex-shrink-0 border-2 border-transparent rounded-lg overflow-hidden" data-image-index="${index}">
                <img src="${image.src}" alt="Miniatura ${index + 1}" class="w-full h-full object-cover">
            </button>
        `).join('');

        // Add thumbnail click listeners
        document.querySelectorAll('.thumbnail').forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                const index = parseInt(thumbnail.dataset.imageIndex);
                mainProductImage.src = productData.images[index].src;

                // Update active thumbnail
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumbnail.classList.add('active');
            });
        });
    } else {
        thumbnailsContainer.innerHTML = `
            <button class="thumbnail active w-20 h-20 md:w-24 md:h-24 flex-shrink-0 border-2 border-focus-purple rounded-lg overflow-hidden">
                <img src="${firstImage}" alt="Miniatura" class="w-full h-full object-cover">
            </button>
        `;
    }

    // Render variants (sizes/options) if available
    if (productData.options && productData.options.length > 0) {
        sizeSelectorsContainer.innerHTML = productData.options.map(option => `
            <div class="mb-4">
                <h3 class="font-medium text-gray-900 mb-2">${option.name}:</h3>
                <div class="flex flex-wrap gap-2">
                    ${option.values.map(value => `
                        <button class="size-btn border border-gray-300 rounded-lg px-4 py-2 hover:border-focus-purple hover:text-focus-purple transition-colors"
                                data-option-name="${option.name}"
                                data-option-value="${value}">
                            ${value}
                        </button>
                    `).join('')}
                </div>
            </div>
        `).join('');

        // Add variant selection listeners
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const optionName = btn.dataset.optionName;
                const optionValue = btn.dataset.optionValue;

                // Update selected buttons
                document.querySelectorAll(`[data-option-name="${optionName}"]`).forEach(b => {
                    b.classList.remove('selected', 'bg-focus-purple', 'text-white');
                });
                btn.classList.add('selected', 'bg-focus-purple', 'text-white');

                // Find matching variant
                updateSelectedVariant();
            });
        });

        // Select first variant by default
        if (productData.options[0] && productData.options[0].values[0]) {
            const firstBtn = document.querySelector(`[data-option-value="${productData.options[0].values[0]}"]`);
            if (firstBtn) {
                firstBtn.click();
            }
        }
    } else {
        sizeSelectorsContainer.innerHTML = `
            <div class="mb-4">
                <div class="flex flex-wrap gap-2">
                    <button class="size-btn border border-gray-300 rounded-lg px-4 py-2 hover:border-focus-purple hover:text-focus-purple transition-colors selected bg-focus-purple text-white">
                        Único
                    </button>
                </div>
            </div>
        `;
    }

    // Set price
    if (selectedVariant) {
        const price = parseFloat(selectedVariant.price);
        totalPriceElement.textContent = `- R$ ${price.toFixed(2).replace('.', ',')}`;

        // If there's compare price, show discount
        if (selectedVariant.compare_at_price) {
            const comparePrice = parseFloat(selectedVariant.compare_at_price);
            const discount = Math.round((1 - price / comparePrice) * 100);

            // Add discount badge
            const discountHTML = `
                <div class="flex items-center gap-4 mb-6">
                    <div>
                        <span class="text-3xl font-bold text-gray-900">R$ ${price.toFixed(2).replace('.', ',')}</span>
                        <span class="text-lg text-gray-400 line-through ml-2">R$ ${comparePrice.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <span class="bg-red-100 text-red-800 font-bold px-3 py-1 rounded-full">
                        ${discount}% OFF
                    </span>
                </div>
            `;

            sizeSelectorsContainer.insertAdjacentHTML('beforebegin', discountHTML);
        }
    }

    // Update add to cart button state
    updateAddToCartButton();

    // Render product description if available
    if (productData.body_html) {
        const descriptionHTML = `
            <div class="mt-12 pt-8 border-t">
                <h3 class="text-xl font-bold text-gray-900 mb-4">Descrição</h3>
                <div class="prose max-w-none">
                    ${productData.body_html}
                </div>
            </div>
        `;

        // Add after the main content
        const mainContent = document.querySelector('.grid');
        if (mainContent) {
            mainContent.insertAdjacentHTML('afterend', descriptionHTML);
        }
    }
    // Adicionar zoom na imagem principal
    mainProductImage.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) { // Apenas em desktop
            const { left, top, width, height } = mainProductImage.getBoundingClientRect();
            const x = ((e.clientX - left) / width) * 100;
            const y = ((e.clientY - top) / height) * 100;
            mainProductImage.style.transformOrigin = `${x}% ${y}%`;
            mainProductImage.style.transform = 'scale(1.5)';
        }
    });

    mainProductImage.addEventListener('mouseleave', () => {
        mainProductImage.style.transform = 'scale(1)';
    });
}

// Update selected variant based on selected options
function updateSelectedVariant() {
    if (!productData || !productData.variants) return;

    // Get selected options
    const selectedOptions = {};
    document.querySelectorAll('.size-btn.selected').forEach(btn => {
        selectedOptions[btn.dataset.optionName] = btn.dataset.optionValue;
    });

    // Find matching variant
    selectedVariant = productData.variants.find(variant => {
        return productData.options.every((option, index) => {
            return variant[`option${index + 1}`] === selectedOptions[option.name];
        });
    });

    // Update price if variant found
    if (selectedVariant) {
        const price = parseFloat(selectedVariant.price);
        totalPriceElement.textContent = `- R$ ${price.toFixed(2).replace('.', ',')}`;

        // Update add to cart button state
        updateAddToCartButton();
    }
}

// Update add to cart button state
function updateAddToCartButton() {
    if (!selectedVariant) return;

    if (!selectedVariant.available) {
        addToCartBtn.disabled = true;
        addToCartBtn.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>Produto Indisponível</span>
        `;
        addToCartBtn.classList.remove('bg-focus-purple', 'hover:bg-focus-purple-dark');
        addToCartBtn.classList.add('bg-gray-400', 'cursor-not-allowed');
    } else {
        addToCartBtn.disabled = false;
        const price = selectedVariant.price ? parseFloat(selectedVariant.price).toFixed(2).replace('.', ',') : '0,00';
        addToCartBtn.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span>Adicionar ao Carrinho</span>
            <span class="ml-2">- R$ ${price}</span>
        `;
        addToCartBtn.classList.remove('bg-gray-400', 'cursor-not-allowed');
        addToCartBtn.classList.add('bg-focus-purple', 'hover:bg-focus-purple-dark');
    }
}

// Initialize event listeners
function initEventListeners() {
    console.log('Inicializando event listeners...');

    // Add to cart button
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCart);
    }

    // Cart functionality
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.remove('hidden');
            renderCartItems();
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('hidden');
        });
    }

    const cartOverlay = document.getElementById('cartOverlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.add('hidden');
        });
    }
}

// Add product to cart - Shopify version
function addToCart() {
    if (!productData || !selectedVariant) {
        console.error('Produto ou variante não encontrada');
        return;
    }

    console.log('Adicionando ao carrinho:', productData.title);

    const cartItem = {
        id: selectedVariant.id,
        productId: productData.id,
        title: productData.title,
        handle: productData.handle,
        price: parseFloat(selectedVariant.price),
        image: productData.images && productData.images[0] ? productData.images[0].src : '',
        variantTitle: selectedVariant.title,
        available: selectedVariant.available,
        quantity: 1
    };

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id === cartItem.id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push(cartItem);
    }

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update UI
    updateCartCount();
    renderCartItems();

    // Show confirmation
    showNotification('Produto adicionado ao carrinho!');

    // Open cart sidebar
    if (cartSidebar) {
        cartSidebar.classList.remove('hidden');
    }
}

// Render cart items - updated for Shopify
function renderCartItems() {
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Seu carrinho esta vazio</p>';
        if (cartTotal) cartTotal.textContent = 'R$ 0,00';
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="flex gap-4 py-4 border-b">
                <img src="${item.image}" alt="${item.title}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h3 class="font-medium text-gray-900">${item.title}</h3>
                    ${item.variantTitle !== 'Default Title' ? `
                        <p class="text-sm text-gray-500">${item.variantTitle}</p>
                    ` : ''}
                    <div class="flex items-center justify-between mt-2">
                        <div class="flex items-center gap-2">
                            <button class="quantity-btn w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100" data-id="${item.id}" data-action="decrease">-</button>
                            <span class="w-8 text-center">${item.quantity}</span>
                            <button class="quantity-btn w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100" data-id="${item.id}" data-action="increase">+</button>
                        </div>
                        <div class="text-right">
                            <p class="font-medium">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                            <p class="text-sm font-bold">R$ ${itemTotal.toFixed(2).replace('.', ',')}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const action = e.target.dataset.action;

            updateCartQuantity(id, action);
        });
    });

    if (cartTotal) {
        cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

// Update cart quantity
function updateCartQuantity(id, action) {
    const itemIndex = cart.findIndex(item => item.id == id);

    if (itemIndex === -1) return;

    if (action === 'increase') {
        cart[itemIndex].quantity += 1;
    } else if (action === 'decrease') {
        cart[itemIndex].quantity -= 1;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

// Update cart count in header
function updateCartCount() {
    if (!cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 10);

    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Debug: log when script loads
console.log('product.js carregado');