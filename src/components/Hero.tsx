import { useState, useEffect } from "react";
import { ShoppingCart, Sparkles, ChevronDown } from "lucide-react";
import { MenuItem, CartItem } from "../types";
import { MENU_ITEMS } from "../data/flavors";
// @ts-ignore
import heroBgImage from "../assets/images/gelato_hero_1781192353198.jpg";
// @ts-ignore
import gelatoNycImage from "../assets/images/gelato_nyc.jfif";

const getHexColorForBg = (bgClass: string) => {
  if (bgClass.includes("BE0B40")) return "#BE0B40"; // Cherry Red
  if (bgClass.includes("84B062")) return "#84B062"; // Pistachio Green
  if (bgClass.includes("F43F5E")) return "#F43F5E"; // Strawberry Pink
  if (bgClass.includes("543010")) return "#543010"; // Rocher Brown
  if (bgClass.includes("FEF08A")) return "#FEF08A"; // Vanilla Yellow
  if (bgClass.includes("DF9D5B")) return "#DF9D5B"; // Caramel Amber
  return "#BE0B40";
};

interface HeroProps {
  onExploreMenu: () => void;
  onOrderOnline: () => void;
  onAddToCart?: (cartItem: CartItem) => void;
}

export default function Hero({ onExploreMenu, onOrderOnline, onAddToCart }: HeroProps) {
  // Master active flavor state index
  const [bubbleIndex, setBubbleIndex] = useState(0);

  // Auto-rotating timer: cycles through all 6 flavours every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setBubbleIndex((prevIndex) => (prevIndex + 1) % 6);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // High-fidelity data representing flavor entries from the screenshot
  const bubbleFlavors = [
    {
      id: "cherry",
      name: "CHERRY CRUNCH",
      price: 129,
      emoji: "🍒",
      emojiLabel: "CHERRY",
      scoopBg: "bg-[#BE0B40]", // Rich cherry red
      textTheme: "text-rose-500",
      details: "Organic fresh cream with dark Amarena cherry sauce swirl and wild cherry ripple.",
      titleColor: "text-[#FFE8EC]",
      cherryOnTop: true,
      pistachioDust: false,
      strawberrySlice: false,
      chocolateChips: false,
      vanillaSprinkles: false,
      caramelDrizzle: false
    },
    {
      id: "pistachio",
      name: "SICILIAN PISTACIO",
      price: 129,
      emoji: "🥑",
      emojiLabel: "PISTACIO",
      scoopBg: "bg-[#84B062]", // True pistachio green
      textTheme: "text-emerald-600",
      details: "Slow-roasted Sicilian Bronte DOP pistachios with textured crunchy grain.",
      titleColor: "text-[#EFFEE6]",
      cherryOnTop: false,
      pistachioDust: true,
      strawberrySlice: false,
      chocolateChips: false,
      vanillaSprinkles: false,
      caramelDrizzle: false
    },
    {
      id: "raspberry-sorbet",
      name: "STARWBERRY WILD",
      price: 99,
      emoji: "🍓",
      emojiLabel: "STARWBERRY",
      scoopBg: "bg-[#F43F5E]", // Juicy strawberry red-pink
      textTheme: "text-pink-500",
      details: "Sweet mountain strawberries pureed daily for an intense surge of fruit excitement.",
      titleColor: "text-[#FFF0F3]",
      cherryOnTop: false,
      pistachioDust: false,
      strawberrySlice: true,
      chocolateChips: false,
      vanillaSprinkles: false,
      caramelDrizzle: false
    },
    {
      id: "ferrero",
      name: "ROCHER CHOCOLATE",
      price: 129,
      emoji: "🍫",
      emojiLabel: "CHOCOLATE",
      scoopBg: "bg-[#543010]", // Rich premium cocoa brown
      textTheme: "text-amber-700",
      details: "Roasted hazelnuts folded delicately inside premium 70% dark Belgian cocoa paste.",
      titleColor: "text-[#FFF3E6]",
      cherryOnTop: false,
      pistachioDust: false,
      strawberrySlice: false,
      chocolateChips: true,
      vanillaSprinkles: false,
      caramelDrizzle: false
    },
    {
      id: "vanilla",
      name: "MADAGASCAR VANILLA",
      price: 99,
      emoji: "🍦",
      emojiLabel: "VANILLA",
      scoopBg: "bg-[#FEF08A]", // Decadent vanilla yellow Orchid
      textTheme: "text-yellow-600",
      details: "Simmered Madagascar bourbon vanilla pods churned with organic Jersey whole cream.",
      titleColor: "text-[#FFFFE0]",
      cherryOnTop: false,
      pistachioDust: false,
      strawberrySlice: false,
      chocolateChips: false,
      vanillaSprinkles: true,
      caramelDrizzle: false
    },
    {
      id: "caramel",
      name: "SALTED CARAMEL",
      price: 110,
      emoji: "🍮",
      emojiLabel: "CARAMEL",
      scoopBg: "bg-[#DF9D5B]", // Warm golden caramel amber
      textTheme: "text-orange-500",
      details: "Slow-caramelized organic sugar bits finished with flakes of French sea salt.",
      titleColor: "text-[#FFF6E6]",
      cherryOnTop: false,
      pistachioDust: false,
      strawberrySlice: false,
      chocolateChips: false,
      vanillaSprinkles: false,
      caramelDrizzle: true
    }
  ];

  const bestSellers = [
    {
      id: "vanilla",
      name: "Classic Vanilla",
      price: 99,
      image: "https://images.unsplash.com/photo-1570197788417-0e5f4d8c9ffd?auto=format&fit=crop&q=80&w=300",
      badge: "Best Seller"
    },
    {
      id: "ferrero",
      name: "Rocher Choc",
      price: 129,
      image: "https://images.unsplash.com/photo-1549396555-3a7904243a15?auto=format&fit=crop&q=80&w=300",
      badge: "Trending"
    },
    {
      id: "pistachio",
      name: "Sicilian Pistacio",
      price: 129,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=300",
      badge: "Gourmet"
    },
    {
      id: "raspberry-sorbet",
      name: "Raspberry Sorbet",
      price: 99,
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&q=80&w=300",
      badge: "Pure Fruit"
    }
  ];

  const currentBubble = bubbleFlavors[bubbleIndex];

  // Map to static menu items from flavors.ts for seamless checkout experience
  const handleBuyItem = (flavorId: string) => {
    // If selecting caramel (which is a custom flavor), fallback safely to standard vanilla with extra styling instructions
    const fallbackId = flavorId === "caramel" ? "vanilla" : flavorId;
    const item = MENU_ITEMS.find((f) => f.id === fallbackId);
    if (!item) return;

    if (onAddToCart) {
      const cartItem: CartItem = {
        cartId: `${item.id}-cone-regular-none-${Date.now()}`,
        menuItem: item,
        quantity: 1,
        serving: {
          type: "cone",
          size: "regular"
        },
        selectedToppings: flavorId === "caramel" ? ["FLAVORED SALSA DRESSING"] : [],
        pricePerItem: item.price
      };
      onAddToCart(cartItem);
    } else {
      onExploreMenu();
    }
  };

  // Custom function to scroll smoothly down to the menu right below
  const scrollToMenu = () => {
    const menuSection = document.getElementById("store-menu-grid");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      onExploreMenu();
    }
  };

  return (
    <div id="designed-hero-section" className="relative w-full overflow-hidden select-none bg-brand-espresso text-white py-12 md:py-20 flex flex-col justify-center min-h-[680px] md:min-h-[820px]">
      
      {/* Beautiful Storefront Background Image with 60% transparency (40% opacity) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none select-none"
        style={{ 
          backgroundImage: `url(${heroBgImage})`, 
          opacity: 0.4
        }} 
      />
      
      {/* Gradient Vignette overlay to seamlessly blend the image edge to the brand espresso canvas */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-brand-espresso/80 via-brand-espresso/45 to-brand-espresso pointer-events-none select-none" />
      
      {/* Self-contained Custom Animation Styles */}
      <style>{`
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        @keyframes masterDrip {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.04); }
        }
        @keyframes shineMove {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes lineScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes swipeIn {
          0% { transform: translateY(12px) scale(0.96); opacity: 0; filter: blur(3px); }
          100% { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }
        }
        @keyframes slideUpExact {
          0% { transform: translateY(35px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-swipe {
          animation: swipeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-subtle-float {
          animation: subtleFloat 5s infinite ease-in-out;
        }
        .animate-master-drip {
          animation: masterDrip 8s infinite alternate ease-in-out;
        }
        .animate-bounce-slow {
          animation: bounceSlow 3s infinite ease-in-out;
        }
        .animate-slideup-1 {
          animation: slideUpExact 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
        }
        .animate-slideup-2 {
          animation: slideUpExact 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both;
        }
        .animate-slideup-3 {
          animation: slideUpExact 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
        }
        .animate-slideup-4 {
          animation: slideUpExact 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.52s both;
        }
        .text-outline-huge {
          -webkit-text-stroke: 5px rgba(255, 255, 255, 0.05);
          color: transparent;
        }
        .text-outline-front {
          -webkit-text-stroke: 3px white;
          color: transparent;
        }
        .text-outline-front-sm {
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.65);
          color: transparent;
        }
      `}</style>

      {/* Top beautiful ceiling/arch curves (from the store's wavy arch style) */}
      <div className="absolute top-0 left-0 right-0 z-30 pointer-events-none select-none animate-master-drip transform origin-top opacity-40">
        <svg viewBox="0 0 1440 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 0H1440V120C1440 120 1320 60 1200 70C1080 80 1020 180 900 170C780 160 740 50 620 70C500 90 440 190 320 180C200 170 140 40 0 75V0Z" fill="#1C1008" opacity="0.95" />
          <path d="M0 0H1440V90C1440 90 1340 40 1240 50C1140 60 1080 130 980 120C880 110 840 30 740 45C640 60 580 140 480 130C380 120 320 30 0 55V0Z" fill="#543010" opacity="0.8" />
          <path d="M0 0H320V120C320 160 300 150 280 160C260 170 250 220 220 230C190 240 180 170 160 200C140 230 130 290 100 280C70 270 70 180 40 200C10 220 10 320 0 310V0Z" fill="#A16207" opacity="0.6" className="hidden md:block" />
        </svg>
      </div>

      {/* BACKGROUND DECORATIVE MASSIVE OUTLINED HEADING - Styled directly from screenshot */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-16 md:pt-24 overflow-hidden pointer-events-none select-none z-0">
        <h2 className="font-display text-[22vw] leading-none text-outline-huge uppercase tracking-tighter whitespace-nowrap">
          SQUARE
        </h2>
        <h3 className="font-display text-[11vw] leading-none text-outline-huge uppercase tracking-widest -mt-6">
          ROOT
        </h3>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto px-4 md:px-8 relative z-20 flex flex-col justify-between h-full">
        
        {/* Mockup Toolbar Header Bar */}
        <div className="flex items-center justify-between w-full pb-6 mb-4 text-white border-b border-white/10 select-none">
          <div className="flex items-center gap-2 cursor-pointer" onClick={scrollToMenu}>
            <span className="font-display text-2xl tracking-tight text-white uppercase">√ root</span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse"></span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-[10px] font-black tracking-widest text-[#FFF]/80">
            <button onClick={scrollToMenu} className="hover:text-yellow-400 transition-all cursor-pointer hover:scale-105">MENU</button>
            <span className="w-1.5 h-1.5 rounded-full bg-white/25"></span>
            <button onClick={scrollToMenu} className="hover:text-yellow-400 transition-all cursor-pointer hover:scale-105">FLAVORS</button>
            <span className="w-1.5 h-1.5 rounded-full bg-white/25"></span>
            <button onClick={scrollToMenu} className="hover:text-yellow-400 transition-all cursor-pointer hover:scale-105">ABOUT US</button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={scrollToMenu}
              className="p-1 px-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer border border-white/5"
            >
              <span>🛒</span>
              <span className="text-[9px] tracking-widest font-black uppercase hidden sm:inline">Bag</span>
            </button>
            <button 
              onClick={scrollToMenu}
              className="px-5 py-2 bg-yellow-500 hover:bg-yellow-400 text-brand-espresso font-black border-2 border-yellow-500 rounded-full text-[10px] tracking-widest uppercase transition-all duration-300"
            >
              ORDER NOW
            </button>
          </div>
        </div>

        {/* Dynamic Foreground Headings - Styled to perfectly match the font layering in the screenshot */}
        <div className="relative w-full flex flex-col items-center justify-center text-center py-2 mb-2 select-none animate-slideup-1">
          <h1 className="font-display text-[42px] sm:text-[75px] md:text-[100px] leading-none text-white tracking-tight uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] text-outline-front">
            SQUARE ROOT
          </h1>
          <p className="font-display text-lg sm:text-2xl md:text-3xl leading-none text-yellow-400 uppercase tracking-[0.15em] -mt-0.5 filter drop-shadow">
            GELATERIA SPECIALS
          </p>
        </div>

        {/* Centered Showcase Area - fits beautifully in one page on mobile */}
        <div className="flex flex-col items-center justify-center w-full py-4 relative z-10 select-none animate-slideup-2">
          
          {/* Elegant, translucent glassomorphic showcase panel that blends beautifully with the background */}
          <div className="w-full max-w-[340px] sm:max-w-[440px] mx-auto bg-[#2E180B]/75 backdrop-blur-xl p-4 rounded-[40px] border border-white/20 shadow-[0_20px_45px_rgba(0,0,0,0.35)] flex flex-row items-center justify-between gap-2.5 sm:gap-4 animate-swipe select-none relative overflow-hidden">
            
            {/* Subtle amber gloss reflection overlay mimicking cafe interior lights */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
            
            {/* Left Column: Interactive Gelato Portrait from gelato_nyc.jfif */}
            <div className="flex-1 flex flex-col items-center justify-center relative min-h-[240px] select-none scale-100 origin-center group/icecream">
              <div id="gelato-portrait-container" className="relative w-full max-w-[215px] aspect-[1/1.32] rounded-[24px] overflow-hidden border border-[#542F18]/30 shadow-[0_12px_32px_rgba(0,0,0,0.45)] bg-[#2E180B] transition-transform duration-500 hover:scale-[1.03]">
                {/* The actual photo */}
                <img 
                  src={gelatoNycImage} 
                  alt="NYC Special Ice Cheese Gelato" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Elegant edge fades to organically blend the photograph backdrop corners & borders into the rich warm brown profile of the showcase board */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#2E180B]/30 via-transparent to-[#2E180B]/95" />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-transparent to-[#2E180B]/40" />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-l from-transparent via-transparent to-[#2E180B]/40" />
                <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/30 rounded-[24px]" />

                {/* DYNAMIC SCOOP TINT OVERLAYS */}
                {/* preserves the natural details, shadows, and gloss of the photo while perfectly color-shifting the scoops */}
                <div className="absolute inset-0 pointer-events-none mix-blend-color transition-all duration-500">
                  <div 
                    className="absolute inset-0 transition-all duration-[600ms] cubic-bezier(0.16, 1, 0.3, 1)"
                    style={{
                      background: `radial-gradient(circle at 48% 32%, ${getHexColorForBg(currentBubble.scoopBg)} 0%, transparent 58%)`,
                      opacity: 0.80
                    }}
                  />
                </div>

                {/* Soft ambient lighting overlay for the active flavor colors (extremely subtle) */}
                <div className="absolute inset-0 pointer-events-none mix-blend-overlay transition-all duration-500">
                  <div 
                    className="absolute inset-0 transition-colors duration-500"
                    style={{
                      background: `radial-gradient(circle at 48% 28%, ${getHexColorForBg(currentBubble.scoopBg)} 0%, transparent 45%)`,
                      opacity: 0.20
                    }}
                  />
                </div>

                {/* Elegant subtle floating star glow */}
                <div className="absolute top-2.5 right-2.5 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]" />
                </div>
              </div>
            </div>

            {/* Right Column: Sleek compact Flavor Board */}
            <div className="flex-1 flex flex-col justify-between text-white py-1 min-h-[170px] relative z-10">
              <div>
                <div className="flex items-center gap-1.5 mb-1 bg-[#A16207]/30 px-2 py-0.5 rounded-full w-max border border-[#A16207]/45">
                  <span className="text-[7.5px] font-black uppercase text-yellow-400 tracking-wider">
                    {currentBubble.emoji} SPECIAL
                  </span>
                </div>
                
                {/* Flavor name display */}
                <h3 className="font-display text-[11px] sm:text-[13px] font-black uppercase text-white tracking-tight leading-tight">
                  {currentBubble.name}
                </h3>
                
                {/* Price designation */}
                <p className="font-mono text-[11px] font-black text-yellow-300 mt-0.5">
                  ₹{currentBubble.price.toFixed(2)}
                </p>
                
                {/* Detailed description */}
                <p className="text-[9px] leading-snug text-zinc-300 font-medium mt-1 mb-2 max-h-[50px] overflow-hidden">
                  {currentBubble.details}
                </p>
              </div>

              {/* Compact Instant order button */}
              <button
                onClick={() => handleBuyItem(currentBubble.id)}
                className="w-full py-1.5 bg-yellow-500 hover:bg-yellow-400 text-brand-espresso rounded-full font-display text-[8.5px] font-black tracking-widest uppercase transition-all shadow-md active:scale-95 cursor-pointer relative overflow-hidden group border-2 border-yellow-500"
              >
                <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:animate-[shineMove_1s_ease-in-out_infinite]" />
                BUY SCOOP
              </button>
            </div>

          </div>

        </div>

        {/* Best Sellers Section */}
        <div className="relative z-10 w-full mt-2 mb-4 px-1 select-none animate-slideup-3">
          <div className="flex items-center justify-between mb-2.5 border-b border-white/10 pb-1.5 animate-pulse">
            <h2 className="font-display text-[10px] sm:text-xs font-black tracking-widest text-[#FFF] uppercase flex items-center gap-1.5">
              <span className="text-yellow-300">★</span> POPULAR BEST SELLERS
            </h2>
            <button 
              onClick={scrollToMenu}
              className="text-[8px] font-black tracking-widest text-yellow-400 hover:text-white uppercase transition-all"
            >
              EXPLORE ALL
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bestSellers.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleBuyItem(item.id)}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-4 rounded-3xl border border-white/10 flex flex-col gap-3 transition-all cursor-pointer hover:-translate-y-0.5 active:scale-95 shadow-md group relative overflow-hidden"
              >
                {/* Float Badge */}
                <span className="absolute top-3 left-3 bg-brand-pink text-white text-[10px] px-2 py-1 rounded-full font-black uppercase tracking-wider z-10 shadow-lg">
                  {item.badge}
                </span>
                
                {/* Large Thumbnail Image */}
                <img 
                  src={item.image} 
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-cover rounded-2xl border border-white/10 shadow-inner"
                />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-display text-lg text-white font-black uppercase tracking-tight leading-none mb-1">
                      {item.name}
                    </h4>
                    <p className="font-mono text-sm text-yellow-200 font-bold">
                      ₹{item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Micro Add Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBuyItem(item.id);
                    }}
                    className="px-6 py-3 bg-white hover:bg-yellow-200 text-brand-pink rounded-xl font-display text-sm font-black tracking-wider uppercase transition-all shadow-sm flex items-center gap-1 cursor-pointer"
                  >
                    <span>+</span> BAG
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom anchor prompting smooth transit to actual store menu */}
        <div className="flex flex-col items-center justify-center pt-2 mt-2 pb-1 border-t border-white/10 select-none font-black text-[9px] animate-slideup-4">
          <button 
            onClick={scrollToMenu} 
            className="flex flex-col items-center text-yellow-400 hover:text-white group transition-colors cursor-pointer tracking-widest uppercase"
          >
            <span className="mb-0.5 block">Explore Our Gourmet Menu</span>
            <ChevronDown className="w-4.5 h-4.5 animate-bounce group-hover:scale-125 transition-transform" />
          </button>
        </div>

      </div>

    </div>
  );
}
