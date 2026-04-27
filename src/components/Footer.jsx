import { Instagram, Youtube, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-darkgreen text-brand-offwhite py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <Link to="/" className="text-2xl font-serif font-bold tracking-wider block mb-2">
            弍巷拾光
          </Link>
          <p className="text-sm text-gray-300">紀錄生活的片刻，拾獲旅途的光影</p>
          <p className="text-sm text-gray-400 mt-4">弍巷時光 © 2026</p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-gray-300 hover:text-brand-wood transition-colors">
            <span className="sr-only">Instagram</span>
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-300 hover:text-brand-wood transition-colors">
            <span className="sr-only">YouTube</span>
            <Youtube className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-300 hover:text-brand-wood transition-colors">
            <span className="sr-only">Email</span>
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
