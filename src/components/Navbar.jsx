import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-4 md:px-10">
      <div className="max-w-4xl mx-auto flex items-center justify-center bg-accent text-primary rounded-full px-8 py-3 shadow-lg">
        <ul className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <li><a href="#" className="bg-primary text-accent px-4 py-1.5 rounded-full">Home</a></li>
          <li><a href="#" className="hover:text-tag-orange transition-colors">About</a></li>
          <li><a href="#" className="hover:text-tag-orange transition-colors">Menu</a></li>
          
          <li className="mx-4 relative z-10">
            <div className="w-14 h-14 bg-accent text-primary border-4 border-primary rounded-full flex items-center justify-center font-serif text-3xl italic shadow-md absolute -top-7 -left-7">
              f
            </div>
            <div className="w-0 h-0"></div>
          </li>
          
          <li><a href="#" className="hover:text-tag-orange transition-colors">Blog</a></li>
          <li><a href="#" className="hover:text-tag-orange transition-colors">Team</a></li>
          <li><a href="#" className="hover:text-tag-orange transition-colors">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
