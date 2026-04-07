import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-nature">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=800&auto=format&fit=crop" 
              alt="Landscape Work" 
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary/10 rounded-2xl -z-0" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Tentang Kami</h2>
              <h3 className="text-4xl font-bold text-gray-900 leading-tight">
                Seniman Taman Landscape: Ahli Landscape & Taman Profesional
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Kami adalah tim profesional yang berdedikasi untuk menciptakan ruang terbuka yang indah, fungsional, dan menenangkan. Dengan pengalaman bertahun-tahun di industri landscape, kami memahami bahwa setiap taman adalah karya seni yang unik.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Jasa Tukang Taman",
                "Desain & Pembuatan Taman",
                "Kolam Koi & Ikan Hias",
                "Vertical Garden",
                "Custom Sesuai Kebutuhan",
                "Maintenance & Perawatan"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="text-gray-600 italic border-l-4 border-primary pl-4">
                "Kami memberikan solusi lengkap dari konsep desain awal hingga pemeliharaan rutin, memastikan taman Anda tetap prima sepanjang waktu."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
