import { MessageSquare, MapPin, PenTool, Hammer, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Konsultasi",
    description: "Hubungi kami via WhatsApp untuk diskusi awal mengenai kebutuhan taman Anda."
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Survey Lokasi",
    description: "Tim kami akan datang langsung untuk mengukur lahan dan melihat kondisi lapangan."
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Desain & RAB",
    description: "Kami buatkan konsep desain dan penawaran harga yang sesuai dengan budget Anda."
  },
  {
    icon: <Hammer className="w-6 h-6" />,
    title: "Pengerjaan",
    description: "Proses eksekusi oleh tim profesional dengan pengawasan ketat untuk hasil maksimal."
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Finishing",
    description: "Pembersihan area dan edukasi cara perawatan agar taman tetap indah."
  }
];

export default function Workflow() {
  return (
    <section className="py-24 bg-nature">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Cara Kerja</h2>
          <h3 className="text-4xl font-bold text-gray-900">Proses Pengerjaan Kami</h3>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/20 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm text-center space-y-4 border border-gray-100"
              >
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                  {index + 1}
                </div>
                <div className="text-primary flex justify-center">{step.icon}</div>
                <h4 className="font-bold text-gray-900">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
