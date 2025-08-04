import React from "react";

interface MenuItem {
  id: number;
  title: string;
  price: string;
  description: string;
  imageUrl: string;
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

const menuItems: MenuItem[] = [
  {
    id: 1,
    title: "MIE ANCRIT SPECIAL",
    price: "10K",
    description: "Mie homemade dengan pangsit isi udang dan daging ayam pilihan, kuah kaldu ayam spesial.",
    imageUrl: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    badge: { text: "BEST SELLER", bgColor: "bg-red-500", textColor: "text-white" },
    rating: 4.8,
    reviews: 247,
    level: 1,
    isSpicy: true
  },
  {
    id: 2,
    title: "PANGSIT NUKLIR",
    price: "10K",
    description: "Pangsit goreng super pedas level nuklir dengan isian daging dan bumbu rahasia.",
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    badge: { text: "PEDAS!", bgColor: "bg-yellow-300", textColor: "text-black" },
    rating: 4.5,
    reviews: 189,
    level: 3,
    isSpicy: true
  },
  {
    id: 3,
    title: "BASRENG",
    price: "5K",
    description: "Basreng pedas renyah dengan bumbu special, pilihan cemilan terbaik.",
    imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    rating: 4.3,
    reviews: 156,
    level: 2,
    isSpicy: true
  },
  {
    id: 4,
    title: "CIRENG ISI",
    price: "1K",
    description: "Cireng isi ayam atau keju, garing luar lembut dalam.",
    imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    rating: 4.0,
    reviews: 98
  },
  {
    id: 5,
    title: "MINUMAN",
    price: "2K",
    description: "Es teh, jeruk, atau air mineral pilihan.",
    imageUrl: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    rating: 4.2,
    reviews: 210,
    isVegetarian: true
  },
  {
    id: 6,
    title: "PENTOL",
    price: "2K DAPET 3 BIJI",
    description: "Pentol bakso kenyal dengan saus kacang spesial.",
    imageUrl: "https://images.unsplash.com/photo-1561029471-b0d51a392d4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    rating: 4.6,
    reviews: 178,
    isVegetarian: true
  }
];

const toppingItems: MenuItem[] = [
  {
    id: 7,
    title: "PENTOL",
    price: "2K per biji",
    description: "Tambahkan pentol ke pesanan Anda",
    imageUrl: "https://images.unsplash.com/photo-1561029471-b0d51a392d4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    isTopping: true
  },
  {
    id: 8,
    title: "PANGSIT AYAM",
    price: "1K per biji",
    description: "Pangsit ayam original",
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    isTopping: true
  },
  {
    id: 9,
    title: "PANGSIT NUKLIR",
    price: "2K per biji",
    description: "Pangsit super pedas level nuklir",
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
    isTopping: true,
    level: 3,
    isSpicy: true
  }
];

const Card = ({ item }: { item: MenuItem }) => (
  <div className={`border-4 border-black shadow-[8px_8px_0_0_black] hover:shadow-[4px_4px_0_0_black] transition-all ${item.isTopping ? 'bg-amber-100' : 'bg-white'} p-1`}>
    <div className="relative">
      <img
        src={item.imageUrl}
        alt={item.title}
        className="h-48 w-full object-cover border-b-4 border-black"
      />
      {item.badge && (
        <span className={`absolute top-2 left-2 text-xs font-bold px-3 py-1 border-2 border-black ${item.badge.bgColor} ${item.badge.textColor} shadow-[3px_3px_0_0_black]`}>
          {item.badge.text}
        </span>
      )}
      {item.isSpicy && item.level && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 border-2 border-black shadow-[3px_3px_0_0_black] flex items-center">
          🔥 Level {item.level}
        </div>
      )}
      {item.isVegetarian && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 border-2 border-black shadow-[3px_3px_0_0_black]">
          🌱 Vegetarian
        </div>
      )}
    </div>
    <div className="p-3">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-extrabold text-black">{item.title}</h2>
        <span className="text-sm bg-yellow-300 text-black px-3 py-1 border-2 border-black font-bold">
          {item.price}
        </span>
      </div>
      <p className="text-gray-800 text-sm mb-3">{item.description}</p>
      
      {item.rating && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t-2 border-black">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 fill-current ${star <= item.rating! ? 'text-yellow-400' : 'text-gray-300'}`}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-700 ml-1 font-bold">{item.rating.toFixed(1)} ({item.reviews})</span>
          </div>
          {item.isTopping && (
            <span className="text-xs bg-black text-white px-3 py-1 border-2 border-black font-bold">+ ADD</span>
          )}
        </div>
      )}
    </div>
  </div>
);

const MenuSection = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 bg-white">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-black mb-3 underline decoration-red-500 decoration-4">MENU MAKANAN</h1>
        <div className="w-32 h-2 bg-black mx-auto"></div>
      </div>

      {menuItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {menuItems.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center border-4 border-black p-8 bg-red-50">
          <img
            src="https://ouch-cdn2.icons8.com/uv17EOdKvuKH1-uZ23xfTzBJHK8r9h6BIeEFSw4dTxU/rs:fit:256:279/czM6Ly9pY29uczgvZXNzZW50aWFscy9uby1kYXRhLnN2Zw.png"
            alt="No Menu"
            className="mx-auto w-64 border-4 border-black"
          />
          <p className="text-gray-800 mt-4 font-bold">MENU BELUM TERSEDIA</p>
        </div>
      )}

      {toppingItems.length > 0 && (
        <>
          <div className="text-center mb-12 mt-20">
            <h2 className="text-4xl font-extrabold text-black mb-3 underline decoration-amber-400 decoration-4">TOPPING TAMBAHAN</h2>
            <div className="w-32 h-2 bg-black mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {toppingItems.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      <div className="text-center text-sm text-black mt-20 p-6 bg-yellow-100 border-4 border-black max-w-2xl mx-auto shadow-[8px_8px_0_0_black]">
        <p className="mb-3 font-bold">
          MAAF, HP ATM IN MASIH RUSAK JADI GAMBAR BELUM LENGKAP 😓
        </p>
        <p className="font-extrabold text-red-600 text-lg">
          TAPI KALO MAU LIAT LANGSUNG, <span className="underline">DATENG AJA KE WARUNG!</span> 🍜🔥
        </p>
      </div>
    </div>
  );
};

export default MenuSection;