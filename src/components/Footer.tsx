import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-gold rounded-lg flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                MKG
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              PT. Mapanji Kamila Graha adalah mitra terpercaya untuk solusi kebersihan, pemeliharaan gedung, dan pengelolaan limbah di Jakarta.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Tautan Cepat</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-brand-gold transition-colors">Tentang Kami</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Layanan Kami</a></li>
              <li><a href="#articles" className="hover:text-brand-gold transition-colors">Artikel & Berita</a></li>
              <li><a href="#contact" className="hover:text-brand-gold transition-colors">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Layanan</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Cleaning Service</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Maintenance Building</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Waste Management</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Sertifikasi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-8">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Dapatkan informasi terbaru dan tips kebersihan dari kami.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="bg-gray-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-gold outline-none"
              />
              <button className="bg-brand-gold text-white px-4 py-2 rounded-lg hover:bg-white hover:text-brand-dark transition-all duration-300">
                Daftar
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-xs uppercase tracking-widest font-bold">
          <p>© {currentYear} PT. Mapanji Kamila Graha. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
