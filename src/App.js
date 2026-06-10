import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

const heroVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' } })
};

const menuItems = [
  { id: 1, category: 'Coffee', title: 'Single Origin Espresso', price: 'Rp45k', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e1d9c6ec3bf2b4f3f2b3d8f96b9f6d9' },
  { id: 2, category: 'Coffee', title: 'Slow Pour Latte', price: 'Rp55k', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=7b2a5d0c7db6a3b6f5f9e6f7d3e0a6b1' },
  { id: 3, category: 'Pastry', title: 'Butter Croissant', price: 'Rp30k', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=8ce3a1b0b6e4df6c2ef8b7d2a1b8f6c4' },
  { id: 4, category: 'Non-Coffee', title: 'Signature Matcha', price: 'Rp50k', img: 'https://images.unsplash.com/photo-1541534401786-4a1a8d4b5c7a?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=2e6b8f9b3c9e8c7a4b1a2d8f6e9c5a3d' },
  { id: 5, category: 'Pastry', title: 'Chocolate Tart', price: 'Rp38k', img: 'https://images.unsplash.com/photo-1527515637462-8d4c4f1f7f8b?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c1b2f3d9a6b4c3d2e1f0a9b8c7d6e5f' }
];

function Navbar({ onNavigate, cartCount, onToggleCart }) {
  return (
    <motion.nav className="fixed w-full z-40 top-4 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between glass-blur rounded-xl p-3">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold tracking-widest text-amber-400">CS</div>
          <div className="hidden md:flex gap-6 text-sm text-cream/90 text-gray-200">
            <button onClick={() => onNavigate('hero')} className="hover:underline">Home</button>
            <button onClick={() => onNavigate('menu')} className="hover:underline">Menu</button>
            <button onClick={() => onNavigate('about')} className="hover:underline">About</button>
            <button onClick={() => onNavigate('testimonials')} className="hover:underline">Reviews</button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-white/5 transition"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1016.65 2.5a7.5 7.5 0 000 14.15z" /></svg></button>
          <button onClick={onToggleCart} className="relative p-2 rounded-md hover:bg-white/5 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9v9m6-9v9m2-9l2 9"/></svg>
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-amber-500 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero({ onExplore }){
  return (
    <section id="hero" className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-24 px-6">
        <div>
          <motion.h1 custom={0} initial="hidden" whileInView="visible" viewport={{once:true}} variants={heroVariants} className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-bold tracking-tight text-cream">
            CS: Crafting Perfect Coffee Experiences
          </motion.h1>
          <motion.p custom={1} initial="hidden" whileInView="visible" viewport={{once:true}} variants={heroVariants} className="mt-6 max-w-xl text-gray-300">
            We source, roast and brew single-origin beans to deliver refined, consistent coffee. Experience warmth, precision and a quiet luxury in every cup.
          </motion.p>
          <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{once:true}} variants={heroVariants} className="mt-8 flex gap-4 items-center">
            <button onClick={onExplore} className="group relative inline-flex items-center gap-3 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-amber-900 font-semibold rounded-full transition">
              Explore Menu
              <motion.span className="transform-gpu" whileHover={{ x: 6 }}>
                →
              </motion.span>
            </button>
            <button className="px-4 py-3 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/2 transition">Our Story</button>
          </motion.div>
        </div>

        <motion.div initial={{opacity:0, scale:0.98}} whileInView={{opacity:1, scale:1}} transition={{duration:0.8}} className="flex justify-center md:justify-end">
          <div className="w-full max-w-md card-shadow gold-glow rounded-3xl overflow-hidden bg-gradient-to-b from-black/60 to-black/30 p-6">
            <img alt="Coffee mockup" src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e1d9c6ec3bf2b4f3f2b3d8f96b9f6d9" className="w-full h-72 object-cover rounded-xl img-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About(){
  return (
    <motion.section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{opacity:0, y:24}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-semibold">Our Philosophy</h2>
            <p className="mt-4 text-gray-300">We believe in meticulous sourcing, minimal interventions and celebrating the natural sweetness of coffee. Each batch is roasted for clarity and brewed with intention.</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white/3 rounded-xl card-shadow">
              <h3 className="font-semibold text-lg">Sourcing</h3>
              <p className="mt-2 text-gray-300">Direct trade relationships with farms to ensure traceability and fair prices.</p>
            </div>
            <div className="p-6 bg-white/3 rounded-xl card-shadow">
              <h3 className="font-semibold text-lg">Roasting</h3>
              <p className="mt-2 text-gray-300">Small-batch roast profiles tuned to highlight origin character and sweetness.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Menu({ onAddToCart }){
  const [filter, setFilter] = useState('All');
  const categories = useMemo(()=>['All', ...Array.from(new Set(menuItems.map(i=>i.category)))], []);
  const filtered = menuItems.filter(i => filter === 'All' ? true : i.category === filter);

  return (
    <section id="menu" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 initial={{opacity:0, y:18}} whileInView={{opacity:1, y:0}} className="text-3xl font-semibold">Menu</motion.h2>
        <div className="mt-6 flex gap-3 flex-wrap">
          {categories.map(c => (
            <motion.button key={c} layout onClick={()=>setFilter(c)} className={`px-4 py-2 rounded-full ${filter===c? 'bg-amber-500 text-amber-900':'bg-white/5 text-gray-300'}`}>{c}</motion.button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map(item => (
              <motion.div key={item.id} layout initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.98}} whileHover={{ y:-8 }} className="bg-white/3 rounded-2xl overflow-hidden card-shadow p-4">
                <div className="relative overflow-hidden rounded-lg">
                  <img src={item.img} alt={item.title} className="w-full h-40 object-cover rounded-lg img-accent" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-gray-300">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{item.price}</div>
                    <button onClick={()=>onAddToCart(item)} className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500 text-amber-900 rounded-full text-sm hover:scale-102 transition">Add to Cart</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials(){
  const reviews = [
    { id:1, text: 'A sublime cup — every note was present and balanced.', author: 'Nadia' },
    { id:2, text: 'Minimal, refined and delicious. My go-to for meetings.', author: 'Rizal' },
    { id:3, text: 'Perfect atmosphere and the best latte art in town.', author: 'Maya' }
  ];
  const [index, setIndex] = useState(0);
  const next = ()=> setIndex((i)=> (i+1)%reviews.length);
  const prev = ()=> setIndex((i)=> (i-1+reviews.length)%reviews.length);

  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-semibold">What customers say</h2>
        <div className="mt-8 relative">
          <motion.div key={reviews[index].id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.45}} className="p-8 bg-white/4 rounded-xl">
            <blockquote className="text-gray-200 italic">“{reviews[index].text}”</blockquote>
            <div className="mt-4 font-semibold">— {reviews[index].author}</div>
          </motion.div>
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
            <button onClick={prev} className="p-2 rounded-full bg-white/6">◀</button>
            <button onClick={next} className="p-2 rounded-full bg-white/6">▶</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="py-10 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">© {new Date().getFullYear()} CS — All rights reserved.</div>
        <div className="flex gap-4">
          <a className="text-gray-300/80 hover:text-amber-400">Instagram</a>
          <a className="text-gray-300/80 hover:text-amber-400">Twitter</a>
          <a className="text-gray-300/80 hover:text-amber-400">Facebook</a>
        </div>
      </div>
    </footer>
  );
}

function CartModal({ open, items, onClose, onRemove, onClear }){
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center">
          <div onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{y:20, scale:0.98}} animate={{y:0, scale:1}} exit={{y:10, scale:0.98}} className="relative z-10 w-full max-w-lg p-6 bg-black/80 rounded-2xl border border-white/6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <button onClick={onClose} className="text-gray-300/80">Close</button>
            </div>
            <div className="mt-4 space-y-4">
              {items.length === 0 && <div className="text-gray-300">Your cart is empty.</div>}
              {items.map(it => (
                <div key={it.id} className="flex items-center justify-between bg-white/3 rounded-lg p-3">
                  <div>
                    <div className="font-medium">{it.title}</div>
                    <div className="text-sm text-gray-300">{it.price} • x{it.qty}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={()=>onRemove(it.id)} className="text-sm px-3 py-1 rounded-full bg-white/6">Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-300">Total items: {items.reduce((s,i)=>s+i.qty,0)}</div>
              <div className="flex gap-2">
                <button onClick={onClear} className="px-4 py-2 rounded-full bg-white/6">Clear</button>
                <button className="px-4 py-2 rounded-full bg-amber-500 text-amber-900">Checkout</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App(){
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const scrollTo = (id)=>{ document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'}); };

  const addToCart = (item)=>{
    setCart(prev=>{
      const found = prev.find(p=>p.id===item.id);
      if(found){
        return prev.map(p=> p.id===item.id ? {...p, qty: p.qty+1} : p);
      }
      return [...prev, {...item, qty:1}];
    });
  };

  const removeFromCart = (id)=>{
    setCart(prev=> prev.filter(p=>p.id!==id));
  };

  const clearCart = ()=> setCart([]);

  return (
    <div className="min-h-screen text-cream">
      <Navbar onNavigate={(id)=>scrollTo(id)} cartCount={cart.reduce((s,i)=>s+i.qty,0)} onToggleCart={()=>setCartOpen(v=>!v)} />
      <main className="pt-24">
        <Hero onExplore={()=>scrollTo('menu')} />
        <About />
        <Menu onAddToCart={addToCart} />
        <Testimonials />
      </main>
      <Footer />
      <CartModal open={cartOpen} items={cart} onClose={()=>setCartOpen(false)} onRemove={removeFromCart} onClear={clearCart} />
    </div>
  );
}
