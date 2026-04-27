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

const categories = [
    { id: 1, name: '關於我', desc: '故事從我開始', icon: 'user', color: 'bg-[#F4EFEB]' },
    { id: 2, name: '旅遊', desc: '探索城市與遠方', icon: 'plane', color: 'bg-[#EBF1F4]' },
    { id: 3, name: '美食', desc: '吃進城市的故事', icon: 'utensils', color: 'bg-[#F4EBEB]' },
    { id: 4, name: '攝影', desc: '記錄光影與瞬間', icon: 'camera', color: 'bg-[#EBF4ED]' },
    { id: 5, name: '烹飪', desc: '把日常煮成風景', icon: 'chef-hat', color: 'bg-[#FFF9E6]' },
    { id: 6, name: '設計', desc: '美感與靈感整理', icon: 'pen-tool', color: 'bg-[#F0EEF5]' },
];

const articles = [
    { id: 1, title: '走進昭和時代的時光機：台南老屋咖啡館巡禮', summary: '斑駁的牆面、木質的窗框，每一口手沖咖啡都伴隨著時光的味道。', tag: '旅遊', date: '2026-04-15', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: '晨間廚房：焦糖肉桂捲與深焙拿鐵的完美早晨', summary: '揉麵團的過程是一種療癒，剛出爐的香氣是給自己最好的週末禮物。', tag: '烹飪', date: '2026-04-10', image: 'https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: '基隆雨都漫步：那些藏在巷弄裡的日式建築', summary: '撐著傘走在雨中，這座城市的歷史彷彿隨著雨水慢慢滲透出來。', tag: '旅遊', date: '2026-04-05', image: 'https://images.unsplash.com/photo-1524317112008-5d27e9cb6966?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: '光影與材質的對話：居家空間設計靈感', summary: '如何利用自然光與天然材質，打造一個讓人徹底放鬆的安靜角落。', tag: '設計', date: '2026-03-28', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: '深夜食堂：一碗溫暖靈魂的日式茶泡飯', summary: '工作到深夜，最需要的不是大魚大肉，而是一碗清淡卻有深度的熱湯飯。', tag: '美食', date: '2026-03-20', image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: '街角光影：底片相機眼中的東京下町', summary: '沒有繁華的霓虹燈，只有生活最真實的樣貌。底片特有的顆粒感，記錄下最美的瞬間。', tag: '攝影', date: '2026-03-15', image: 'https://images.unsplash.com/photo-1493804714600-6edb1cd93080?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
];

const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-2 row-span-2' },
    { id: 2, src: 'https://images.unsplash.com/photo-1495474472205-51f774aca9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-1' },
    { id: 3, src: 'https://images.unsplash.com/photo-1505934333218-8fe21ff88d1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-1' },
    { id: 4, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-2' },
    { id: 5, src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-2 row-span-1' },
];

// DOM Render Functions
function renderNavbar() {
    const desktopMenu = document.getElementById('desktop-menu');
    const mobileMenu = document.getElementById('mobile-menu-container');

    navItems.forEach(item => {
        // Desktop Item
        const navItem = document.createElement('div');
        navItem.className = 'relative group nav-item py-4';
        
        let html = `<a href="#" class="text-brand-darkgray hover:text-brand-wood transition-colors font-medium flex items-center">
            ${item.name}
            ${item.dropdown ? '<i data-lucide="chevron-down" class="ml-1 w-4 h-4"></i>' : ''}
        </a>`;

        if (item.dropdown) {
            let dropdownHtml = `<div class="nav-dropdown absolute left-0 top-full w-48 bg-white border border-gray-100 rounded-md shadow-lg py-2 z-50">`;
            item.dropdown.forEach(drop => {
                dropdownHtml += `<div class="relative sub-dropdown-trigger">
                    <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F9F8F6] hover:text-[#C1A186] flex justify-between items-center">
                        ${drop.name}
                        ${drop.subItems ? '<i data-lucide="chevron-down" class="w-3 h-3 -rotate-90"></i>' : ''}
                    </a>`;
                
                if (drop.subItems) {
                    dropdownHtml += `<div class="sub-dropdown absolute left-full top-0 w-40 bg-white border border-gray-100 rounded-md shadow-lg py-2 ml-1">`;
                    drop.subItems.forEach(sub => {
                        dropdownHtml += `<a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F9F8F6] hover:text-[#C1A186]">${sub}</a>`;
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
            <a href="#" class="block px-3 py-2 text-base font-medium text-brand-darkgray hover:text-brand-wood">${item.name}</a>`;
        if (item.dropdown) {
            mobileHtml += `<div class="pl-6 pb-2 space-y-1">`;
            item.dropdown.forEach(drop => {
                mobileHtml += `<div><span class="block px-3 py-1 text-sm text-gray-500">${drop.name}</span></div>`;
            });
            mobileHtml += `</div>`;
        }
        mobileHtml += `</div>`;
        mobileMenu.insertAdjacentHTML('beforeend', mobileHtml);
    });
}

function renderCategories() {
    const container = document.getElementById('categories-container');
    categories.forEach((cat, idx) => {
        const delay = idx * 100;
        const html = `
            <a href="#" class="reveal-up block" style="transition-delay: ${delay}ms">
                <div class="p-8 rounded-2xl ${cat.color} flex items-center space-x-6 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300">
                    <div class="p-4 bg-white rounded-full text-brand-darkgray shadow-sm">
                        <i data-lucide="${cat.icon}" class="w-6 h-6 stroke-[1.5]"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-serif font-semibold text-brand-darkgreen mb-1">${cat.name}</h3>
                        <p class="text-sm text-gray-500 font-light">${cat.desc}</p>
                    </div>
                </div>
            </a>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function renderArticles() {
    const container = document.getElementById('articles-container');
    articles.forEach((art, idx) => {
        const delay = idx * 100;
        const html = `
            <article class="reveal-up group cursor-pointer flex flex-col" style="transition-delay: ${delay}ms">
                <div class="relative overflow-hidden rounded-xl aspect-[4/3] mb-6">
                    <img src="${art.image}" alt="${art.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                    <div class="absolute top-4 left-4">
                        <span class="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-darkgray text-xs font-medium rounded-full">${art.tag}</span>
                    </div>
                </div>
                <div class="flex-1 flex flex-col">
                    <span class="text-xs text-gray-400 mb-2">${art.date}</span>
                    <h3 class="text-xl font-serif font-bold text-brand-darkgray leading-snug mb-3 group-hover:text-[#C1A186] transition-colors">${art.title}</h3>
                    <p class="text-gray-500 text-sm font-light leading-relaxed line-clamp-2 mt-auto">${art.summary}</p>
                </div>
            </article>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function renderPhotography() {
    const container = document.getElementById('photography-container');
    photos.forEach((photo, idx) => {
        const delay = idx * 100;
        const html = `
            <div class="reveal-scale relative overflow-hidden rounded-lg group cursor-pointer ${photo.span}" style="transition-delay: ${delay}ms">
                <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="${photo.src}" alt="Gallery image" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

// Initializations
renderNavbar();
renderCategories();
renderArticles();
renderPhotography();

// Re-initialize icons after dynamic insertion
lucide.createIcons();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-[#F9F8F6]/90', 'backdrop-blur-md', 'shadow-sm', 'py-3');
        navbar.classList.remove('bg-transparent', 'py-6');
    } else {
        navbar.classList.remove('bg-[#F9F8F6]/90', 'backdrop-blur-md', 'shadow-sm', 'py-3');
        navbar.classList.add('bg-transparent', 'py-6');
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
