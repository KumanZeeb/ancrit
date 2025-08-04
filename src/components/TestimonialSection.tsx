// src/components/TestimonialSection.jsx
import React from 'react';
import TestimonialCard from './TestimonialCard';

const TestimonialSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Budi Santoso",
      rating: 5,
      comment: "Mie pangsitnya enak banget! mie nya gurih dan pangsitnya enak banget gilaa. Sudah langganan sejak tahun lalu.",
      date: "2 hari yang lalu"
    },
    // ... tambahkan testimonial lainnya di sini
  ];

  return (
    <section id="testimoni" className="py-20 bg-[#FFF9E6] bg-[radial-gradient(#FFD700_1px,transparent_1px)] bg-[length:20px_20px]">
      <div className="container mx-auto px-4 relative z-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-black [text-shadow:2px_2px_0_#000,-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000]">TESTIMONI PELANGGAN</h2>
          <div className="w-40 h-2 bg-black mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">Apa kata mereka yang sudah mencicipi kelezatan mie pangsit level MAX kami</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-[#FFF9E6] text-black font-bold py-3 px-12 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition">
            LIHAT LEBIH BANYAK TESTIMONI
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;