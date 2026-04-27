// Initialize Lucide Icons
lucide.createIcons();

// Data
const navItems = [
    { name: '關於我', path: '#' },
    { 
        name: '旅遊', 
        dropdown: [
            { name: '台灣', subItems: ['基隆', '台北市', '新北市', '桃園', '新竹', '台中', '台南', '高雄', '宜蘭', '花蓮', '台東'] },
            { name: '日本', subItems: ['東京', '大阪', '沖繩'] }
        ]
    },
    { 
        name: '美食', 
        dropdown: [
            { name: '台灣', subItems: ['台北市', '台中', '台南'] }
        ]
    },
    { 
        name: '攝影', 
        dropdown: [
            { name: '街拍' }, { name: '人像' }, { name: '咖啡廳' }, { name: '風景' }, { name: '黑白攝影' }
        ]
    },
    { 
        name: '烹飪', 
        dropdown: [
            { name: '家常料理' }, { name: '甜點' }, 
            { name: '飲品', subItems: ['咖啡飲品', '調酒飲品'] }
        ]
    },
    { 
        name: '設計', 
        dropdown: [
            { name: '平面設計' }, 
            { name: '空間設計', subItems: ['住宅', '商空'] }, 
            { name: '品牌靈感' }
        ]
    },
    { name: '聯絡我', path: '#' }
];

const featuredArticles = [
    { id: 1, title: '走進昭和時代的時光機：台南老屋咖啡館巡禮', tag: '精選旅遊', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', link: '#' },
    { id: 2, title: '晨間廚房：焦糖肉桂捲與深焙拿鐵的完美早晨', tag: '精選烹飪', image: 'https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', link: '#' },
    { id: 3, title: '光影與材質的對話：居家空間設計靈感', tag: '精選設計', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', link: '#' }
];

const timelineArticles = [
    { id: 1, title: '基隆雨都漫步：那些藏在巷弄裡的日式建築', summary: '撐著傘走在雨中，這座城市的歷史彷彿隨著雨水慢慢滲透出來。', tag: '旅遊', date: '2026-04-05', image: 'https://images.unsplash.com/photo-1524317112008-5d27e9cb6966?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: '深夜食堂：一碗溫暖靈魂的日式茶泡飯', summary: '工作到深夜，最需要的不是大魚大肉，而是一碗清淡卻有深度的熱湯飯。', tag: '美食', date: '2026-03-20', image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: '街角光影：底片相機眼中的東京下町', summary: '沒有繁華的霓虹燈，只有生活最真實的樣貌。底片特有的顆粒感，記錄下最美的瞬間。', tag: '攝影', date: '2026-03-15', image: 'https://images.unsplash.com/photo-1493804714600-6edb1cd93080?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: '花東縱谷的慢活時光：沿著193縣道兜風', summary: '放下繁雜的思緒，讓金黃色的稻浪與微風洗淨心靈。', tag: '旅遊', date: '2026-03-01', image: 'https://images.unsplash.com/photo-1495474472205-51f774aca9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'aspect-square', location: '東京 街角' },
    { id: 2, src: 'https://images.unsplash.com/photo-1495474472205-51f774aca9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '台南 巷弄' },
    { id: 3, src: 'https://images.unsplash.com/photo-1505934333218-8fe21ff88d1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '台北 咖啡館' },
    { id: 4, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '花蓮 縱谷' },
    { id: 5, src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '基隆 漁港' },
];

const cookingPhotos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1556910103-1c02745a872f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '早晨 廚房' },
    { id: 2, src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '日式 擺盤' },
    { id: 3, src: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '家常 料理' },
    { id: 4, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '溫暖 湯品' },
    { id: 5, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '餐桌 風景' },
];

const designPhotos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '居家 空間' },
    { id: 2, src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '簡約 客廳' },
    { id: 3, src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '光影 對話' },
    { id: 4, src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '材質 搭配' },
    { id: 5, src: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'aspect-square', location: '角落 靈感' },
];

// DOM Render Functions
function renderNavbar() {
    const desktopMenu = document.getElementById('desktop-menu');
    const mobileMenu = document.getElementById('mobile-menu-container');

    navItems.forEach(item => {
        // Desktop Item
        const navItem = document.createElement('div');
        navItem.className = 'relative group nav-item py-4';
        
        let html = `<a href="${item.path || '#'}" class="text-gray-200 hover:text-white px-3 py-2 rounded-md transition-colors font-medium flex items-center">
            ${item.name}
            ${item.dropdown ? '<i data-lucide="chevron-down" class="ml-1 w-4 h-4"></i>' : ''}
        </a>`;

        if (item.dropdown) {
            let dropdownHtml = `<div class="nav-dropdown absolute left-0 top-full w-48 rounded-md shadow-lg py-2 z-50">`;
            item.dropdown.forEach(drop => {
                dropdownHtml += `<div class="relative sub-dropdown-trigger">
                    <a href="#" class="block px-4 py-2 text-sm text-gray-300 hover:text-white flex justify-between items-center transition-colors">
                        ${drop.name}
                        ${drop.subItems ? '<i data-lucide="chevron-down" class="w-3 h-3 -rotate-90"></i>' : ''}
                    </a>`;
                
                if (drop.subItems) {
                    dropdownHtml += `<div class="sub-dropdown absolute left-full top-0 w-40 rounded-md shadow-lg py-2 ml-1">`;
                    drop.subItems.forEach(sub => {
                        dropdownHtml += `<a href="#" class="block px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">${sub}</a>`;
                    });
                    dropdownHtml += `</div>`;
                }
                dropdownHtml += `</div>`;
            });
            dropdownHtml += `</div>`;
            html += dropdownHtml;
        }
        navItem.innerHTML = html;
        desktopMenu.appendChild(navItem);

        // Mobile Item
        let mobileHtml = `<div>
            <a href="${item.path || '#'}" class="block px-3 py-2 text-base font-medium text-gray-200 hover:text-white transition-colors">${item.name}</a>`;
        if (item.dropdown) {
            mobileHtml += `<div class="pl-6 pb-2 space-y-1 mt-1 border-l border-gray-700 ml-4">`;
            item.dropdown.forEach(drop => {
                mobileHtml += `<div><span class="block px-3 py-1 text-sm text-gray-400">${drop.name}</span></div>`;
            });
            mobileHtml += `</div>`;
        }
        mobileHtml += `</div>`;
        mobileMenu.insertAdjacentHTML('beforeend', mobileHtml);
    });
}

function renderCarousel() {
    const container = document.getElementById('carousel-container');
    const indicators = document.getElementById('carousel-indicators');
    
    // Insert slides before the controls
    const controls = document.getElementById('carousel-prev');
    
    featuredArticles.forEach((art, idx) => {
        // Slide
        const slideHTML = `
            <a href="${art.link}" class="carousel-slide block ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                <img src="${art.image}" class="w-full h-full object-cover" alt="${art.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div class="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                    <span class="px-3 py-1 bg-brand-wood text-white text-xs font-medium rounded-full mb-4 inline-block">${art.tag}</span>
                    <h3 class="text-2xl md:text-4xl font-serif font-bold leading-tight max-w-3xl drop-shadow-md hover:text-brand-wood transition-colors">${art.title}</h3>
                </div>
            </a>
        `;
        controls.insertAdjacentHTML('beforebegin', slideHTML);
        
        // Indicator
        const indHTML = `<button class="w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}" data-slide="${idx}"></button>`;
        indicators.insertAdjacentHTML('beforeend', indHTML);
    });

    // Carousel Logic
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = indicators.querySelectorAll('button');
    
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('bg-white', 'scale-125');
        dots[currentSlide].classList.add('bg-white/50');
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.remove('bg-white/50');
        dots[currentSlide].classList.add('bg-white', 'scale-125');
    }

    document.getElementById('carousel-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
    document.getElementById('carousel-next').addEventListener('click', () => goToSlide(currentSlide + 1));
    
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => goToSlide(idx));
    });

    // Auto rotate
    setInterval(() => goToSlide(currentSlide + 1), 6000);
}

function renderTimeline() {
    const container = document.getElementById('timeline-container');
    
    timelineArticles.forEach((art, idx) => {
        const isEven = idx % 2 === 0; // 0, 2, 4 = even (left image), 1, 3, 5 = odd (right image)
        const isLast = idx === timelineArticles.length - 1;
        
        // Use reveal-up for animation
        const html = `
            <div class="reveal-up relative flex flex-col md:flex-row items-center justify-between ${isLast ? 'mb-12' : 'mb-16 pb-16 border-b border-gray-200'} group" style="transition-delay: ${idx * 100}ms">
                
                <!-- Left Side: Content or Image -->
                <div class="w-full md:w-[45%] ${isEven ? 'order-1 md:order-1' : 'order-2 md:order-1 mt-6 md:mt-0 md:text-right'}">
                    ${isEven ? `
                        <a href="#" class="block overflow-hidden rounded-xl shadow-md aspect-video md:aspect-[4/3]">
                            <img src="${art.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${art.title}">
                        </a>
                    ` : `
                        <span class="text-sm text-brand-wood font-medium tracking-wider mb-2 block">${art.date}</span>
                        <h3 class="text-2xl font-serif font-bold text-brand-darkgreen mb-4 group-hover:text-brand-wood transition-colors">
                            <a href="#">${art.title}</a>
                        </h3>
                        <p class="text-gray-500 font-light leading-relaxed">${art.summary}</p>
                        <a href="#" class="inline-block mt-4 text-sm font-medium border-b border-brand-darkgray pb-0.5 hover:text-brand-wood hover:border-brand-wood transition-colors">閱讀全文</a>
                    `}
                </div>
                
                <!-- Right Side: Image or Content -->
                <div class="w-full md:w-[45%] ${isEven ? 'order-2 md:order-2 mt-6 md:mt-0' : 'order-1 md:order-2'}">
                    ${!isEven ? `
                        <a href="#" class="block overflow-hidden rounded-xl shadow-md aspect-video md:aspect-[4/3]">
                            <img src="${art.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${art.title}">
                        </a>
                    ` : `
                        <span class="text-sm text-brand-wood font-medium tracking-wider mb-2 block">${art.date}</span>
                        <h3 class="text-2xl font-serif font-bold text-brand-darkgreen mb-4 group-hover:text-brand-wood transition-colors">
                            <a href="#">${art.title}</a>
                        </h3>
                        <p class="text-gray-500 font-light leading-relaxed">${art.summary}</p>
                        <a href="#" class="inline-block mt-4 text-sm font-medium border-b border-brand-darkgray pb-0.5 hover:text-brand-wood hover:border-brand-wood transition-colors">閱讀全文</a>
                    `}
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function renderImageGrid(containerId, photosData) {
    const container = document.getElementById(containerId);
    photosData.forEach((photo, idx) => {
        const delay = idx * 100;
        const html = `
            <a href="${photo.src}" target="_blank" class="reveal-scale relative overflow-hidden rounded-lg group cursor-pointer block ${photo.span}" style="transition-delay: ${delay}ms">
                <!-- 遮罩與地點文字 -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-center justify-center">
                    <span class="text-white font-medium tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        ${photo.location}
                    </span>
                </div>
                <img src="${photo.src}" alt="${photo.location}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
            </a>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

// Initializations
renderNavbar();
renderCarousel();
renderTimeline();
renderImageGrid('photography-container', photos);
renderImageGrid('cooking-container', cookingPhotos);
renderImageGrid('design-container', designPhotos);

// Re-initialize icons after dynamic insertion
lucide.createIcons();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-brand-navbg', 'backdrop-blur-md', 'shadow-sm', 'py-1');
        navbar.classList.remove('bg-transparent', 'py-1');
    } else {
        navbar.classList.remove('bg-brand-navbg', 'backdrop-blur-md', 'shadow-sm', 'py-1');
        navbar.classList.add('bg-transparent', 'py-1');
    }
});

// Mobile menu toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let isMenuOpen = false;

mobileBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        mobileMenu.classList.remove('hidden', 'h-0');
        mobileMenu.classList.add('h-auto');
        mobileBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
    } else {
        mobileMenu.classList.add('hidden', 'h-0');
        mobileMenu.classList.remove('h-auto');
        mobileBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
    }
    lucide.createIcons();
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Trigger initial hero animations
setTimeout(() => {
    document.querySelectorAll('.js-fade-element').forEach(el => {
        el.classList.add('is-visible');
    });
}, 100);

// Observe other elements
document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
    observer.observe(el);
});
