import { motion } from 'framer-motion';

const photos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-2 row-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1495474472205-51f774aca9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-1' },
  { id: 3, src: 'https://images.unsplash.com/photo-1505934333218-8fe21ff88d1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-1' },
  { id: 4, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-1 row-span-2' },
  { id: 5, src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', span: 'col-span-2 row-span-1' },
];

const PhotographyGrid = () => {
  return (
    <section id="photography" className="py-20 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-brand-darkgreen mb-2">攝影作品</h2>
          <p className="text-gray-500 font-light">Featured Photography</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 h-[600px] md:h-[500px]">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${photo.span}`}
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={photo.src} 
                alt="Photography gallery image" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <a href="#" className="inline-block px-8 py-3 border border-brand-darkgray text-brand-darkgray rounded-full hover:bg-brand-darkgray hover:text-white transition-all duration-300">
            瀏覽更多作品
          </a>
        </div>
      </div>
    </section>
  );
};

export default PhotographyGrid;
