import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <img src="logo.png" alt="Logo Mie Ancrit" className="mx-auto mb-8 w-64 h-auto" />
        <p className="text-xl md:text-2xl mb-4 max-w-2xl mx-auto font-bold">
          "Terbaik kedua karena yang pertama dan utama hanya Tuhan Yang Maha Esa"
        </p>
        <Link 
          to="/order"
          className="bg-white hover:bg-yellow-300 text-black font-bold py-4 px-12 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 inline-block hover:scale-105"
        >
          GASS ORDER
        </Link>
      </div>
    </section>
  );
};

export default Hero;