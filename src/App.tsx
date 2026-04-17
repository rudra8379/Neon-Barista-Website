import { motion, AnimatePresence, useScroll } from 'motion/react';
import { Zap, Instagram, Twitter, MapPin, Clock, ChevronRight, X, ShoppingBag, CheckCircle2, Loader2, Plus, Minus, Trash2, Sun, Moon, Coffee, Droplets, Brain, Sparkles, FlaskConical, Snowflake, Atom } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { cn } from './lib/utils';

// --- Data ---

const MENU_ITEMS = [
  {
    id: 1,
    name: "Midnight Latte",
    price: 6.50,
    description: "A velvety blend of activated charcoal, rich espresso, and steamed oat milk. Infused with a hint of lavender for a floral finish. Flavor: Earthy, floral, and smooth.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Neon Espresso",
    price: 4.00,
    description: "Our signature double shot of ultra-dark roast beans, extracted for maximum intensity. Flavor: Bold, smoky, with dark chocolate undertones.",
    image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Violet Cold Brew",
    price: 7.00,
    description: "Slow-steeped for 12 hours with butterfly pea flower for a natural indigo hue, finished with a touch of Madagascar vanilla. Flavor: Refreshing, sweet, and botanical.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Cyber Cappuccino",
    price: 5.50,
    description: "A futuristic take on the classic. Fluffy micro-foam topped with edible silver dust and a drizzle of neon-blue agave syrup. Flavor: Creamy, sweet, and balanced.",
    image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Nebula Matcha",
    price: 6.75,
    description: "Ceremonial grade matcha whisked with blue spirulina and topped with a cloud of coconut milk foam. Flavor: Umami, coconutty, and vibrant.",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Starlight Mocha",
    price: 7.25,
    description: "A decadent fusion of 70% dark chocolate, espresso, and gold leaf stars. Flavor: Rich, bittersweet, and luxurious.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    name: "Eclipse Americano",
    price: 4.50,
    description: "Pure black coffee using beans grown under moonlight, offering a clean and crisp body. Flavor: Bright, acidic, with a clean finish.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    name: "Aurora Tonic",
    price: 6.00,
    description: "Cold brew espresso layered over premium tonic water with a twist of neon-lime zest. Flavor: Effervescent, citrusy, and bold.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=800"
  }
];

const WEEKLY_SPECIALS = [
  {
    id: 101,
    name: "Quantum Chai (Week A)",
    price: 8.00,
    description: "A high-frequency blend of spiced black tea and steamed milk with a shot of neon-blue curacao syrup. Flavor: Spicy, sweet, and electric.",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800",
    isSpecial: true
  },
  {
    id: 102,
    name: "Plasma Punch (Week B)",
    price: 7.50,
    description: "A neon-green fusion of ceremonial matcha, fresh lime, and sparkling mineral water. Flavor: Zesty, earthy, and effervescent.",
    image: "https://images.unsplash.com/photo-1582722872445-44c501f3c847?auto=format&fit=crop&q=80&w=800",
    isSpecial: true
  },
  {
    id: 103,
    name: "Solar Flare (Week C)",
    price: 8.50,
    description: "Spicy orange-infused espresso with a chili-chocolate rim and a dash of cinnamon. Flavor: Fiery, citrusy, and decadent.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    isSpecial: true
  },
  {
    id: 104,
    name: "Void Vanilla (Week D)",
    price: 9.00,
    description: "Pure white vanilla bean latte with a hint of white chocolate, served with fresh vanilla pods. Flavor: Deep vanilla, creamy, and ethereal.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=800",
    isSpecial: true
  }
];

const getWeeklySpecial = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - start.getTime();
  const oneWeek = 1000 * 60 * 60 * 24 * 7;
  const weekNumber = Math.floor(diff / oneWeek);
  return WEEKLY_SPECIALS[weekNumber % WEEKLY_SPECIALS.length];
};

const SPECIAL_DRINK = getWeeklySpecial();

const FOUNDATIONS = [
  { id: 'obsidian', name: 'Obsidian Roast', sub: 'Deep & Nutty', icon: Coffee },
  { id: 'glacial', name: 'Glacial Drip', sub: 'Clean & Bright', icon: Droplets },
  { id: 'nootropic', name: 'Nootropic Tea', sub: 'Cognitive Focus', icon: Brain },
];

const ADD_INS = [
  { id: 'violet', name: 'Violet Foam', sub: 'Slightly sweet, aerated milk infused with butterfly pea flower.', icon: Sparkles },
  { id: 'gold', name: 'Gold Dust', sub: '24k edible shimmer for that high-tech nocturnal glow.', icon: FlaskConical },
];

const TEXTURES = [
  { id: 'nitrogen', name: 'Nitrogen Injection', sub: 'Ultra-smooth velvet texture through high-pressure nitrogen gas fusion.', icon: Snowflake },
];

// --- Components ---

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: any[];
  onOrderSuccess: () => void;
  onReorder: (items: any[]) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
}

function OrderModal({ isOpen, onClose, cart, onOrderSuccess, onReorder, onUpdateQuantity, onRemoveItem }: OrderModalProps) {
  const [step, setStep] = useState<'cart' | 'details' | 'history' | 'success'>('cart');
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({ 
    name: localStorage.getItem('nb_name') || '', 
    email: localStorage.getItem('nb_email') || '', 
    table: '' 
  });
  const [history, setHistory] = useState<any[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const fetchHistory = async () => {
    if (!customer.email) return;
    setHistoryLoading(true);
    try {
      const response = await fetch(`/api/orders/${customer.email}`);
      if (response.ok) {
        const data = await response.json();
        setHistory(data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
    } catch (error) {
      console.error("Failed to fetch history", error);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (step === 'history') {
      fetchHistory();
    }
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, total, customer }),
      });
      if (response.ok) {
        localStorage.setItem('nb_name', customer.name);
        localStorage.setItem('nb_email', customer.email);
        setStep('success');
        onOrderSuccess();
      }
    } catch (error) {
      console.error("Order failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg glass rounded-3xl overflow-hidden"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div className="flex gap-4">
                  <button 
                    onClick={() => setStep('cart')}
                    className={cn(
                      "text-xl font-serif font-bold transition-colors",
                      step === 'cart' ? "text-theme" : "text-theme-dim"
                    )}
                  >
                    Cart
                  </button>
                  <button 
                    onClick={() => setStep('history')}
                    className={cn(
                      "text-xl font-serif font-bold transition-colors",
                      step === 'history' ? "text-theme" : "text-theme-dim"
                    )}
                  >
                    History
                  </button>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-theme-surface rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 'cart' && (
            <div className="space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-theme-dim mx-auto mb-4" />
                  <p className="text-theme-muted">Your cart is empty</p>
                  <button 
                    onClick={() => setStep('history')}
                    className="text-neon-purple text-xs uppercase tracking-widest mt-4 hover:underline"
                  >
                    View Past Orders
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-4 bg-theme-surface rounded-2xl">
                        <div className="flex items-center gap-4">
                          <img src={item.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-theme-muted">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 bg-theme-surface rounded-full px-2 py-1">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 hover:text-neon-purple transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 hover:text-neon-purple transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-2 text-theme-dim hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-theme">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-theme-muted uppercase tracking-widest text-xs">Total</span>
                      <span className="text-2xl font-serif font-bold">${total.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => setStep('details')}
                      className="w-full py-4 bg-neon-purple text-white rounded-full font-bold uppercase tracking-widest text-xs neon-glow"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {step === 'history' && (
            <div className="space-y-6">
              {!customer.email ? (
                <div className="space-y-4">
                  <p className="text-theme-muted text-sm">Enter your email to view your nocturnal history.</p>
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full bg-theme-surface border border-theme rounded-2xl px-6 py-4 outline-none focus:border-neon-purple transition-colors text-theme"
                    value={customer.email}
                    onChange={e => setCustomer({...customer, email: e.target.value})}
                  />
                  <button 
                    onClick={fetchHistory}
                    className="w-full py-4 border border-neon-purple text-neon-purple rounded-full font-bold uppercase tracking-widest text-xs"
                  >
                    Fetch History
                  </button>
                </div>
              ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {historyLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-neon-purple" />
                    </div>
                  ) : history.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-theme-muted">No past orders found for this email.</p>
                    </div>
                  ) : (
                    history.map((order) => (
                      <div key={order.id} className="p-6 bg-theme-surface rounded-2xl space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-xs text-theme-muted uppercase tracking-widest mb-1">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                            <p className="font-serif font-bold">Order #{order.id}</p>
                          </div>
                          <p className="font-bold text-neon-purple">${order.total.toFixed(2)}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {order.items.map((item: any, i: number) => (
                            <div key={i} className="flex items-center gap-2 bg-theme-surface px-2 py-1 rounded-full border border-theme">
                              <img src={item.image} className="w-4 h-4 rounded-full object-cover" alt="" />
                              <span className="text-[10px]">{item.name}</span>
                            </div>
                          ))}
                        </div>
                        <button 
                          onClick={() => {
                            onReorder(order.items);
                            setStep('cart');
                          }}
                          className="w-full py-2 bg-theme-surface hover:bg-neon-purple transition-colors rounded-xl text-[10px] font-bold uppercase tracking-widest"
                        >
                          Quick Reorder
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <input 
                  required
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-theme-surface border border-theme rounded-2xl px-6 py-4 outline-none focus:border-neon-purple transition-colors text-theme"
                  value={customer.name}
                  onChange={e => setCustomer({...customer, name: e.target.value})}
                />
                <input 
                  required
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-theme-surface border border-theme rounded-2xl px-6 py-4 outline-none focus:border-neon-purple transition-colors text-theme"
                  value={customer.email}
                  onChange={e => setCustomer({...customer, email: e.target.value})}
                />
                <input 
                  required
                  type="text" 
                  placeholder="Table Number / Pick-up Time"
                  className="w-full bg-theme-surface border border-theme rounded-2xl px-6 py-4 outline-none focus:border-neon-purple transition-colors text-theme"
                  value={customer.table}
                  onChange={e => setCustomer({...customer, table: e.target.value})}
                />
              </div>
              <div className="pt-6">
                <button 
                  disabled={loading}
                  type="submit"
                  className="w-full py-4 bg-neon-purple text-white rounded-full font-bold uppercase tracking-widest text-xs neon-glow flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Place Order"}
                </button>
                <button 
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-full py-4 text-theme-muted text-xs uppercase tracking-widest mt-2"
                >
                  Back to Cart
                </button>
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>
              <h4 className="text-xl font-serif font-bold mb-2">Brewing in Progress!</h4>
              <p className="text-theme-muted mb-8">We've received your order. Your nocturnal fuel will be ready shortly.</p>
              <button 
                onClick={onClose}
                className="px-10 py-4 border border-theme rounded-full font-bold uppercase tracking-widest text-xs hover:bg-theme-surface transition-all"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function SynthesisPage({ onSynthesize }: { onSynthesize: (drink: any) => void }) {
  const [foundation, setFoundation] = useState('obsidian');
  const [intensity, setIntensity] = useState(75);
  const [selectedAddIns, setSelectedAddIns] = useState<string[]>([]);

  const toggleAddIn = (id: string) => {
    setSelectedAddIns(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  const currentFoundation = FOUNDATIONS.find(f => f.id === foundation);
  const price = 8.50;

  const handleSynthesize = () => {
    onSynthesize({
      id: Date.now(),
      name: `Custom ${currentFoundation?.name}`,
      price,
      description: `Molecular synthesis: ${currentFoundation?.name} @ ${intensity}% intensity. Add-ins: ${selectedAddIns.join(', ')}`,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Preview */}
        <div className="lg:col-span-5 relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-32"
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-theme shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover grayscale brightness-50"
                alt="Synthesis Preview"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-bg via-transparent to-transparent" />
              
              <div className="absolute top-8 left-8">
                <span className="px-4 py-1.5 rounded-full glass text-[10px] uppercase tracking-[0.2em] font-bold border border-neon-purple/30 text-neon-purple">
                  Live Preview
                </span>
              </div>

              <div className="absolute top-8 right-8 text-right">
                <h2 className="text-3xl font-serif font-bold tracking-tighter mb-1">PROJECT_01</h2>
                <p className="text-[10px] text-theme-muted uppercase tracking-widest">Molecular Synthesis V4.2</p>
              </div>

              <div className="absolute bottom-12 left-8 right-8">
                <div className="glass p-8 rounded-3xl border-theme backdrop-blur-2xl">
                  <h3 className="text-2xl font-serif font-bold mb-2">NEON COLD BREW</h3>
                  <p className="text-sm text-theme-muted font-light leading-relaxed mb-6">
                    Triple-distilled base with subtle notes of charred violet and midnight honey.
                  </p>
                  <div className="flex items-center gap-2 text-neon-purple">
                    <Zap className="w-4 h-4 fill-neon-purple" />
                    <span className="text-xs font-bold uppercase tracking-widest">180mg Caffeine</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-8 right-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[8px] uppercase tracking-widest text-theme-dim">Density</span>
                  <span className="text-[8px] uppercase tracking-widest text-theme-dim">68%</span>
                </div>
                <div className="h-1 bg-theme-surface rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '68%' }}
                    className="h-full bg-neon-purple"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-7 space-y-16">
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-serif font-bold text-theme-dim">01</span>
              <h2 className="text-3xl font-serif font-bold">Select Foundation</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FOUNDATIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFoundation(f.id)}
                  className={cn(
                    "p-6 rounded-3xl border transition-all duration-500 text-left group",
                    foundation === f.id 
                      ? "bg-neon-purple border-neon-purple shadow-[0_0_30px_rgba(188,19,254,0.3)]" 
                      : "bg-theme-surface border-theme hover:border-white/20"
                  )}
                >
                  <f.icon className={cn(
                    "w-6 h-6 mb-4 transition-colors",
                    foundation === f.id ? "text-white" : "text-neon-purple"
                  )} />
                  <h4 className="font-bold mb-1">{f.name}</h4>
                  <p className={cn(
                    "text-[10px] uppercase tracking-widest",
                    foundation === f.id ? "text-white/70" : "text-theme-muted"
                  )}>{f.sub}</p>
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-serif font-bold text-theme-dim">02</span>
              <h2 className="text-3xl font-serif font-bold">Roast Intensity</h2>
            </div>
            <div className="glass p-10 rounded-[2.5rem] border-theme">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={intensity}
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="w-full h-1 bg-theme-surface rounded-full appearance-none cursor-pointer accent-neon-purple mb-6"
              />
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-theme-muted">
                <span>Muted</span>
                <span className="text-neon-purple">Standard</span>
                <span>Supernova</span>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-serif font-bold text-theme-dim">03</span>
              <h2 className="text-3xl font-serif font-bold">Add-ins & Textures</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ADD_INS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => toggleAddIn(a.id)}
                    className={cn(
                      "p-8 rounded-3xl border transition-all duration-500 text-left relative overflow-hidden group",
                      selectedAddIns.includes(a.id) 
                        ? "bg-theme-surface border-neon-purple shadow-[inset_0_0_20px_rgba(188,19,254,0.1)]" 
                        : "bg-theme-surface border-theme hover:border-white/20"
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <a.icon className={cn(
                        "w-6 h-6",
                        selectedAddIns.includes(a.id) ? "text-neon-purple" : "text-theme-muted"
                      )} />
                      {selectedAddIns.includes(a.id) && (
                        <div className="w-2 h-2 rounded-full bg-neon-purple neon-glow" />
                      )}
                    </div>
                    <h4 className="font-bold mb-2">{a.name}</h4>
                    <p className="text-xs text-theme-muted font-light leading-relaxed">{a.sub}</p>
                  </button>
                ))}
              </div>
              
              {TEXTURES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => toggleAddIn(t.id)}
                  className={cn(
                    "w-full p-8 rounded-3xl border transition-all duration-500 text-left flex items-center gap-8 group",
                    selectedAddIns.includes(t.id) 
                      ? "bg-theme-surface border-neon-purple shadow-[inset_0_0_20px_rgba(188,19,254,0.1)]" 
                      : "bg-theme-surface border-theme hover:border-white/20"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-2xl transition-colors",
                    selectedAddIns.includes(t.id) ? "bg-neon-purple/20 text-neon-purple" : "bg-theme-surface text-theme-muted"
                  )}>
                    <t.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{t.name}</h4>
                    <p className="text-xs text-theme-muted font-light leading-relaxed">{t.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button 
              onClick={handleSynthesize}
              className="flex-1 py-6 bg-gradient-to-r from-neon-purple to-neon-pink text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs neon-glow hover:scale-[1.02] transition-transform"
            >
              Synthesize Drink — ${price.toFixed(2)}
            </button>
            <button className="px-12 py-6 border border-theme rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-theme-surface transition-colors">
              Save Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [currentPage, setCurrentPage] = useState<'home' | 'synthesis'>('home');

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Initialize theme
    const savedTheme = localStorage.getItem('nb_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('nb_theme', newTheme);
    document.documentElement.classList.toggle('light', newTheme === 'light');
  };

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleReorder = (items: any[]) => {
    // Reorder items should also have quantity, default to 1 if not present
    const itemsWithQty = items.map(item => ({ ...item, quantity: item.quantity || 1 }));
    setCart(itemsWithQty);
  };

  return (
    <div className="min-h-screen selection:bg-neon-purple selection:text-white bg-deep-bg">
      <AnimatePresence>
        {isModalOpen && (
          <OrderModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            cart={cart}
            onOrderSuccess={() => setCart([])}
            onReorder={handleReorder}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "glass py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Zap className="w-6 h-6 text-neon-purple fill-neon-purple" />
            <span className="text-xl font-serif font-bold tracking-tighter neon-text">NEON BARISTA</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-theme-muted">
            <button onClick={() => setCurrentPage('home')} className={cn("hover:text-neon-purple transition-colors", currentPage === 'home' && "text-neon-purple")}>HOME</button>
            <a href="#menu" onClick={() => setCurrentPage('home')} className="hover:text-neon-purple transition-colors">Menu</a>
            <button onClick={() => setCurrentPage('synthesis')} className={cn("hover:text-neon-purple transition-colors", currentPage === 'synthesis' && "text-neon-purple")}>LAB</button>
            <a href="#about" onClick={() => setCurrentPage('home')} className="hover:text-neon-purple transition-colors">About</a>
            <a href="#location" onClick={() => setCurrentPage('home')} className="hover:text-neon-purple transition-colors">Location</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-theme-surface rounded-full transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="relative p-2 hover:bg-theme-surface rounded-full transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-neon-purple text-[10px] font-bold flex items-center justify-center rounded-full neon-glow">
                  {cart.length}
                </span>
              )}
            </button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2 rounded-full border border-neon-purple text-neon-purple text-xs font-bold uppercase tracking-widest hover:bg-neon-purple hover:text-white transition-all duration-300 neon-glow"
            >
              Order Now
            </motion.button>
          </div>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section with Video Background */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-60"
                  onTimeUpdate={(e) => {
                    const video = e.target as HTMLVideoElement;
                    if (video.currentTime >= 4) {
                      video.currentTime = 0;
                    }
                  }}
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-coffee-splash-in-a-glass-42172-large.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-deep-bg/20 via-deep-bg/60 to-deep-bg pointer-events-none" />
              </div>

              <div className="relative z-10 text-center px-6 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <span className="inline-block px-4 py-1 rounded-full border border-theme bg-theme-surface text-[10px] uppercase tracking-[0.3em] mb-6 backdrop-blur-sm">
                    Nocturnal Coffee Culture
                  </span>
                  <h1 className="text-6xl md:text-9xl font-serif font-bold leading-none mb-8 tracking-tighter">
                    Wake Up <br />
                    <span className="italic text-neon-purple neon-text">After Dark</span>
                  </h1>
                  <p className="max-w-xl mx-auto text-lg text-theme-muted font-light leading-relaxed mb-10">
                    A moody, neon-lit sanctuary for the night owls, the dreamers, and the caffeine-obsessed. Experience coffee like never before.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
                    <a href="#menu" className="w-full sm:w-auto px-10 py-4 bg-neon-purple text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-neon-pink transition-all duration-500 neon-glow text-center">
                      Explore Menu
                    </a>
                    <button 
                      onClick={() => setCurrentPage('synthesis')}
                      className="w-full sm:w-auto px-10 py-4 border border-theme rounded-full font-bold uppercase tracking-widest text-xs hover:bg-theme-surface transition-all duration-500 text-center"
                    >
                      Synthesize Drink
                    </button>
                  </div>
                </motion.div>
              </div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
              >
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
              </motion.div>
            </section>

            {/* Specials Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
              <div className="flex items-center gap-4 mb-12">
                <Sparkles className="w-8 h-8 text-neon-pink animate-pulse" />
                <h2 className="text-4xl md:text-6xl font-serif font-bold">Weekly Special</h2>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden rounded-[3rem] border border-neon-pink/30 bg-theme-surface"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
                  <div className="relative aspect-square lg:aspect-auto lg:h-[500px] overflow-hidden">
                    <img 
                      src={SPECIAL_DRINK.image} 
                      alt={SPECIAL_DRINK.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-deep-bg via-transparent to-transparent hidden lg:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-bg via-transparent to-transparent lg:hidden" />
                  </div>
                  
                  <div className="p-12 lg:p-20 space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-neon-pink/30 bg-neon-pink/10 text-neon-pink text-[10px] uppercase tracking-[0.2em] font-bold">
                      <Atom className="w-3 h-3 animate-spin-slow" />
                      Drink of the Week
                    </div>
                    
                    <div>
                      <h3 className="text-5xl md:text-7xl font-serif font-bold mb-4 neon-text-pink">{SPECIAL_DRINK.name}</h3>
                      <p className="text-xl text-theme-muted font-light leading-relaxed">
                        {SPECIAL_DRINK.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-8">
                      <span className="text-4xl font-serif font-bold">${SPECIAL_DRINK.price.toFixed(2)}</span>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(SPECIAL_DRINK)}
                        className="px-10 py-4 bg-neon-pink text-white rounded-full font-bold uppercase tracking-widest text-xs neon-glow-pink transition-all"
                      >
                        Add to Cart
                      </motion.button>
                    </div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-neon-pink/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />
              </motion.div>
            </section>

            {/* Menu Section */}
            <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">The Night Shift</h2>
                  <p className="text-theme-muted uppercase tracking-widest text-xs">Our signature nocturnal blends</p>
                </div>
              </div>

              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {MENU_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ y: -10 }}
                    className="group relative"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-bg via-transparent to-transparent opacity-60" />
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="glass p-4 rounded-xl backdrop-blur-lg border border-theme"
                        >
                          <p className="text-xs font-light text-theme leading-relaxed">
                            {item.description.split('Flavor:').map((part, i) => (
                              i === 1 ? (
                                <span key={i} className="block mt-2 text-neon-purple font-medium">
                                  Flavor: {part}
                                </span>
                              ) : part
                            ))}
                          </p>
                        </motion.div>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-serif font-bold mb-1 group-hover:text-neon-purple transition-colors">{item.name}</h3>
                        <p className="text-theme-muted text-sm">${item.price.toFixed(2)}</p>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.2, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addToCart(item)}
                        className="p-2 rounded-full bg-theme-surface hover:bg-neon-purple transition-colors group/btn relative"
                      >
                        <Zap className="w-4 h-4" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-[10px] opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">Add to Cart</span>
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 bg-theme-surface relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                  <div className="absolute -top-20 -left-20 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px]" />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 rounded-3xl overflow-hidden aspect-square"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000" 
                      alt="Coffee Shop Interior"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <span className="text-neon-purple font-mono text-sm tracking-widest uppercase mb-4 block">Est. 2024</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">Where the City <br />Never Sleeps.</h2>
                  <div className="space-y-6 text-theme-muted font-light leading-relaxed text-lg">
                    <p>
                      Neon Barista was born from a simple observation: the best conversations, the deepest thoughts, and the most creative sparks happen after the sun goes down.
                    </p>
                    <p>
                      We've traded the bright, sterile atmosphere of traditional cafes for a moody, immersive experience. Our beans are roasted specifically for those who thrive in the moonlight.
                    </p>
                  </div>
                  <div className="mt-12 grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-3xl font-serif font-bold text-theme mb-1">24/7</p>
                      <p className="text-xs uppercase tracking-widest text-theme-muted">Open Always</p>
                    </div>
                    <div>
                      <p className="text-3xl font-serif font-bold text-theme mb-1">100%</p>
                      <p className="text-xs uppercase tracking-widest text-theme-muted">Single Origin</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Info Section */}
            <section id="location" className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="glass p-10 rounded-3xl border-theme">
                <MapPin className="w-8 h-8 text-neon-purple mb-6" />
                <h4 className="text-xl font-serif font-bold mb-4">Location</h4>
                <p className="text-theme-muted font-light">
                  404 Cyber Lane<br />
                  Neon District, NY 10001
                </p>
              </div>
              <div className="glass p-10 rounded-3xl border-theme">
                <Clock className="w-8 h-8 text-neon-purple mb-6" />
                <h4 className="text-xl font-serif font-bold mb-4">Hours</h4>
                <p className="text-theme-muted font-light">
                  Mon - Sun: 8:00 PM - 6:00 AM<br />
                  Closed during daylight.
                </p>
              </div>
              <div className="glass p-10 rounded-3xl border-theme">
                <Instagram className="w-8 h-8 text-neon-purple mb-6" />
                <h4 className="text-xl font-serif font-bold mb-4">Social</h4>
                <p className="text-theme-muted font-light mb-4">
                  Follow our nocturnal journey.
                </p>
                <div className="flex gap-4">
                  <Instagram className="w-5 h-5 hover:text-neon-purple cursor-pointer transition-colors" />
                  <Twitter className="w-5 h-5 hover:text-neon-purple cursor-pointer transition-colors" />
                </div>
              </div>
            </section>
          </motion.main>
        ) : (
          <motion.main
            key="synthesis"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SynthesisPage onSynthesize={(drink) => {
              addToCart(drink);
              setIsModalOpen(true);
            }} />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 border-t border-theme px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-neon-purple fill-neon-purple" />
            <span className="text-lg font-serif font-bold tracking-tighter">NEON BARISTA</span>
          </div>
          <p className="text-theme-dim text-xs uppercase tracking-[0.2em]">
            © 2024 Neon Barista. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-theme-muted">
            <a href="#" className="hover:text-neon-purple transition-colors">Privacy</a>
            <a href="#" className="hover:text-neon-purple transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
