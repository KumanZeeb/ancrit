// src/components/FloatingButtons.tsx
import React from 'react';

interface FloatingButtonsProps {
  showScrollTop: boolean;
  scrollToTop: () => void;
}

const FloatingButtons: React.FC<FloatingButtonsProps> = ({ showScrollTop, scrollToTop }) => {
  return (
    <>
      <a 
        href="https://wa.me/6281321301127" 
        className="fixed bottom-8 right-8 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all z-50"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </a>
      
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-24 right-8 bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all z-50"
          aria-label="Scroll to top"
        >
          <i className="fas fa-arrow-up text-2xl"></i>
        </button>
      )}
    </>
  );
};

export default FloatingButtons;