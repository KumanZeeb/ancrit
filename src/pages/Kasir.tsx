import { useState } from 'react';
import VoucherChecker from '../components/VoucherChecker';
import Navbar from '../components/Navbar';

export default function KasirPage() {
  const [activeTab, setActiveTab] = useState<'voucher' | 'transaksi'>('voucher');

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Tab Menu */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('voucher')}
          className={`py-4 px-6 font-bold ${
            activeTab === 'voucher' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'
          }`}
        >
          Verifikasi Voucher
        </button>
        <button
          onClick={() => setActiveTab('transaksi')}
          className={`py-4 px-6 font-bold ${
            activeTab === 'transaksi' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'
          }`}
        >
          Transaksi
        </button>
      </div>

      {/* Konten */}
      <div className="container mx-auto p-4">
        {activeTab === 'voucher' ? (
          <VoucherChecker />
        ) : (
          <div className="bg-white p-6 rounded-lg shadow mt-4">
            <h2 className="text-xl font-bold mb-4">Daftar Transaksi</h2>
            {/* Isi daftar transaksi bisa ditambah di sini */}
          </div>
        )}
      </div>
    </div>
  );
}