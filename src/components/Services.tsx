import { motion } from 'motion/react';
import { Sparkles, Building2, Trash2, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Cleaning Service',
      description: 'Layanan kebersihan menyeluruh untuk kantor, gedung, dan area komersial dengan standar kualitas tinggi.',
      icon: <Sparkles className="text-brand-gold" size={32} />,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800',
      href: '#'
    },
    {
      title: 'Maintenance Building',
      description: 'Pemeliharaan rutin dan perbaikan infrastruktur gedung untuk menjaga nilai aset dan kenyamanan penghuni.',
      icon: <Building2 className="text-brand-gold" size={32} />,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      href: '#'
    },
    {
      title: 'Waste Management',
      description: 'Pengelolaan limbah yang bertanggung jawab dan ramah lingkungan untuk menciptakan lingkungan yang sehat.',
      icon: <Trash2 className="text-brand-gold" size={32} />,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
      href: '#'
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-gold font-bold tracking-widest text-xs uppercase mb-4 block">
              Layanan Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-brand-dark">
              Solusi Komprehensif Untuk <br />
              <span className="italic text-brand-gold">Gedung & Lingkungan</span> Anda.
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            Kami mengutamakan kerja sama yang saling menguntungkan bagi karyawan, perusahaan, dan klien dengan mekanisme cek dan keseimbangan yang menyeluruh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative bg-brand-light rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-brand-dark">{service.title}</h3>
                <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                  {service.description}
                </p>
                <a 
                  href={service.href} 
                  className="flex items-center gap-2 text-brand-dark font-bold text-sm uppercase tracking-widest group-hover:text-brand-gold transition-colors"
                >
                  Selengkapnya
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
