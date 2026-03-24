/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { ShoppingCart, MapPin, ArrowRight, Star, Instagram, Twitter, Facebook, Youtube, Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-burgundy/90 backdrop-blur-lg py-4 border-b border-white/10" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter text-cream flex items-center gap-2">
          <span className="text-electric-red">V</span>ANTAGE
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {["Flavors", "Our Story", "Experience", "Shop"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm font-medium uppercase tracking-widest hover:text-gold transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 bg-electric-red hover:bg-burgundy-light text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 cursor-pointer">
            <ShoppingCart size={16} />
            Try Now
          </button>
          <button className="md:hidden text-cream" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-burgundy border-b border-white/10 p-6 flex flex-col gap-4"
        >
          {["Flavors", "Our Story", "Experience", "Shop"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-lg font-bold uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="w-full bg-electric-red text-white py-4 rounded-xl font-bold uppercase tracking-tighter">
            Try Now
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden cinematic-gradient grainy-texture">
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-red/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12 z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4"
          >
            The Unexplainable Experience
          </motion.span>
          <h1 className="text-6xl lg:text-8xl font-black leading-[0.9] mb-6 uppercase">
            Taste <br />
            <span className="text-electric-red italic">The Void.</span>
          </h1>
          <p className="text-lg text-cream/70 max-w-md mb-10 leading-relaxed">
            A flavor profile so unique, your brain won't know what hit it. Bold, mysterious, and absolutely addictive.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-cream text-burgundy px-8 py-4 rounded-full font-black uppercase tracking-tighter flex items-center gap-2 hover:bg-gold transition-all group cursor-pointer">
              Try It Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 hover:border-gold px-8 py-4 rounded-full font-black uppercase tracking-tighter transition-all cursor-pointer">
              Explore Flavors
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y, rotate, scale }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full scale-150" />
          <img 
            src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop" 
            alt="Vantage Can" 
            className="w-full max-w-[400px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] z-10 rounded-3xl"
            referrerPolicy="no-referrer"
          />
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass-card p-4 rounded-2xl hidden lg:block"
          >
            <div className="flex items-center gap-2 text-gold mb-1">
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
              <Star size={12} fill="currentColor" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-tighter text-cream">"Can't explain it, love it."</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-white/50" />
        <span className="text-[10px] uppercase tracking-[0.5em] opacity-50">Scroll</span>
      </motion.div>
    </section>
  );
};

const TrustStrip = () => {
  return (
    <div className="bg-burgundy-light py-8 border-y border-white/5 overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee items-center gap-12">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-2xl font-black uppercase tracking-tighter opacity-20">VANTAGE</span>
            <div className="flex items-center gap-2">
              <div className="flex text-gold">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Loved by millions</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-electric-red" />
            <span className="text-sm font-medium italic opacity-60">"The flavor of the future" - TechWeekly</span>
            <span className="w-2 h-2 rounded-full bg-electric-red" />
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductExperience = () => {
  const [activeFlavor, setActiveFlavor] = useState(0);
  const flavors = [
    {
      name: "Midnight Crimson",
      color: "bg-burgundy-light",
      accent: "text-electric-red",
      notes: "Dark Cherry, Vanilla, Mystery Spice",
      image: "https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=1964&auto=format&fit=crop"
    },
    {
      name: "Electric Gold",
      color: "bg-gold/20",
      accent: "text-gold",
      notes: "Citrus Spark, Honey, Botanical Essence",
      image: "https://images.unsplash.com/photo-1527960669566-f882ba85a4c6?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Neon Frost",
      color: "bg-blue-900/40",
      accent: "text-blue-400",
      notes: "Arctic Mint, Blue Raspberry, Ozone",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <section id="flavors" className="py-32 bg-burgundy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Collection</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Choose Your <br /><span className="text-electric-red">Vantage.</span></h2>
          </div>
          <p className="text-cream/50 max-w-xs text-sm leading-relaxed">
            Each flavor is a carefully guarded secret, designed to challenge your palate and redefine refreshment.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col gap-4">
            {flavors.map((flavor, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFlavor(idx)}
                className={`text-left p-8 rounded-3xl transition-all duration-500 border cursor-pointer ${activeFlavor === idx ? "bg-white/5 border-white/20 scale-105" : "bg-transparent border-transparent hover:bg-white/5 opacity-40"}`}
              >
                <h3 className={`text-2xl font-black uppercase mb-2 ${activeFlavor === idx ? flavor.accent : "text-cream"}`}>
                  {flavor.name}
                </h3>
                <p className="text-xs uppercase tracking-widest font-bold opacity-60">{flavor.notes}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 relative h-[600px] rounded-[40px] overflow-hidden group">
            <motion.div
              key={activeFlavor}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img 
                src={flavors[activeFlavor].image} 
                className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-110 transition-transform duration-1000"
                alt={flavors[activeFlavor].name}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                <div>
                  <h4 className="text-4xl font-black uppercase mb-4">{flavors[activeFlavor].name}</h4>
                  <div className="flex gap-4">
                    <button className="bg-electric-red text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter flex items-center gap-2 hover:bg-white hover:text-burgundy transition-all cursor-pointer">
                      Add to Cart
                    </button>
                    <button className="glass-card px-8 py-4 rounded-full font-black uppercase tracking-tighter flex items-center gap-2 cursor-pointer">
                      <MapPin size={18} />
                      Find Near You
                    </button>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 block mb-2">Flavor Intensity</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className={`w-8 h-1 rounded-full ${i <= 4 ? "bg-electric-red" : "bg-white/20"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BrandDNA = () => {
  return (
    <section id="our-story" className="py-32 bg-burgundy-light relative grainy-texture">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-gold/30" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-2 border-r-2 border-gold/30" />
          <img 
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop" 
            className="rounded-[40px] w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
            alt="Brand Story"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 rounded-[40px] ring-1 ring-white/10" />
        </div>

        <div>
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Origin</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">A Formula <br /><span className="text-electric-red">Unchanged.</span></h2>
          <p className="text-lg text-cream/70 mb-8 leading-relaxed">
            Born in a small laboratory in 1924, Vantage was never meant for the masses. It was a sensory experiment that went viral before the internet existed.
          </p>
          <p className="text-cream/50 mb-12 leading-relaxed">
            Today, we maintain the same secret blend of 23 rare botanicals and minerals. We don't follow trends; we create the void they fall into.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-3xl font-black text-gold mb-2">100+</h4>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Years of Mystery</p>
            </div>
            <div>
              <h4 className="text-3xl font-black text-gold mb-2">23</h4>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Secret Botanicals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ValueProps = () => {
  const props = [
    { title: "Unexplainable Taste", desc: "A flavor profile that defies categorization." },
    { title: "Premium Quality", desc: "Sourced from the finest natural ingredients." },
    { title: "Cultural Icon", desc: "More than a drink, it's a statement of identity." },
    { title: "Versatile Mix", desc: "Perfect alone, or as the soul of your cocktail." }
  ];

  return (
    <section className="py-32 bg-burgundy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {props.map((prop, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[40px] glass-card group"
            >
              <div className="w-12 h-12 bg-electric-red/20 rounded-2xl flex items-center justify-center mb-6 text-electric-red group-hover:bg-electric-red group-hover:text-white transition-all">
                <Star size={24} />
              </div>
              <h3 className="text-xl font-black uppercase mb-4">{prop.title}</h3>
              <p className="text-sm text-cream/50 leading-relaxed">{prop.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Lifestyle = () => {
  return (
    <section id="experience" className="py-32 bg-burgundy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-center">Live the <span className="text-gold">Vantage</span> Life.</h2>
      </div>
      
      <div className="flex gap-6 animate-marquee-slow">
        {[
          "https://images.unsplash.com/photo-1514525253361-bee8718a340b?q=80&w=1974&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1541532713592-66297495b6a3?q=80&w=1976&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop"
        ].map((img, idx) => (
          <div key={idx} className="min-w-[300px] md:min-w-[450px] aspect-[3/4] rounded-[40px] overflow-hidden relative group">
            <img src={img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Lifestyle" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-burgundy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
              <p className="text-lg font-black uppercase tracking-tighter">Moments that matter.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const LimitedEdition = () => {
  return (
    <section className="py-32 bg-electric-red grainy-texture relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <span className="bg-white text-electric-red px-4 py-1 rounded-full font-black uppercase tracking-[0.2em] text-[10px] mb-8 inline-block">Limited Drop</span>
        <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-12 leading-none">Vantage <br />Black Gold.</h2>
        <p className="text-xl font-bold mb-12 max-w-2xl mx-auto opacity-90">
          Infused with edible 24k gold flakes and aged in charred oak. Only 5,000 bottles worldwide.
        </p>
        
        <div className="flex justify-center gap-8 mb-16">
          {["02", "14", "45", "12"].map((val, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-4xl md:text-6xl font-black mb-2">{val}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">{["Days", "Hours", "Mins", "Secs"][idx]}</span>
            </div>
          ))}
        </div>

        <button className="bg-white text-electric-red px-12 py-6 rounded-full font-black uppercase tracking-tighter text-lg hover:scale-110 transition-transform shadow-2xl cursor-pointer">
          Secure Your Bottle
        </button>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-32 bg-burgundy relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Join the <span className="text-gold">Inner Circle.</span></h2>
        <p className="text-cream/50 mb-12 text-lg">Get early access to drops, secret events, and 15% off your first order.</p>
        
        <form className="relative max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="w-full bg-white/5 border border-white/10 rounded-full py-6 px-8 text-cream focus:outline-none focus:border-gold transition-colors font-bold uppercase tracking-widest text-xs"
          />
          <button className="absolute right-2 top-2 bottom-2 bg-gold text-burgundy px-8 rounded-full font-black uppercase tracking-tighter text-xs hover:bg-white transition-colors cursor-pointer">
            Join
          </button>
        </form>
        <p className="mt-6 text-[10px] uppercase tracking-widest opacity-30 font-bold">By joining, you agree to experience the unexplainable.</p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-burgundy-light pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <a href="#" className="text-4xl font-black tracking-tighter text-cream flex items-center gap-2 mb-8">
              <span className="text-electric-red">V</span>ANTAGE
            </a>
            <p className="text-cream/50 max-w-sm mb-8 leading-relaxed">
              Redefining the sensory experience since 1924. Bold flavors for those who dare to taste the void.
            </p>
            <div className="flex gap-6">
              <Instagram className="text-cream/50 hover:text-gold cursor-pointer transition-colors" />
              <Twitter className="text-cream/50 hover:text-gold cursor-pointer transition-colors" />
              <Facebook className="text-cream/50 hover:text-gold cursor-pointer transition-colors" />
              <Youtube className="text-cream/50 hover:text-gold cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h5 className="text-xs font-black uppercase tracking-[0.3em] text-gold mb-8">Explore</h5>
            <ul className="flex flex-col gap-4 text-sm font-bold uppercase tracking-widest opacity-50">
              <li className="hover:text-cream cursor-pointer transition-colors">Flavors</li>
              <li className="hover:text-cream cursor-pointer transition-colors">Our Story</li>
              <li className="hover:text-cream cursor-pointer transition-colors">Experience</li>
              <li className="hover:text-cream cursor-pointer transition-colors">Shop</li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-black uppercase tracking-[0.3em] text-gold mb-8">Support</h5>
            <ul className="flex flex-col gap-4 text-sm font-bold uppercase tracking-widest opacity-50">
              <li className="hover:text-cream cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-cream cursor-pointer transition-colors">Shipping</li>
              <li className="hover:text-cream cursor-pointer transition-colors">Returns</li>
              <li className="hover:text-cream cursor-pointer transition-colors">FAQ</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-30">© 2026 VANTAGE BEVERAGE CO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold opacity-30">
            <span className="hover:text-cream cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-cream cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-cream cursor-pointer transition-colors">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustStrip />
      <ProductExperience />
      <BrandDNA />
      <ValueProps />
      <Lifestyle />
      <LimitedEdition />
      <Newsletter />
      <Footer />
      
      {/* Global Styles for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-slow {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </div>
  );
}
