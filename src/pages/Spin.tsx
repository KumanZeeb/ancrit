import Wheel from '../components/Wheel';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function SpinPage() {
  return (
    <div className="min-h-screen bg-[#FFF9E6] flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8 text-black">VOUCHER ROULETTE</h1>
      <Wheel />
      <ToastContainer position="bottom-center" />
    </div>
  );
}