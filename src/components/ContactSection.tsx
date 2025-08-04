// src/components/ContactSection.jsx
import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 [text-shadow:2px_2px_0_#000,-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000]">HUBUNGI KAMI</h2>
          <div className="w-40 h-2 bg-black mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">Pesan sekarang atau kunjungi warung kami untuk pengalaman mie pangsit terbaik</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <h3 className="text-3xl font-bold mb-6">LOKASI KAMI</h3>
            
            <div className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition mb-8">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d247.58752885764912!2d108.02537132147843!3d-6.842500808014274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwNTAnMzMuMSJTIDEwOMKwMDEnMzEuNCJF!5e0!3m2!1sid!2sid!4v1750179659207!5m2!1sid!2sid" 
                width="100%" 
                height="400" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Lokasi Mie Ancrit"
              ></iframe>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-red-600 p-3 mr-4 border-4 border-black">
                  <i className="fas fa-map-marker-alt text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-xl">ALAMAT</h4>
                  <p className="text-lg">524G+X5R Situraja, Kabupaten Sumedang, Jawa Barat</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-600 p-3 mr-4 border-4 border-black">
                  <i className="fas fa-phone text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-xl">TELEPON</h4>
                  <p className="text-lg">0813-2130-1127</p>
                  <p className="text-lg">0813-2130-1128</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-600 p-3 mr-4 border-4 border-black">
                  <i className="fas fa-clock text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-xl">JAM BUKA</h4>
                  <p className="text-lg">Setiap Hari: 10:00 - 22:00</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h3 className="text-3xl font-bold mb-6">KIRIM PESAN</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 font-bold text-lg">NAMA ANDA</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 border-4 border-black focus:outline-none focus:ring-2 focus:ring-red-600 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" 
                  placeholder="Masukkan nama Anda" 
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 font-bold text-lg">EMAIL</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 border-4 border-black focus:outline-none focus:ring-2 focus:ring-red-600 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" 
                  placeholder="Masukkan email Anda" 
                />
              </div>
              <div>
                <label htmlFor="phone" className="block mb-2 font-bold text-lg">NO. TELEPON</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full px-4 py-3 border-4 border-black focus:outline-none focus:ring-2 focus:ring-red-600 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" 
                  placeholder="Masukkan nomor telepon" 
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 font-bold text-lg">PESAN</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 border-4 border-black focus:outline-none focus:ring-2 focus:ring-red-600 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" 
                  placeholder="Tulis pesan Anda"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="bg-red-600 hover:bg-red-800 text-white font-bold py-4 px-8 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition"
              >
                KIRIM PESAN
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;