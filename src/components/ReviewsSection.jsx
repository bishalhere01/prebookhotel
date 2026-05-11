import React from 'react';

const reviews = [
  {
    id: 1,
    name: '',
    role: '',
    text: "Absolutely the best meal I've had in a long time. From the starters to the dessert, everything was served with love and care. Highly recommend the chef's specials.",
    image: null,
    bgColor: 'bg-gradient-to-b from-[#fdf2f8] to-[#f4a7b9]',
    textColor: 'text-accent/80'
  },
  {
    id: 4,
    name: 'Neha P',
    role: '@Student',
    text: "Love at first bite! The burgers are juicy, the fries crispy, and the milkshakes? Perfection. The whole team is so welcoming too.",
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
    bgColor: 'bg-[#eef2e6]',
    textColor: 'text-gray-600'
  },
  {
    id: 2,
    name: 'Simran K',
    role: '@Travel Enthusiast',
    text: "Five stars aren't enough! The ingredients are fresh, the presentation is stunning, and the taste is beyond words. A must-visit spot for all food lovers.",
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop',
    bgColor: 'bg-[#b6b5c9]',
    textColor: 'text-gray-700'
  },
  {
    id: 5,
    name: 'Karan V',
    role: '@Software Engineer',
    text: "Super tasty, super friendly. You can tell everything is made fresh with care. We came for lunch and ended up staying for dessert too.",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    bgColor: 'bg-[#d6cafa]',
    textColor: 'text-gray-700'
  },
  {
    id: 3,
    name: 'Arjun D',
    role: '@Graphic Designer',
    text: "This place is my new go-to for weekend brunch. Great coffee and an amazing atmosphere.",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    bgColor: 'bg-[#f7c574]',
    textColor: 'text-gray-800'
  },
  {
    id: 6,
    name: 'Mrs. & Mr. Nair',
    role: '@Parents of 2',
    text: "A wonderful place to bring the family. The kids loved their meals, and the service was outstanding.",
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop',
    bgColor: 'bg-[#f2b58c]',
    textColor: 'text-gray-800'
  }
];

const ReviewsSection = () => {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 mt-10">
      <div className="w-full lg:w-1/3 pt-10">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-6 leading-tight">
          What Our Guests Are Saying
        </h2>
        <p className="text-gray-500 text-[15px] leading-relaxed">
          From flavorful dishes to friendly service, our guests leave happy and full. Here's what they're saying.
        </p>
      </div>

      <div className="w-full lg:w-2/3">
        <div className="columns-1 md:columns-2 gap-6 space-y-6">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className={`${review.bgColor} rounded-2xl p-6 shadow-sm inline-block w-full break-inside-avoid`}
            >
              {review.image && (
                <div className="flex items-center gap-3 mb-4">
                  <img src={review.image} alt={review.name} className="w-10 h-10 rounded-full object-cover grayscale opacity-80" />
                  <div>
                    <h4 className="font-medium text-accent text-sm">{review.name}</h4>
                    <p className="text-xs text-accent/60">{review.role}</p>
                  </div>
                </div>
              )}
              <p className={`${review.textColor} text-sm leading-relaxed ${!review.image ? 'text-center italic' : ''}`}>
                {review.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
