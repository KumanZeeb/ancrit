// src/components/MenuCard.tsx
import React from 'react';

interface MenuItem {
  name: string;
  price: string;
  description?: string;
  imageUrl?: string;
  badge?: {
    text: string;
    bgColor: string;
    textColor: string;
  };
  rating?: number;
  reviews?: number;
  level?: number;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isTopping?: boolean;
}

const MenuCard = () => {
  // Main menu items
  const mainMenuItems: MenuItem[] = [
    { 
      name: "MIE ANCRIT", 
      price: "10K",
      description: "Mie spesial dengan bumbu rahasia warisan turun-temurun",
      imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841",
      badge: {
        text: "BEST SELLER",
        bgColor: "bg-red-600",
        textColor: "text-white"
      },
      rating: 4.8,
      reviews: 156,
      level: 1,
      isSpicy: true
    },
    { 
      name: "PANGSIT NUKLIR", 
      price: "10K",
      description: "Pangsit goreng super pedas level nuklir",
      imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
      rating: 4.5,
      reviews: 98,
      level: 3,
      isSpicy: true
    },
    { 
      name: "BASRENG", 
      price: "5K",
      description: "Basreng pedas renyah dengan bumbu special",
      imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8",
      rating: 4.2,
      reviews: 87,
      level: 2,
      isSpicy: true
    },
    { 
      name: "CIRENG ISI", 
      price: "1K",
      description: "Cireng isi ayam pedas atau original",
      imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8",
      rating: 4.0,
      reviews: 65
    },
    { 
      name: "MINUMAN", 
      price: "2K",
      description: "Es teh, Jeruk, atau Air mineral",
      imageUrl: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256",
      rating: 4.3,
      reviews: 112,
      isVegetarian: true
    },
    { 
      name: "PENTOL", 
      price: "2K DAPET 3 BIJI",
      description: "Pentol bakso kenyal dengan saus kacang",
      imageUrl: "https://images.unsplash.com/photo-1561029471-b0d51a392d4a",
      rating: 4.6,
      reviews: 134,
      isVegetarian: true
    }
  ];

  // Topping items
  const toppingItems: MenuItem[] = [
    {
      name: "PENTOL",
      price: "2K per biji",
      description: "Tambahkan pentol ke pesanan Anda",
      isTopping: true
    },
    {
      name: "PANGSIT AYAM",
      price: "1K per biji",
      description: "Pangsit ayam original",
      isTopping: true
    },
    {
      name: "PANGSIT NUKLIR",
      price: "2K per biji",
      description: "Pangsit super pedas level nuklir",
      isTopping: true,
      level: 3,
      isSpicy: true
    }
  ];

  const renderCard = (item: MenuItem) => {
    const getSpiceEmoji = () => {
      if (!item.isSpicy) return null;
      if (item.level && item.level >= 3) return '🌶️🌶️🌶️';
      if (item.level && item.level >= 2) return '🌶️🌶️';
      return '🌶️';
    };

    return (
      <div 
        key={item.name} 
        className={`bg-white border-2 border-black shadow-[5px_5px_0_0_rgba(0,0,0,1)] hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-all duration-300 group relative ${item.isTopping ? 'bg-yellow-50' : ''}`}
      >
        {item.level && item.level > 0 && !item.isTopping && (
          <div className="absolute -top-3 -left-3 bg-red-600 text-white px-2 py-1 border-2 border-black font-bold z-10">
            Level {item.level}
          </div>
        )}

        {item.imageUrl && (
          <div className="relative overflow-hidden h-48 border-b-2 border-black">
            <img 
              src={item.imageUrl} 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
              alt={item.name}
              loading="lazy"
            />
            {item.badge && (
              <div className={`absolute top-4 right-4 ${item.badge.bgColor} ${item.badge.textColor} px-4 py-1 border-2 border-black font-bold`}>
                {item.badge.text}
              </div>
            )}
          </div>
        )}

        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-bold text-2xl">{item.name}</h3>
              {item.isVegetarian && (
                <span className="text-green-600 text-sm">🌱 Vegetarian</span>
              )}
            </div>
            <span className="text-red-600 font-bold text-2xl">Rp {item.price}</span>
          </div>
          
          {item.isSpicy && (
            <div className="flex items-center gap-2 mb-2">
              <span className="text-red-600">{getSpiceEmoji()}</span>
            </div>
          )}
          
          {item.description && <p className="mb-4">{item.description}</p>}
          
          {item.rating && (
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => {
                if (i < Math.floor(item.rating || 0)) {
                  return <i key={i} className="fas fa-star text-yellow-400 mr-1"></i>;
                } else if (i === Math.floor(item.rating || 0) && (item.rating || 0) % 1 !== 0) {
                  return <i key={i} className="fas fa-star-half-alt text-yellow-400 mr-1"></i>;
                } else {
                  return <i key={i} className="far fa-star text-yellow-400 mr-1"></i>;
                }
              })}
              {item.reviews && <span className="ml-2">({item.reviews} ulasan)</span>}
            </div>
          )}
          
          <div className="flex gap-2">
            <button 
              className="flex-1 bg-black text-white font-bold py-3 border-2 border-black hover:bg-red-600 hover:text-white transition"
              aria-label={`Pesan ${item.name}`}
            >
              {item.isTopping ? 'TAMBAH TOPPING' : 'PESAN SEKARANG'}
            </button>
            {!item.isTopping && (
              <button 
                className="w-10 bg-yellow-400 text-black font-bold py-3 border-2 border-black hover:bg-yellow-500 transition flex items-center justify-center"
                aria-label="Tambah ke favorit"
              >
                <i className="far fa-heart"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Main Menu Section */}
      <div>
        <h2 className="text-3xl font-bold mb-6 border-b-2 border-black pb-2">MENU UTAMA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainMenuItems.map(item => renderCard(item))}
        </div>
      </div>

      {/* Toppings Section */}
      <div>
        <h2 className="text-3xl font-bold mb-6 border-b-2 border-black pb-2">TOPPING TAMBAHAN</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toppingItems.map(item => renderCard(item))}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;