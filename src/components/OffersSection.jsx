import React from 'react';
import { motion } from 'framer-motion';

const OffersSection = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4">Special Offers</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm">
          Enjoy exclusive deals, seasonal discounts, and tasty combos crafted for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 mt-12 px-4 md:px-10">
        {/* Offer 1 */}
        <div className="bg-[#f2b58c] rounded-2xl p-8 md:p-12 relative flex flex-col justify-center">
          <div className="absolute -top-12 -left-6 md:-left-12 w-40 h-40 pointer-events-none">
            <motion.img 
              initial={{ y: 0 }} animate={{ y: -10 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 3 }}
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=300&auto=format&fit=crop" 
              alt="Coffee" 
              className="w-full h-full object-contain drop-shadow-2xl"
              style={{ filter: "drop-shadow(0 20px 13px rgba(0,0,0,0.3))" }}
            />
          </div>
          <div className="pl-24 md:pl-32">
            <h3 className="text-2xl font-semibold text-accent mb-3">Coffee & Croissant Combo</h3>
            <p className="text-accent/80 text-sm leading-relaxed">
              Start your day right! Get a croissant free with every large coffee - only till 11 AM.
            </p>
          </div>
        </div>

        {/* Offer 2 */}
        <div className="bg-[#dcb994] rounded-2xl p-8 md:p-12 relative flex flex-col justify-center">
           <div className="absolute -top-16 -right-6 md:-right-8 w-40 h-48 pointer-events-none z-10">
            <motion.img 
              initial={{ y: 0 }} animate={{ y: -10 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 3.5, delay: 0.5 }}
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=300&auto=format&fit=crop" 
              alt="Drink" 
              className="w-full h-full object-contain drop-shadow-2xl mix-blend-multiply"
              style={{ filter: "drop-shadow(0 20px 13px rgba(0,0,0,0.3))" }}
            />
          </div>
          <div className="pr-24 md:pr-32">
            <h3 className="text-2xl font-semibold text-accent mb-3">Happy Hours – 4 PM to 7 PM</h3>
            <p className="text-accent/80 text-sm leading-relaxed">
              Flat 30% off on all cold beverages and smoothies. Chill, sip, and save!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
