import { motion } from 'framer-motion';
import { User, Plane, Utensils, Camera, ChefHat, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: '關於我', desc: '故事從我開始', icon: User, path: '/about', color: 'bg-[#F4EFEB]' },
  { id: 2, name: '旅遊', desc: '探索城市與遠方', icon: Plane, path: '/travel', color: 'bg-[#EBF1F4]' },
  { id: 3, name: '美食', desc: '吃進城市的故事', icon: Utensils, path: '/food', color: 'bg-[#F4EBEB]' },
  { id: 4, name: '攝影', desc: '記錄光影與瞬間', icon: Camera, path: '/photography', color: 'bg-[#EBF4ED]' },
  { id: 5, name: '烹飪', desc: '把日常煮成風景', icon: ChefHat, path: '/cooking', color: 'bg-[#FFF9E6]' },
  { id: 6, name: '設計', desc: '美感與靈感整理', icon: PenTool, path: '/design', color: 'bg-[#F0EEF5]' },
];

const CategoryCards = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <Link to={category.path} key={category.id}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`p-8 rounded-2xl ${category.color} flex items-center space-x-6 cursor-pointer shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="p-4 bg-white rounded-full text-brand-darkgray shadow-sm">
                <category.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold text-brand-darkgreen mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500 font-light">{category.desc}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryCards;
