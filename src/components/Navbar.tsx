import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-red-700 py-4 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border-b-5 border-black sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="flex items-center">
          <img src="logo.png" alt="Logo Mie Ancrit" className="w-12 h-auto" />
        </a>
        
        <div className="hidden md:flex space-x-6 lg:space-x-8">
          {['HOME', 'MENU', 'TENTANG', 'TESTIMONI', 'KONTAK'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-white font-bold hover:text-yellow-300 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="hidden md:block px-4 py-2 bg-white text-black font-bold rounded-none border-2 border-black hover:bg-yellow-300 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            PESAN SEKARANG
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-yellow-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="bevel" strokeWidth="3" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div 
        className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden absolute top-full left-0 w-full bg-red-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-t-3 border-black`}
      >
        <div className="flex flex-col py-2">
          {['HOME', 'MENU', 'TENTANG', 'TESTIMONI', 'KONTAK'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-white py-2 px-4 hover:bg-red-800 font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="mx-4 my-2 px-4 py-3 bg-white text-black font-bold rounded-none border-2 border-black hover:bg-yellow-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            PESAN SEKARANG
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;