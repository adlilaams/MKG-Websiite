import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, User } from 'lucide-react';

export default function App() {
  const articles = [
    {
      title: 'Gerakan Revolusi Hijau oleh Muhammadiyah pada Lahan Wakaf Produktif',
      date: 'Aug 2023',
      author: 'Admin',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
      link: 'https://muhammadiyah.or.id/2023/08/gerakan-revolusi-hijau-oleh-muhammadiyah-pada-lahan-wakaf-produktif/'
    },
    {
      title: 'Pentingnya Kebersihan Gedung Pasca Pandemi',
      date: 'Jan 2024',
      author: 'Admin',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      link: '#'
    },
    {
      title: 'Tips Pengelolaan Sampah Mandiri di Area Perkantoran',
      date: 'Feb 2024',
      author: 'Admin',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      
      {/* Articles Section */}
      <section id="articles" className="section-padding bg-brand-light">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-gold font-bold tracking-widest text-xs uppercase mb-4 block">
                Artikel & Berita
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-brand-dark">
                Wawasan Terbaru <br />
                <span className="italic text-brand-gold">Dari Industri Kami.</span>
              </h2>
            </div>
            <a href="#" className="flex items-center gap-2 text-brand-dark font-bold text-sm uppercase tracking-widest hover:text-brand-gold transition-colors">
              Lihat Semua Artikel
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 uppercase tracking-widest font-bold">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {article.author}
                    </div>
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-6 text-brand-dark line-clamp-2 group-hover:text-brand-gold transition-colors">
                    {article.title}
                  </h3>
                  <a 
                    href={article.link} 
                    className="flex items-center gap-2 text-brand-dark font-bold text-sm uppercase tracking-widest group-hover:text-brand-gold transition-colors"
                  >
                    Baca Selengkapnya
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}
