import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ReservationSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    requests: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Table booked for ${formData.name} on ${formData.date} at ${formData.time}!`);
  };

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto relative overflow-hidden bg-white mt-10 rounded-[40px]">
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4">Reserve Your Table</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm">
          Planning a visit? Book your table in advance and enjoy a seamless dining experience with us.
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              required
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400"
            />
          </div>
          <div>
            <input 
              type="email" 
              name="email"
              placeholder="Email Address" 
              required
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <input 
                type="date" 
                name="date"
                required
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400 appearance-none"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                 <svg xmlns="http://www.w3.org/20event/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
            </div>
            <div className="relative">
              <input 
                type="time" 
                name="time"
                required
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400 appearance-none"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
            </div>
          </div>
          <div>
            <input 
              type="number" 
              name="guests"
              placeholder="Guests" 
              min="1"
              required
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400"
            />
          </div>
          <div>
            <textarea 
              name="requests"
              placeholder="Special Requests (Optional)" 
              rows="4"
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-100 shadow-sm focus:outline-none focus:border-[#dcb994] focus:ring-1 focus:ring-[#dcb994] bg-white text-gray-800 placeholder:text-gray-400 resize-none"
            ></textarea>
          </div>
          <div className="flex justify-center mt-8">
            <button 
              type="submit"
              className="bg-accent text-primary font-medium px-12 py-4 rounded-tl-2xl rounded-br-2xl hover:bg-accent-light transition-colors shadow-lg"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>

      {/* Floating Elements Left */}
      <div className="absolute left-0 top-0 w-1/4 h-full hidden lg:block pointer-events-none">
        <motion.img 
          initial={{ y: 20 }} animate={{ y: -10 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 4 }}
          src="https://images.unsplash.com/photo-1548943487-a2e4f43b4852?q=80&w=200&auto=format&fit=crop" 
          alt="Food" 
          className="absolute top-1/4 left-10 w-24 h-24 object-cover rounded-full shadow-2xl border-4 border-white"
        />
        <motion.img 
          initial={{ y: -15 }} animate={{ y: 15 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 5 }}
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=200&auto=format&fit=crop" 
          alt="Food" 
          className="absolute top-1/2 left-8 w-32 h-32 object-cover rounded-full shadow-2xl border-4 border-white"
        />
        <motion.img 
          initial={{ y: 10 }} animate={{ y: -20 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 6 }}
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300&auto=format&fit=crop" 
          alt="Food" 
          className="absolute bottom-10 left-12 w-48 h-48 object-cover rounded-full shadow-2xl border-4 border-white"
        />
      </div>

      {/* Floating Elements Right */}
      <div className="absolute right-0 top-0 w-1/4 h-full hidden lg:block pointer-events-none">
        <motion.img 
          initial={{ y: -20 }} animate={{ y: 10 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 5 }}
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300&auto=format&fit=crop" 
          alt="Food" 
          className="absolute top-1/3 right-10 w-48 h-48 object-cover rounded-full shadow-2xl border-4 border-white"
        />
        <motion.img 
          initial={{ y: 20 }} animate={{ y: -15 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.5 }}
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=200&auto=format&fit=crop" 
          alt="Food" 
          className="absolute bottom-1/4 right-16 w-32 h-32 object-cover rounded-full shadow-2xl border-4 border-white"
        />
      </div>
    </section>
  );
};

export default ReservationSection;
