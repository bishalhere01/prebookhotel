import React from 'react';

const facilities = [
  {
    id: 1,
    title: 'Pet-Friendly',
    description: 'We welcome your furry companions',
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=400&auto=format&fit=crop',
    bgColor: 'bg-[#d4bda8]'
  },
  {
    id: 2,
    title: 'Cozy Seating',
    description: 'Cozy seating for friends or solo relaxation.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400&auto=format&fit=crop',
    bgColor: 'bg-[#cac8ff]'
  },
  {
    id: 3,
    title: 'Private Dining Area',
    description: 'Perfect for family dinners or team meetings.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400&auto=format&fit=crop',
    bgColor: 'bg-[#c5c3e0]'
  },
  {
    id: 4,
    title: 'Free High-Speed WiFi',
    description: 'Stay connected with fast, reliable WiFi while you sip.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop',
    bgColor: 'bg-[#df9aa8]'
  }
];

const FacilitiesSection = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto relative overflow-hidden">
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4">Our Facilities</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          More than just great coffee — a cozy space to work, relax, or catch up with friends.
        </p>
      </div>

      {/* Decorative background bar */}
      <div className="absolute top-1/2 md:top-[60%] left-0 w-full h-40 bg-secondary -z-0 transform -translate-y-1/2"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {facilities.map((facility, index) => (
          <div 
            key={facility.id} 
            className={`${facility.bgColor} rounded-xl p-4 flex flex-col text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl shadow-lg`}
            style={{ transform: index % 2 !== 0 ? 'translateY(20px)' : 'none' }}
          >
            <div className="rounded-lg overflow-hidden mb-4 h-48 border border-white/20 shadow-sm">
              <img src={facility.image} alt={facility.title} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-semibold text-accent text-lg mb-2">{facility.title}</h3>
            <p className="text-accent/80 text-sm pb-4">{facility.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacilitiesSection;
