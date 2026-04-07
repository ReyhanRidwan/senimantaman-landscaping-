import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1592150621344-82841b6f9302?q=80&w=1920&auto=format&fit=crop" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary-dark/80 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Wujudkan Taman Impian Anda Sekarang
          </h2>
          <p className="text-xl text-white/80">
            Konsultasikan kebutuhan landscape Anda dengan tim ahli kami secara gratis.
          </p>
          <div className="pt-6">
            <a 
              href="https://wa.me/6289687960494"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-primary hover:bg-gray-100 px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-2xl"
            >
              <MessageCircle fill="currentColor" />
              Chat WhatsApp Sekarang
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
