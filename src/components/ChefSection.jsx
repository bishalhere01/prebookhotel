import React from 'react';

const chefs = [
  {
    id: 1,
    name: 'Chef Alessandro Romano',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Chef Priya Sharma',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Chef Marcus Lee',
    image: 'https://images.unsplash.com/photo-1581182800629-7d90925ad072?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Chef Elena García',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=400&auto=format&fit=crop'
  }
];

const ChefSection = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto bg-white/50 rounded-[40px] my-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4">Meet Our Chef</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm">
          Passion, precision, and flavor — our head chef brings years of culinary experience to every dish, making each bite unforgettable.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
        {chefs.map((chef) => (
          <div key={chef.id} className="flex flex-col items-center group cursor-pointer">
            {/* The outer ring */}
            <div className="w-56 h-56 rounded-full border border-gray-100 shadow-sm flex items-center justify-center mb-6 bg-white transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-md">
              {/* The inner image */}
              <div className="w-44 h-44 rounded-full overflow-hidden">
                <img 
                  src={chef.image} 
                  alt={chef.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
            
            <h3 className="text-gray-600 font-medium text-[15px]">{chef.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ChefSection;
