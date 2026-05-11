import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[80vh] w-full">
        {/* Left tall image */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-1 md:row-span-2 rounded-t-[100px] rounded-b-[40px] overflow-hidden"
        >
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Center top text */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 md:row-span-1 flex flex-col items-center justify-center text-center p-8 border-b border-r border-accent/10"
        >
          <h1 className="text-5xl md:text-6xl font-serif text-accent leading-tight mb-4 flex items-center justify-center gap-3">
            Savor the Flavors of Fresh, <br/> Authentic Cuisine
          </h1>
          <p className="text-accent-light max-w-md mx-auto mb-6 text-sm">
            From farm to table, enjoy fresh, flavorful meals crafted with passion and served with unforgettable hospitality.
          </p>
          <button className="bg-accent text-primary px-8 py-3 rounded-full hover:bg-accent-light transition-colors shadow-lg">
            View Menu
          </button>
        </motion.div>

        {/* Right top circle */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:col-span-1 md:row-span-1 flex items-center justify-center border-b border-accent/10"
        >
          <div className="w-48 h-48 rounded-full bg-white flex flex-col items-center justify-center shadow-sm relative overflow-hidden">
             {/* Fake scrabble tiles */}
             <div className="flex gap-1 mb-2">
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">F<span className="absolute bottom-0.5 right-0.5 text-[8px]">4</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">O<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">O<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">D<span className="absolute bottom-0.5 right-0.5 text-[8px]">2</span></span>
             </div>
             <div className="flex gap-1 mb-2">
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">I<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">S<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
             </div>
             <div className="flex gap-1">
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">B<span className="absolute bottom-0.5 right-0.5 text-[8px]">3</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">A<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
                <span className="bg-[#dcb994] text-accent font-bold w-8 h-8 flex items-center justify-center rounded-sm shadow-sm relative text-sm">E<span className="absolute bottom-0.5 right-0.5 text-[8px]">1</span></span>
             </div>
          </div>
        </motion.div>

        {/* Center bottom */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="md:col-span-2 md:row-span-1 flex relative border-r border-accent/10 items-center"
        >
          <div className="w-1/2 h-full flex items-center justify-center">
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-white">
              <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop" alt="Salad" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="w-1/2 h-full flex items-center justify-center">
             <div className="transform -rotate-90 text-xs tracking-[0.3em] font-medium text-accent">SCROLL DOWN</div>
          </div>
        </motion.div>

        {/* Right bottom image */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="md:col-span-1 md:row-span-1 rounded-tl-[60px] rounded-br-[60px] overflow-hidden"
        >
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" alt="Burger" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
