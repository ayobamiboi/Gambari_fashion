import { useState, useEffect } from 'react';
import { 
  Scissors, 
  Crown, 
  Sparkles, 
  Ruler, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  ArrowRight,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="flex flex-col">
          <span className={`font-serif text-2xl font-bold tracking-tight ${scrolled ? 'text-burgundy' : 'text-white'}`}>Gambari</span>
          <span className={`text-[10px] uppercase tracking-[0.3em] font-light ${scrolled ? 'text-gold' : 'text-gold-light'}`}>Fashion Design</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium tracking-wide hover:text-gold transition-colors ${scrolled ? 'text-neutral-700' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/2348060685437" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-burgundy text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-burgundy-dark transition-all shadow-md"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-burgundy" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? 'text-burgundy' : 'text-white'} /> : <Menu className={scrolled ? 'text-burgundy' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t border-neutral-100"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-neutral-800 hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="bg-burgundy text-white text-center py-3 rounded-xl font-bold mt-2"
              >
                Book Your Outfit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src="https://i.ibb.co/zVWyW6p0/IMG-3964.jpg" 
        alt="Gambari Fashion Design Hero" 
        className="w-full h-full object-cover object-center brightness-90"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <motion.span 
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-gold-light text-xs md:text-sm uppercase font-semibold mb-6 block"
        >
          Excellence in Every Stitch
        </motion.span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-6 tracking-tight drop-shadow-2xl">
          Gambari <span className="text-gold italic">Fashion</span> Design
        </h1>
        <p className="text-white/90 text-lg md:text-2xl mb-12 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
          Experience the art of custom tailoring where <span className="text-gold font-medium">tradition</span> meets <span className="text-gold font-medium">modern elegance</span>.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/2348060685437?text=Hello%20Gambari%20Fashion%2C%20I%20want%20to%20book%20an%20appointment" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-gold-light transition-all flex items-center justify-center gap-3 shadow-2xl shadow-gold/20 group"
          >
            Book Appointment <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a 
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            href="#services" 
            className="border border-white/40 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest transition-all text-center backdrop-blur-sm"
          >
            Explore Services
          </motion.a>
        </div>
      </motion.div>
    </div>

    {/* Decorative Elements */}
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-70">
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent"
      ></motion.div>
      <span className="text-[10px] text-gold-light uppercase tracking-[0.4em] font-medium">Discover More</span>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="section-padding bg-white relative overflow-hidden">
    <div className="fabric-texture absolute inset-0 opacity-5"></div>
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
      {/* Left side: Image */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-lg shadow-neutral-200/50">
          <img 
            src="https://i.ibb.co/jkZV78QX/IMG-4015.jpg" 
            alt="Gambari Fashion Design Craftsmanship" 
            className="w-full h-auto object-cover aspect-[4/5] md:aspect-auto"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      {/* Right side: Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex flex-col gap-6"
      >
        <div>
          <span className="text-burgundy font-semibold tracking-[0.2em] uppercase text-xs mb-3 block">About Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
            Elevating Your Style with <span className="text-gold italic">Precision</span>
          </h2>
        </div>
        
        <div className="space-y-6 text-neutral-600 text-lg leading-relaxed font-light">
          <p>
            At Gambari Fashion Design & Cloth Customization, we focus on creating well-fitted, stylish clothing that brings out your confidence. Every outfit is carefully made with attention to detail, quality materials, and a clean finish.
          </p>
          <p>
            We take pride in understanding our customers’ needs and turning their ideas into outfits that truly represent them. Whether it’s traditional wear or modern styles, we ensure each piece is made to fit perfectly and look exceptional.
          </p>
          <p className="font-medium text-neutral-900 italic border-l-4 border-gold pl-6 py-2">
            "Our aim is simple — to deliver fashion that feels personal, comfortable, and timeless."
          </p>
        </div>

        <div className="pt-4">
          <a 
            href="https://wa.me/2348060685437?text=Hello%20Gambari%20Fashion%2C%20I%20want%20to%20book%20an%20appointment" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-neutral-900 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-burgundy transition-all group"
          >
            Contact Us <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: 'Custom Sewing',
      desc: 'Personalized tailoring for unique outfits that reflect your personal style.',
      icon: Scissors,
      color: 'bg-burgundy'
    },
    {
      title: 'Traditional Wear',
      desc: 'Exquisite Agbada, Senator, and Native wears crafted with cultural precision.',
      icon: Crown,
      color: 'bg-gold'
    },
    {
      title: 'Modern Fashion',
      desc: 'Contemporary designs for corporate, casual, and high-fashion events.',
      icon: Sparkles,
      color: 'bg-neutral-800'
    },
    {
      title: 'Alterations',
      desc: 'Expert adjustments to ensure your favorite clothes fit you perfectly.',
      icon: Ruler,
      color: 'bg-burgundy-dark'
    }
  ];

  return (
    <section id="services" className="section-padding bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold tracking-widest uppercase text-xs mb-4 block">What We Offer</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900">Our Premium Services</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-neutral-100 group"
            >
              <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:rotate-6 transition-transform shadow-lg`}>
                <s.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-neutral-900 tracking-tight">{s.title}</h3>
              <p className="text-neutral-500 text-base leading-relaxed font-light">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<null | { url: string; caption: string }>(null);

  const images = [
    {
      url: 'https://i.ibb.co/QFJK0bKD/27719511-66af-489b-89ed-5afdd5d78478.jpg',
      caption: 'Bespoke Traditional Attire'
    },
    {
      url: 'https://i.ibb.co/qV9fSJC/5ba44f68-0a04-49ed-a029-1d5e6fc9a3d3.jpg',
      caption: 'Modern Custom Fit'
    },
    {
      url: 'https://i.ibb.co/c9t5v40/IMG-3855.jpg',
      caption: 'Premium Agbada Design'
    },
    {
      url: 'https://i.ibb.co/ynjzW4sM/7d0ad2ed-9869-485d-b111-a14a6d0f9f98.jpg',
      caption: 'Modern Senator Wear'
    },
    {
      url: 'https://i.ibb.co/JwKQQFxf/0590f52c-bfab-46f2-95d7-1a694a1f05b2.jpg',
      caption: 'Bespoke Native Outfit'
    },
    {
      url: 'https://i.ibb.co/60D8gZQJ/ad37181c-da00-41c5-9d39-f943893d98c2.jpg',
      caption: 'Custom Tailored Suit'
    }
  ];

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-burgundy font-semibold tracking-widest uppercase text-xs mb-4 block">Portfolio</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900">The Masterpiece Gallery</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group cursor-pointer relative overflow-hidden rounded-3xl shadow-lg"
              onClick={() => setSelectedImage(img)}
            >
              <div className="aspect-square overflow-hidden">
                <motion.img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-gold font-semibold uppercase tracking-[0.3em] text-[10px] mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">View Project</span>
                  <h3 className="text-white font-serif text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{img.caption}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.url} 
                alt={selectedImage.caption} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="section-padding bg-burgundy relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 -skew-x-12 translate-x-1/2"></div>
    <div className="max-w-7xl mx-auto relative z-10 text-center">
      <div className="max-w-3xl mx-auto">
        <span className="text-gold font-semibold tracking-widest uppercase text-xs mb-4 block">Get In Touch</span>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8">Ready to Start Your <br /><span className="text-gold italic">Style Journey?</span></h2>
        <p className="text-white/70 text-lg mb-12 font-light leading-relaxed">
          Whether it's a wedding, a corporate event, or a casual upgrade, we are here to bring your vision to life. Reach out to us for consultations and bookings.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
          <a href="https://wa.me/2348060685437" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 group cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all relative">
              <Phone size={28} />
              <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-burgundy group-hover:border-gold transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">WhatsApp & Call</p>
              <p className="text-white text-xl font-bold">+234 806 068 5437</p>
            </div>
          </a>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Lokoja,+Kogi+State,+Nigeria" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-4 group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
              <MapPin size={28} />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Our Location</p>
              <p className="text-white text-xl font-bold">Lokoja, Kogi State, Nigeria</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-neutral-950 text-white py-16 px-6 md:px-12">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 border-b border-white/10 pb-12">
      <div className="text-center md:text-left">
        <h2 className="font-serif text-3xl font-bold mb-2">Gambari</h2>
        <p className="text-gold uppercase tracking-[0.3em] text-[10px] font-light">Fashion Design & Customization</p>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs uppercase tracking-widest">
      <p>© 2026 Gambari Fashion Design. All Rights Reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
