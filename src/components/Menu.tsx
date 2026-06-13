import { useState } from "react";
import { Search, Plus, Info, Check, Sparkles, X, ShoppingCart, Flame } from "lucide-react";
import { MenuItem, ServingChoice, CartItem } from "../types";
import { MENU_ITEMS, TOPPINGS } from "../data/flavors";

interface MenuProps {
  onAddToCart: (cartItem: CartItem) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  // State for active category selection (default to premium matching user intent)
  const [activeCategory, setActiveCategory] = useState<string>("premium");
  // State for search query
  const [searchQuery, setSearchQuery] = useState<string>("");
  // Selected menu item for customization
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  // Customization choices
  const [servingType, setServingType] = useState<"cup" | "cone" | "waffle">("cup");
  const [servingSize, setServingSize] = useState<"regular" | "large" | "double">("regular");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>("");

  // Filter items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.ingredients && item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  // Calculate customized scoop total in Indian Rupees (₹)
  const getSizeCost = (size: "regular" | "large" | "double") => {
    switch (size) {
      case "large": return 50;  // ₹50 additional for Grande Cup
      case "double": return 100; // ₹100 additional for premium waffle base / tub
      default: return 0;
    }
  };

  const currentBasePrice = customizingItem ? customizingItem.price : 0;
  const sizeCost = getSizeCost(servingSize);
  const toppingsCost = selectedToppings.reduce((total, id) => {
    const top = TOPPINGS.find((t) => t.id === id);
    return total + (top ? top.price : 0);
  }, 0);
  const finalCustomPrice = currentBasePrice + sizeCost + toppingsCost;

  const handleOpenCustomizer = (item: MenuItem) => {
    // If user clicks directly on a size or topping inside the menu list, we can customize a basic vanilla default scoop,
    // or customize that item itself.
    setCustomizingItem(item);
    setServingType("cup");
    setServingSize("regular");
    setSelectedToppings([]);
    setSpecialInstructions("");
  };

  const handleToggleTopping = (toppingId: string) => {
    if (selectedToppings.includes(toppingId)) {
      setSelectedToppings(selectedToppings.filter((id) => id !== toppingId));
    } else {
      setSelectedToppings([...selectedToppings, toppingId]);
    }
  };

  const handleConfirmAdd = () => {
    if (!customizingItem) return;

    const serving: ServingChoice = {
      type: servingType,
      size: servingSize,
    };

    const cartItem: CartItem = {
      cartId: `${customizingItem.id}-${servingType}-${servingSize}-${selectedToppings.sort().join(",")}-${Date.now()}`,
      menuItem: customizingItem,
      quantity: 1,
      serving,
      selectedToppings: [...selectedToppings].map(id => {
        const found = TOPPINGS.find(t => t.id === id);
        return found ? found.name.split(" ")[0] : id; // short clean name for receipt
      }),
      specialInstructions: specialInstructions.trim() || undefined,
      pricePerItem: finalCustomPrice
    };

    onAddToCart(cartItem);
    setCustomizingItem(null);
  };

  return (
    <section id="menu-section" className="py-16 md:py-24 bg-brand-espresso border-b border-zinc-800 text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Panel representing the image brand header */}
        <div className="text-center max-w-2xl mx-auto mb-10 animate-fadeIn">
          <span className="text-brand-pink font-mono text-[10px] uppercase tracking-widest font-black bg-brand-pink/15 px-3.5 py-1.5 rounded-full border border-brand-pink/30">
            Artesanale Churns
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-4 tracking-tight">
            Our Gelato Menu
          </h2>
          <p className="text-zinc-400 text-xs mt-2 font-bold px-4">
            Handcrafted with organic A2 dairy base and gourmet toppings. Tap any flavor to customize your scoop diameter, serving tray, and premium sprinkles.
          </p>
        </div>

        {/* Categories Tab list in EXACT ORDER of the image: PREMIUM, SUPER PREMIUM, TOPPINGS, SIZES */}
        <div className="sticky top-16 z-20 bg-brand-espresso/90 backdrop-blur-md py-4 border-b border-zinc-800/80 mb-8">
          <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 scrollbar-none" id="menu-categories">
            <div className="flex gap-2 sm:gap-4 border-b border-zinc-800 w-full justify-around">
              {[
                { id: "premium", label: "PREMIUM" },
                { id: "super_premium", label: "SUPER PREMIUM" },
                { id: "toppings", label: "TOPPINGS" },
                { id: "sizes", label: "SIZES" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`pb-3 px-2 text-xs font-black tracking-widest transition-all duration-300 relative cursor-pointer ${
                    activeCategory === tab.id
                      ? "text-brand-pink border-b-2 border-brand-pink"
                      : "text-zinc-500 hover:text-zinc-350"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input for interactive searching inside the menu */}
          <div className="relative mt-4 max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search vanilla, chocolate, pistachio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-pink/40 focus:border-brand-pink/40 transition-all placeholder:text-zinc-600 font-bold"
              id="menu-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 text-xs font-extrabold cursor-pointer"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Minimalist List-Style Menu exactly mimicking the screenshots */}
        {filteredItems.length > 0 ? (
          <div className="space-y-1 bg-zinc-900/40 rounded-3xl p-5 border border-zinc-800/60 shadow-lg" id="menu-items-grid">
            
            {/* If premium active category, show PREMIUM section header */}
            {activeCategory === "premium" && (
              <div className="pb-3 border-b border-zinc-800 mb-4">
                <h3 className="font-sans text-sm font-black text-zinc-400 tracking-wider uppercase">PREMIUM</h3>
              </div>
            )}

            {/* If super premium active category, show SUPER PREMIUM section header */}
            {activeCategory === "super_premium" && (
              <div className="pb-3 border-b border-zinc-800 mb-4">
                <h3 className="font-sans text-sm font-black text-zinc-400 tracking-wider uppercase">SUPER PREMIUM</h3>
              </div>
            )}

            {/* If toppings active category, show TOPPINGS section header */}
            {activeCategory === "toppings" && (
              <div className="pb-3 border-b border-zinc-800 mb-4">
                <h3 className="font-sans text-sm font-black text-zinc-400 tracking-wider uppercase">TOPPINGS & ACCENTS</h3>
              </div>
            )}

            {/* If sizes active category, show SIZES section header */}
            {activeCategory === "sizes" && (
              <div className="pb-3 border-b border-zinc-800 mb-4">
                <h3 className="font-sans text-sm font-black text-zinc-400 tracking-wider uppercase">SIZES</h3>
              </div>
            )}

            {/* List Rows */}
            <div className="divide-y divide-zinc-800/50">
              {filteredItems.map((item) => {
                const isToppingOrSize = item.category === "toppings" || item.category === "sizes";
                return (
                  <div
                    key={item.id}
                    onClick={() => handleOpenCustomizer(item)}
                    className="py-4 hover:bg-zinc-800/20 px-3 -mx-3 rounded-2xl transition-all cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 group"
                    id={`menu-card-${item.id}`}
                  >
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <h4 className="font-sans text-sm font-black text-zinc-100 group-hover:text-brand-pink transition-colors tracking-wide uppercase">
                          {item.name}
                        </h4>
                        
                        {/* Vegetarian Indicator matches the screenshot [● VEGETARIAN] */}
                        {item.badges?.includes("Vegetarian") && (
                          <span className="inline-flex items-center gap-1 text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Vegetarian
                          </span>
                        )}

                        {item.isPopular && (
                          <span className="inline-flex items-center text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-brand-pink/15 text-brand-pink">
                            Popular Best
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-zinc-400 leading-relaxed font-bold max-w-xl">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="font-mono text-sm font-black text-zinc-100 group-hover:text-brand-pink transition-colors">
                        ₹{item.price.toFixed(2)}
                      </span>

                      <button className="p-1 px-3 bg-zinc-800 hover:bg-brand-pink group-hover:bg-brand-pink text-zinc-300 group-hover:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all select-none cursor-pointer">
                        {isToppingOrSize ? "Add" : "Scoop"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/60 rounded-3xl border border-zinc-800 max-w-lg mx-auto">
            <Info className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <h4 className="font-sans text-sm font-black text-zinc-400 uppercase tracking-widest">No Matches</h4>
            <p className="text-xs text-zinc-600 mt-1.5 font-bold">
              We couldn't find any flavor matching "{searchQuery}" in our gelateria menu.
            </p>
          </div>
        )}

      </div>

      {/* Scoop Customizer Modal Drawer */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-scaleIn text-zinc-100">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-800 flex justify-between items-start shrink-0">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-950 border border-zinc-850 shrink-0">
                  <img
                    src={customizingItem.image}
                    alt={customizingItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[9px] text-brand-pink font-extrabold uppercase tracking-widest block">{customizingItem.category.replace("_", " ")}</span>
                  <h3 className="font-sans text-lg font-black text-white uppercase">{customizingItem.name}</h3>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5 font-bold font-sans">Base Price: ₹{customizingItem.price.toFixed(2)}</p>
                </div>
              </div>

              <button
                onClick={() => setCustomizingItem(null)}
                className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer font-black text-xs"
                aria-label="Close customizer"
              >
                X
              </button>
            </div>

            {/* Scrollable Customizer Panel Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-zinc-900/60">
              
              {/* Size Selection */}
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 font-mono">
                  1. CHOOSE SCOOP SIZE
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "regular", label: "Piccolo Cup", price: "+ ₹0.00", info: "Standard 4oz" },
                    { id: "large", label: "Grande Cup", price: "+ ₹50.00", info: "Double Scoop" },
                    { id: "double", label: "Tub Bucket", price: "+ ₹100.00", info: "Indulgent 1/2kg" }
                  ].map((sizeOpt) => (
                    <button
                      key={sizeOpt.id}
                      onClick={() => setServingSize(sizeOpt.id as "regular" | "large" | "double")}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer btn-bounce ${
                        servingSize === sizeOpt.id
                          ? "bg-brand-pink text-white border-brand-pink shadow"
                          : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800/40"
                      }`}
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-extrabold">{sizeOpt.label}</span>
                        {servingSize === sizeOpt.id && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className={`block text-[9px] font-mono mt-1 ${servingSize === sizeOpt.id ? "text-pink-100" : "text-zinc-500"}`}>{sizeOpt.info}</span>
                      <span className={`block text-[10px] font-black mt-1 ${servingSize === sizeOpt.id ? "text-white" : "text-brand-pink"}`}>{sizeOpt.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Serving Vessel choices */}
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 font-mono">
                  2. SELECT SERVING STYLE
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "cup", label: "Paper Cup", desc: "Classic, elegant" },
                    { id: "cone", label: "Waffle Cone", desc: "Crispy vanilla flavor" },
                    { id: "waffle", label: "Waffle Bowl", desc: "Artisanal butter baked" }
                  ].map((vessel) => (
                    <button
                      key={vessel.id}
                      onClick={() => setServingType(vessel.id as "cup" | "cone" | "waffle")}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer btn-bounce relative overflow-hidden ${
                        servingType === vessel.id
                          ? "bg-brand-pink text-white border-brand-pink shadow"
                          : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800/40"
                      }`}
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-extrabold">{vessel.label}</span>
                        {servingType === vessel.id && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className={`block text-[9px] font-mono mt-1 ${servingType === vessel.id ? "text-pink-100" : "text-zinc-500"}`}>{vessel.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Premium Toppings */}
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 font-mono">
                  3. SELECT PREMIUM TOPPINGS (OPTIONAL)
                </span>
                <p className="text-[10px] text-zinc-650 font-bold mb-3">Add real Italian hazelnut rocks or berries.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TOPPINGS.map((topping) => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        onClick={() => handleToggleTopping(topping.id)}
                        className={`flex items-center justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer btn-bounce ${
                          isSelected
                            ? "bg-[#FF7EB9]/10 border-brand-pink text-brand-pink font-semibold shadow-sm"
                            : "bg-zinc-950 text-zinc-350 border-zinc-800 hover:bg-zinc-800/40"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                            isSelected ? "bg-brand-pink border-brand-pink text-white" : "border-zinc-800"
                          }`}>
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                          <span className="text-[11px] font-bold">{topping.name.replace(/\s*\(₹\d+\)\s*/g, '')}</span>
                        </div>
                        <span className="text-[11px] font-mono font-black text-brand-pink">
                          +₹{topping.price.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special instructions */}
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2 font-mono">
                  4. SPECIAL PREPARATION INSTRUCTIONS
                </span>
                <input
                  type="text"
                  placeholder="e.g., Serve toppings on side, separate spoons"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink text-xs text-zinc-200 placeholder:text-zinc-700 font-bold"
                />
              </div>

            </div>

            {/* Modal Action Footer */}
            <div className="p-6 border-t border-zinc-800 bg-zinc-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
              <div>
                <span className="text-[8px] uppercase font-black tracking-widest text-[#FF7EB9] font-mono">YOUR TOTAL FOR THIS SCOOP</span>
                <p className="font-sans text-2.5xl font-black text-white leading-none mt-1">
                  ₹{finalCustomPrice.toFixed(2)}
                </p>
              </div>

              <button
                onClick={handleConfirmAdd}
                className="w-full sm:w-auto px-8 py-3.5 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-2xl text-xs font-black tracking-widest transition-all shadow-md shadow-brand-pink/15 active:scale-95 flex items-center justify-center gap-2 cursor-pointer select-none btn-bounce uppercase"
                id="menu-confirm-add-cart-btn"
              >
                <ShoppingCart className="w-4 h-4" />
                ADD TO BASKET
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
