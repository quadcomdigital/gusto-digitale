/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  Search, 
  ChevronRight,
  UtensilsCrossed,
  Wind,
  Coffee,
  IceCream,
  Wine
} from 'lucide-react';
import { MenuItem, CartItem, Category } from './types';

const CATEGORIES: Category[] = [
  { id: 'tutti', name: 'Tutti', icon: 'UtensilsCrossed' },
  { id: 'antipasti', name: 'Antipasti', icon: 'Wind' },
  { id: 'primi', name: 'Primi Piatti', icon: 'ChevronRight' },
  { id: 'secondi', name: 'Secondi', icon: 'ChevronRight' },
  { id: 'dolci', name: 'Dolci', icon: 'IceCream' },
  { id: 'bevande', name: 'Bevande', icon: 'Wine' },
];

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Bruschetta al Pomodoro',
    description: 'Pane rustico tostato con pomodorini freschi, aglio, basilico e olio EVO.',
    price: 8.50,
    category: 'antipasti',
    image: 'https://picsum.photos/seed/bruschetta/600/400',
    tags: ['Vegetariano'],
  },
  {
    id: '2',
    name: 'Tagliere Imperiale',
    description: 'Selezione di salumi e formaggi locali accompagnati da miele e confetture.',
    price: 18.00,
    category: 'antipasti',
    image: 'https://picsum.photos/seed/charcuterie/600/400',
  },
  {
    id: '3',
    name: 'Tagliolini al Tartufo',
    description: 'Pasta fresca all\'uovo, mantecata con burro di malga e tartufo nero fresco.',
    price: 22.00,
    category: 'primi',
    image: 'https://picsum.photos/seed/truffle-pasta/600/400',
    tags: ['Specialità'],
  },
  {
    id: '4',
    name: 'Risotto ai Porcini',
    description: 'Riso Carnaroli con funghi porcini freschi, mantecato al Parmigiano Reggiano 36 mesi.',
    price: 16.50,
    category: 'primi',
    image: 'https://picsum.photos/seed/risotto/600/400',
    tags: ['Gluten Free'],
  },
  {
    id: '5',
    name: 'Filetto di Manzo al Pepe Verde',
    description: 'Filetto di manzo tenerissimo con salsa al pepe verde e patate novelle.',
    price: 26.00,
    category: 'secondi',
    image: 'https://picsum.photos/seed/steak/600/400',
  },
  {
    id: '6',
    name: 'Salmone in Crosta di Pistacchi',
    description: 'Trancio di salmone fresco con granella di pistacchio e asparagi al vapore.',
    price: 21.00,
    category: 'secondi',
    image: 'https://picsum.photos/seed/salmon/600/400',
  },
  {
    id: '7',
    name: 'Tiramisù della Casa',
    description: 'Il classico dolce italiano preparato secondo la ricetta tradizionale.',
    price: 7.00,
    category: 'dolci',
    image: 'https://picsum.photos/seed/tiramisu/600/400',
  },
  {
    id: '8',
    name: 'Mousse ai Frutti di Bosco',
    description: 'Mousse leggera ai frutti di bosco con croccante di mandorle.',
    price: 6.50,
    category: 'dolci',
    image: 'https://picsum.photos/seed/mousse/600/400',
  },
  {
    id: '9',
    name: 'Vino Rosso Barolo',
    description: 'Vino rosso DOCG, strutturato e complesso. Calice 150ml.',
    price: 9.00,
    category: 'bevande',
    image: 'https://picsum.photos/seed/wine-red/600/400',
  },
  {
    id: '10',
    name: 'Acqua Minerale 75cl',
    description: 'Naturale o Frizzante.',
    price: 3.50,
    category: 'bevande',
    image: 'https://picsum.photos/seed/water/600/400',
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('tutti');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = activeCategory === 'tutti' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Handle body scroll locking when cart is open
  useEffect(() => {
    if (isCartOpen || selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isCartOpen, selectedItem]);

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-brand-line pt-10 px-6 pb-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-400">Firenze • 1924</span>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-ink/40" />
                <input 
                  type="text" 
                  placeholder="Cerca piatti..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-100 border-none rounded-full py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-brand-accent transition-all"
                />
              </div>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <ShoppingBag className="w-5 h-5 text-brand-ink" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-accent text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          <h1 className="font-serif text-4xl font-bold text-brand-ink mb-1">Gusto <span className="text-brand-accent italic">Digitale</span></h1>
          <p className="text-sm text-neutral-500 italic mb-8">Cucina contemporanea di stagione</p>
        </div>

        {/* Categories Scroller */}
        <div className="max-w-7xl mx-auto overflow-x-auto scrollbar-hide -mx-6 px-6 flex gap-3 pb-2 text-[10px] uppercase tracking-widest font-bold">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full border transition-all duration-200 ${
                activeCategory === cat.id 
                  ? 'bg-brand-ink text-white border-brand-ink' 
                  : 'bg-transparent text-neutral-400 border-brand-muted hover:border-brand-ink hover:text-brand-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="md:hidden mb-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-ink/40" />
          <input 
            type="text" 
            placeholder="Cerca un piatto..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white shadow-sm border border-brand-muted rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-transparent py-6 border-b border-brand-line flex gap-5 cursor-pointer hover:bg-white/50 transition-colors px-4 -mx-4 rounded-xl"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-brand-line">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-sans text-base font-semibold leading-tight group-hover:text-brand-accent transition-colors">{item.name}</h3>
                  </div>
                  <p className="text-neutral-400 text-xs leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-brand-accent font-semibold text-sm italic">€{item.price.toFixed(2)}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item);
                      }}
                      className="w-8 h-8 md:w-10 md:h-10 border border-neutral-200 rounded-full flex items-center justify-center text-xl font-light hover:bg-neutral-100 transition-colors active:scale-90"
                    >
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center">
            <div className="w-20 h-20 bg-brand-muted rounded-full flex items-center justify-center mb-4 text-brand-ink/20">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-serif font-bold text-brand-ink/80">Nessun piatto trovato</h3>
            <p className="text-brand-ink/40 mt-1 max-w-xs mx-auto">Prova a cambiare categoria o a cercare qualcos'altro.</p>
          </div>
        )}
      </main>

      {/* Floating Cart Button */}
      <AnimatePresence>
        {cartCount > 0 && !isCartOpen && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 left-6 right-6 z-50 bg-brand-accent text-white py-4 rounded-xl shadow-[0_4px_12px_rgba(166,137,102,0.3)] flex justify-between items-center px-6 transition-transform active:scale-95"
          >
            <div className="flex items-center gap-3">
              <span className="bg-white/20 w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold">{cartCount}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">Carrello</span>
            </div>
            <span className="font-bold">€{cartTotal.toFixed(2)}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-brand-ink/40 backdrop-blur-sm"
            />
            <motion.div
              layoutId={selectedItem.id}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg bg-brand-bg rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden focus:outline-none"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-white/50 backdrop-blur-md p-2 rounded-full text-brand-ink hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-brand-accent text-[10px] font-bold uppercase tracking-widest block mb-2">
                      {selectedItem.category}
                    </span>
                    <h2 className="font-serif text-3xl font-bold">{selectedItem.name}</h2>
                  </div>
                  <span className="font-serif text-2xl font-bold text-brand-accent">€{selectedItem.price.toFixed(2)}</span>
                </div>

                <p className="text-brand-ink/60 text-lg leading-relaxed mb-8">
                  {selectedItem.description}
                </p>

                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      addToCart(selectedItem);
                      setSelectedItem(null);
                    }}
                    className="flex-1 bg-brand-ink text-brand-bg py-5 rounded-2xl font-bold text-lg hover:bg-brand-accent transition-colors active:scale-95 shadow-lg"
                  >
                    Aggiungi all'ordine
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[60] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-brand-ink/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-brand-bg h-full shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-brand-muted flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-brand-accent" />
                  <h2 className="font-serif text-2xl font-bold">Il tuo Ordine</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-brand-muted transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <ShoppingBag className="w-16 h-16 mb-4" />
                    <p className="text-lg font-medium">Il carrello è vuoto</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 text-brand-accent font-bold underline"
                    >
                      Inizia a ordinare
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-4 group"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-serif font-bold group-hover:text-brand-accent transition-colors">{item.name}</h4>
                          <span className="font-serif font-bold text-sm">€{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-brand-ink/40 mb-3">Prezzo unitario: €{item.price.toFixed(2)}</p>
                        
                        <div className="flex items-center gap-4">
                          <div className="flex items-center bg-brand-muted rounded-xl p-1">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-1.5 rounded-lg hover:bg-white transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => addToCart(item)}
                              className="p-1.5 rounded-lg hover:bg-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => {
                              setCart(prev => prev.filter(i => i.id !== item.id));
                            }}
                            className="text-[10px] font-bold uppercase tracking-widest text-red-500/60 hover:text-red-500 transition-colors"
                          >
                            Rimuovi
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 border-t border-brand-muted bg-brand-muted/30">
                  <div className="space-y-3 mb-8">
                    <div className="flex justify-between items-center text-brand-ink/60">
                      <span>Subtotale</span>
                      <span>€{cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-brand-ink/60">
                      <span>Servizio (10%)</span>
                      <span>€{(cartTotal * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-brand-muted font-serif text-2xl font-bold">
                      <span>Totale</span>
                      <span className="text-brand-accent">€{(cartTotal * 1.1).toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="w-full bg-brand-accent text-white py-5 rounded-xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-brand-accent/90 transition-all shadow-[0_4px_12px_rgba(166,137,102,0.3)] active:scale-95">
                    Conferma Ordine
                  </button>
                  <p className="text-[10px] text-center mt-4 text-brand-ink/40 uppercase tracking-widest font-medium">
                    Il pagamento verrà effettuato alla cassa
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
