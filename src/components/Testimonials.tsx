import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Budi Santoso",
    location: "Jakarta Selatan",
    text: "Hasil kerjanya sangat rapi. Taman minimalis di rumah saya jadi terlihat sangat mewah dan asri. Timnya juga sangat komunikatif.",
    rating: 5
  },
  {
    name: "Siska Amelia",
    location: "Bekasi",
    text: "Puas sekali dengan kolam koi buatan Seniman Taman. Airnya jernih dan desainnya sangat artistik. Sangat direkomendasikan!",
    rating: 5
  },
  {
    name: "Hendra Wijaya",
    location: "Tangerang",
    text: "Vertical garden di kantor kami jadi pusat perhatian. Pengerjaan cepat dan tanaman yang dipilih sangat berkualitas.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm">Testimoni</h2>
          <h3 className="text-4xl font-bold text-gray-900">Apa Kata Klien Kami</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-nature p-8 rounded-2xl space-y-6 relative"
            >
              <div className="flex gap-1 text-yellow-500">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 italic leading-relaxed">
                "{item.text}"
              </p>
              <div>
                <h4 className="font-bold text-gray-900">{item.name}</h4>
                <p className="text-gray-500 text-sm">{item.location}</p>
              </div>
              <div className="absolute top-8 right-8 text-6xl text-primary/10 font-serif">
                "
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
