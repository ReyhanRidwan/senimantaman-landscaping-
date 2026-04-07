import { ShieldCheck, Clock, Users, BadgeDollarSign } from "lucide-react";
import { motion } from "motion/react";

const usps = [
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Konsultasi & Survey Gratis",
    description: "Kami memberikan layanan survey lokasi dan konsultasi desain tanpa biaya tambahan."
  },
  {
    icon: <BadgeDollarSign className="w-8 h-8" />,
    title: "Desain Sesuai Budget",
    description: "Kami fleksibel dalam menyesuaikan desain taman dengan anggaran yang Anda miliki."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Tim Profesional",
    description: "Dikerjakan oleh tenaga ahli berpengalaman yang mengutamakan kualitas dan detail."
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Tepat Waktu",
    description: "Pengerjaan rapi, terstruktur, dan selesai sesuai dengan jadwal yang disepakati."
  }
];

export default function USP() {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {usps.map((usp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center space-y-4"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-4">
                {usp.icon}
              </div>
              <h4 className="text-xl font-bold">{usp.title}</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                {usp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
