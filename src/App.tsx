import { useState, useEffect } from "react";
import { Lock } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Checkout from "./components/Checkout";
import Contact from "./components/Contact";
import StaffPortal from "./components/StaffPortal";
import Footer from "./components/Footer";
import { CartItem, Order } from "./types";

export default function App() {
  // Navigation layout state
  const [activeSection, setActiveSection] = useState<"home" | "menu" | "about" | "contact" | "checkout" | "staff">("home");
  
  // Shopping cart list items state
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Placed active customer orders lists
  const [ordersList, setOrdersList] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem("gelato_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  // Current active receipt order detailed monitor
  const [currentOrder, setCurrentOrder] = useState<Order | null>(() => {
    try {
      const savedActive = localStorage.getItem("gelato_active_order");
      return savedActive ? JSON.parse(savedActive) : null;
    } catch {
      return null;
    }
  });
  
  // Mock customer credentials (pre-fills when signed in)
  const [userEmail, setUserEmail] = useState<string | null>("prishachavhan06@gmail.com");

  // Sync state changes to local storage for persistence & cross-tab syncing
  useEffect(() => {
    try {
      localStorage.setItem("gelato_orders", JSON.stringify(ordersList));
    } catch (e) {
      console.warn("Storage error", e);
    }
  }, [ordersList]);

  useEffect(() => {
    try {
      if (currentOrder) {
        localStorage.setItem("gelato_active_order", JSON.stringify(currentOrder));
      } else {
        localStorage.removeItem("gelato_active_order");
      }
    } catch (e) {
      console.warn("Storage error", e);
    }
  }, [currentOrder]);

  // Real-time synchronization listener across customer & staff portals
  useEffect(() => {
    const handleStorageSync = (e: StorageEvent) => {
      if (e.key === "gelato_orders" && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setOrdersList(parsed);
          
          // Sync active receipt status if the kitchen updates it
          setCurrentOrder((prev) => {
            if (prev) {
              const matchedOrder = parsed.find((o: Order) => o.id === prev.id);
              if (matchedOrder && matchedOrder.status !== prev.status) {
                return matchedOrder;
              }
            }
            return prev;
          });
        } catch (err) {
          console.error("Failed to parse storage sync", err);
        }
      }
      if (e.key === "gelato_active_order") {
        try {
          setCurrentOrder(e.newValue ? JSON.parse(e.newValue) : null);
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("storage", handleStorageSync);
    return () => {
      window.removeEventListener("storage", handleStorageSync);
    };
  }, []);

  // Check if we are in sovereign Cabin mode via URL parameter
  const isCabinMode = typeof window !== "undefined" && window.location.search.includes("portal=staff");

  useEffect(() => {
    if (isCabinMode) {
      setActiveSection("staff");
    }
  }, [isCabinMode]);

  // Track scroll position adjustments on transitions
  const handleNavigate = (section: "home" | "menu" | "about" | "contact" | "checkout" | "staff") => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toast message state for smooth customer feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Clear toast message after 3 seconds
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Add to cart logical engine
  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      // Look for exactly matching configuration: same ice-cream ID, vessel style, size, and matching selected toppings lists
      const existingIdx = prevCart.findIndex(
        (item) => 
          item.menuItem.id === newItem.menuItem.id &&
          item.serving.type === newItem.serving.type &&
          item.serving.size === newItem.serving.size &&
          item.selectedToppings.length === newItem.selectedToppings.length &&
          item.selectedToppings.every(topId => newItem.selectedToppings.includes(topId))
      );

      if (existingIdx > -1) {
        // Increment quantity of existing matched configuration
        const updated = [...prevCart];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      } else {
        // Append new unique slice configuration
        return [...prevCart, newItem];
      }
    });

    // Provide modern non-intrusive toast feedback instead of forcing redirect
    setToastMessage(`Added ${newItem.quantity}x ${newItem.menuItem.name} to your bag!`);
  };

  // Quantity updates handler
  const handleUpdateCartQty = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(cartId);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  };

  // Remove lines handler
  const handleRemoveFromCart = (cartId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  // Empty scoop bucket
  const handleClearCart = () => {
    setCart([]);
  };

  // Place active order to kitchen dispatch
  const handlePlaceOrder = (newOrder: Order) => {
    setOrdersList((prevList) => [newOrder, ...prevList]);
    setCurrentOrder(newOrder);
    setActiveSection("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Clear receipt pointer so customer can repeat ordering fun
  const handleResetOrder = () => {
    setCurrentOrder(null);
  };

  // Core status synchronization: When staff updates progress, sync back to both lists immediately!
  const handleUpdateOrderStatus = (orderId: string, status: Order["status"]) => {
    // Update master orders list for cooking portal
    setOrdersList((prevList) => 
      prevList.map((o) => (o.id === orderId ? { ...o, status } : o))
    );

    // If matches currently viewed receipt customer, update receipt screen
    setCurrentOrder((prevCurrent) => {
      if (prevCurrent && prevCurrent.id === orderId) {
        return { ...prevCurrent, status };
      }
      return prevCurrent;
    });
  };

  // Delete/Discard an order from the master queue (supports staff swipe actions)
  const handleDeleteOrder = (orderId: string) => {
    setOrdersList((prevList) => prevList.filter((o) => o.id !== orderId));
    setCurrentOrder((prevCurrent) => {
      if (prevCurrent && prevCurrent.id === orderId) {
        return null;
      }
      return prevCurrent;
    });
  };

  if (isCabinMode) {
    return (
      <div className="min-h-screen bg-white font-sans selection:bg-brand-pink selection:text-white">
        {/* Standalone Cabin Header Bar */}
        <div className="bg-slate-900 border-b border-slate-800 text-slate-100 px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-pink to-orange-400 flex items-center justify-center font-bold text-white text-sm tracking-wider shadow-md shadow-brand-pink/20">
              √
            </div>
            <div>
              <span className="block text-[9.5px] text-orange-300 font-mono uppercase font-black tracking-widest leading-none">Square Root Gelateria</span>
              <span className="font-display text-base font-black text-white leading-none tracking-tight">Kitchen Cabinet Console</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-[10px] font-black font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Back-of-House Live Sync Active</span>
            </div>
          </div>
        </div>

        <main className="animate-fadeIn">
          <StaffPortal 
            ordersList={ordersList} 
            onUpdateStatus={handleUpdateOrderStatus} 
            onDeleteOrder={handleDeleteOrder}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-cream flex flex-col font-sans selection:bg-brand-pink selection:text-white">
      {/* 1. Header Navigation elements */}
      <Header
        cart={cart}
        onNavigate={handleNavigate}
        activeSection={activeSection}
        onOpenCart={() => handleNavigate("checkout")}
        userEmail={userEmail}
        onSignIn={(email) => setUserEmail(email)}
        onSignOut={() => setUserEmail(null)}
      />

      {/* 2. Primary layout router panels */}
      <main className="flex-grow">
        {activeSection === "home" && (
          <div className="animate-fadeIn">
            {/* Landing Hero Area */}
            <Hero 
              onExploreMenu={() => handleNavigate("menu")} 
              onOrderOnline={() => handleNavigate("menu")} 
              onAddToCart={handleAddToCart}
            />
          </div>
        )}

        {activeSection === "menu" && (
          <div className="animate-fadeIn">
            <Menu onAddToCart={handleAddToCart} />
          </div>
        )}

        {activeSection === "about" && (
          <div className="animate-fadeIn">
            <About />
          </div>
        )}

        {activeSection === "contact" && (
          <div className="animate-fadeIn">
            <Contact />
          </div>
        )}

        {activeSection === "checkout" && (
          <div className="animate-fadeIn">
            <Checkout
              cart={cart}
              onUpdateCartQty={handleUpdateCartQty}
              onRemoveFromCart={handleRemoveFromCart}
              onClearCart={handleClearCart}
              userEmail={userEmail}
              onPlaceOrder={handlePlaceOrder}
              currentOrder={currentOrder}
              onResetOrder={handleResetOrder}
              onNavigate={handleNavigate}
            />
          </div>
        )}

        {activeSection === "staff" && (
          <div className="animate-fadeIn">
            <StaffPortal 
              ordersList={ordersList} 
              onUpdateStatus={handleUpdateOrderStatus} 
              onDeleteOrder={handleDeleteOrder}
            />
          </div>
        )}
      </main>

      {/* 3. Footer Copyright & Resource links */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Modern Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1E293B]/95 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border border-orange-200/10 backdrop-blur-md animate-scaleIn">
          <div className="w-5 h-5 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold text-xs shrink-0 select-none shadow">
            ✓
          </div>
          <span className="text-[11px] font-sans font-black uppercase tracking-wider">{toastMessage}</span>
          <button 
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white font-mono text-xs ml-2 cursor-pointer font-black"
          >
            ✕
          </button>
        </div>
      )}

      {/* Subtle Staff Portal Trigger */}
      <button
        onClick={() => {
          setActiveSection("staff");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="fixed bottom-1 right-1 p-1 opacity-20 hover:opacity-100 transition-opacity text-[#f2eee7] hover:text-slate-800 z-50"
        title="Admin"
        aria-label="Staff Portal"
      >
        <Lock className="w-3 h-3" />
      </button>
    </div>
  );
}
