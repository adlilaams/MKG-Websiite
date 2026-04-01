import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    'Profesionalisme & Perhatian Detail',
    'Produk Ramah Lingkungan',
    'Kemitraan Jangka Panjang',
    'Mekanisme Cek & Keseimbangan',
    'Kenyamanan & Keamanan Klien',
    'Pengalaman Bertahun-tahun'
  ];

  return (
    <section id="about" className="section-padding bg-brand-light">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
              alt="Professional Team" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-brand-gold p-12 rounded-3xl text-white shadow-2xl hidden md:block">
            <div className="text-5xl font-serif font-bold mb-2">10+</div>
            <div className="text-sm uppercase tracking-widest font-bold">Tahun Pengalaman</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold font-bold tracking-widest text-xs uppercase mb-4 block">
            Tentang Kami
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-8 text-brand-dark">
            Membangun Hubungan Yang <br />
            <span className="italic text-brand-gold">Saling Menguntungkan.</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            PT. Mapanji Kamila Graha adalah perusahaan yang bergerak di bidang jasa kebersihan, pemeliharaan gedung, dan pengelolaan sampah. Sebagai bisnis yang berkembang dari usaha keluarga, kami fokus pada penciptaan manfaat bagi semua pihak yang terlibat.
          </p>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Setiap keputusan diambil sesuai dengan prosedur yang telah ditetapkan, dengan mekanisme cek dan keseimbangan yang menyeluruh di seluruh unit organisasi.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-gold" size={20} />
                <span className="text-sm font-medium text-brand-dark">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
