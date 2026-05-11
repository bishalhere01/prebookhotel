import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 mt-10">
      <div className="w-full md:w-1/2">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-6">The Heart Behind the Flavor</h2>
        <p className="text-gray-600 mb-8 leading-relaxed text-[15px]">
          Rooted in tradition and guided by family values, the food here is prepared with heart and history. Recipes passed down through generations, warm service, and a sense of community come together to create a truly comforting experience. Every bite is a reminder of home, made fresh daily and served with care.
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-[#f2c299] text-accent font-medium py-3 px-4 rounded-full text-center text-[15px]">Fresh Ingredients</div>
          <div className="bg-[#df9aa8] text-accent font-medium py-3 px-4 rounded-full text-center text-[15px]">Made with Love</div>
          <div className="bg-[#c5c3e0] text-accent font-medium py-3 px-4 rounded-full text-center text-[15px]">Authentic Flavors</div>
          <div className="bg-[#d4bda8] text-accent font-medium py-3 px-4 rounded-full text-center text-[15px]">Online Ordering</div>
        </div>
        
        <button className="bg-accent text-primary px-10 py-4 rounded-tl-2xl rounded-br-2xl hover:bg-accent-light transition-colors shadow-lg font-medium">
          See More
        </button>
      </div>
      
      <div className="w-full md:w-1/2 relative h-[500px] flex items-end justify-center pb-10">
        {/* Background tilted shape exactly like screenshot */}
        <div 
          className="absolute bottom-10 left-10 right-0 h-64 bg-[#3b281f] rounded-xl shadow-2xl origin-bottom-right"
          style={{ transform: 'skewY(-5deg)' }}
        ></div>
        
        {/* Coffee cup image - floating */}
        <motion.div 
          initial={{ y: 0 }}
          animate={{ y: -15 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 4, ease: "easeInOut" }}
          className="relative z-10 w-72 mb-16 ml-10"
          style={{ transform: 'rotate(8deg)' }}
        >
          {/* Using an unspalsh image but masking it into a cup shape or just keeping it neat */}
          <div className="w-full h-80 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative bg-white">
            <div className="absolute top-0 w-full h-8 bg-gray-900 z-10 rounded-t-3xl"></div> {/* Fake lid */}
            <img 
              src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=400&auto=format&fit=crop" 
              alt="Coffee Cup" 
              className="w-full h-full object-cover pt-4"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
