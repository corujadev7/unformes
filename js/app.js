// Focus Uniformes - Main JavaScript File

// State
let currentBannerIndex = 0;
let bannerInterval;
let data = null;

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const bannerContainer = document.getElementById('bannerContainer');
const bannerDots = document.getElementById('bannerDots');
const bannerPrev = document.getElementById('bannerPrev');
const bannerNext = document.getElementById('bannerNext');
const featuresBar = document.getElementById('featuresBar');
const combosContainer = document.getElementById('combosContainer');
const productsContainer = document.getElementById('productsContainer');
const servicesContainer = document.getElementById('servicesContainer');
const suggestionsContainer = document.getElementById('suggestionsContainer');
const faqContainer = document.getElementById('faqContainer');

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  console.log('DOM carregado, iniciando...');
  await loadData();
  initMobileMenu();
  renderBanners();
  renderFeatures();
  renderCombos();
  renderProducts();
  renderServices();
  renderSuggestions();
  renderFAQ();
  initCarousels();
  startBannerAutoplay();
  console.log('Aplicação inicializada com sucesso!');
});

// Load JSON Data
async function loadData() {
  try {
    console.log('Carregando dados do JSON...');
    const response = await fetch('./data/01.json');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    data = await response.json();
    console.log('Dados carregados com sucesso!');
    console.log(`Total de produtos: ${data.products ? data.products.length : 0}`);
    
  } catch (error) {
    console.error('Error loading data:', error);
    data = getFallbackData();
    console.log('Usando dados de fallback');
  }
}

// Fallback data
function getFallbackData() {
  return {
    banners: [
      { 
        id: 1, 
        title: "LANCAMENTO", 
        subtitle: "MOCHILAS 25/26", 
        buttonText: "CONFIRA", 
        buttonLink: "#",
        bgGradient: "from-violet-600 via-purple-600 to-violet-700" 
      }
    ],
    features: [
      { 
        id: 1, 
        title: "Troca Facilitada em ate 30 dias", 
        linkText: "SAIBA MAIS!",
        link: "#"
      }
    ],
    combos: [],
    products: [],
    services: [],
    suggestions: [],
    faq: []
  };
}

// Mobile Menu Toggle
function initMobileMenu() {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Render Banners
// Render Banners
function renderBanners() {
  console.log('Renderizando banners...');
  
  // Banners reais do seu Shopify
  const shopifyBanners = [
    {
      id: 1,
      title: "",
      subtitle: "",
      buttonText: "",
      buttonLink: "#uniformes",
      desktopImage: "https://focusuniformesp.com.br/cdn/shop/files/Banner_Uniforme_Desktop.webp?v=1768925365&width=3000",
      mobileImage: "https://focusuniformesp.com.br/cdn/shop/files/Banner_Uniforme_Mobile.webp?v=1768925365&width=750",
      bgColor: "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700"
    },
    {
      id: 2,
      title: "",
      subtitle: "",
      buttonText: "",
      buttonLink: "#mochilas",
      desktopImage: "https://focusuniformesp.com.br/cdn/shop/files/Banner_Mochilas_Desktop.jpg?v=1768925365&width=3000",
      mobileImage: "https://focusuniformesp.com.br/cdn/shop/files/Banner_Mochilas_Mobile.jpg?v=1768925365&width=750",
      bgColor: "bg-gradient-to-r from-violet-600 via-purple-600 to-violet-700"
    }
  ];

  // Se você tiver banners no JSON, use-os, senão use os do Shopify
  const bannersToUse = data.banners && data.banners.length > 0 ? data.banners : shopifyBanners;
  
  console.log(`Renderizando ${bannersToUse.length} banners`);
  
  bannerContainer.innerHTML = bannersToUse.map((banner, index) => {
    // Verificar se o banner tem propriedades de imagem ou se usa o formato antigo
    const hasImages = banner.desktopImage || banner.mobileImage;
    
    if (hasImages) {
      // Banner com imagens para desktop e mobile
      return `
        <div class="banner-slide absolute inset-0 transition-opacity duration-500 ${index === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}" data-index="${index}">
          <!-- Imagem para Desktop -->
          <div class="hidden md:block w-full h-full">
            <img src="${banner.desktopImage}" 
                 alt="${banner.title} - ${banner.subtitle}"
                 class="w-full h-full object-cover"
                 loading="lazy">
            <div class="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center">
              <div class="text-white px-8 md:px-12 lg:px-16 max-w-2xl">
                ${banner.title ? `<p class="text-lg md:text-xl font-medium mb-2 opacity-90">${banner.title}</p>` : ''}
                ${banner.subtitle ? `<h2 class="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight">${banner.subtitle}</h2>` : ''}
                ${banner.buttonText ? `
                  <a href="${banner.buttonLink || '#produtos'}" 
                     class="inline-block mt-4 px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white font-semibold transition-all hover:scale-105 border border-white/30">
                    ${banner.buttonText}
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
          
          <!-- Imagem para Mobile -->
          <div class="block md:hidden w-full h-full">
            <img src="${banner.mobileImage}" 
                 alt="${banner.title} - ${banner.subtitle}"
                 class="w-full h-full object-cover"
                 loading="lazy">
            <div class="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent flex items-end pb-8">
              <div class="text-white px-6 text-center w-full">
                ${banner.title ? `<p class="text-base font-medium mb-1 opacity-90">${banner.title}</p>` : ''}
                ${banner.subtitle ? `<h2 class="text-2xl font-extrabold mb-3">${banner.subtitle}</h2>` : ''}
                ${banner.buttonText ? `
                  <a href="${banner.buttonLink || '#produtos'}" 
                     class="inline-block mt-2 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold text-sm">
                    ${banner.buttonText}
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      // Banner antigo com gradiente (fallback)
      return `
        <div class="banner-slide absolute inset-0 transition-opacity duration-500 ${index === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}" data-index="${index}">
          <div class="w-full h-full ${banner.bgGradient || 'bg-gradient-to-r from-violet-600 via-purple-600 to-violet-700'} flex items-center justify-center min-h-[300px] md:min-h-[400px] lg:min-h-[450px]">
            <div class="text-center text-white px-4">
              ${banner.title ? `<p class="text-lg md:text-xl font-medium mb-2 opacity-90">${banner.title}</p>` : ''}
              ${banner.subtitle ? `<h2 class="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight">${banner.subtitle}</h2>` : ''}
              ${banner.buttonText ? `
                <a href="${banner.buttonLink || '#produtos'}" class="inline-block mt-4 px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white font-semibold transition-all hover:scale-105 border border-white/30">
                  ${banner.buttonText}
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }
  }).join('');
  
  // Render dots
  bannerDots.innerHTML = bannersToUse.map((_, index) => `
    <button class="banner-dot w-3 h-3 rounded-full transition-all ${index === 0 ? 'bg-white' : 'bg-white/50'}" data-index="${index}"></button>
  `).join('');
  
  initBannerNavigation();
}
function initBannerNavigation() {
  // Add dot click listeners
  document.querySelectorAll('.banner-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      goToBanner(parseInt(dot.dataset.index));
    });
  });
  
  // Add arrow listeners
  bannerPrev.addEventListener('click', () => {
    goToBanner(currentBannerIndex - 1);
  });
  
  bannerNext.addEventListener('click', () => {
    goToBanner(currentBannerIndex + 1);
  });
}

function goToBanner(index) {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.banner-dot');
  
  if (slides.length === 0) return;
  
  // Handle wrap around
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  
  // Update slides
  slides.forEach((slide, i) => {
    if (i === index) {
      slide.classList.remove('opacity-0', 'pointer-events-none');
      slide.classList.add('opacity-100');
    } else {
      slide.classList.add('opacity-0', 'pointer-events-none');
      slide.classList.remove('opacity-100');
    }
  });
  
  // Update dots
  dots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.remove('bg-white/50');
      dot.classList.add('bg-white');
    } else {
      dot.classList.add('bg-white/50');
      dot.classList.remove('bg-white');
    }
  });
  
  currentBannerIndex = index;
  
  // Reset autoplay
  clearInterval(bannerInterval);
  startBannerAutoplay();
}

function startBannerAutoplay() {
  bannerInterval = setInterval(() => {
    goToBanner(currentBannerIndex + 1);
  }, 5000);
}

// Render Features
function renderFeatures() {
  console.log('Renderizando features...');
  if (!data.features || data.features.length === 0) {
    console.warn('Nenhuma feature encontrada, usando padrão');
    const defaultFeatures = [
      {
        title: "Troca Facilitada em até 30 dias",
        linkText: "SAIBA MAIS!",
        link: "#"
      },
      {
        title: "Frete Grátis a partir de R$60,00",
        linkText: "SAIBA MAIS!",
        link: "#"
      },
      {
        title: "Pague tudo no app DuePay!",
        linkText: "SAIBA MAIS!",
        link: "#"
      },
      {
        title: "Mochilas a partir de R$79,90",
        linkText: "SAIBA MAIS!",
        link: "#"
      }
    ];
    
    featuresBar.innerHTML = defaultFeatures.map(feature => `
      <div class="text-center flex-1 min-w-[200px] px-2">
        <p class="text-sm md:text-base text-gray-700 font-medium">${feature.title}</p>
        <a href="${feature.link}" class="text-focus-purple text-sm font-medium hover:underline">${feature.linkText}</a>
      </div>
    `).join('');
    return;
  }
  
  featuresBar.innerHTML = data.features.map(feature => `
    <div class="text-center flex-1 min-w-[200px] px-2">
      <p class="text-sm md:text-base text-gray-700 font-medium">${feature.title}</p>
      <a href="${feature.link || '#'}" class="text-focus-purple text-sm font-medium hover:underline">${feature.linkText}</a>
    </div>
  `).join('');
}

// Render Combos
function renderCombos() {
  console.log('Renderizando combos...');
  if (!data.combos || data.combos.length === 0) {
    console.log('Nenhum combo encontrado, criando a partir dos produtos');
    
    // Filter products that are Uniformes to show as combos
    const uniformProducts = data.products ? data.products.filter(p => p.product_type === 'Uniforme') : [];
    
    if (uniformProducts.length === 0) {
      combosContainer.innerHTML = `
        <div class="text-center col-span-full py-8">
          <p class="text-gray-500">Nenhum combo disponível no momento</p>
        </div>
      `;
      return;
    }
    
    combosContainer.innerHTML = uniformProducts.slice(0, 4).map(product => {
      const price = product.variants && product.variants[0] ? parseFloat(product.variants[0].price).toFixed(2).replace('.', ',') : '0,00';
      const image = product.images && product.images[0] ? product.images[0].src : 'https://via.placeholder.com/400x300';
      
      return `
        <a href="product.html?id=${product.id}" class="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
          <div class="bg-gradient-to-b from-purple-100 to-purple-200 p-4">
            <h3 class="text-focus-purple font-bold text-center text-lg">${product.title}</h3>
            <p class="text-gray-600 text-center text-sm">${product.product_type || 'Kit'}</p>
          </div>
          <div class="p-4">
            <img src="${image}" alt="${product.title}" class="w-full h-40 object-cover rounded-lg mb-4" loading="lazy">
            <div class="bg-focus-purple text-white p-3 rounded-lg text-center">
              <p class="text-sm opacity-90">Preço:</p>
              <p class="text-2xl font-bold">R$${price}</p>
            </div>
          </div>
        </a>
      `;
    }).join('');
    return;
  }
  
  combosContainer.innerHTML = data.combos.map(combo => `
    <div class="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div class="${combo.bgColor || 'bg-gradient-to-b from-purple-100 to-purple-200'} p-4">
        <h3 class="text-focus-purple font-bold text-center text-lg">${combo.title}</h3>
        <p class="text-gray-600 text-center text-sm">${combo.subtitle}</p>
      </div>
      <div class="p-4">
        <img src="${combo.image}" alt="${combo.title}" class="w-full h-40 object-cover rounded-lg mb-4" loading="lazy">
        <div class="bg-focus-purple text-white p-3 rounded-lg text-center">
          <p class="text-sm opacity-90">${combo.priceLabel || 'Preço:'}</p>
          <p class="text-2xl font-bold">R$ ${combo.price}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Products - Shopify Version
function renderProducts() {
  console.log('Renderizando produtos...');
  console.log('Dados disponíveis:', data);
  
  if (!data || !data.products || data.products.length === 0) {
    console.error('Nenhum produto encontrado no JSON');
    productsContainer.innerHTML = `
      <div class="text-center col-span-full py-8">
        <p class="text-gray-500">Nenhum produto disponível no momento</p>
      </div>
    `;
    return;
  }
  
  console.log(`Renderizando ${data.products.length} produtos`);
  
  productsContainer.innerHTML = data.products.map(product => {
    // Extrair informações do produto
    const title = product.title || 'Produto sem nome';
    const price = product.variants && product.variants[0] ? product.variants[0].price : '0.00';
    const comparePrice = product.variants && product.variants[0] ? product.variants[0].compare_at_price : null;
    const image = product.images && product.images[0] ? product.images[0].src : 'https://via.placeholder.com/400x400?text=Produto';
    const available = product.variants && product.variants[0] ? product.variants[0].available : false;
    const productType = product.product_type || 'Material';
    
    // Formatar preço
    const formattedPrice = parseFloat(price).toFixed(2).replace('.', ',');
    const formattedComparePrice = comparePrice ? parseFloat(comparePrice).toFixed(2).replace('.', ',') : null;
    
    // Calcular desconto se houver compare_price
    const discountPercent = comparePrice && price < comparePrice 
      ? Math.round((1 - price / comparePrice) * 100) 
      : null;
    
    return `
      <a href="product.html?id=${product.id}" class="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group fade-in">
        <div class="relative overflow-hidden">
          <img src="${image}" alt="${title}" class="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
          ${!available ? `
            <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span class="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">ESGOTADO</span>
            </div>
          ` : ''}
          ${discountPercent ? `
            <div class="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">
              ${discountPercent}% OFF
            </div>
          ` : ''}
          <button class="absolute bottom-3 right-3 bg-white hover:bg-focus-purple hover:text-white p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
          </button>
        </div>
        <div class="p-4">
          <h3 class="font-medium text-gray-900 text-sm md:text-base line-clamp-2 min-h-[40px]">${title}</h3>
          <p class="text-xs text-gray-500 mt-1">${productType}</p>
          <div class="mt-2 flex items-center gap-2">
            <span class="text-lg font-bold text-focus-purple">R$ ${formattedPrice}</span>
            ${formattedComparePrice ? `
              <span class="text-sm text-gray-400 line-through">R$ ${formattedComparePrice}</span>
            ` : ''}
          </div>
          ${!available ? `
            <div class="mt-2">
              <span class="text-xs text-red-600 font-medium">Produto indisponível</span>
            </div>
          ` : ''}
        </div>
      </a>
    `;
  }).join('');
}

// Render Services
function renderServices() {
  console.log('Renderizando serviços...');
  
  const defaultServices = [
    {
      id: 1,
      icon: "whatsapp",
      title: "Atendimento via Whatsapp",
      description: ""
    },
    {
      id: 2,
      icon: "truck",
      title: "Entrega Gratis",
      description: "para o estado de SP"
    },
    {
      id: 3,
      icon: "shield",
      title: "Site Seguro",
      description: "Toda sua compra e garantida e segura"
    },
    {
      id: 4,
      icon: "credit-card",
      title: "Pagamento Facilitado",
      description: "PIX, cartão e boleto"
    }
  ];
  
  const iconMap = {
    whatsapp: `<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    truck: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>`,
    shield: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>`,
    'credit-card': `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>`
  };
  
  servicesContainer.innerHTML = defaultServices.map(service => `
    <div class="text-center">
      <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-focus-purple/10 text-focus-purple mb-3">
        ${iconMap[service.icon] || iconMap.shield}
      </div>
      <h3 class="font-semibold text-gray-900">${service.title}</h3>
      ${service.description ? `<p class="text-sm text-gray-600 mt-1">${service.description}</p>` : ''}
    </div>
  `).join('');
}

// Render Suggestions
function renderSuggestions() {
  console.log('Renderizando sugestões...');
  
  if (!data.products || data.products.length === 0) {
    console.warn('Nenhum produto para sugestões');
    suggestionsContainer.innerHTML = `
      <div class="text-center col-span-full py-8">
        <p class="text-gray-500">Nenhuma sugestão disponível</p>
      </div>
    `;
    return;
  }
  
  // Pegar alguns produtos aleatórios ou os primeiros
  const suggestions = data.products.slice(0, 4);
  
  suggestionsContainer.innerHTML = suggestions.map(product => {
    const price = product.variants && product.variants[0] ? parseFloat(product.variants[0].price).toFixed(2).replace('.', ',') : '0,00';
    const image = product.images && product.images[0] ? product.images[0].src : 'https://via.placeholder.com/400x500';
    
    return `
      <a href="product.html?id=${product.id}" class="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
        <div class="relative overflow-hidden">
          <img src="${image}" alt="${product.title}" class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900/90 to-transparent p-4">
            <span class="inline-block bg-purple-600 text-white text-xs px-2 py-1 rounded mb-2">${product.product_type || 'Produto'}</span>
            <p class="text-white text-2xl font-bold">R$${price}</p>
          </div>
        </div>
        <div class="p-4">
          <h3 class="font-medium text-gray-900">${product.title}</h3>
        </div>
      </a>
    `;
  }).join('');
}

// Render FAQ
function renderFAQ() {
  console.log('Renderizando FAQ...');
  
  const defaultFAQ = [
    {
      id: 1,
      question: "POSSO TROCAR UM PRODUTO?",
      answer: "Sim! Voce pode trocar qualquer produto em ate 30 dias apos a compra, desde que esteja com a etiqueta original e sem sinais de uso."
    },
    {
      id: 2,
      question: "QUAIS FORMAS DE PAGAMENTO SAO ACEITAS?",
      answer: "Aceitamos cartoes de credito, debito, PIX, boleto bancario e DuePay. Parcelamos em ate 12x sem juros no cartao."
    },
    {
      id: 3,
      question: "COMO ESCOLHO O TAMANHO CORRETO?",
      answer: "Disponibilizamos uma tabela de medidas em cada produto. Em caso de duvida, entre em contato conosco pelo WhatsApp."
    },
    {
      id: 4,
      question: "OS PRODUTOS TEM GARANTIA?",
      answer: "Sim, todos os nossos produtos possuem garantia contra defeitos de fabricacao por 90 dias apos a compra."
    }
  ];
  
  faqContainer.innerHTML = defaultFAQ.map(item => `
    <div class="faq-item bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <button class="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors">
        <span class="font-medium text-gray-900">${item.question}</span>
        <svg class="faq-icon w-5 h-5 text-gray-500 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div class="faq-content hidden px-6 pb-4">
        <p class="text-gray-600">${item.answer}</p>
      </div>
    </div>
  `).join('');
  
  // Add toggle functionality
  document.querySelectorAll('.faq-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const icon = item.querySelector('.faq-icon');
      
      // Close other items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.querySelector('.faq-content').classList.add('hidden');
          otherItem.querySelector('.faq-icon').classList.remove('rotate-180');
        }
      });
      
      // Toggle current item
      content.classList.toggle('hidden');
      icon.classList.toggle('rotate-180');
    });
  });
}

// Initialize Carousels
function initCarousels() {
  console.log('Inicializando carrosséis...');
  
  // Combos carousel
  const combosPrev = document.getElementById('combosPrev');
  const combosNext = document.getElementById('combosNext');
  
  if (combosPrev && combosNext) {
    combosPrev.addEventListener('click', () => {
      combosContainer.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    combosNext.addEventListener('click', () => {
      combosContainer.scrollBy({ left: 300, behavior: 'smooth' });
    });
  }
  
  // Suggestions carousel
  const suggestionsPrev = document.getElementById('suggestionsPrev');
  const suggestionsNext = document.getElementById('suggestionsNext');
  
  if (suggestionsPrev && suggestionsNext) {
    suggestionsPrev.addEventListener('click', () => {
      suggestionsContainer.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    suggestionsNext.addEventListener('click', () => {
      suggestionsContainer.scrollBy({ left: 300, behavior: 'smooth' });
    });
  }
}

// Função para debug - mostra os dados carregados
function debugData() {
  console.log('=== DEBUG DATA ===');
  console.log('Data loaded:', data);
  if (data && data.products) {
    console.log(`Total products: ${data.products.length}`);
    data.products.forEach((product, index) => {
      console.log(`Product ${index + 1}:`, {
        id: product.id,
        title: product.title,
        price: product.variants?.[0]?.price,
        image: product.images?.[0]?.src
      });
    });
  }
  console.log('=== END DEBUG ===');
}

// Adicione esta linha no final do DOMContentLoaded para debug
document.addEventListener('DOMContentLoaded', async () => {
  console.log('DOM carregado, iniciando...');
  await loadData();
  debugData(); // <-- Adicione esta linha
  initMobileMenu();
  renderBanners();
  renderFeatures();
  renderCombos();
  renderProducts();
  renderServices();
  renderSuggestions();
  renderFAQ();
  initCarousels();
  startBannerAutoplay();
  console.log('Aplicação inicializada com sucesso!');
});