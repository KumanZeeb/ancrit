import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import TestimonialSection from './components/TestimonialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import OrderForm from './components/OrderForm';
import VoucherWheel from './components/Wheel';
import VoucherChecker from './components/VoucherChecker';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookies from 'js-cookie';

function OrderPage() {
  return (
    <div className="font-['Archivo'] bg-[#FFF9E6] text-black min-h-screen relative">
      <Navbar />
      <div className="pt-24 pb-12">
        <OrderForm />
      </div>
      <Footer />
    </div>
  );
}

function VoucherPage() {
  return (
    <div className="font-['Archivo'] bg-[#FFF9E6] text-black min-h-screen relative">
      <Navbar />
      <div className="pt-24 pb-12">
        <VoucherWheel />
      </div>
      <Footer />
    </div>
  );
}

function KasirPage() {
  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem('kasir_auth') === 'true' || Cookies.get('kasir_auth') === 'true'
  );

  useEffect(() => {
    const authStatus = localStorage.getItem('kasir_auth') === 'true' || 
                      Cookies.get('kasir_auth') === 'true';
    setAuthenticated(authStatus);
  }, []);

  if (!authenticated) {
    window.location.href = '/kasir-login';
    return null;
  }

  return (
    <div className="font-['Archivo'] bg-[#FFF9E6] text-black min-h-screen">
      <div className="pt-24 pb-12">
        <VoucherChecker />
      </div>
    </div>
  );
}

function HomePage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      section.style.opacity = '0';
      section.style.animation = 'fadeIn 0.5s ease-in forwards';
      section.style.animationDelay = '0.1s';
    });

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="font-['Archivo'] bg-[#FFF9E6] text-black overflow-x-hidden relative">
      {/* Background layers */}
      <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-br from-[#FF2E2E] to-[#d10000] z-1"></div>
      
      {/* Particles layer */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-2 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] text-6xl opacity-60 animate-float" style={{ textShadow: '1px 1px 0 #000' }}>🥢</div>
        <div className="absolute top-[30%] right-[15%] text-6xl opacity-60 animate-float" style={{ textShadow: '1px 1px 0 #000' }}>🍜</div>
        <div className="absolute top-[60%] left-[20%] text-6xl opacity-60 animate-float" style={{ textShadow: '1px 1px 0 #000' }}>🥟</div>
        <div className="absolute top-[40%] right-[10%] text-6xl opacity-60 animate-float" style={{ textShadow: '1px 1px 0 #000' }}>🥄</div>
        <div className="absolute top-[70%] right-[20%] text-6xl opacity-60 animate-float" style={{ textShadow: '1px 1px 0 #000' }}>🍲</div>
      </div>
      
      <div className="relative z-3">
        <Navbar />
        <Hero />
        <MenuSection />
        <AboutSection />
        <TestimonialSection />
        <ContactSection />
        <Footer />

        <FloatingButtons showScrollTop={showScrollTop} scrollToTop={scrollToTop} />
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/voucher" element={<VoucherPage />} />
          <Route path="/kasir" element={<KasirPage />} />
        </Routes>
      </Router>
      <ToastContainer position="bottom-center" />
    </>
  );
}

export default App;