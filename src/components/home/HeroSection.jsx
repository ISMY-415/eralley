import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', // Coffee shop / aesthetic window light placeholder
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-brand-darkgray/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-offwhite via-transparent to-transparent" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-widest drop-shadow-lg"
        >
          弍巷拾光
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-100 font-light tracking-widest mb-10 drop-shadow-md"
        >
          紀錄生活的片刻，拾獲旅途的光影
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#latest-articles" 
            className="px-8 py-3 bg-brand-wood text-white rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-md font-medium tracking-wide w-full sm:w-auto"
          >
            開始閱讀
          </a>
          <a 
            href="#photography" 
            className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/50 rounded-full hover:bg-white hover:text-brand-darkgray transition-all duration-300 shadow-md font-medium tracking-wide w-full sm:w-auto"
          >
            看攝影作品
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
