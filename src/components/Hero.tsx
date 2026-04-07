import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    subtitle: "Keahlian Kolam Koi",
    title: "Kolam Koi Artistik & Menenangkan",
    description: "Hadirkan harmoni air dan keindahan ikan koi dengan sistem filtrasi modern di rumah Anda.",
    image: "https://platinumadisentosa.com/wp-content/uploads/2025/02/Ternyata-Begini-Cara-Membuat-Kolam-Ikan-Ideal-dan-Nyaman-1536x864.jpg",
  },
  {
    id: 2,
    subtitle: "Desain Landscape",
    title: "Taman Asri & Estetik",
    description: "Transformasi lahan menjadi taman impian yang indah, rapi, dan memberikan kesegaran alami.",
    image: "https://dpa79oyyyfxcd.cloudfront.net/laravel/design/20b70250-67fa-43ee-a247-41a22a23dd0f.png",
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0">
            <img 
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover object-center"
              style={{ imageRendering: 'auto' }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative h-full container mx-auto px-6 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 w-full">
              {/* Left column empty as requested */}
              <div className="hidden md:block" />
              
              {/* Right column with text */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center md:text-left text-white space-y-4"
              >
                <span className="inline-block text-primary-light font-semibold tracking-wider uppercase text-xs">
                  {slides[current].subtitle}
                </span>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight font-display">
                  {slides[current].title}
                </h1>
                <p className="text-base md:text-lg text-gray-200 max-w-md">
                  {slides[current].description}
                </p>
                <div className="pt-2">
                  <a 
                    href="#layanan"
                    className="inline-block bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-semibold text-sm transition-all transform hover:scale-105"
                  >
                    Lihat Layanan
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index ? "bg-white w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
