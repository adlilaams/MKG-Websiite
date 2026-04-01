import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Building Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-block text-brand-gold font-bold tracking-widest text-xs uppercase mb-4">
            PT. Mapanji Kamila Graha
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-brand-dark">
            Kebersihan Adalah <br />
            <span className="italic text-brand-gold">Cerminan</span> <br />
            Profesionalisme.
          </h1>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Kami menyediakan solusi kebersihan, pemeliharaan gedung, dan pengelolaan limbah yang komprehensif dengan standar kualitas tinggi dan produk ramah lingkungan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="btn-primary flex items-center justify-center gap-2 group">
              Layanan Kami
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#about" className="px-6 py-3 rounded-full border border-brand-dark text-brand-dark font-medium hover:bg-brand-dark hover:text-white transition-all duration-300 text-center">
              Tentang Kami
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-12 right-12 hidden lg:flex gap-12 bg-white/40 backdrop-blur-md p-8 rounded-2xl border border-white/20">
        <div className="text-center">
          <div className="text-3xl font-serif font-bold text-brand-dark">10+</div>
          <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Tahun Pengalaman</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-serif font-bold text-brand-dark">500+</div>
          <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Proyek Selesai</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-serif font-bold text-brand-dark">100%</div>
          <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">Kepuasan Klien</div>
        </div>
      </div>
    </section>
  );
}
