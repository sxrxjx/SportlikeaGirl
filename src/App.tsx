/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Menu, 
  ShoppingBag, 
  ArrowLeft, 
  ArrowRight, 
  Star, 
  ChevronRight, 
  Heart, 
  Share2, 
  Bolt, 
  Wind, 
  Gauge, 
  Store, 
  Compass, 
  ShoppingCart, 
  User, 
  Plus, 
  Minus, 
  X,
  CheckCircle2,
  HelpCircle,
  Settings,
  LogOut,
  Package,
  CreditCard,
  Bell,
  MapPin,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, View } from './types';

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Apex-1 Bloom',
    category: 'Velocity Pro',
    price: 185,
    isNew: true,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    description: 'Diseñado para el rendimiento de élite femenino, el Apex-1 Bloom cuenta con soporte ergonómico avanzado y tecnología de espuma reactiva.'
  },
  {
    id: '2',
    name: 'Aura Seamless',
    category: 'Elite Series',
    price: 95,
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    description: 'Conjunto de compresión sin costuras Aura, diseñado para una libertad de movimiento total y transpirabilidad máxima en entrenamientos intensos.'
  },
  {
    id: '3',
    name: 'Zen Smartwatch',
    category: 'Tech Wear',
    price: 450,
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&q=80&w=800',
    description: 'Rastreador de ejercicios con GPS y monitorización de salud femenina integrada. Elegancia técnica para la atleta moderna.'
  },
  {
    id: '4',
    name: 'Aero Windbreaker',
    category: 'All Weather',
    price: 220,
    isLimited: true,
    image: 'https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?auto=format&fit=crop&q=80&w=800',
    description: 'Chaqueta técnica ultraligera resistente al viento y lluvia suave. El equilibrio perfecto entre estilo y protección.'
  },
  {
    id: '5',
    name: 'Rose Pulse',
    category: 'Energy Return',
    price: 160,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=800',
    description: 'Amortiguación superior en cada zancada. El modelo Rose Pulse está optimizado para la biomecánica femenina en carreras largas.'
  },
  {
    id: '6',
    name: 'Sculpt Leggings',
    category: 'Daily Training',
    price: 75,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=800',
    description: 'Mallas de entrenamiento Sculpt con efecto moldeador y tejido de secado rápido. Comodidad absoluta para tu rutina diaria.'
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('Todo');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Categorías compartidas
  const CATEGORIES = [
    { name: 'Todo', icon: '🔘' },
    { name: 'Calzado', icon: '👟' },
    { name: 'Ropa', icon: '👕' },
    { name: 'Relojes', icon: '⌚' },
    { name: 'Equipamiento', icon: '🏋️' },
  ];

  // Navigation handlers
  const handleCategorySelect = (catName: string) => {
    setActiveCategory(catName);
    setCurrentView('shop');
    setIsMenuOpen(false);
  };
  const handleProfileClick = () => {
    if (isLoggedIn) {
      setCurrentView('profile');
    } else {
      setAuthMode('login');
      setCurrentView('auth');
    }
  };

  const navigateToDetail = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('detail');
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1, selectedSize: '9', selectedColor: 'Principal' }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  // --- Components ---

  const Navbar = () => (
    <nav className="fixed top-0 inset-x-0 z-50 bg-surface-base/80 backdrop-blur-md border-b border-surface-border h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {currentView !== 'home' ? (
          <button onClick={() => setCurrentView('home')} className="text-brand hover:opacity-80 transition-opacity">
            <ArrowLeft size={24} />
          </button>
        ) : (
          <button onClick={() => setIsMenuOpen(true)} className="text-brand hover:opacity-80 transition-opacity">
            <Menu size={24} />
          </button>
        )}
        <span className="text-xl font-black italic text-brand font-display tracking-widest leading-none">ELITE ACTIVE</span>
      </div>
      <button onClick={() => setCurrentView('cart')} className="text-brand relative hover:opacity-80 transition-opacity">
        <ShoppingBag size={24} />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {cart.reduce((a, b) => a + b.quantity, 0)}
          </span>
        )}
      </button>
    </nav>
  );

  const MenuDrawer = () => (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          {/* Drawer */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-[80%] max-w-sm bg-surface-base z-[101] shadow-2xl border-r border-surface-border flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-xl font-black italic text-brand font-display tracking-widest">ELITE ACTIVE</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8 flex-1">
              <div>
                <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Categorías</h3>
                <div className="space-y-4">
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.name}
                      onClick={() => handleCategorySelect(cat.name)}
                      className={`w-full flex items-center gap-4 py-2 text-left group transition-all ${activeCategory === cat.name ? 'text-brand' : 'text-gray-300 hover:text-white'}`}
                    >
                      <span className="text-xl grayscale group-hover:grayscale-0">{cat.icon}</span>
                      <span className="text-lg font-display font-medium uppercase italic">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Cuenta</h3>
                <div className="space-y-4">
                  <button onClick={() => { setIsMenuOpen(false); handleProfileClick(); }} className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group italic font-medium uppercase tracking-wider">
                    <User size={20} className="text-gray-500 group-hover:text-brand" /> Perfil de Usuario
                  </button>
                  <button onClick={() => { setIsMenuOpen(false); setCurrentView('cart'); }} className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group italic font-medium uppercase tracking-wider">
                    <ShoppingBag size={20} className="text-gray-500 group-hover:text-brand" /> Mis Compras
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-surface-border">
              <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-4">Elite Active Official Store</p>
              <div className="flex gap-4 text-gray-500">
                <span className="text-[10px] uppercase font-bold hover:text-brand transition-colors cursor-pointer">Soporte</span>
                <span className="text-[10px] uppercase font-bold hover:text-brand transition-colors cursor-pointer">Legal</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const BottomNav = () => (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-surface-base/90 backdrop-blur-lg border-t border-surface-border h-20 pb-4 px-6 flex justify-around items-center rounded-t-2xl">
      {[
        { name: 'Tienda', icon: Store, view: 'home' as View, action: () => setCurrentView('home') },
        { name: 'Explorar', icon: Compass, view: 'shop' as View, action: () => setCurrentView('shop') },
        { name: 'Carrito', icon: ShoppingCart, view: 'cart' as View, action: () => setCurrentView('cart') },
        { name: 'Perfil', icon: User, view: 'profile' as View, action: handleProfileClick },
      ].map((item) => (
        <button 
          key={item.name}
          onClick={item.action}
          className={`flex flex-col items-center gap-1 transition-all ${
            currentView === item.view ? 'text-brand scale-110' : 'text-gray-500 hover:text-white'
          }`}
        >
          <item.icon size={20} />
          <span className="font-display text-[10px] uppercase font-medium tracking-tight">{item.name}</span>
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen pb-24">
      <Navbar />
      <MenuDrawer />
      
      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-16"
          >
            {/* Hero */}
            <section className="relative h-[80vh] w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]"
                alt="Athlete"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-transparent to-transparent" />
              <div className="absolute bottom-12 left-6 right-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-brand font-display text-xs font-bold uppercase tracking-[0.2em]">Verano 2024</span>
                  <h1 className="text-5xl md:text-7xl font-display font-extrabold italic leading-none">MÁS ALLÁ DE LOS<br />LÍMITES</h1>
                </div>
                <p className="text-gray-300 max-w-sm">Ingeniería para la élite. Experimenta la nueva colección Pro-Series.</p>
                <button 
                  onClick={() => setCurrentView('shop')}
                  className="bg-brand text-black font-display font-bold px-8 py-4 rounded-full uppercase italic transition-transform active:scale-95"
                >
                  Comprar Ahora
                </button>
              </div>
            </section>

            {/* Categories */}
            <section className="mt-12 px-6">
              <h2 className="text-gray-400 font-display text-xs font-bold uppercase tracking-[0.2em] mb-6">Categorías</h2>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {CATEGORIES.slice(1).map((cat) => (
                  <button 
                    key={cat.name}
                    onClick={() => handleCategorySelect(cat.name)}
                    className="flex-shrink-0 w-28 h-32 bg-surface-card border border-surface-border rounded-xl flex flex-col items-center justify-center gap-3 hover:border-brand transition-colors group"
                  >
                    <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{cat.icon}</span>
                    <span className="font-display text-xs font-bold uppercase italic">{cat.name}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Featured */}
            <section className="mt-12 px-6">
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-display font-bold italic uppercase">Destacados</h2>
                <button onClick={() => setCurrentView('shop')} className="text-brand text-xs font-bold uppercase border-b border-brand pb-1">Ver Todo</button>
              </div>
              <div className="space-y-8">
                {PRODUCTS.slice(0, 2).map(product => (
                  <div key={product.id} className="group relative bg-surface-card rounded-2xl overflow-hidden border border-transparent hover:border-brand/30 transition-all">
                    <div 
                      className="aspect-[4/5] cursor-pointer"
                      onClick={() => navigateToDetail(product)}
                    >
                      <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={product.name} />
                      {product.isNew && <div className="absolute top-4 left-4 bg-brand text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase italic">Nuevo</div>}
                      <button className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full text-white">
                        <Heart size={20} />
                      </button>
                    </div>
                    <div className="p-6 flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-display font-bold uppercase italic">{product.name}</h3>
                        <p className="text-gray-400 text-xs">{product.category}</p>
                      </div>
                      <span className="text-xl font-display font-bold text-brand">${product.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Community */}
            <section className="mt-12 px-6 mb-12">
              <div className="bg-surface-card rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute -right-12 -top-12 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
                <h2 className="text-2xl font-display font-bold italic leading-tight uppercase mb-2">Únete al<br />Círculo Elite</h2>
                <p className="text-gray-400 text-sm mb-6">Obtén acceso anticipado exclusivo y precios especiales para miembros.</p>
                <div className="flex flex-col gap-4">
                  <input placeholder="DIRECCIÓN DE CORREO" className="bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none text-xs tracking-wider" />
                  <button className="bg-white text-black font-display font-bold py-4 rounded-full uppercase italic hover:bg-brand transition-colors">Unirse Ahora</button>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentView === 'shop' && (
          <motion.div 
            key="shop"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pt-24 px-6"
          >
            <div className="mb-8">
              <h1 className="text-3xl mb-2">Equipo de Rendimiento</h1>
              <p className="text-gray-500 text-sm">Diseñado para el atleta incansable.</p>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.name} 
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-6 py-2 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat.name ? 'bg-brand border-brand text-black' : 'border-surface-border text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {PRODUCTS.filter(p => {
                if (activeCategory === 'Todo') return true;
                if (activeCategory === 'Calzado') return p.name.toLowerCase().includes('bloom') || p.name.toLowerCase().includes('runner') || p.name.toLowerCase().includes('pulse');
                if (activeCategory === 'Ropa') return p.name.toLowerCase().includes('seamless') || p.name.toLowerCase().includes('aura') || p.name.toLowerCase().includes('windbreaker') || p.name.toLowerCase().includes('leggings') || p.name.toLowerCase().includes('sculpt');
                if (activeCategory === 'Relojes') return p.name.toLowerCase().includes('watch') || p.name.toLowerCase().includes('zen');
                return true;
              }).map(product => (
                <div 
                  key={product.id} 
                  className="group cursor-pointer"
                  onClick={() => navigateToDetail(product)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-card mb-2">
                    <img src={product.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={product.name} />
                    {product.isLimited && <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[8px] font-bold uppercase">Limitado</div>}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[9px] text-gray-500 uppercase tracking-tighter">{product.category}</p>
                    <h3 className="text-sm italic">{product.name}</h3>
                    <p className="text-brand font-bold text-sm">${product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {currentView === 'detail' && selectedProduct && (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pt-16"
          >
            {/* Gallery */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img src={selectedProduct.image} className="w-full h-full object-cover " alt={selectedProduct.name} />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                <div className="w-8 h-1 bg-brand rounded-full" />
                <div className="w-8 h-1 bg-white/20 rounded-full" />
                <div className="w-8 h-1 bg-white/20 rounded-full" />
              </div>
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                <button className="p-3 bg-black/40 backdrop-blur-md rounded-full"><Heart size={20}/></button>
                <button className="p-3 bg-black/40 backdrop-blur-md rounded-full"><Share2 size={20}/></button>
              </div>
            </div>

            <div className="px-6 mt-8 space-y-8">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-brand text-[10px] font-bold uppercase tracking-[0.2em]">{selectedProduct.category}</span>
                  <h1 className="text-3xl">{selectedProduct.name}</h1>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="flex text-brand">
                      {Array(5).fill(0).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                    <span className="text-gray-500 text-[10px] font-bold">(124 RESEÑAS)</span>
                  </div>
                </div>
                <span className="text-2xl font-bold text-brand">${selectedProduct.price}</span>
              </div>

              {/* Selectors */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold mb-4">SELECCIONAR COLOR</h3>
                  <div className="flex gap-4">
                    {['bg-red-600', 'bg-zinc-800', 'bg-blue-700'].map((color, i) => (
                      <button key={i} className={`w-10 h-10 rounded-full p-0.5 border-2 ${i === 0 ? 'border-brand' : 'border-transparent'}`}>
                        <div className={`w-full h-full rounded-full ${color}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-4">
                    <h3 className="text-sm font-bold">SELECCIONAR TALLA</h3>
                    <button className="text-brand text-xs underline">Guía de Tallas</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'].map(size => (
                      <button key={size} className={`h-12 border rounded-lg flex items-center justify-center font-bold text-sm ${size === '9' ? 'border-brand bg-brand/10 text-brand' : 'border-surface-border text-gray-400'}`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="bg-surface-card rounded-2xl p-6 space-y-6">
                <h3 className="text-sm font-bold">DETALLES DEL PRODUCTO</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{selectedProduct.description}</p>
                <ul className="space-y-3">
                  {[
                    { icon: Bolt, text: 'Espuma de Alta Respuesta' },
                    { icon: Wind, text: 'Malla Aero Transpirable' },
                    { icon: Gauge, text: 'Placa de Fibra de Carbono' }
                  ].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                      <feat.icon size={16} className="text-brand" /> {feat.text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bento Feature */}
              <div className="grid grid-cols-1 gap-4 pb-12">
                <div className="h-32 bg-surface-accent rounded-2xl border border-surface-border flex items-center justify-between px-8">
                  <div>
                    <h4 className="text-lg">Listo para Maratón</h4>
                    <p className="text-gray-500 text-[10px] font-bold">Probado por atletas de élite</p>
                  </div>
                  <CheckCircle2 size={32} className="text-brand" />
                </div>
              </div>
            </div>

            {/* Sticky CTA */}
            <div className="fixed bottom-0 inset-x-0 h-24 bg-surface-base/90 backdrop-blur-lg border-t border-surface-border px-6 flex items-center gap-4 z-[60]">
               <button className="w-16 h-14 border border-surface-border rounded-xl flex items-center justify-center text-white">
                  <Heart size={20} />
               </button>
               <button 
                onClick={() => { addToCart(selectedProduct); setCurrentView('cart'); }}
                className="flex-1 h-14 bg-brand text-black font-display font-bold rounded-xl flex items-center justify-center gap-2"
               >
                  <ShoppingCart size={20} />
                  AÑADIR AL CARRITO
               </button>
            </div>
          </motion.div>
        )}

        {currentView === 'cart' && (
          <motion.div 
            key="cart"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pt-24 px-6 min-h-screen"
          >
            <div className="flex items-baseline justify-between mb-8">
              <h1 className="text-3xl">Tu Carrito</h1>
              <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">({cart.length} ARTÍCULOS)</span>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag size={64} className="mx-auto mb-4 text-gray-800" />
                <p className="text-gray-400">Tu carrito está vacío.</p>
                <button onClick={() => setCurrentView('shop')} className="mt-6 text-brand font-bold uppercase underline">Empezar a Comprar</button>
              </div>
            ) : (
              <>
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="bg-surface-card rounded-2xl p-4 flex gap-4 border border-surface-border/30">
                      <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-accent">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-base italic leading-tight">{item.name}</h3>
                            <p className="text-[9px] text-gray-500 uppercase mt-1">Size: {item.selectedSize} | {item.selectedColor}</p>
                          </div>
                          <button onClick={() => updateQuantity(item.id, -item.quantity)} className="text-gray-500 hover:text-white"><X size={18}/></button>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center bg-surface-base rounded-full px-2 py-1 gap-3 border border-surface-border/50">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1"><Minus size={12}/></button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1"><Plus size={12}/></button>
                          </div>
                          <span className="font-display font-bold text-brand">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 bg-surface-accent rounded-3xl p-8 border border-surface-border space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="font-bold">${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Envío</span>
                      <span className="text-brand font-bold">GRATIS</span>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-surface-border flex justify-between items-center">
                    <span className="text-2xl font-bold uppercase italic">Total</span>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-brand">${totalPrice}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setCurrentView('checkout')}
                    className="w-full bg-brand text-black font-display font-bold py-5 rounded-2xl uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    Proceder al Pago <ArrowRight size={20} />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}

        {currentView === 'checkout' && (
          <motion.div 
            key="checkout"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pt-24 px-6 pb-12"
          >
            {/* Steps */}
            <div className="flex items-center justify-around mb-12 relative">
               <div className="absolute top-4 left-0 w-full h-[1px] bg-surface-border -z-10" />
               {[
                 { n: 1, label: 'Envío', active: true },
                 { n: 2, label: 'Pago', active: false },
                 { n: 3, label: 'Revisión', active: false }
               ].map(step => (
                 <div key={step.n} className="flex flex-col items-center bg-surface-base px-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2 ${step.active ? 'bg-brand text-black' : 'bg-surface-accent text-gray-500'}`}>
                      {step.n}
                    </div>
                    <span className={`text-[10px] font-bold uppercase ${step.active ? 'text-brand' : 'text-gray-500'}`}>{step.label}</span>
                 </div>
               ))}
            </div>

            <div className="space-y-12 max-w-xl mx-auto">
              <section>
                <h2 className="text-xl mb-6">Detalles de Envío</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-1 space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Nombre</label>
                    <input className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="ALEX" />
                  </div>
                  <div className="col-span-1 space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Apellido</label>
                    <input className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="RIDER" />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Calle y Número</label>
                    <input className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="CALLE FALSA 123" />
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl mb-6">Método de Pago</h2>
                <div className="space-y-4">
                  <div className="p-6 bg-surface-card rounded-2xl border border-brand flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-brand"><Bolt size={24} /></div>
                      <div>
                        <p className="text-xs font-bold uppercase">Tarjeta de Crédito / Débito</p>
                        <p className="text-[10px] text-gray-500">Visa, Mastercard, Amex</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-brand flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand" />
                    </div>
                  </div>
                </div>
              </section>

              <div className="bg-surface-card rounded-3xl p-8 border border-surface-border space-y-6">
                <h3 className="text-sm font-bold uppercase">Resumen del Pedido</h3>
                <div className="space-y-4 border-b border-surface-border pb-6">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Impuestos</span>
                    <span>${(totalPrice * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span className="italic">Total</span>
                    <span className="text-brand">${(totalPrice * 1.08).toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  className="w-full bg-brand text-black font-display font-bold py-5 rounded-2xl uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-3"
                  onClick={() => alert('¡Pedido realizado con éxito!')}
                >
                  Confirmar Pedido <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentView === 'profile' && (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pt-24 px-6 pb-12 overflow-x-hidden"
          >
            {/* User Header */}
            <div className="flex items-center gap-6 mb-12">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-2 border-brand p-1">
                  <img 
                    src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=200" 
                    className="w-full h-full rounded-full object-cover"
                    alt="User"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-brand text-black p-1.5 rounded-full border-4 border-surface-base">
                  <Bolt size={14} fill="currentColor" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl mb-1 italic">Alex Rider</h1>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Miembro Elite Gold</p>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-3 mb-12">
              {[
                { label: 'KMS', value: '342', color: 'text-white' },
                { label: 'RITMO', value: '4:25', color: 'text-brand' },
                { label: 'ELITE PUNTOS', value: '1.2k', color: 'text-white' }
              ].map((stat, i) => (
                <div key={i} className="bg-surface-card border border-surface-border rounded-2xl p-4 text-center">
                  <span className="block text-[10px] text-gray-500 font-bold uppercase tracking-tighter mb-1">{stat.label}</span>
                  <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Menu List */}
            <div className="space-y-4">
              <h2 className="text-gray-400 font-display text-[10px] font-bold uppercase tracking-[0.2em] mb-4">MI ACTIVIDAD</h2>
              {[
                { icon: Package, text: 'Mis Pedidos', detail: '3 pedidos activos' },
                { icon: Heart, text: 'Lista de Deseos', detail: '12 artículos guardados' },
                { icon: CreditCard, text: 'Métodos de Pago', detail: 'Tarjeta terminada en 4242' },
                { icon: MapPin, text: 'Direcciones', detail: '2 guardadas' }
              ].map((item, i) => (
                <button key={i} className="w-full bg-surface-card rounded-2xl p-6 border border-surface-border/30 flex items-center justify-between hover:border-brand transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="text-gray-500 group-hover:text-brand transition-colors"><item.icon size={20} /></div>
                    <div className="text-left">
                      <p className="text-sm font-bold uppercase italic">{item.text}</p>
                      <p className="text-[10px] text-gray-500">{item.detail}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-600 group-hover:text-brand transition-all" />
                </button>
              ))}

              <div className="h-4" />
              <h2 className="text-gray-400 font-display text-[10px] font-bold uppercase tracking-[0.2em] mb-4">PREFERENCIAS</h2>
              {[
                { icon: Bell, text: 'Notificaciones' },
                { icon: Settings, text: 'Ajustes de Perfil' },
                { icon: HelpCircle, text: 'Soporte y Ayuda' }
              ].map((item, i) => (
                <button key={i} className="w-full bg-surface-card rounded-2xl p-6 border border-surface-border/30 flex items-center justify-between hover:border-brand transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="text-gray-500 group-hover:text-brand transition-colors"><item.icon size={20} /></div>
                    <p className="text-sm font-bold uppercase italic">{item.text}</p>
                  </div>
                  <ChevronRight size={18} className="text-gray-600 group-hover:text-brand transition-all" />
                </button>
              ))}

              <div className="pt-6">
                <button 
                  onClick={() => { setIsLoggedIn(false); setCurrentView('home'); }}
                  className="w-full bg-surface-accent text-red-500 font-display font-bold py-6 rounded-2xl uppercase tracking-[0.2em] italic flex items-center justify-center gap-3 active:scale-95 transition-all"
                >
                  <LogOut size={20} />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentView === 'auth' && (
          <motion.div 
            key="auth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="pt-24 px-8 min-h-screen flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
              <div className="text-center mb-12">
                <h1 className="text-4xl italic font-black text-brand mb-2">ELITE ACTIVE</h1>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">
                  {authMode === 'login' ? 'Bienvenido de nuevo' : 'Crea tu cuenta de élite'}
                </p>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setCurrentView('profile'); }}>
                {authMode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Nombre Completo</label>
                    <input className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="ALEX RIDER" required />
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Correo Electrónico</label>
                  <input type="email" className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="alex@elite.com" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Contraseña</label>
                  <input type="password" className="w-full bg-transparent border-b border-surface-border py-2 focus:border-brand outline-none" placeholder="••••••••" required />
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-brand text-black font-display font-bold py-5 rounded-2xl uppercase tracking-widest active:scale-95 transition-all">
                    {authMode === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
                  </button>
                </div>
              </form>

              <div className="mt-8 text-center space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-surface-border" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase font-bold text-gray-600 bg-surface-base px-2">O continuar con</div>
                </div>

                <button className="w-full bg-surface-card border border-surface-border py-4 rounded-2xl flex items-center justify-center gap-3 hover:border-white transition-colors">
                  <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5 grayscale opacity-50" />
                  <span className="text-xs font-bold uppercase italic text-gray-300">Google</span>
                </button>

                <p className="text-xs text-gray-500">
                  {authMode === 'login' ? '¿No tienes cuenta?' : '¿Ya eres miembro?'}
                  <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                    className="ml-2 text-brand font-bold uppercase underline"
                  >
                    {authMode === 'login' ? 'Regístrate' : 'Inicia Sesión'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
