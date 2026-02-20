import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, CheckCircle2, Phone, MapPin, User, MessageSquare, Sparkles, Watch, Headphones } from 'lucide-react';
import { Product, CartItem, PRODUCTS, MOROCCAN_CITIES } from './types';
import { Language, translations } from './translations';

// --- Components ---

const Navbar = ({ 
  cartCount, 
  onCartClick, 
  onHomeClick, 
  onScrollTo,
  currentLang,
  onLangChange,
  t
}: { 
  cartCount: number, 
  onCartClick: () => void, 
  onHomeClick: () => void, 
  onScrollTo: (id: string) => void,
  currentLang: Language,
  onLangChange: (l: Language) => void,
  t: any
}) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
      <button onClick={onHomeClick} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 bg-brand-yellow rounded-xl flex items-center justify-center shadow-lg shadow-brand-yellow/20">
          <img src="https://cdn-icons-png.flaticon.com/512/679/679821.png" alt="Logo" className="w-6 h-6" />
        </div>
        <div className="text-left">
          <div className="text-xl font-black leading-none">BoxAl3jeb</div>
          <div className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Mystery Box MA</div>
        </div>
      </button>
      
      <div className="hidden md:flex items-center gap-8">
        {[
          { name: t.nav.boxes, id: 'products' },
          { name: t.nav.howItWorks, id: 'how-it-works' },
          { name: t.nav.reviews, id: 'reviews' },
          { name: t.nav.faq, id: 'faq' }
        ].map((item) => (
          <button 
            key={item.id} 
            onClick={() => onScrollTo(item.id)}
            className="text-sm font-bold text-black/60 hover:text-black transition-colors"
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center bg-black/5 p-1 rounded-xl">
          {(['en', 'fr', 'ar', 'darija'] as Language[]).map((l) => (
            <button
              key={l}
              onClick={() => onLangChange(l)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${
                currentLang === l ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <button 
          onClick={onCartClick}
          className="bg-black text-white px-6 py-3 rounded-2xl font-black flex items-center gap-3 hover:scale-105 active:scale-95 transition-all relative"
        >
          <ShoppingBag size={20} />
          <span className="hidden sm:inline">{t.nav.cart}</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-yellow text-black text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-4 border-white shadow-lg">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  </nav>
);

const Hero = ({ onOrderClick, t }: { onOrderClick: () => void, t: any }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 46, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="pt-40 pb-20 px-4 bg-white text-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-yellow text-black px-4 py-2 rounded-full text-xs font-black mb-8 shadow-lg shadow-brand-yellow/10">
            <Sparkles size={14} />
            <span>{t.hero.limitedDrop}</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-[1.1] mb-8 tracking-tight">
            {t.hero.headline} <br/>
            <span className="text-brand-yellow">{t.hero.subHeadline}</span>
          </h1>
          
          <p className="text-xl text-black/60 font-medium mb-12 max-w-xl leading-relaxed">
            {t.hero.desc}
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mb-12">
            <button 
              onClick={onOrderClick}
              className="bg-brand-yellow text-black px-10 py-6 rounded-[32px] font-black text-xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-3 shadow-2xl shadow-brand-yellow/20"
            >
              {t.hero.orderNow} <ArrowRight size={24} />
            </button>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-2 text-brand-yellow font-bold">
              <div className="w-5 h-5 rounded-full border-2 border-brand-yellow flex items-center justify-center">
                <div className="w-1 h-1 bg-brand-yellow rounded-full" />
              </div>
              <span className="text-sm">{t.hero.offerEnds}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-3xl font-black text-white shadow-2xl">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest">{t.hero.hours}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-3xl font-black text-white shadow-2xl">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest">{t.hero.minutes}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-3xl font-black text-white shadow-2xl">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest">{t.hero.seconds}</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-3 bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-bold text-sm">
              <ShoppingBag size={18} />
              <span>{t.hero.boxesLeft}</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex items-center justify-center py-20"
        >
          {/* Main Yellow Card */}
          <div className="relative w-full max-w-md aspect-square bg-brand-yellow rounded-[60px] shadow-2xl flex items-center justify-center transform -rotate-3">
            {/* Question Marks in Corners */}
            <span className="absolute top-8 left-8 text-black/20 text-4xl font-black">?</span>
            <span className="absolute bottom-8 right-8 text-black/20 text-4xl font-black">?</span>
            
            {/* Surprise Badge */}
            <div className="absolute -top-4 -right-4 bg-black text-brand-yellow px-6 py-2 rounded-2xl font-black text-xs tracking-widest shadow-xl z-30">
              SURPRISE!
            </div>

            {/* Central Box */}
            <div className="relative z-10 scale-150">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/679/679821.png" 
                alt="Box" 
                className="w-40 h-40 drop-shadow-2xl"
              />
              <div className="text-center mt-4 text-black text-2xl font-black">?</div>
            </div>

            {/* Floating Icons */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 right-10 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center z-20"
            >
              <Sparkles className="text-brand-yellow" size={32} />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -right-10 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center z-20"
            >
              <Headphones className="text-indigo-500" size={40} />
            </motion.div>

            <motion.div 
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 -right-12 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center z-20"
            >
              <Watch className="text-blue-600" size={40} />
            </motion.div>

            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center z-20"
            >
              <span className="text-4xl">👟</span>
            </motion.div>
          </div>
          
          {/* Background Glow */}
          <div className="absolute inset-0 bg-brand-yellow/20 blur-[150px] -z-10 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = ({ t }: { t: any }) => {
  const steps = [
    { icon: <ShoppingBag size={32} />, title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc },
    { icon: <Phone size={32} />, title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc },
    { icon: <CheckCircle2 size={32} />, title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tighter mb-4">{t.howItWorks.title}</h2>
          <p className="text-black/50 font-medium">{t.howItWorks.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-black/5 border border-black/5 text-center"
            >
              <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-brand-yellow/20">
                {step.icon}
              </div>
              <h3 className="text-xl font-black mb-3">{step.title}</h3>
              <p className="text-black/60 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductGrid = ({ onAddToCart, t }: { onAddToCart: (p: Product) => void, t: any }) => (
  <section id="products" className="py-24 bg-black/5 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black tracking-tighter mb-4">{t.products.title}</h2>
        <p className="text-black/50 font-medium">{t.products.subtitle}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div 
            key={product.id}
            whileHover={{ y: -10 }}
            className={`relative p-4 rounded-[40px] bg-white border ${product.isBestSeller ? 'border-brand-yellow ring-4 ring-brand-yellow/10' : 'border-black/5'} shadow-xl shadow-black/5 overflow-hidden`}
          >
            {product.isBestSeller && (
              <div className="absolute top-8 right-8 z-20 bg-brand-yellow text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {t.products.bestSeller}
              </div>
            )}
            <div className="relative aspect-square rounded-[32px] overflow-hidden mb-6">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="px-4 pb-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-black tracking-tight">{product.name}</h3>
                <div className="text-2xl font-black text-brand-yellow drop-shadow-sm">{product.price}DH</div>
              </div>
              <p className="text-black/50 text-sm mb-6 font-medium">{product.description}</p>
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-black/40">{product.stock} {t.products.stockLeft}</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-black/40">{product.itemsCount}</div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAddToCart(product)}
                className={`w-full py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 ${
                  product.isBestSeller 
                    ? 'bg-brand-yellow text-black shadow-xl shadow-brand-yellow/30 hover:shadow-brand-yellow/50 ring-2 ring-brand-yellow ring-offset-2' 
                    : 'bg-brand-black text-white hover:bg-brand-yellow hover:text-black'
                }`}
              >
                {product.isBestSeller && <Sparkles size={18} className="animate-pulse text-black" />}
                {t.products.addToCart} <Plus size={18} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty, 
  onRemove, 
  onCheckout,
  showSuccess,
  t
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: CartItem[], 
  onUpdateQty: (id: string, delta: number) => void,
  onRemove: (id: string) => void,
  onCheckout: () => void,
  showSuccess: boolean,
  t: any
}) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
        />
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
        >
          <div className="p-6 border-b border-black/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-yellow rounded-full flex items-center justify-center shadow-lg shadow-brand-yellow/20">
                <ShoppingBag size={24} className="text-black" />
              </div>
              <div>
                <h2 className="text-xl font-black">{t.cart.title}</h2>
                <p className="text-sm text-black/40 font-bold">
                  {items.reduce((acc, item) => acc + item.quantity, 0)} {items.reduce((acc, item) => acc + item.quantity, 0) > 1 ? t.cart.items : t.cart.item}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="w-10 h-10 bg-black/5 hover:bg-black/10 rounded-full flex items-center justify-center transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {showSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center gap-3 text-emerald-700 font-bold text-sm"
              >
                <Sparkles size={18} />
                <span>{t.cart.added}</span>
              </motion.div>
            )}

            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                <ShoppingBag size={64} />
                <p className="font-bold">{t.cart.empty}</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="p-4 rounded-3xl bg-black/[0.02] border border-black/[0.03] flex gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-brand-yellow/10 shrink-0 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="font-black text-lg">{item.name}</h3>
                        <p className="text-xs text-black/40 font-bold">{item.itemsCount}</p>
                      </div>
                      <p className="font-black text-lg">{item.price} DH</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center bg-white border border-black/5 rounded-full p-1 shadow-sm">
                        <button onClick={() => onUpdateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm font-black">{item.quantity}</span>
                        <button onClick={() => onUpdateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors"><Plus size={14} /></button>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)} 
                        className="text-red-500 text-sm font-bold hover:underline"
                      >
                        {t.cart.remove}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t border-black/5 bg-white space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm font-bold text-black/40">
                  <span>{t.cart.subtotal}</span>
                  <span>{items.reduce((acc, item) => acc + item.price * item.quantity, 0)} DH</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-black/40">
                  <span>{t.cart.shipping}</span>
                  <span>30 DH</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-2">
                  <span>{t.cart.total}</span>
                  <span className="text-brand-yellow">{items.reduce((acc, item) => acc + item.price * item.quantity, 0) + 30} DH</span>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={onCheckout}
                  className="w-full py-5 rounded-2xl bg-brand-black text-white font-black hover:bg-brand-yellow hover:text-black transition-all flex items-center justify-center gap-2 text-lg group"
                >
                  {t.cart.viewCart} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={onClose} 
                  className="w-full text-sm font-bold text-black/40 hover:text-black transition-colors"
                >
                  {t.cart.continue}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const CheckoutPage = ({ items, onBack, t }: { items: CartItem[], onBack: () => void, t: any }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: MOROCCAN_CITIES[0],
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 30;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items,
          total: total + shipping
        })
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert('Failed to submit order. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('An error occurred. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6"
        >
          <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white shadow-xl shadow-emerald-500/20">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter">{t.checkout.confirmed}</h2>
          <p className="text-black/60 font-medium">{t.checkout.thanks} {formData.name}! {t.checkout.confirmedDesc} {formData.city}.</p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-4 rounded-2xl bg-brand-black text-white font-black hover:bg-brand-yellow hover:text-black transition-all"
          >
            {t.checkout.backHome}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold opacity-40 hover:opacity-100 transition-opacity">
            <ArrowRight size={16} className="rotate-180" /> {t.checkout.back}
          </button>
          <h2 className="text-4xl font-black tracking-tighter">{t.checkout.title}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">{t.checkout.name}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={20} />
                  <input 
                    required
                    type="text" 
                    placeholder={t.checkout.namePlaceholder}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">{t.checkout.phone}</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={20} />
                  <input 
                    required
                    type="tel" 
                    placeholder={t.checkout.phonePlaceholder}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">{t.checkout.city}</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={20} />
                  <select 
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium appearance-none"
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                  >
                    {MOROCCAN_CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">{t.checkout.address}</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={20} />
                  <input 
                    required
                    type="text" 
                    placeholder={t.checkout.addressPlaceholder}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">{t.checkout.notes}</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 opacity-20" size={20} />
                  <textarea 
                    placeholder={t.checkout.notesPlaceholder}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium min-h-[100px]"
                    value={formData.notes}
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 bg-brand-yellow/10 rounded-3xl border border-brand-yellow/20 flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-yellow rounded-2xl flex items-center justify-center shrink-0">
                <span className="font-black">COD</span>
              </div>
              <div>
                <h4 className="font-black text-sm">{t.checkout.codTitle}</h4>
                <p className="text-xs font-medium opacity-60">{t.checkout.codDesc}</p>
              </div>
            </div>

            <button 
              disabled={isSubmitting}
              className="w-full py-5 rounded-2xl bg-brand-black text-white font-black hover:bg-brand-yellow hover:text-black transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : `${t.checkout.confirm} (${total + shipping} DH)`}
            </button>
          </form>
        </div>

        <div className="lg:sticky lg:top-32 h-fit space-y-8">
          <div className="p-8 rounded-[40px] bg-black/5 border border-black/5">
            <h3 className="text-xl font-black mb-6">{t.checkout.summary}</h3>
            <div className="space-y-4 mb-8">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-black/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs opacity-40">{t.checkout.qty}: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-black text-sm">{item.price * item.quantity} DH</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 pt-6 border-t border-black/10">
              <div className="flex justify-between text-sm font-bold opacity-40">
                <span>{t.cart.subtotal}</span>
                <span>{total} DH</span>
              </div>
              <div className="flex justify-between text-sm font-bold opacity-40">
                <span>{t.cart.shipping}</span>
                <span>{shipping} DH</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4">
                <span>{t.cart.total}</span>
                <span className="text-brand-yellow drop-shadow-sm">{total + shipping} DH</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials = ({ t }: { t: any }) => (
  <section id="reviews" className="py-24 bg-white px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black tracking-tighter mb-4">{t.nav.reviews}</h2>
        <p className="text-black/50 font-medium">{t.hero.limitedDrop === 'Limited Drop' ? 'Join 5,000+ happy customers in Morocco.' : t.hero.limitedDrop === 'Drop Limité' ? 'Rejoignez plus de 5 000 clients satisfaits au Maroc.' : 'انضم إلى أكثر من 5000 زبون سعيد في المغرب.'}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Yassine", city: "Casablanca", text: "Sra7a ma kntch mtiye9 walakin dakchi li l9it f lbox ktr mn taman dyalo b bzaf! 😍" },
          { name: "Sara", city: "Rabat", text: "Best gift idea ever. My brother loved the surprise. Delivery was super fast." },
          { name: "Omar", city: "Marrakech", text: "BoxAl3jeb is the real deal. High quality items and the mystery vibe is addictive." }
        ].map((t, i) => (
          <motion.div key={i} whileHover={{ scale: 1.02 }} className="p-8 rounded-[32px] bg-black/5 border border-black/5">
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(s => <span key={s} className="text-brand-yellow">★</span>)}
            </div>
            <p className="text-lg font-medium mb-6 italic">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center font-black">{t.name[0]}</div>
              <div>
                <p className="font-black text-sm">{t.name}</p>
                <p className="text-[10px] font-bold uppercase opacity-30">{t.city}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = ({ t }: { t: any }) => {
  const [open, setOpen] = useState(0);
  const faqs = [
    { q: t.faq.title === 'Frequently Asked Questions' ? "What's inside the box?" : t.faq.title === 'Questions Fréquentes' ? "Qu'est-ce qu'il y a dans la boîte ?" : "شنو كاين فوسط الصندوق؟", a: t.faq.title === 'Frequently Asked Questions' ? "It's a surprise! But we guarantee that the value of the items always exceeds the price you pay." : t.faq.title === 'Questions Fréquentes' ? "C'est une surprise ! Mais nous garantissons que la valeur des articles dépasse toujours le prix que vous payez." : "هادي مفاجأة! ولكن كنضمنو ليك باللي القيمة ديال داكشي اللي لداخل كتر من الثمن اللي خلصتي." },
    { q: t.faq.title === 'Frequently Asked Questions' ? "How long does delivery take?" : t.faq.title === 'Questions Fréquentes' ? "Combien de temps prend la livraison ?" : "شحال كياخد التوصيل ديال الوقت؟", a: t.faq.title === 'Frequently Asked Questions' ? "Delivery usually takes 24h to 48h everywhere in Morocco." : t.faq.title === 'Questions Fréquentes' ? "La livraison prend généralement 24h à 48h partout au Maroc." : "التوصيل كياخد ما بين 24 و 48 ساعة فالمغرب كامل." },
    { q: t.faq.title === 'Frequently Asked Questions' ? "How can I pay?" : t.faq.title === 'Questions Fréquentes' ? "Comment puis-je payer ?" : "كيفاش نقدر نخلص؟", a: t.faq.title === 'Frequently Asked Questions' ? "We only accept Cash on Delivery for your security." : t.faq.title === 'Questions Fréquentes' ? "Nous acceptons uniquement le paiement à la livraison (Cash on Delivery) pour votre sécurité." : "كنقبلو غير الخلاص فاش توصلك الأمانة (Cash on Delivery) باش تكون هاني." },
    { q: t.faq.title === 'Frequently Asked Questions' ? "Can I return my box?" : t.faq.title === 'Questions Fréquentes' ? "Puis-je retourner ma boîte ?" : "واش نقدر نرجع الصندوق؟", a: t.faq.title === 'Frequently Asked Questions' ? "Due to the nature of the product (mystery), returns are only accepted if an item is damaged." : t.faq.title === 'Questions Fréquentes' ? "En raison de la nature du produit (mystère), les retours ne sont acceptés que si un article est endommagé." : "على قبل النوع ديال هاد المنتوج (مفاجأة)، الترجيع كيكون غير إيلا كانت شي حاجة مهرسة ولا خاسرة." }
  ];

  return (
    <section id="faq" className="py-24 bg-black/5 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-black tracking-tighter mb-12 text-center">{t.faq.title}</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-3xl border border-black/5 overflow-hidden">
              <button 
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full p-6 flex items-center justify-between text-left font-black"
              >
                {faq.q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus size={20} /></motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-black/60 font-medium leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ t }: { t: any }) => (
  <footer className="bg-brand-black text-white py-20 px-4">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
      <div className="col-span-2">
        <div className="text-3xl font-black tracking-tighter mb-6">
          BOX<span className="text-brand-yellow">AL3JEB</span>
        </div>
        <p className="text-white/40 max-w-sm mb-8 font-medium">
          {t.footer.desc}
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all">
            <span className="font-black">IG</span>
          </a>
          <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all">
            <span className="font-black">WA</span>
          </a>
        </div>
      </div>
      <div>
        <h4 className="font-black mb-6 uppercase tracking-widest text-xs opacity-40">{t.footer.contact}</h4>
        <ul className="space-y-4 text-sm font-bold">
          <li className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
            <Phone size={16} /> +212 6 00 00 00 00
          </li>
          <li className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
            <MessageSquare size={16} /> contact@boxal3jeb.ma
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-black mb-6 uppercase tracking-widest text-xs opacity-40">{t.footer.legal}</h4>
        <ul className="space-y-4 text-sm font-bold opacity-60">
          <li className="hover:opacity-100 transition-opacity cursor-pointer">{t.footer.terms}</li>
          <li className="hover:opacity-100 transition-opacity cursor-pointer">{t.footer.privacy}</li>
          <li className="hover:opacity-100 transition-opacity cursor-pointer">{t.footer.shipping}</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-[10px] font-black uppercase tracking-[0.2em] opacity-20">
      © 2026 BOXAL3JEB. MADE IN MOROCCO.
    </div>
  </footer>
);

// --- Main App ---

const AdminPage = ({ onBack, token }: { onBack: () => void, token: string }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/orders', {
      headers: { 'Authorization': token }
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [token]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tighter">Admin Dashboard</h2>
            <p className="text-black/40 font-bold">Manage your mystery box orders</p>
          </div>
          <div className="flex gap-4">
            <a 
              href="/api/admin/export" 
              className="bg-brand-yellow text-black px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all"
            >
              Export CSV
            </a>
            <button onClick={onBack} className="bg-black text-white px-6 py-3 rounded-2xl font-black">
              Back to Site
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 font-bold opacity-20">Loading orders...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/5">
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">Order</th>
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">Customer</th>
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">City</th>
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">Items</th>
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">Total</th>
                  <th className="py-4 font-black text-xs uppercase tracking-widest opacity-40">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-black/[0.02] hover:bg-black/[0.01]">
                    <td className="py-6 font-black">#{order.id}</td>
                    <td className="py-6">
                      <div className="font-bold">{order.name}</div>
                      <div className="text-sm opacity-40">{order.phone}</div>
                    </td>
                    <td className="py-6 font-bold">{order.city}</td>
                    <td className="py-6">
                      <div className="text-sm font-medium max-w-xs truncate">
                        {JSON.parse(order.items).map((i: any) => `${i.name} (x${i.quantity})`).join(", ")}
                      </div>
                    </td>
                    <td className="py-6 font-black text-brand-yellow">{order.total} DH</td>
                    <td className="py-6 text-sm opacity-40">{new Date(order.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const LoginPage = ({ onLogin, onBack }: { onLogin: (token: string) => void, onBack: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      const data = await res.json();
      if (res.ok) {
        onLogin(data.token);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black/5 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-10 rounded-[40px] shadow-2xl border border-black/5"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-yellow/20">
            <User size={32} className="text-black" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter">Admin Login</h2>
          <p className="text-black/40 font-bold">Enter password to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <input 
              type="password" 
              placeholder="Password"
              className="w-full px-6 py-4 rounded-2xl bg-black/5 border border-transparent focus:border-brand-yellow focus:bg-white transition-all outline-none font-medium text-center"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
            {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}
          </div>
          
          <button 
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-black text-white font-black hover:bg-brand-yellow hover:text-black transition-all disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Login'}
          </button>
          
          <button 
            type="button"
            onClick={onBack}
            className="w-full text-sm font-bold text-black/40 hover:text-black transition-colors"
          >
            Back to Site
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [view, setView] = useState<'home' | 'checkout' | 'login' | 'admin'>('home');
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowSuccess(true);
    setIsCartOpen(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollTo = (id: string) => {
    if (view !== 'home') setView('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="font-sans" dir={lang === 'ar' || lang === 'darija' ? 'rtl' : 'ltr'}>
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        onHomeClick={() => setView('home')}
        onScrollTo={scrollTo}
        currentLang={lang}
        onLangChange={setLang}
        t={t}
      />
      
      {view === 'home' ? (
        <main>
          <Hero onOrderClick={() => scrollTo('products')} t={t} />
          <HowItWorks t={t} />
          <ProductGrid onAddToCart={addToCart} t={t} />
          <Testimonials t={t} />
          <FAQ t={t} />
          <Footer t={t} />
          <div className="text-center pb-10 opacity-5">
            <button onClick={() => setView('login')} className="text-[10px] font-black uppercase tracking-widest">Admin</button>
          </div>
        </main>
      ) : view === 'checkout' ? (
        <CheckoutPage 
          items={cart} 
          onBack={() => setView('home')} 
          t={t}
        />
      ) : view === 'login' ? (
        <LoginPage 
          onLogin={(token) => {
            setAdminToken(token);
            setView('admin');
          }} 
          onBack={() => setView('home')} 
        />
      ) : (
        <AdminPage onBack={() => setView('home')} token={adminToken || ''} />
      )}

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        showSuccess={showSuccess}
        t={t}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout');
          window.scrollTo(0, 0);
        }}
      />
    </div>
  );
}
