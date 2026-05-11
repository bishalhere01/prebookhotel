import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const blogs = [
  {
    id: 1,
    title: 'Secrets of Plating: How Presentation Elevates Taste',
    author: 'Chef Aanya Kapoor',
    date: '25 March 2025',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=400&auto=format&fit=crop',
    tags: ['CHEF TIPS', 'PRESENTATION'],
    bgColor: 'bg-[#cac8ff]'
  },
  {
    id: 2,
    title: 'Brunch Trends 2025: What\'s Hot on the Morning Menu',
    author: 'Ravi Patel',
    date: '12 April 2025',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=400&auto=format&fit=crop',
    tags: ['BRUNCH TIPS', 'CAFE'],
    bgColor: 'bg-[#f2b58c]'
  },
  {
    id: 3,
    title: 'Why We Source Local: The Farm-to-Table Advantage',
    author: 'Meera Shah',
    date: '30 March 2025',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400&auto=format&fit=crop',
    tags: ['LOCAL FOOD', 'FARM-TO-TABLE'],
    bgColor: 'bg-[#d4baab]'
  }
];

const BlogSection = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4 max-w-3xl mx-auto leading-tight">
          The Flavor Journal: Food, Stories & Inspiration
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div key={blog.id} className={`${blog.bgColor} rounded-3xl p-6 flex flex-col h-full border-2 border-accent transition-transform hover:-translate-y-2 duration-300 shadow-xl`}>
            <div className="rounded-2xl overflow-hidden mb-6 h-56 border-2 border-accent">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
            </div>
            
            <h3 className="font-semibold text-accent text-xl mb-4 flex-grow">{blog.title}</h3>
            
            <div className="flex justify-between items-center text-accent/80 text-sm mb-6">
              <span>BY - {blog.author}</span>
              <span>{blog.date}</span>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div className="flex gap-2 flex-wrap">
                {blog.tags.map(tag => (
                  <span key={tag} className="border border-accent text-accent rounded-full px-3 py-1 text-xs font-medium bg-white/40">{tag}</span>
                ))}
              </div>
              <button className="w-10 h-10 rounded-full border border-accent text-accent flex items-center justify-center bg-white/40 hover:bg-accent hover:text-white transition-colors shrink-0">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
