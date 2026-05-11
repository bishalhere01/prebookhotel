import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-accent text-primary pt-16 pb-8 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
           <div className="w-14 h-14 bg-primary text-accent border-4 border-primary rounded-full flex items-center justify-center font-serif text-3xl italic shadow-md mb-6">
              f
            </div>
          <p className="text-primary/70 text-sm">
            Savor the flavors of fresh, authentic cuisine. A dining experience to remember.
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-primary/80">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Menu</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6">Contact Us</h4>
          <ul className="space-y-3 text-sm text-primary/80">
            <li>123 Flavor Street, Food City</li>
            <li>contact@flavor.com</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-serif text-xl mb-6">Opening Hours</h4>
          <ul className="space-y-3 text-sm text-primary/80">
            <li>Mon-Fri: 8AM - 10PM</li>
            <li>Sat-Sun: 9AM - 11PM</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-primary/20 pt-8 text-center text-sm text-primary/60">
        &copy; {new Date().getFullYear()} Flavor. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
