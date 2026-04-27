import { motion } from 'framer-motion';

const articles = [
  {
    id: 1,
    title: '走進昭和時代的時光機：台南老屋咖啡館巡禮',
    summary: '斑駁的牆面、木質的窗框，每一口手沖咖啡都伴隨著時光的味道。',
    tag: '旅遊',
    date: '2026-04-15',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: '晨間廚房：焦糖肉桂捲與深焙拿鐵的完美早晨',
    summary: '揉麵團的過程是一種療癒，剛出爐的香氣是給自己最好的週末禮物。',
    tag: '烹飪',
    date: '2026-04-10',
    image: 'https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: '基隆雨都漫步：那些藏在巷弄裡的日式建築',
    summary: '撐著傘走在雨中，這座城市的歷史彷彿隨著雨水慢慢滲透出來。',
    tag: '旅遊',
    date: '2026-04-05',
    image: 'https://images.unsplash.com/photo-1524317112008-5d27e9cb6966?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: '光影與材質的對話：居家空間設計靈感',
    summary: '如何利用自然光與天然材質，打造一個讓人徹底放鬆的安靜角落。',
    tag: '設計',
    date: '2026-03-28',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: '深夜食堂：一碗溫暖靈魂的日式茶泡飯',
    summary: '工作到深夜，最需要的不是大魚大肉，而是一碗清淡卻有深度的熱湯飯。',
    tag: '美食',
    date: '2026-03-20',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: '街角光影：底片相機眼中的東京下町',
    summary: '沒有繁華的霓虹燈，只有生活最真實的樣貌。底片特有的顆粒感，記錄下最美的瞬間。',
    tag: '攝影',
    date: '2026-03-15',
    image: 'https://images.unsplash.com/photo-1493804714600-6edb1cd93080?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  }
];

const LatestArticles = () => {
  return (
    <section id="latest-articles" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-darkgreen mb-2">最新文章</h2>
          <p className="text-gray-500 font-light">Latest Journal</p>
        </div>
        <a href="#" className="text-sm text-brand-wood hover:text-brand-darkgray transition-colors">
          查看全部 →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <motion.article 
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-6">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-darkgray text-xs font-medium rounded-full">
                  {article.tag}
                </span>
              </div>
            </div>
            
            <div className="flex-1 flex flex-col">
              <span className="text-xs text-gray-400 mb-2">{article.date}</span>
              <h3 className="text-xl font-serif font-bold text-brand-darkgray leading-snug mb-3 group-hover:text-brand-wood transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed line-clamp-2 mt-auto">
                {article.summary}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default LatestArticles;
