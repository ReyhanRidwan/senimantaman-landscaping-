import { Instagram, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary-light">senimantamanlandscape</h3>
            <p className="text-gray-400 leading-relaxed">
              Jasa profesional desain dan pembuatan taman, kolam koi, dan landscape berkualitas tinggi untuk hunian dan bisnis Anda.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/senimantamanlandscape/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Layanan</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#layanan" className="hover:text-primary-light transition-colors">Taman Minimalis</a></li>
              <li><a href="#layanan" className="hover:text-primary-light transition-colors">Taman Tropis</a></li>
              <li><a href="#layanan" className="hover:text-primary-light transition-colors">Vertical Garden</a></li>
              <li><a href="#layanan" className="hover:text-primary-light transition-colors">Kolam Koi</a></li>
              <li><a href="#layanan" className="hover:text-primary-light transition-colors">Hardscape</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Navigasi</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-primary-light transition-colors">Beranda</a></li>
              <li><a href="#tentang" className="hover:text-primary-light transition-colors">Tentang Kami</a></li>
              <li><a href="#portfolio" className="hover:text-primary-light transition-colors">Portfolio</a></li>
              <li><a href="https://wa.me/6289687960494" className="hover:text-primary-light transition-colors">Kontak</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Kontak Kami</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-primary-light shrink-0" />
                <span>089 6879 604 94</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary-light shrink-0" />
                <span>Jabodetabek / Jawa Barat</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-primary-light shrink-0" />
                <span>info@senimantaman.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} senimantamanlandscape. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
