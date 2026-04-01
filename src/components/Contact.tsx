import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-bold tracking-widest text-xs uppercase mb-4 block">
              Kontak Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-8 text-brand-dark">
              Mari Berkolaborasi <br />
              <span className="italic text-brand-gold">Dengan Kami.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Kami berkomitmen untuk memberikan layanan terbaik dengan standar kualitas yang tinggi. Mari berkolaborasi dengan kami untuk menciptakan lingkungan yang lebih bersih dan sehat.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center text-brand-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold mb-1 text-brand-dark">Alamat Kantor</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Crown Palace Business Park Blok C 16-17 <br />
                    Jl. Prof. DR. Soepomo, SH. No. 231, Tebet, Jakarta Selatan.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center text-brand-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold mb-1 text-brand-dark">Telepon</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">0811 9120 969</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center text-brand-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold mb-1 text-brand-dark">Email</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">admin@mapanjikamilagraha.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center text-brand-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold mb-1 text-brand-dark">Jam Kerja</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Senin - Jumat: 09.00 - 16.00 WIB</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-brand-light p-10 rounded-3xl border border-gray-100 shadow-xl"
          >
            <h3 className="text-2xl font-serif font-bold mb-8 text-brand-dark">Kirim Pesan</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Nama Lengkap</label>
                  <input type="text" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email</label>
                  <input type="email" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Layanan</label>
                <select className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors">
                  <option>Cleaning Service</option>
                  <option>Maintenance Building</option>
                  <option>Waste Management</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Pesan</label>
                <textarea rows={4} className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="Bagaimana kami bisa membantu Anda?"></textarea>
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 group">
                Kirim Pesan
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
