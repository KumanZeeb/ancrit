import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';
import Confetti from 'react-confetti';

const prizes = [
  { name: 'DISKON 1K', chance: 300, color: '#22C55E' },
  { name: 'DISKON 2K', chance: 200, color: '#22C55E' },
  { name: 'PANGSIT AYAM', chance: 150, color: '#FF2E2E' },
  { name: 'ES TEH GRATIS', chance: 120, color: '#3B82F6' },
  { name: 'PANGSIT NUKLIR', chance: 100, color: '#FF0000' },
  { name: 'DISKON 50%', chance: 30, color: '#8B5CF6' },
  { name: 'MIE GRATIS', chance: 50, color: '#F97316' },
  { name: 'JATAH MALAM', chance: 5, color: '#000000' }
];

const MAX_SPINS = 3;

const Wheel = () => {
  const [spinning, setSpinning] = useState(false);
  const [spinsLeft, setSpinsLeft] = useState(MAX_SPINS);
  const [showHistory, setShowHistory] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  const controls = useAnimation();
  const radius = 150;
  const center = { x: 150, y: 150 };

  // Initialize spins from cookies
  useEffect(() => {
    const today = dayjs().format('YYYY-MM-DD');
    const lastSpinDate = Cookies.get('lastSpinDate');
    const savedSpins = Cookies.get('spinsLeft');

    if (lastSpinDate !== today) {
      setSpinsLeft(MAX_SPINS);
      Cookies.set('lastSpinDate', today, { expires: 1 });
      Cookies.set('spinsLeft', MAX_SPINS.toString(), { expires: 1 });
      Cookies.set('userWins', JSON.stringify([]), { expires: 30 }); // Reset riwayat harian
    } else if (savedSpins) {
      setSpinsLeft(parseInt(savedSpins));
    }

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getUserWins = () => {
    const wins = Cookies.get('userWins');
    return wins ? JSON.parse(wins) : [];
  };

  const renderWheel = () => {
    const segments = prizes.length;
    const angle = 2 * Math.PI / segments;

    return prizes.map((prize, i) => {
      const startAngle = i * angle;
      const endAngle = (i + 1) * angle;
      const textAngle = startAngle + angle / 2;
      const textX = center.x + radius * 0.6 * Math.cos(textAngle);
      const textY = center.y + radius * 0.6 * Math.sin(textAngle);

      return (
        <g key={i}>
          <path
            d={`
              M ${center.x},${center.y}
              L ${center.x + radius * Math.cos(startAngle)},${center.y + radius * Math.sin(startAngle)}
              A ${radius},${radius} 0 0,1 ${center.x + radius * Math.cos(endAngle)},${center.y + radius * Math.sin(endAngle)}
              Z
            `}
            fill={prize.color}
            stroke="#000"
            strokeWidth="2"
          />
          <text
            x={textX}
            y={textY}
            fill="white"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="12"
            fontWeight="bold"
            transform={`rotate(${textAngle * 180 / Math.PI + 90},${textX},${textY})`}
          >
            {prize.name}
          </text>
        </g>
      );
    });
  };

  const spinWheel = async () => {
    if (spinning || spinsLeft <= 0) return;
    
    setSpinning(true);
    const winnerIndex = Math.floor(Math.random() * prizes.length);
    const rotations = 5;
    const segmentAngle = 360 / prizes.length;
    const targetAngle = -(rotations * 360 + winnerIndex * segmentAngle);
    
    // Adjust speed based on spins left (semakin sedikit spin, semakin lambat)
    const spinDuration = 3 + (MAX_SPINS - spinsLeft) * 1.5;
    
    await controls.start({
      rotate: targetAngle,
      transition: {
        duration: spinDuration,
        ease: [0.16, 1, 0.3, 1]
      }
    });
    
    // Save winner data
    const winnerData = {
      prize: prizes[winnerIndex].name,
      date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      code: `ANC-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      claimed: false
    };
    
    const userWins = getUserWins();
    userWins.unshift(winnerData); // Add to beginning of array
    
    Cookies.set('userWins', JSON.stringify(userWins), { expires: 30 });
    
    // Update spins left
    const newSpinsLeft = spinsLeft - 1;
    setSpinsLeft(newSpinsLeft);
    Cookies.set('spinsLeft', newSpinsLeft.toString(), { expires: 1 });
    
    // Show confetti
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
    
    toast.success(
      <div className="text-center">
        <p className="font-bold text-lg">🎉 MENANG! 🎉</p>
        <p className="text-xl my-2">{prizes[winnerIndex].name}</p>
        <p className="text-sm">Kode: {winnerData.code}</p>
        <button 
          className="mt-2 px-4 py-1 bg-green-600 text-white rounded text-sm"
          onClick={() => {
            navigator.clipboard.writeText(winnerData.code);
            toast.info('Kode voucher disalin!');
          }}
        >
          Salin Kode
        </button>
      </div>,
      { autoClose: 8000 }
    );
    
    setSpinning(false);
  };

  const claimVoucher = (index: number) => {
    const userWins = getUserWins();
    userWins[index].claimed = true;
    Cookies.set('userWins', JSON.stringify(userWins), { expires: 30 });
    toast.success('Voucher berhasil diklaim!');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100 relative">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <div className="w-full max-w-3xl">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">WHEEL OF FORTUNE</h1>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            {showHistory ? 'Tutup Riwayat' : 'Lihat Riwayat'}
          </button>
        </div>

        {showHistory ? (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <h2 className="text-xl font-bold mb-4">Riwayat Voucher Anda</h2>
            {getUserWins().length === 0 ? (
              <p className="text-gray-500">Belum ada riwayat kemenangan</p>
            ) : (
              <div className="space-y-3">
                {getUserWins().map((win: any, index: number) => (
                  <div key={index} className={`p-3 rounded-lg border ${win.claimed ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold">{win.prize}</p>
                        <p className="text-sm text-gray-600">Kode: {win.code}</p>
                        <p className="text-xs text-gray-500">{win.date}</p>
                      </div>
                      {!win.claimed ? (
                        <button
                          onClick={() => claimVoucher(index)}
                          className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                        >
                          Klaim
                        </button>
                      ) : (
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm">
                          Terklaim
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-red-600"></div>
              </div>
              
              <motion.div
                className="mx-auto"
                animate={controls}
                style={{
                  width: radius * 2,
                  height: radius * 2,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <svg width="100%" height="100%" viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
                  {renderWheel()}
                  <circle cx={center.x} cy={center.y} r="30" fill="#fff" stroke="#000" strokeWidth="2" />
                  <text 
                    x={center.x} 
                    y={center.y} 
                    textAnchor="middle" 
                    dominantBaseline="middle" 
                    fontWeight="bold"
                  >
                    SPIN
                  </text>
                </svg>
              </motion.div>
            </div>

            <div className="flex flex-col items-center mt-6">
              <button
                onClick={spinWheel}
                disabled={spinning || spinsLeft <= 0}
                className={`px-8 py-3 rounded-full font-bold text-lg ${
                  spinning ? 'bg-gray-400' : spinsLeft > 0 ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-400'
                }`}
              >
                {spinning ? 'SPINNING...' : `SPIN (${spinsLeft} LEFT)`}
              </button>

              <div className="mt-4 text-sm text-gray-600">
                {spinsLeft === 2 && 'Kecepatan spin akan lebih lambat di spin berikutnya!'}
                {spinsLeft === 1 && 'Spin terakhir! Akan lebih lambat lagi!'}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-2 w-full max-w-md mx-auto">
              {prizes.map((prize, i) => (
                <div 
                  key={i}
                  className="p-2 rounded-md text-center text-xs font-bold"
                  style={{ backgroundColor: prize.color, color: '#fff' }}
                >
                  {prize.name}
                  <div className="text-white">{(prize.chance / 1000 * 100).toFixed(1)}%</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wheel;