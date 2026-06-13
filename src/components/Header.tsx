import React, { useState } from "react";
import { IceCream, ShoppingCart, User, Menu, X, LogIn } from "lucide-react";
import { CartItem } from "../types";
import BrandLogo from "./BrandLogo";

interface HeaderProps {
  cart: CartItem[];
  onNavigate: (section: "home" | "menu" | "about" | "contact" | "checkout" | "staff") => void;
  activeSection: string;
  onOpenCart: () => void;
  userEmail: string | null;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export default function Header({
  cart,
  onNavigate,
  activeSection,
  onOpenCart,
  userEmail,
  onSignIn,
  onSignOut
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState(userEmail || "");

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (section: "home" | "menu" | "about" | "contact" | "checkout" | "staff") => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      onSignIn(emailInput.trim());
      setSignInModalOpen(false);
    }
  };

  const linkClass = (section: string) => 
    `text-sm font-bold tracking-wide transition-all cursor-pointer ${
      activeSection === section 
        ? "text-brand-pink font-bold border-b-2 border-brand-pink pb-1" 
        : "text-slate-600 hover:text-brand-pink"
    }`;

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-white border-b border-orange-100 shadow-sm shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Area */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 cursor-pointer group select-none py-1"
            id="header-logo"
          >
            <BrandLogo size="compact" />
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-6">
            <span onClick={() => handleNavClick("home")} className={linkClass("home")}>Home</span>
            <span onClick={() => handleNavClick("menu")} className={linkClass("menu")}>Menu</span>
            <span onClick={() => handleNavClick("about")} className={linkClass("about")}>About</span>
            <span onClick={() => handleNavClick("contact")} className={linkClass("contact")}>Contact</span>
            
            {userEmail ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-pink/10 border border-brand-pink/25 rounded-full text-brand-pink text-xs font-bold max-w-[200px] truncate">
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{userEmail}</span>
                </div>
                <button 
                  onClick={onSignOut}
                  className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors cursor-pointer mr-1"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setSignInModalOpen(true)}
                className="bg-brand-pink/10 text-brand-pink px-4 py-1.5 rounded-full text-sm font-bold btn-bounce cursor-pointer flex items-center gap-1.5 hover:bg-brand-pink hover:text-white transition-all duration-200"
                id="sign-in-btn"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}

            {/* Shopping Cart Button */}
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-slate-600 hover:text-brand-pink transition-all duration-300 hover:scale-110 btn-bounce"
              aria-label="Shopping Cart"
              id="header-cart-icon"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm delicate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Menu & Cart Trigger */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Shopping Cart Button for Mobile */}
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-slate-700"
              aria-label="Shopping Cart"
              id="header-cart-icon-mobile"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-orange-100 px-4 pt-2 pb-6 space-y-4 shadow-lg animate-fadeIn font-bold">
          <div className="flex flex-col gap-4">
            <span onClick={() => handleNavClick("home")} className="block px-3 py-2 rounded-md hover:bg-orange-50 text-slate-850">Home</span>
            <span onClick={() => handleNavClick("menu")} className="block px-3 py-2 rounded-md hover:bg-orange-50 text-slate-850">Menu</span>
            <span onClick={() => handleNavClick("about")} className="block px-3 py-2 rounded-md hover:bg-orange-50 text-slate-850">About</span>
            <span onClick={() => handleNavClick("contact")} className="block px-3 py-2 rounded-md hover:bg-orange-50 text-slate-850">Contact</span>
            
            {userEmail ? (
              <div className="px-3 py-2 border-t border-orange-100">
                <p className="text-xs text-slate-500 mb-2 font-mono">Logged in as:</p>
                <p className="text-sm font-black text-brand-pink truncate mb-3">{userEmail}</p>
                <button 
                  onClick={onSignOut}
                  className="w-full text-center py-2 px-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSignInModalOpen(true);
                }}
                className="w-full text-center py-2.5 px-4 bg-brand-pink text-white rounded-xl text-sm font-bold hover:bg-brand-pink/90 transition-colors flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}

      {/* Sign In Modal */}
      {signInModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-warm-cream border border-orange-100 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-scaleIn font-bold">
            <button 
              onClick={() => setSignInModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-800 rounded-full hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-brand-pink/20 rounded-full text-brand-pink flex items-center justify-center mx-auto mb-3">
                <IceCream className="w-6 h-6" />
              </div>
              <h3 className="font-sans text-2xl font-black text-slate-800">Welcome Back</h3>
              <p className="text-sm text-slate-500 mt-1 font-bold">Sign in to save your favorite flavors and speed up checkout!</p>
            </div>

            <form onSubmit={handleSignInSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-600 uppercase tracking-wider mb-1.5 font-sans">
                  Email Address
                </label>
                <input 
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-orange-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink text-slate-850 font-bold"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-3.5 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-2xl font-black transition-all shadow-md active:scale-95 btn-bounce"
              >
                Sign In Securely
              </button>
              
              <div className="text-center">
                <button 
                  type="button"
                  onClick={() => {
                    // prefill with some email to make it cool
                    setEmailInput("prishachavhan06@gmail.com");
                  }}
                  className="text-xs text-brand-pink hover:underline font-black inline-block"
                >
                  Prefill with Admin Email
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
