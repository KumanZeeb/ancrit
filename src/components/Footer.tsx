// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  const footerLinks = {
    navigation: ['Beranda', 'Menu', 'Tentang Kami', 'Testimoni', 'Kontak'],
    contact: [
      { icon: 'fas fa-map-marker-alt', text: '524G+X5R Situraja, Sumedang, Jawa Barat' },
      // ... tambahkan kontak lainnya
    ]
  };

  return (
    <footer className="bg-black text-white py-12 border-t-5 border-white shadow-[0_-5px_0_0_rgba(255,255,255,1)] relative z-20">
      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center mb-4">
              <span className="text-2xl font-bold [text-shadow:2px_2px_0_#fff,_-1px_-1px_0_#fff,_1px_-1px_0_#fff,_-1px_1px_0_#fff,_1px_1px_0_#fff] text-black hover:text-red-600 transition-colors">
                MIE ANCRIT
              </span>
            </a>
            <p className="mb-4 text-gray-300">Warung Mie Ancrit menyajikan mie pangsit dengan cita rasa autentik dan bahan-bahan berkualitas tinggi.</p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'tiktok', 'youtube'].map((platform) => (
                <a 
                  key={platform} 
                  href="#" 
                  className="text-gray-300 hover:text-red-600 transition hover:scale-125"
                >
                  <i className={`fab fa-${platform} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
          
          {/* Tambahkan kolom footer lainnya di sini */}
          
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p className="text-lg">&copy; 2023 <span className="font-bold text-white">MIE ANCRIT</span>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;