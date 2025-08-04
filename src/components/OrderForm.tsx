// src/components/OrderForm.tsx
import React, { useState } from 'react';

interface MenuItem {
  name: string;
  price: string;
}

interface FormData {
  nama: string;
  menu: string;
  opsi: string;
  lokasi: string;
  isGettingLocation: boolean;
  locationError: string | null;
}

const OrderForm: React.FC = () => {
  const menuItems: MenuItem[] = [
    { name: "MIE ANCRIT", price: "10K" },
    { name: "PANGSIT NUKLIR", price: "10K" },
    { name: "BASRENG", price: "5K" },
    { name: "CIRENG ISI", price: "1K" },
    { name: "MINUMAN", price: "2K" },
    { name: "PENTOL", price: "2K DAPET 3 BIJI" }
  ];

  const [formData, setFormData] = useState<FormData>({
    nama: '',
    menu: menuItems[0].name,
    opsi: 'Dine In',
    lokasi: '',
    isGettingLocation: false,
    locationError: null
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setFormData(prev => ({
        ...prev,
        locationError: "Geolocation tidak didukung di browser ini"
      }));
      return;
    }

    setFormData(prev => ({ ...prev, isGettingLocation: true, locationError: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          lokasi: `${latitude},${longitude}`,
          isGettingLocation: false
        }));
      },
      (error: GeolocationPositionError) => {
        let errorMessage = "Gagal mendapatkan lokasi";
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Izin lokasi ditolak. Silakan aktifkan izin lokasi di browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Informasi lokasi tidak tersedia.";
            break;
          case error.TIMEOUT:
            errorMessage = "Request lokasi timeout.";
            break;
        }
        setFormData(prev => ({
          ...prev,
          locationError: errorMessage,
          isGettingLocation: false
        }));
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.opsi === 'Dianterin' && !formData.lokasi) {
      alert("Silakan dapatkan lokasi terlebih dahulu!");
      return;
    }
    
    const nomorWa = '6281321301127';
    const mapsLink = formData.lokasi 
      ? `\n- Lokasi: https://maps.google.com/?q=${formData.lokasi}` 
      : '';
    
    const text = `Halo atmin, saya mau pesan:
    
📌 *Detail Pesanan*:
- Nama: ${formData.nama}
- Menu: ${formData.menu}
- Pilihan: ${formData.opsi}${mapsLink}

Gaskeun bang! 🚀`;

    window.open(`https://wa.me/${nomorWa}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FFF9E6] flex items-center justify-center p-4">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 space-y-4 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all"
      >
        <h2 className="text-3xl font-bold text-center [text-shadow:2px_2px_0_#000]">
          🍜 PESAN SEKARANG!
        </h2>

        {/* Input Nama */}
        <div>
          <label className="block font-bold text-lg">NAMA LU</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-red-600"
            placeholder="Contoh: Muhammad sumbul...."
            aria-required="true"
          />
        </div>

        {/* Pilihan Menu */}
        <div>
          <label className="block font-bold text-lg">PILIH MENU</label>
          <select
            name="menu"
            value={formData.menu}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-red-600"
            aria-label="Pilih menu"
          >
            {menuItems.map((item, index) => (
              <option key={index} value={item.name}>
                {item.name} (Rp {item.price})
              </option>
            ))}
          </select>
        </div>

        {/* Metode Pesan */}
        <div>
          <label className="block font-bold text-lg">CARANYA MAU GIMANA?</label>
          <select
            name="opsi"
            value={formData.opsi}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-red-600"
            aria-label="Pilih metode pesan"
          >
            <option value="Dine In">Makan di tempat (Dine In)</option>
            <option value="Dianterin">Dianterin ke lokasi saya</option>
          </select>
        </div>

        {/* Lokasi (muncul kalau pilih Dianterin) */}
        {formData.opsi === 'Dianterin' && (
          <div className="space-y-2">
            <label className="block font-bold text-lg">LOKASI LU</label>
            
            {formData.lokasi ? (
              <div className="p-2 bg-green-100 border border-green-400 text-green-700 rounded">
                Lokasi berhasil didapatkan!
                <div className="text-sm mt-1">
                  <a 
                    href={`https://maps.google.com/?q=${formData.lokasi}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                    aria-label="Lihat lokasi di peta"
                  >
                    Lihat di Peta
                  </a>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={getLocation}
                disabled={formData.isGettingLocation}
                className={`w-full py-3 border-2 border-black font-bold ${
                  formData.isGettingLocation 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-yellow-400 hover:bg-yellow-500'
                }`}
                aria-label="Dapatkan lokasi saya"
              >
                {formData.isGettingLocation ? 'Mendapatkan Lokasi...' : '📌 Dapatkan Lokasi Saya'}
              </button>
            )}

            {formData.locationError && (
              <div className="p-2 bg-red-100 border border-red-400 text-red-700 rounded">
                {formData.locationError}
              </div>
            )}

            <div className="text-xs text-gray-600">
              *Klik tombol di atas untuk mengizinkan akses lokasi
            </div>
          </div>
        )}

        {/* Tombol Submit */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
          aria-label="Kirim pesan via WhatsApp"
        >
          🚀 KIRIM VIA WHATSAPP
        </button>
      </form>
    </div>
  );
};

export default OrderForm;