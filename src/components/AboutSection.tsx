// src/components/AboutSection.jsx
import React from 'react';

const AboutSection = () => {
  const features = [
    {
      icon: "fas fa-leaf",
      color: "text-green-600",
      title: "Bahan Segar",
      description: "Setiap hari kami memilih bahan-bahan terbaik untuk hidangan Anda"
    },
    // ... tambahkan fitur lainnya di sini
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 relative z-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 relative">
            <div className="border-5 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition">
              <img 
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                className="w-full h-96 object-cover hover:scale-105 transition duration-500" 
                alt="Dapur Kami" 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-yellow-400 p-4 border-3 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hidden lg:block animate-bounce">
              <p className="font-bold text-2xl text-black">SEJAK 2023!</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-black [text-shadow:2px_2px_0_#000,-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000]">
              TENTANG <span className="text-red-600">KAMI</span>
            </h2>
            <p className="mb-6 text-lg">Warung Mie Ancrit didirikan dengan misi menghadirkan mie pangsit autentik dengan cita rasa yang konsisten dan bahan-bahan berkualitas tinggi.</p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-[#FFF9E6] p-4 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <i className={`${feature.icon} text-3xl ${feature.color} mb-3`}></i>
                  <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
            
            <a 
              href="#contact" 
              className="inline-block bg-red-600 hover:bg-red-800 text-white font-bold py-3 px-8 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition"
            >
              HUBUNGI KAMI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;