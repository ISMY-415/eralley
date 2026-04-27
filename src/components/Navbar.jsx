import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '關於我', path: '/about' },
    { 
      name: '旅遊', 
      path: '/travel',
      dropdown: [
        { name: '台灣', subItems: ['基隆', '台北市', '新北市', '桃園', '新竹', '台中', '台南', '高雄', '宜蘭', '花蓮', '台東'] },
        { name: '日本', subItems: ['東京', '大阪', '沖繩'] }
      ]
    },
    { 
      name: '美食', 
      path: '/food',
      dropdown: [
        { name: '台灣', subItems: ['台北市', '台中', '台南'] }
      ]
    },
    { 
      name: '攝影', 
      path: '/photography',
      dropdown: [
        { name: '街拍', path: '/photography/street' },
        { name: '人像', path: '/photography/portrait' },
        { name: '咖啡廳', path: '/photography/cafe' },
        { name: '風景', path: '/photography/landscape' },
        { name: '黑白攝影', path: '/photography/bw' }
      ]
    },
    { 
      name: '烹飪', 
      path: '/cooking',
      dropdown: [
        { name: '家常料理', path: '/cooking/home' },
        { name: '甜點', path: '/cooking/dessert' },
        { name: '飲品', subItems: ['咖啡飲品', '調酒飲品'] }
      ]
    },
    { 
      name: '設計', 
      path: '/design',
      dropdown: [
        { name: '平面設計', path: '/design/graphic' },
        { name: '空間設計', subItems: ['住宅', '商空'] },
        { name: '品牌靈感', path: '/design/inspiration' }
      ]
    },
    { name: '聯絡我', path: '/contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-offwhite/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-serif font-bold text-brand-darkgreen tracking-wider">
            弍巷拾光
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item, index) => (
              <div 
                key={index} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  to={item.path} 
                  className="text-brand-darkgray hover:text-brand-wood transition-colors font-medium flex items-center"
                >
                  {item.name}
                  {item.dropdown && <ChevronDown className="ml-1 w-4 h-4" />}
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === index && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-48 bg-white border border-gray-100 rounded-md shadow-lg py-2"
                  >
                    {item.dropdown.map((dropItem, dropIndex) => (
                      <div key={dropIndex} className="relative group/sub">
                        <Link 
                          to={dropItem.path || '#'} 
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-offwhite hover:text-brand-wood"
                        >
                          <div className="flex justify-between items-center">
                            {dropItem.name}
                            {dropItem.subItems && <ChevronDown className="w-3 h-3 -rotate-90" />}
                          </div>
                        </Link>
                        
                        {/* Sub-dropdown */}
                        {dropItem.subItems && (
                          <div className="absolute left-full top-0 hidden group-hover/sub:block w-40 bg-white border border-gray-100 rounded-md shadow-lg py-2 ml-1">
                            {dropItem.subItems.map((sub, subIndex) => (
                              <Link 
                                key={subIndex} 
                                to="#" 
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-offwhite hover:text-brand-wood"
                              >
                                {sub}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-darkgray focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-offwhite border-t border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navItems.map((item, index) => (
                <div key={index}>
                  <Link 
                    to={item.path} 
                    className="block px-3 py-2 text-base font-medium text-brand-darkgray hover:text-brand-wood"
                    onClick={() => !item.dropdown && setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {/* Simplistic mobile sub-menu display for now */}
                  {item.dropdown && (
                    <div className="pl-6 pb-2 space-y-1">
                      {item.dropdown.map((dropItem, dropIndex) => (
                        <div key={dropIndex}>
                           <span className="block px-3 py-1 text-sm text-gray-500">{dropItem.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
