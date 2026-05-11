import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';

const dishes = [
  {
    id: 1,
    name: 'Chickpea Power Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop',
    discount: '-5%',
    price: '$30.52',
    oldPrice: '$32.52',
    rating: 5,
  },
  {
    id: 2,
    name: 'Creamy Alfredo Pasta',
    image: 'https://images.unsplash.com/photo-1621996316565-e315cece9e6b?q=80&w=400&auto=format&fit=crop',
    discount: '-3%',
    price: '$15.92',
    oldPrice: '$25.52',
    rating: 5,
  },
  {
    id: 3,
    name: 'Stuffed Paneer Kulcha',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop',
    discount: '-6%',
    price: '$9.99',
    oldPrice: '$15.52',
    rating: 5,
  },
  {
    id: 4,
    name: 'BBQ Chicken Burger',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop',
    discount: '-6%',
    price: '$29.99',
    oldPrice: '$35.52',
    rating: 5,
  }
];

const PopularDishes = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4">Popular Dishes</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          A handpicked selection of our most loved meals — crafted with passion and served with flavor.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dishes.map((dish) => (
          <div key={dish.id} className="bg-secondary rounded-2xl p-6 flex flex-col items-center text-center transition-transform hover:-translate-y-2 hover:shadow-xl duration-300">
            <div className="w-36 h-36 rounded-full overflow-hidden mb-6 shadow-md bg-white border-4 border-white">
              <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="bg-[#ffcb05] text-xs font-bold px-2 py-1 rounded text-accent">{dish.discount}</span>
              <span className="text-[#e63946] font-bold text-lg">{dish.price}</span>
              <span className="text-gray-400 line-through text-sm">{dish.oldPrice}</span>
            </div>

            <h3 className="font-semibold text-accent text-lg mb-2 flex-grow">{dish.name}</h3>
            
            <div className="flex gap-1 mb-6">
              {[...Array(dish.rating)].map((_, i) => (
                <Star key={i} size={16} fill="#ffcb05" className="text-[#ffcb05]" />
              ))}
            </div>

            <button className="bg-accent text-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-accent-light transition-colors font-medium">
              <ShoppingCart size={18} />
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularDishes;
