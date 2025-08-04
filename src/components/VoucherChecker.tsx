import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function VoucherChecker() {
  const [voucherCode, setVoucherCode] = useState('');
  const [validVouchers, setValidVouchers] = useState<any[]>([]);
  const [verifiedVoucher, setVerifiedVoucher] = useState<any>(null);

  // Load vouchers from localStorage
  useEffect(() => {
    const loadVouchers = () => {
      const storedVouchers = JSON.parse(localStorage.getItem('vouchers') || '[]');
      setValidVouchers(storedVouchers.filter((v: any) => !v.used));
    };

    loadVouchers();
    window.addEventListener('storage', loadVouchers); // Listen for changes
    return () => window.removeEventListener('storage', loadVouchers);
  }, []);

  const verifyVoucher = () => {
    if (!voucherCode.trim()) {
      toast.error('🛑 Masukkan kode voucher!');
      return;
    }

    const foundVoucher = validVouchers.find(
      (v) => v.code === voucherCode.toUpperCase()
    );

    if (!foundVoucher) {
      toast.error('❌ Voucher tidak valid');
      setVerifiedVoucher(null);
      return;
    }

    if (foundVoucher.used) {
      toast.warning('⚠️ Voucher sudah dipakai');
      setVerifiedVoucher(null);
      return;
    }

    // Cek expired
    const isExpired = new Date(foundVoucher.expiresAt) < new Date();
    if (isExpired) {
      toast.error('⌛ Voucher sudah kadaluarsa');
      setVerifiedVoucher(null);
      return;
    }

    setVerifiedVoucher(foundVoucher);
    toast.success('✅ Voucher valid!');
  };

  const useVoucher = () => {
    if (!verifiedVoucher) return;

    // Update voucher status
    const updatedVouchers = JSON.parse(localStorage.getItem('vouchers') || '[]').map(
      (v: any) => (v.code === verifiedVoucher.code ? { ...v, used: true } : v)
    );

    localStorage.setItem('vouchers', JSON.stringify(updatedVouchers));
    setValidVouchers(updatedVouchers.filter((v: any) => !v.used));
    setVerifiedVoucher(null);
    setVoucherCode('');
    
    toast.success('🎉 Voucher berhasil dipakai!', {
      autoClose: 2000,
    });
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white border-4 border-black shadow-[4px_4px_0_black]">
      <h2 className="text-2xl font-bold mb-4 text-center">KASIR ANCRIT</h2>
      
      {/* Input Field */}
      <div className="mb-4">
        <input
          type="text"
          value={voucherCode}
          onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
          placeholder="Scan/Masukkan kode voucher"
          className="w-full p-3 border-2 border-black focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={verifyVoucher}
          className="flex-1 bg-black text-white py-3 font-bold hover:bg-gray-800 transition"
        >
          VALIDASI
        </button>
        <button
          onClick={useVoucher}
          disabled={!verifiedVoucher}
          className={`flex-1 py-3 font-bold ${
            verifiedVoucher
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          } transition`}
        >
          PAKAI
        </button>
      </div>

      {/* Voucher Info */}
      {verifiedVoucher && (
        <div className="p-4 bg-yellow-50 border-2 border-yellow-400 mb-4">
          <h3 className="font-bold">DETAIL VOUCHER:</h3>
          <p>🏷️ {verifiedVoucher.prize}</p>
          <p>📆 Exp: {new Date(verifiedVoucher.expiresAt).toLocaleDateString()}</p>
          {verifiedVoucher.minOrder > 0 && (
            <p>💰 Min. Order: Rp{verifiedVoucher.minOrder.toLocaleString()}</p>
          )}
        </div>
      )}

      {/* Active Vouchers List */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">VOUCHER AKTIF:</h3>
        <div className="max-h-40 overflow-y-auto border-2 border-black">
          {validVouchers.length > 0 ? (
            validVouchers.map((voucher) => (
              <div
                key={voucher.code}
                className="p-2 border-b border-black hover:bg-gray-100 cursor-pointer"
                onClick={() => setVoucherCode(voucher.code)}
              >
                <p className="font-bold">{voucher.prize}</p>
                <p className="text-sm font-mono">{voucher.code}</p>
              </div>
            ))
          ) : (
            <p className="p-2 text-gray-500">Tidak ada voucher aktif</p>
          )}
        </div>
      </div>
    </div>
  );
}