"use client";

import { motion, AnimatePresence } from "motion/react";
import { Coffee, Menu, ArrowRight, Hand, ChevronRight, Star, Clock, Utensils } from "lucide-react";
import { useState, useEffect } from "react";

type View = "home" | "menu" | "reserve" | "story";

export default function App() {
  const [view, setView] = useState<View>("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-coffee-black selection:bg-caramel-latte/30 selection:text-soft-cream font-sans">
      <AnimatePresence mode="wait">
        {view === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Navigation */}
            <nav 
              className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6 flex justify-between items-center ${
                isScrolled ? "bg-coffee-black/80 backdrop-blur-md py-4" : "bg-transparent"
              }`}
            >
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2"
              >
                <Coffee className="w-6 h-6 text-caramel-latte" />
                <span className="font-serif text-xl tracking-widest uppercase text-soft-cream">Aura</span>
              </motion.div>

              <div className="hidden md:flex gap-12">
                <button onClick={() => setView("menu")} className="text-xs uppercase tracking-[0.3em] text-soft-cream/70 hover:text-caramel-latte transition-colors">
                  Digital Menu
                </button>
                <button onClick={() => setView("reserve")} className="text-xs uppercase tracking-[0.3em] text-soft-cream/70 hover:text-caramel-latte transition-colors">
                  Reserve
                </button>
                <button onClick={() => setView("story")} className="text-xs uppercase tracking-[0.3em] text-soft-cream/70 hover:text-caramel-latte transition-colors">
                  Our Story
                </button>
              </div>

              <motion.button 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="md:hidden text-soft-cream"
                onClick={() => setView("menu")}
              >
                <Utensils className="w-6 h-6 text-caramel-latte" />
              </motion.button>
            </nav>

            {/* Hero Section */}
            <main className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
              {/* Abstract Background Elements */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: [0.1, 0.3, 0.1],
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, 0],
                      x: [0, 50, 0],
                      y: [0, -30, 0]
                    }}
                    transition={{ 
                      duration: 15 + i * 5, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 2
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20"
                    style={{
                      background: `radial-gradient(circle at ${50 + i * 10}% ${50 + i * 5}%, rgba(212, 163, 115, 0.15) 0%, transparent 60%)`,
                      filter: "blur(80px)"
                    }}
                  />
                ))}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              </div>

              <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <motion.span 
                    initial={{ opacity: 0, letterSpacing: "0.5em" }}
                    animate={{ opacity: 1, letterSpacing: "1em" }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="text-[10px] md:text-xs uppercase text-caramel-latte mb-8 ml-[1em]"
                  >
                    Est. 2024
                  </motion.span>
                  
                  <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl text-soft-cream leading-[1.1] tracking-tight mb-12 max-w-5xl">
                    Crafted Coffee, <br />
                    <span className="italic font-light opacity-90">Curated Moments.</span>
                  </h1>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="group relative flex flex-col md:flex-row gap-4"
                  >
                    <button 
                      onClick={() => setView("menu")}
                      className="relative z-10 bg-caramel-latte text-coffee-black px-10 py-5 rounded-full font-medium text-sm uppercase tracking-widest overflow-hidden transition-transform duration-300 active:scale-95 group-hover:-translate-y-1"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        View Digital Menu
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <div className="absolute inset-0 bg-soft-cream translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    </button>
                    <div className="absolute inset-0 bg-caramel-latte/40 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                  </motion.div>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
              >
                <span className="text-[9px] uppercase tracking-[0.4em] text-soft-cream/40">Scroll to explore</span>
                <div className="w-px h-12 bg-gradient-to-b from-caramel-latte/50 to-transparent" />
              </motion.div>
            </main>
          </motion.div>
        ) : view === "menu" ? (
          <DigitalMenu onBack={() => setView("home")} />
        ) : view === "reserve" ? (
          <ReservationView onBack={() => setView("home")} />
        ) : (
          <OurStoryView onBack={() => setView("home")} />
        )}
      </AnimatePresence>
    </div>
  );
}

function DigitalMenu({ onBack }: { onBack: () => void }) {
  return (
    <motion.div 
      key="menu"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="min-h-screen pb-32 px-4 pt-8 max-w-lg mx-auto"
    >
      {/* Header */}
      <header className="flex justify-between items-end mb-10 px-2">
        <div>
          <button 
            onClick={onBack}
            className="text-caramel-latte text-[10px] uppercase tracking-[0.3em] mb-4 flex items-center gap-2"
          >
            <ChevronRight className="w-3 h-3 rotate-180" /> Back
          </button>
          <h2 className="text-3xl font-serif text-soft-cream tracking-tight">Our Digital Menu</h2>
        </div>
        <div className="bg-soft-cream/10 backdrop-blur-md border border-soft-cream/10 px-4 py-2 rounded-2xl">
          <span className="text-[10px] uppercase tracking-widest text-caramel-latte font-semibold">Aura Menu</span>
        </div>
      </header>

      {/* Featured: Chef's Special */}
      <section className="mb-12 px-2">
        <h4 className="text-[10px] uppercase tracking-[0.4em] text-soft-cream/30 mb-6">Featured Today</h4>
        <ChefsSpecialCard />
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Large Card: Signature Blends */}
        <motion.div 
          onClick={() => alert('Signature Blends kategorisi yakında eklenecektir!')}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-1 row-span-2 relative group overflow-hidden rounded-[2.5rem] bg-soft-cream/5 backdrop-blur-xl border border-soft-cream/10 aspect-[3/4] cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=800" 
            alt="Signature Blends"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-black via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-3 h-3 text-caramel-latte fill-caramel-latte" />
              <span className="text-[10px] text-caramel-latte uppercase tracking-widest font-bold">Popular</span>
            </div>
            <h3 className="text-xl font-serif text-soft-cream leading-tight">Signature <br />Blends</h3>
          </div>
        </motion.div>

        {/* Medium Card: Pastries */}
        <motion.div 
          onClick={() => alert('Pastries kategorisi yakında eklenecektir!')}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="col-span-1 relative group overflow-hidden rounded-[2.5rem] bg-soft-cream/5 backdrop-blur-xl border border-soft-cream/10 aspect-square cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800" 
            alt="Pastries"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-caramel-latte/20 to-transparent" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <h3 className="text-lg font-serif text-soft-cream">Pastries</h3>
          </div>
        </motion.div>

        {/* Small Card: Seasonal */}
        <motion.div 
          onClick={() => alert('Seasonal spesiyalleri yakında eklenecektir!')}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="col-span-1 relative group overflow-hidden rounded-[2.5rem] bg-soft-cream/5 backdrop-blur-xl border border-soft-cream/10 aspect-square flex flex-col items-center justify-center text-center p-4 cursor-pointer"
        >
          <Clock className="w-6 h-6 text-caramel-latte mb-3" />
          <h3 className="text-sm font-serif text-soft-cream uppercase tracking-widest">Seasonal</h3>
          <p className="text-[10px] text-soft-cream/40 mt-1">Limited Time</p>
        </motion.div>

        {/* Horizontal Card: Today's Special */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-2 relative group overflow-hidden rounded-[2.5rem] bg-soft-cream/5 backdrop-blur-xl border border-soft-cream/10 p-6 flex gap-6 items-center"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-caramel-latte animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-caramel-latte font-bold">Today's Special</span>
            </div>
            <h3 className="text-2xl font-serif text-soft-cream mb-2">Avocado & Dukkah Toast</h3>
            <p className="text-xs text-soft-cream/60 leading-relaxed line-clamp-2">
              Sourdough, whipped feta, pomegranate seeds, and our house-made Egyptian Dukkah spice blend.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-caramel-latte font-serif text-lg">$14.50</span>
              <button onClick={() => alert('Detaylar sayfası çok yakında!')} className="text-[10px] uppercase tracking-widest text-soft-cream/40 hover:text-soft-cream transition-colors">Details</button>
            </div>
          </div>
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden flex-shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800" 
              alt="Special"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>

      {/* Categories List */}
      <div className="mt-10 px-2">
        <h4 className="text-[10px] uppercase tracking-[0.4em] text-soft-cream/30 mb-6">Explore Categories</h4>
        <div className="space-y-3">
          {["Pour Overs", "Cold Brews", "Tea Selection", "Brunch Menu"].map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex justify-between items-center p-5 rounded-3xl bg-soft-cream/5 border border-soft-cream/5 hover:bg-soft-cream/10 transition-colors cursor-pointer group"
            >
              <span className="text-sm text-soft-cream/80 group-hover:text-soft-cream transition-colors">{cat}</span>
              <ChevronRight className="w-4 h-4 text-caramel-latte group-hover:translate-x-1 transition-transform" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 bg-caramel-latte text-coffee-black px-6 py-4 rounded-full shadow-2xl shadow-caramel-latte/20 flex items-center gap-3 font-bold text-sm uppercase tracking-widest"
      >
        <Hand className="w-5 h-5" />
        Call Waiter
      </motion.button>
    </motion.div>
  );
}

function ChefsSpecialCard() {
  const [special, setSpecial] = useState<any>(null);

  useEffect(() => {
    fetch('/api/menu/specials')
      .then((res) => res.json())
      .then((json) => {
        // Handle both Strapi v4 (attributes) and un-nested structures just in case
        const item = json?.data?.[0];
        if (item) {
          setSpecial(item.attributes || item);
        }
      })
      .catch(console.error);
  }, []);

  const title = special?.Name || "The Elevated Toast";
  const price = special?.Price ? `$${special.Price}` : "$18";
  const desc = special?.Description || "Crushed avocado on sourdough, kissed by truffle oil, topped with a perfectly poached egg and vibrant microgreens.";
  // Handle Strapi images if provided
  const imgData = special?.Image?.data?.attributes || special?.Image;
  const imgUrl = imgData?.url ? `http://localhost:1337${imgData.url}` : "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1000";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative group"
    >
      {/* Warm Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-caramel-latte/20 via-soft-cream/10 to-caramel-latte/20 rounded-[3rem] blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
      
      <div className="relative flex flex-col bg-coffee-black rounded-[2.8rem] overflow-hidden border border-soft-cream/10 shadow-2xl">
        {/* Top 70%: High-Definition Photograph */}
        <div className="relative h-[420px] overflow-hidden">
          <img 
            src={imgUrl} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-black/60 via-transparent to-transparent" />
          
          {/* Chef's Choice Tag */}
          <div className="absolute top-6 left-6">
            <div className="bg-caramel-latte/90 backdrop-blur-md px-4 py-2 rounded-full border border-soft-cream/20 shadow-lg">
              <span className="text-[10px] uppercase tracking-[0.2em] text-coffee-black font-bold">Chef’s Choice</span>
            </div>
          </div>
        </div>

        {/* Bottom 30%: Content */}
        <div className="p-8 flex flex-col">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-3xl font-serif text-soft-cream leading-none tracking-tight">{title}</h3>
            <span className="text-2xl font-serif text-caramel-latte">{price}</span>
          </div>
          
          <p className="text-sm text-soft-cream/60 font-light italic mb-8 leading-relaxed">
            {desc}
          </p>

          <button 
            onClick={() => alert(`${title} siparişinize başarıyla eklendi!`)}
            className="w-full bg-caramel-latte text-coffee-black py-5 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-soft-cream hover:shadow-[0_0_20_rgba(212,163,115,0.3)] active:scale-[0.98] flex items-center justify-center gap-2">
            Add to Order
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

import { Calendar, Users, Info, Plus, Minus } from "lucide-react";

function ReservationView({ onBack }: { onBack: () => void }) {
  const [guests, setGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState("7:00 PM");
  const [selectedDate, setSelectedDate] = useState("Apr 15");

  const times = ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"];
  const dates = ["Apr 14", "Apr 15", "Apr 16", "Apr 17", "Apr 18"];

  return (
    <motion.div 
      key="reserve"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-screen py-12 px-6 max-w-xl mx-auto flex flex-col"
    >
      <header className="mb-12">
        <button 
          onClick={onBack}
          className="text-caramel-latte text-[10px] uppercase tracking-[0.3em] mb-6 flex items-center gap-2"
        >
          <ChevronRight className="w-3 h-3 rotate-180" /> Cancel
        </button>
        <h2 className="text-5xl font-serif text-soft-cream tracking-tight mb-2">Secure Your Spot.</h2>
        <p className="text-soft-cream/40 text-sm tracking-wide">Experience the ritual of Aura Brew Lab.</p>
      </header>

      <div className="space-y-10">
        {/* Full Name */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-[0.3em] text-soft-cream/30 block">Full Name</label>
          <input 
            type="text" 
            placeholder="Enter your name"
            className="w-full bg-transparent border-b border-soft-cream/10 py-4 text-soft-cream placeholder:text-soft-cream/20 focus:outline-none focus:border-caramel-latte transition-colors text-lg"
          />
        </div>

        {/* Date Selector */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-soft-cream/30">
            <Calendar className="w-3 h-3" />
            <span>Select Date</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {dates.map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`flex-shrink-0 px-6 py-4 rounded-2xl border transition-all duration-300 ${
                  selectedDate === date 
                    ? "bg-caramel-latte border-caramel-latte text-coffee-black" 
                    : "bg-soft-cream/5 border-soft-cream/10 text-soft-cream/60 hover:border-soft-cream/30"
                }`}
              >
                <span className="text-sm font-medium">{date}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selector */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-soft-cream/30">
            <Clock className="w-3 h-3" />
            <span>Select Time</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {times.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-4 rounded-2xl border transition-all duration-300 text-xs tracking-widest ${
                  selectedTime === time 
                    ? "bg-caramel-latte border-caramel-latte text-coffee-black" 
                    : "bg-soft-cream/5 border-soft-cream/10 text-soft-cream/60 hover:border-soft-cream/30"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
          
          {/* Dynamic Indicator */}
          <motion.div 
            key={selectedTime}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-caramel-latte/5 border border-caramel-latte/10"
          >
            <Info className="w-3 h-3 text-caramel-latte" />
            <p className="text-[10px] text-caramel-latte/80 tracking-wide">
              {selectedTime === "7:00 PM" ? "7:00 PM is currently popular" : `${selectedTime} is highly available`}
            </p>
          </motion.div>
        </div>

        {/* Guests Selector */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-soft-cream/30">
            <Users className="w-3 h-3" />
            <span>Number of Guests</span>
          </div>
          <div className="flex items-center justify-between bg-soft-cream/5 border border-soft-cream/10 p-2 rounded-2xl">
            <button 
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-soft-cream/5 text-soft-cream transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-xl font-serif text-soft-cream">{guests}</span>
            <button 
              onClick={() => setGuests(Math.min(10, guests + 1))}
              className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-soft-cream/5 text-soft-cream transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-12">
        <button 
          onClick={async () => {
             const res = await fetch('/api/reservations', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ FullName: "Guest User", Date: selectedDate, Time: selectedTime, Guests: guests, Status: 'pending' })
             });
             if(res.ok) alert("Your reservation request has been submitted for approval.");
             else alert("Error submitting reservation or Capacity exceeded.");
          }}
          className="w-full bg-caramel-latte text-coffee-black py-6 rounded-3xl font-bold text-sm uppercase tracking-[0.3em] shadow-2xl shadow-caramel-latte/20 hover:bg-soft-cream transition-all duration-500 active:scale-[0.98]">
          Confirm Reservation
        </button>
      </div>
    </motion.div>
  );
}

function OurStoryView({ onBack }: { onBack: () => void }) {
  return (
    <motion.div 
      key="story"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-coffee-black flex flex-col"
    >
      {/* Subtle Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-transparent">
        <button onClick={onBack} className="flex items-center gap-2 group">
          <Coffee className="w-6 h-6 text-caramel-latte" />
          <span className="font-serif text-xl tracking-widest uppercase text-soft-cream group-hover:text-caramel-latte transition-colors">Aura</span>
        </button>
        <div className="hidden md:flex gap-12">
          <button onClick={onBack} className="text-xs uppercase tracking-[0.3em] text-soft-cream/70 hover:text-caramel-latte transition-colors">Home</button>
          <button className="text-xs uppercase tracking-[0.3em] text-caramel-latte">Our Story</button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row pt-24 md:pt-0">
        {/* Left Side: Aesthetic Photograph */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1511233022909-6d2b99630d67?q=80&w=1200" 
            alt="Barista Craft"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-coffee-black/20" />
          {/* Warm Caramel Lighting Overlay */}
          <div className="absolute inset-0 bg-caramel-latte/10 mix-blend-overlay" />
        </div>

        {/* Right Side: Philosophy Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-16 md:py-0">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-caramel-latte mb-6 block">Our Journey</span>
            <h2 className="text-5xl md:text-7xl font-serif text-soft-cream tracking-tight mb-10 leading-none">THE PHILOSOPHY</h2>
            <p className="text-sm md:text-base text-soft-cream/80 leading-relaxed max-w-lg font-light">
              Aura Brew Lab is not just coffee; it is the culmination of precise science and passionate craft. 
              We meticulously select every bean, ensuring that each cup served to you is a curated moment of excellence. 
              Our journey is about crafting coffee with intent.
            </p>
            
            <div className="mt-16 flex items-center gap-6">
              <div className="w-12 h-px bg-caramel-latte/30" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-soft-cream/40">Est. 2024</span>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Call Waiter Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 bg-caramel-latte text-coffee-black px-6 py-4 rounded-full shadow-2xl shadow-caramel-latte/20 flex items-center gap-3 font-bold text-sm uppercase tracking-widest"
      >
        <Hand className="w-5 h-5" />
        Call Waiter
      </motion.button>
    </motion.div>
  );
}
