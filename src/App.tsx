import React, { useState, useEffect } from 'react';
import { 
  MapPin, Clock, Star, Phone, Menu as MenuIcon, X, 
  Utensils, Coffee, ShoppingBag, Accessibility, 
  ChevronRight, MessageCircle, Info, CheckCircle2,
  Instagram, Facebook
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowMobileCTA(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen || isMenuModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, isMenuModalOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col relative font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isMobileMenuOpen ? 'glass-nav py-3' : 'bg-transparent py-4 md:py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0 flex items-center gap-3 relative z-50">
              <div className="flex flex-col">
                <span className={`font-serif font-bold text-xl md:text-2xl tracking-wide leading-tight ${scrolled || isMobileMenuOpen ? 'text-brand-green-dark' : 'text-white'}`}>
                  Shree Krishna
                </span>
                <span className={`text-[9px] md:text-[10px] font-medium tracking-[0.2em] uppercase ${scrolled || isMobileMenuOpen ? 'text-brand-gold' : 'text-brand-gold-light'}`}>
                  Veg Diet
                </span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-10">
              {['About', 'Menu', 'Reviews', 'Gallery', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className={`text-sm font-medium tracking-wide uppercase transition-colors ${scrolled ? 'text-brand-dark hover:text-brand-gold' : 'text-white/90 hover:text-white'}`}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#menu" 
                className={`px-6 py-2.5 rounded-sm font-medium text-sm tracking-wide uppercase transition-all ${
                  scrolled 
                    ? 'bg-brand-green-dark text-white hover:bg-brand-green' 
                    : 'bg-brand-gold text-brand-dark hover:bg-white'
                }`}
              >
                Order Now
              </a>
            </div>

            <div className="md:hidden flex items-center relative z-50">
              <button 
                onClick={toggleMobileMenu} 
                className={`p-2 -mr-2 ${scrolled || isMobileMenuOpen ? 'text-brand-dark' : 'text-white'}`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <div 
          className={`md:hidden fixed inset-0 bg-brand-cream z-40 transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ top: '60px', height: 'calc(100dvh - 60px)' }}
        >
          <div className="flex flex-col h-full px-6 py-8 overflow-y-auto pb-32">
            <div className="space-y-6 flex-grow">
              {['About', 'Menu', 'Reviews', 'Gallery', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={closeMobileMenu} 
                  className="block text-3xl font-serif text-brand-dark hover:text-brand-gold border-b border-brand-gold/10 pb-4"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="mt-8 space-y-4">
              <a 
                href="#menu" 
                onClick={closeMobileMenu}
                className="flex items-center justify-center w-full bg-brand-green-dark text-white px-6 py-4 rounded-sm font-medium tracking-wide uppercase text-sm"
              >
                Order Now
              </a>
              <a 
                href="tel:09004472007" 
                className="flex items-center justify-center w-full border border-brand-dark text-brand-dark px-6 py-4 rounded-sm font-medium tracking-wide uppercase text-sm gap-2"
              >
                <Phone size={18} />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[100dvh] min-h-[500px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 md:mt-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-1.5 border border-brand-gold/50 rounded-full mb-6 md:mb-8 bg-black/20 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
              <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-brand-gold-light">100% Pure Vegetarian</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-4 md:mb-6 leading-[1.15] md:leading-[1.1]">
              A Tradition of <br/>
              <span className="text-brand-gold italic">Taste & Purity</span>
            </h1>
            <p className="text-base md:text-xl text-white/90 mb-8 md:mb-12 max-w-2xl mx-auto font-light tracking-wide px-2">
              Experience authentic Indian flavors at Worli's favorite family dining destination. Serving delicious meals with 20+ years of trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center px-4 sm:px-0">
              <a href="#menu" className="bg-brand-gold hover:bg-white text-brand-dark px-8 py-3.5 md:py-4 rounded-sm font-medium tracking-wide uppercase transition-colors w-full sm:w-auto text-sm text-center">
                Explore Menu
              </a>
              <a 
                href="https://maps.google.com/maps?q=18.993256205606563,72.82046328505045" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="border border-white/40 hover:border-white bg-black/20 hover:bg-black/40 backdrop-blur-sm text-white px-8 py-3.5 md:py-4 rounded-sm font-medium tracking-wide uppercase transition-colors w-full sm:w-auto text-sm flex items-center justify-center gap-2"
              >
                <MapPin size={16} />
                Get Directions
              </a>
            </div>
          </div>
        </section>

        {/* Quick Info Bar */}
        <section className="bg-brand-cream-dark border-b border-brand-gold/10 py-6 md:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-8 divide-x-0 md:divide-x divide-brand-gold/20">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left md:justify-center">
                <Star className="text-brand-gold flex-shrink-0" size={24} strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-brand-dark">3.9 Rating</h3>
                  <p className="text-[10px] md:text-xs tracking-wide uppercase text-brand-dark/60 mt-0.5 md:mt-1">991+ Reviews</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left md:justify-center border-l border-brand-gold/20 md:border-none pl-4 md:pl-0">
                <Clock className="text-brand-green flex-shrink-0" size={24} strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-brand-dark">8 AM – 12 AM</h3>
                  <p className="text-[10px] md:text-xs tracking-wide uppercase text-brand-dark/60 mt-0.5 md:mt-1">Mon closes at 11 PM</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left md:justify-center pt-4 md:pt-0 border-t border-brand-gold/20 md:border-none">
                <Info className="text-brand-saffron flex-shrink-0" size={24} strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-brand-dark">₹200–₹400</h3>
                  <p className="text-[10px] md:text-xs tracking-wide uppercase text-brand-dark/60 mt-0.5 md:mt-1">Per person</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left md:justify-center pt-4 md:pt-0 border-t border-l border-brand-gold/20 md:border-none pl-4 md:pl-0">
                <Phone className="text-brand-dark flex-shrink-0" size={24} strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-brand-dark">090044 72007</h3>
                  <p className="text-[10px] md:text-xs tracking-wide uppercase text-brand-dark/60 mt-0.5 md:mt-1">Reservations</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Highlights */}
        <section id="about" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Our Offerings</span>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-4 md:mb-6">Everything You Need</h2>
            <div className="w-12 md:w-16 h-px bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-8 md:p-10 border border-brand-cream-dark hover:border-brand-gold/30 transition-colors group">
              <ShoppingBag size={28} strokeWidth={1} className="text-brand-gold mb-5 md:mb-6 group-hover:scale-110 transition-transform md:w-8 md:h-8" />
              <h3 className="text-xl md:text-2xl font-serif text-brand-dark mb-4 md:mb-6">Dining Options</h3>
              <ul className="space-y-3 md:space-y-4">
                {['Dine-in', 'Takeaway', 'Delivery', 'No-contact delivery', 'Drive-through', 'Kerbside Pickup'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-dark/70 text-sm">
                    <CheckCircle2 size={16} className="text-brand-green mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 md:p-10 border border-brand-cream-dark hover:border-brand-gold/30 transition-colors group">
              <Accessibility size={28} strokeWidth={1} className="text-brand-green mb-5 md:mb-6 group-hover:scale-110 transition-transform md:w-8 md:h-8" />
              <h3 className="text-xl md:text-2xl font-serif text-brand-dark mb-4 md:mb-6">Accessibility</h3>
              <ul className="space-y-3 md:space-y-4">
                {['Wheelchair-accessible entrance', 'Wheelchair-accessible seating', 'Wheelchair-accessible parking', 'LGBTQ+ Friendly', 'Casual & Family-Friendly'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-dark/70 text-sm">
                    <CheckCircle2 size={16} className="text-brand-green mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 md:p-10 border border-brand-cream-dark hover:border-brand-gold/30 transition-colors group">
              <Coffee size={28} strokeWidth={1} className="text-brand-saffron mb-5 md:mb-6 group-hover:scale-110 transition-transform md:w-8 md:h-8" />
              <h3 className="text-xl md:text-2xl font-serif text-brand-dark mb-4 md:mb-6">Highlights</h3>
              <ul className="space-y-3 md:space-y-4">
                {['Breakfast, Lunch & Dinner', 'Great Coffee & Tea', 'Great Desserts', 'Catering Available', 'Reservations Accepted'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-dark/70 text-sm">
                    <CheckCircle2 size={16} className="text-brand-green mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-16 md:py-24 bg-brand-cream-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Culinary Excellence</span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-4 md:mb-6">Featured Delicacies</h2>
              <div className="w-12 md:w-16 h-px bg-brand-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                { name: 'Punjabi Special Thali', price: '₹250', desc: 'A grand feast featuring paneer, dal, mixed veg, rice, roti, sweet, and accompaniments.', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { name: 'Paneer Tikka Masala', price: '₹220', desc: 'Grilled paneer cubes simmered in a rich, creamy, and spicy tomato-based gravy.', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { name: 'South Indian Dosa', price: '₹120', desc: 'Crispy golden crepe served with flavorful sambar and fresh coconut chutney.', img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { name: 'Mix Veg Curry', price: '₹180', desc: 'A healthy and delicious medley of seasonal vegetables cooked in Indian spices.', img: 'https://images.unsplash.com/photo-1582515073490-39981397c445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { name: 'Dal Fry & Butter Roti', price: '₹150', desc: 'Comforting yellow lentils tempered with ghee and spices, served with hot butter rotis.', img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
                { name: 'Ussal Pav', price: '₹90', desc: 'A spicy and flavorful Maharashtrian sprouted curry served with soft bread rolls.', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              ].map((dish, i) => (
                <div key={i} className="bg-white group flex flex-col h-full">
                  <div className="h-56 md:h-64 overflow-hidden relative flex-shrink-0">
                    <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm p-1.5 shadow-sm">
                      <div className="w-4 h-4 border border-green-600 flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 md:p-8 border border-t-0 border-brand-cream-dark flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2 md:mb-3">
                      <h3 className="text-lg md:text-xl font-serif text-brand-dark pr-2">{dish.name}</h3>
                      <span className="text-base md:text-lg font-serif text-brand-gold whitespace-nowrap">{dish.price}</span>
                    </div>
                    <p className="text-brand-dark/60 text-sm mb-6 md:mb-8 line-clamp-2 leading-relaxed flex-grow">{dish.desc}</p>
                    <div className="flex mt-auto">
                      <a 
                        href={`https://wa.me/918591922976?text=Hi,%20I%20would%20like%20to%20order%20${encodeURIComponent(dish.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white py-2.5 text-[10px] md:text-xs tracking-wider uppercase transition-colors font-medium flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={14} className="md:w-4 md:h-4" />
                        Order Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 md:mt-16 text-center">
              <button 
                onClick={() => setIsMenuModalOpen(true)}
                className="inline-flex items-center gap-2 text-brand-dark font-medium tracking-wide uppercase text-xs md:text-sm hover:text-brand-gold transition-colors pb-1 border-b border-brand-dark hover:border-brand-gold"
              >
                View Full Menu <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-brand-green-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <img src="https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Pattern" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Our Legacy</span>
                <h2 className="text-3xl md:text-5xl font-serif mb-6 md:mb-8">Why Dine With Us?</h2>
                <p className="text-white/70 mb-8 md:mb-12 text-base md:text-lg font-light leading-relaxed">For over two decades, Hotel Shree Krishna has been serving Worli with uncompromising quality, authentic taste, and a warm family atmosphere.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 md:gap-y-8 gap-x-6">
                  {[
                    { title: '100% Pure Veg', desc: 'Strictly vegetarian kitchen ensuring purity.' },
                    { title: 'Affordable Pricing', desc: 'Great taste that doesn\'t break the bank.' },
                    { title: 'Family Environment', desc: 'A welcoming space for all generations.' },
                    { title: 'Quick Service', desc: 'Hot, fresh food served without the wait.' },
                    { title: 'Large Seating Area', desc: 'Comfortable space for groups and parties.' },
                    { title: '20+ Years Trust', desc: 'A legacy of taste and quality in Mumbai.' }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-3 md:gap-4">
                      <CheckCircle2 size={18} className="text-brand-gold flex-shrink-0 mt-1 md:w-5 md:h-5" strokeWidth={1.5} />
                      <div>
                        <h4 className="font-serif text-lg md:text-xl mb-1">{feature.title}</h4>
                        <p className="text-xs md:text-sm text-white/50 font-light">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative lg:ml-10 order-1 lg:order-2 max-w-md mx-auto lg:max-w-none">
                <div className="aspect-[4/5] overflow-hidden border border-white/10 p-2">
                  <img src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Thali" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-8 bg-brand-gold text-brand-dark p-6 md:p-8 shadow-2xl">
                  <div className="text-4xl md:text-5xl font-serif mb-1 md:mb-2">20+</div>
                  <div className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em]">Years of<br/>Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-16 md:py-24 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
              <div>
                <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Testimonials</span>
                <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-4 md:mb-6">What Our Guests Say</h2>
                <div className="flex items-center gap-4">
                  <div className="text-4xl md:text-5xl font-serif text-brand-dark">3.9</div>
                  <div>
                    <div className="flex text-brand-gold mb-1">
                      <Star size={16} fill="currentColor" className="md:w-[18px] md:h-[18px]" />
                      <Star size={16} fill="currentColor" className="md:w-[18px] md:h-[18px]" />
                      <Star size={16} fill="currentColor" className="md:w-[18px] md:h-[18px]" />
                      <Star size={16} fill="currentColor" className="md:w-[18px] md:h-[18px]" />
                      <Star size={16} className="text-gray-300 md:w-[18px] md:h-[18px]" />
                    </div>
                    <div className="text-[10px] md:text-xs tracking-wide uppercase text-brand-dark/60">Based on 991 Google Reviews</div>
                  </div>
                </div>
              </div>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Hotel+Shree+Krishna+Veg+Diet+Worli+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-3.5 md:py-3 text-xs md:text-sm tracking-wide uppercase transition-colors flex items-center justify-center gap-2 font-medium"
              >
                Write a Review
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { text: "Tasty food and good staff at reasonable price. The ambiance is very family-friendly and welcoming.", author: "Rahul D.", date: "2 weeks ago" },
                { text: "Clean place with good service. We tried the South Indian dishes and they were authentic and delicious.", author: "Sneha P.", date: "1 month ago" },
                { text: "Punjabi Special Thali was delicious. Huge portions and very fulfilling. Will definitely visit again with family.", author: "Amit K.", date: "3 months ago" }
              ].map((review, i) => (
                <div key={i} className="bg-white p-8 md:p-10 border border-brand-cream-dark flex flex-col">
                  <div className="text-brand-gold mb-5 md:mb-6 flex gap-1">
                    {[1,2,3,4,5].map(star => <Star key={star} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-brand-dark/80 mb-6 md:mb-8 font-serif text-base md:text-lg italic leading-relaxed flex-grow">"{review.text}"</p>
                  <div className="flex items-center justify-between border-t border-brand-cream-dark pt-5 md:pt-6">
                    <div className="font-medium text-brand-dark text-xs md:text-sm tracking-wide uppercase">{review.author}</div>
                    <div className="text-[10px] md:text-xs text-brand-dark/50">{review.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Atmosphere</span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-4 md:mb-6">A Glimpse of Shree Krishna</h2>
              <div className="w-12 md:w-16 h-px bg-brand-gold mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <img src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Thali" className="w-full h-40 sm:h-56 md:h-80 object-cover hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="South Indian" className="w-full h-40 sm:h-56 md:h-80 object-cover hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Interior" className="w-full h-40 sm:h-56 md:h-80 object-cover hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Restaurant" className="w-full h-40 sm:h-56 md:h-80 object-cover hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
            </div>
          </div>
        </section>

        {/* Contact & Map */}
        <section id="contact" className="py-16 md:py-24 bg-brand-cream-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
              <div>
                <span className="text-brand-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3 md:mb-4 block">Location</span>
                <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-8 md:mb-12">Visit Us</h2>
                
                <div className="space-y-8 md:space-y-10">
                  <div className="flex gap-4 md:gap-6">
                    <MapPin size={24} className="text-brand-gold flex-shrink-0 mt-1 md:w-6 md:h-6 w-5 h-5" strokeWidth={1.5} />
                    <div>
                      <h4 className="font-serif text-xl md:text-2xl text-brand-dark mb-2 md:mb-3">Address</h4>
                      <p className="text-brand-dark/70 leading-relaxed font-light text-sm md:text-base">
                        Besides Hotel Four Seasons, Shroff House,<br />
                        163 & 167, Dr Elijah Moses Rd,<br />
                        Opposite Jijamata Nagar,<br />
                        Worli, Mumbai, Maharashtra 400018
                      </p>
                      <p className="text-[10px] md:text-xs tracking-wide uppercase text-brand-gold mt-3 md:mt-4">Plus Code: XRVC+85 Mumbai</p>
                    </div>
                  </div>

                  <div className="flex gap-4 md:gap-6">
                    <Phone size={24} className="text-brand-gold flex-shrink-0 mt-1 md:w-6 md:h-6 w-5 h-5" strokeWidth={1.5} />
                    <div>
                      <h4 className="font-serif text-xl md:text-2xl text-brand-dark mb-2 md:mb-3">Contact</h4>
                      <p className="text-brand-dark/70 font-light text-lg md:text-xl">090044 72007</p>
                    </div>
                  </div>

                  <div className="flex gap-4 md:gap-6">
                    <Clock size={24} className="text-brand-gold flex-shrink-0 mt-1 md:w-6 md:h-6 w-5 h-5" strokeWidth={1.5} />
                    <div>
                      <h4 className="font-serif text-xl md:text-2xl text-brand-dark mb-2 md:mb-3">Hours</h4>
                      <div className="text-brand-dark/70 font-light text-sm md:text-base">
                        <p>Tue - Sun: 8:00 AM – 12:00 AM</p>
                        <p>Monday: 8:00 AM – 11:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4">
                  <a 
                    href="https://maps.google.com/maps?q=18.993256205606563,72.82046328505045"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-brand-green-dark hover:bg-brand-green text-white px-8 py-4 text-xs md:text-sm tracking-wide uppercase transition-colors font-medium text-center"
                  >
                    Get Directions
                  </a>
                  <a 
                    href="tel:09004472007"
                    className="w-full sm:w-auto border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-4 text-xs md:text-sm tracking-wide uppercase transition-colors font-medium text-center"
                  >
                    Reserve Table
                  </a>
                </div>
              </div>

              <div className="h-[350px] md:h-[500px] border border-brand-gold/20 p-2 bg-white">
                <iframe 
                  src="https://maps.google.com/maps?q=18.993256205606563,72.82046328505045&hl=en&z=16&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-green-dark text-white pt-16 md:pt-20 pb-24 md:pb-12 border-t-4 border-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex flex-col mb-6 md:mb-8">
                <span className="font-serif font-bold text-2xl md:text-3xl text-white leading-tight">
                  Shree Krishna
                </span>
                <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-brand-gold">
                  Veg Diet
                </span>
              </div>
              <p className="text-white/60 max-w-sm mb-6 md:mb-8 font-light leading-relaxed text-sm md:text-base">
                Serving authentic, pure vegetarian delicacies in Worli, Mumbai. A perfect destination for family dining with a legacy of taste and quality.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-brand-dark transition-all">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-brand-dark transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-5 md:mb-6 text-brand-gold">Quick Links</h4>
              <ul className="space-y-3 md:space-y-4">
                {['About Us', 'Our Menu', 'Reviews', 'Gallery', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.split(' ')[0].toLowerCase()}`} className="text-white/60 hover:text-brand-gold transition-colors text-xs md:text-sm tracking-wide uppercase">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-5 md:mb-6 text-brand-gold">Opening Hours</h4>
              <ul className="space-y-3 md:space-y-4 text-white/60 font-light text-sm md:text-base">
                <li className="flex justify-between border-b border-white/10 pb-3 md:pb-4">
                  <span>Tue - Sun</span>
                  <span className="text-white">8:00 AM – 12:00 AM</span>
                </li>
                <li className="flex justify-between pt-1 md:pt-2">
                  <span>Monday</span>
                  <span className="text-white">8:00 AM – 11:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-white/40 text-xs md:text-sm font-light">
              &copy; {new Date().getFullYear()} Hotel Shree Krishna (Veg Diet). All rights reserved.
            </p>
            <div className="flex gap-6 md:gap-8 text-xs md:text-sm text-white/40 font-light">
              <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA Bar */}
      <div className={`md:hidden fixed bottom-0 left-0 right-0 bg-brand-cream border-t border-brand-gold/20 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50 px-2 py-2 flex justify-between gap-2 pb-safe transition-transform duration-300 ease-in-out ${showMobileCTA ? 'translate-y-0' : 'translate-y-full'}`}>
        <a 
          href="https://wa.me/918591922976?text=Hi,%20I%20would%20like%20to%20place%20an%20order"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-brand-gold text-brand-dark py-3.5 text-[10px] sm:text-xs tracking-wider uppercase font-medium flex items-center justify-center gap-1.5 rounded-sm"
        >
          <ShoppingBag size={14} />
          Order
        </a>
        <a 
          href="tel:09004472007"
          className="flex-1 bg-brand-green-dark text-white py-3.5 text-[10px] sm:text-xs tracking-wider uppercase font-medium flex items-center justify-center gap-1.5 rounded-sm"
        >
          <Phone size={14} />
          Call
        </a>
        <a 
          href="#contact"
          className="flex-1 border border-brand-dark text-brand-dark py-3.5 text-[10px] sm:text-xs tracking-wider uppercase font-medium flex items-center justify-center gap-1.5 rounded-sm bg-white"
        >
          <MapPin size={14} />
          Map
        </a>
      </div>

      {/* Full Menu Modal */}
      {isMenuModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMenuModalOpen(false)}
          ></div>
          <div className="relative bg-brand-cream w-full max-w-4xl max-h-[90vh] rounded-sm shadow-2xl flex flex-col overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-brand-gold/20 bg-white">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif text-brand-dark">Full Menu</h2>
                <p className="text-xs tracking-wide uppercase text-brand-gold mt-1">Hotel Shree Krishna</p>
              </div>
              <button 
                onClick={() => setIsMenuModalOpen(false)}
                className="p-2 text-brand-dark/60 hover:text-brand-dark hover:bg-brand-cream-dark rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 md:p-8 flex-grow">
              <div className="space-y-12">
                {/* Category 1 */}
                <div>
                  <h3 className="text-xl font-serif text-brand-dark border-b border-brand-gold/30 pb-2 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                    Starters & Snacks
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      { name: 'Paneer Chilli', price: '₹180', desc: 'Crispy paneer tossed in spicy soy sauce' },
                      { name: 'Veg Manchurian', price: '₹160', desc: 'Vegetable dumplings in tangy garlic sauce' },
                      { name: 'Hara Bhara Kabab', price: '₹150', desc: 'Spinach and green peas patties' },
                      { name: 'Cheese Corn Balls', price: '₹170', desc: 'Crispy balls stuffed with melted cheese and corn' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-medium text-brand-dark">{item.name}</h4>
                          <p className="text-sm text-brand-dark/60 mt-1">{item.desc}</p>
                        </div>
                        <span className="font-serif text-brand-gold font-medium">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category 2 */}
                <div>
                  <h3 className="text-xl font-serif text-brand-dark border-b border-brand-gold/30 pb-2 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                    Main Course - Indian
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      { name: 'Paneer Butter Masala', price: '₹220', desc: 'Rich tomato gravy with butter and cream' },
                      { name: 'Kaju Curry', price: '₹240', desc: 'Roasted cashews in a rich, creamy white gravy' },
                      { name: 'Veg Kadai', price: '₹190', desc: 'Mixed vegetables cooked with bell peppers and spices' },
                      { name: 'Dal Makhani', price: '₹160', desc: 'Slow-cooked black lentils with cream and butter' },
                      { name: 'Malai Kofta', price: '₹210', desc: 'Potato and paneer dumplings in sweet creamy gravy' },
                      { name: 'Palak Paneer', price: '₹200', desc: 'Paneer cubes in smooth spinach curry' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-medium text-brand-dark">{item.name}</h4>
                          <p className="text-sm text-brand-dark/60 mt-1">{item.desc}</p>
                        </div>
                        <span className="font-serif text-brand-gold font-medium">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category 3 */}
                <div>
                  <h3 className="text-xl font-serif text-brand-dark border-b border-brand-gold/30 pb-2 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                    Breads & Rice
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      { name: 'Butter Naan', price: '₹45', desc: 'Soft Indian bread cooked in tandoor with butter' },
                      { name: 'Garlic Naan', price: '₹55', desc: 'Naan topped with minced garlic and coriander' },
                      { name: 'Tandoori Roti', price: '₹25', desc: 'Whole wheat bread cooked in clay oven' },
                      { name: 'Veg Biryani', price: '₹190', desc: 'Aromatic basmati rice cooked with mixed vegetables' },
                      { name: 'Jeera Rice', price: '₹120', desc: 'Basmati rice tempered with cumin seeds' },
                      { name: 'Dal Khichdi', price: '₹150', desc: 'Comforting mix of rice and yellow lentils' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-medium text-brand-dark">{item.name}</h4>
                          <p className="text-sm text-brand-dark/60 mt-1">{item.desc}</p>
                        </div>
                        <span className="font-serif text-brand-gold font-medium">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-white border-t border-brand-gold/20 flex justify-between items-center">
              <p className="text-xs text-brand-dark/60 hidden sm:block">Prices are subject to change. Taxes applicable.</p>
              <div className="flex gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => setIsMenuModalOpen(false)}
                  className="flex-1 sm:flex-none border border-brand-dark text-brand-dark px-6 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-brand-dark hover:text-white transition-colors"
                >
                  Close
                </button>
                <a 
                  href="https://wa.me/918591922976?text=Hi,%20I%20would%20like%20to%20place%20an%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none bg-brand-green-dark text-white px-6 py-2.5 text-xs tracking-wider uppercase font-medium hover:bg-brand-green transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle size={14} />
                  Order Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
