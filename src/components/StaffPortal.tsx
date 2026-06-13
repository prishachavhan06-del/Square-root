import React, { useState } from "react";
import { 
  Users, CheckCircle, Flame, IndianRupee, RefreshCw, Layers, AlertTriangle, Play, CheckCircle2,
  Trash2, Lock, Eye, EyeOff, Phone, MapPin, CreditCard, User, Clock, ShoppingBag
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Order } from "../types";
import { MENU_ITEMS } from "../data/flavors";

interface StaffPortalProps {
  ordersList: Order[];
  onUpdateStatus: (orderId: string, status: Order["status"]) => void;
  onClearAllRecords?: () => void;
  onDeleteOrder?: (orderId: string) => void;
}

export default function StaffPortal({ ordersList, onUpdateStatus, onDeleteOrder }: StaffPortalProps) {
  
  // Start as empty array so there are no old current orders, as requested
  const [mockOrders, setMockOrders] = useState<Order[]>([]);

  // Authentically secure kitchen dispatcher sign-in fields (default password: gelato123)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "icecream44") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Incorrect password. Please use the secure staff passcode.");
    }
  };

  const handleDeleteOrder = (id: string) => {
    if (onDeleteOrder) {
      onDeleteOrder(id);
    }
    setMockOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const handleUpdateMockStatus = (id: string, currentStatus: Order["status"]) => {
    setMockOrders(mockOrders.map(o => o.id === id ? { ...o, status: "completed" } : o));
  };

  const handleUpdateActiveStatus = (id: string, currentStatus: Order["status"]) => {
    onUpdateStatus(id, "completed");
  };

  // Merge lists to show complete order panel
  const allLiveOrders = [...ordersList, ...mockOrders];
  
  // Analytical values calculations
  const totalRevenue = allLiveOrders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = allLiveOrders.filter(o => o.status !== "completed").length;
  const scoopsCount = allLiveOrders.reduce((scoops, o) => {
    return scoops + o.items.reduce((acc, i) => acc + i.quantity, 0);
  }, 0);

  const getStatusStyle = (status: Order["status"]) => {
    switch (status) {
      case "received": return "bg-blue-100 text-blue-700 font-bold border border-blue-200";
      case "preparing": return "bg-amber-100 text-amber-700 font-bold border border-amber-200 animate-pulse";
      case "scooping": return "bg-pink-100 text-pink-700 font-bold border border-pink-200";
      case "ready_for_pickup":
      case "delivering": return "bg-green-100 text-green-700 font-bold border border-green-200";
      case "completed": return "bg-gray-100 text-gray-700 border border-gray-200 font-medium";
      default: return "bg-stone-100 text-stone-700";
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="py-20 bg-warm-cream flex items-center justify-center px-4 min-h-[70vh]">
        <div className="w-full max-w-md bg-white border border-orange-100 rounded-3xl p-8 shadow-xl space-y-6 animate-scaleIn">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-brand-pink/10 text-brand-pink rounded-3xl flex items-center justify-center mx-auto mb-4 border border-brand-pink/20">
              <Lock className="w-8 h-8 opacity-90" />
            </div>
            <h2 className="font-display text-2xl font-black text-slate-800">Staff Authorization</h2>
            <p className="text-xs text-slate-500 font-bold max-w-xs mx-auto">
              Access is restricted to authorized gelateria staff. Please input your secure kitchen passcode.
            </p>
          </div>

          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2 font-sans">Passcode / Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter passcode..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-warm-cream border border-orange-100 rounded-xl text-xs font-mono text-slate-800 font-black focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <div className="flex justify-between items-center mt-3">
                <p className="text-[10px] text-slate-400 font-bold">
                  Staff passcode: <code className="bg-orange-50 px-1.5 py-0.5 rounded text-brand-pink select-all font-mono">icecream44</code>
                </p>
              </div>
            </div>

            {loginError && (
              <div className="text-xs text-red-500 font-black bg-red-50 border border-red-150 rounded-xl p-3 flex items-start gap-1.5 animate-fadeIn">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              Authorize Access
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section id="staff-portal" className="py-12 bg-white border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and summary header components */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-orange-100">
          <div>
            <span className="text-brand-pink font-mono text-[10px] uppercase tracking-widest font-black">Internal Operations</span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-800">Back-of-House Dispatch</h2>
            <p className="text-xs text-slate-500 font-bold mt-1">Monitor live storefront receipts, cycle kitchen preparing steps, and check active tub levels.</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3.5 py-1.5 bg-brand-pink/15 border border-brand-pink/30 rounded-full text-xs font-black text-brand-pink flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Syncing Live Counter</span>
            </div>
          </div>
        </div>

        {/* Business Analytics Score cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 font-bold">
          
          <div className="bg-warm-cream border border-orange-100 p-5 rounded-3xl shadow-sm flex items-center justify-between font-sans">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Gross Session Billing</span>
              <span className="block text-2xl font-sans font-black text-slate-800 mt-1">₹{totalRevenue.toFixed(2)}</span>
            </div>
            <div className="p-3 bg-brand-pink/10 text-brand-pink rounded-2xl">
              <IndianRupee className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-warm-cream border border-orange-100 p-5 rounded-3xl shadow-sm flex items-center justify-between font-sans">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Capacity Order Queue</span>
              <span className="block text-2xl font-sans font-black text-slate-800 mt-1">{activeOrdersCount} Tasks</span>
            </div>
            <div className="p-3 bg-orange-100 text-orange-500 rounded-2xl animate-pulse">
              <Layers className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-warm-cream border border-orange-100 p-5 rounded-3xl shadow-sm flex items-center justify-between font-sans">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Cumulative Scoops Churned</span>
              <span className="block text-2xl font-sans font-black text-slate-800 mt-1">{scoopsCount} scoops</span>
            </div>
            <div className="p-3 bg-brand-pink/10 text-brand-pink rounded-2xl">
              <Users className="w-6 h-6 animate-pulse" />
            </div>
          </div>

        </div>        <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-sans text-base font-black text-slate-800 border-b border-orange-100 pb-3 flex items-center gap-2">
            <span>Fulfillment Queue</span>
            <span className="px-2.5 py-0.5 bg-brand-pink text-white text-[10px] rounded-lg font-mono font-black">{allLiveOrders.length}</span>
          </h3>

          {allLiveOrders.length > 0 ? (
            <div className="space-y-4 font-bold font-sans">
              <AnimatePresence initial={false}>
                {allLiveOrders.map((order) => {
                  const isActiveUserOrder = order.id.startsWith("GELATO-");
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, x: 500, height: 0, marginBottom: 0, padding: 0, overflow: "hidden", border: "none", transition: { duration: 0.35, ease: "easeInOut" } }}
                      className="relative overflow-hidden rounded-2xl border border-orange-100 shadow-sm font-sans"
                      layoutId={order.id}
                      layout
                    >
                      {/* Swipe track underlay that reveals itself as you pull the ticket to the right */}
                      <div className="absolute inset-x-0 inset-y-0 bg-[#FF5A5F] flex items-center justify-start pl-6 text-white rounded-2xl z-0 select-none">
                        <div className="flex items-center gap-2 animate-pulse">
                          <Trash2 className="w-5 h-5" />
                          <span className="font-extrabold text-[10px] uppercase tracking-widest font-sans">Keep swiping to delete...</span>
                        </div>
                      </div>

                      {/* Interactive Drag Layer */}
                      <motion.div
                        drag="x"
                        dragConstraints={{ left: 0, right: 300 }}
                        dragSnapToOrigin={true}
                        dragElastic={{ left: 0.05, right: 0.35 }}
                        onDragEnd={(event, info) => {
                          // If they swiped far enough to the right, discard it
                          if (info.offset.x > 150) {
                            handleDeleteOrder(order.id);
                          }
                        }}
                        className="relative bg-white p-5 space-y-4 cursor-grab active:cursor-grabbing select-none"
                        whileDrag={{ boxShadow: "0 10px 25px -10px rgba(0, 0, 0, 0.1)", scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-orange-100/50 pb-3">
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-brand-pink font-mono font-black uppercase tracking-wider block">
                              {isActiveUserOrder ? "⭐ LIVE USER TICKET" : "MOCK DEMO TICKET"}
                            </span>
                            <span className="font-sans font-black text-xs text-slate-800">
                              ID: <span className="font-mono">{order.id}</span> • Customer: {order.deliveryDetails.address.fullName}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="text-[10px] text-slate-600 font-mono tracking-tight font-black">Placed at {order.createdAt}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-extrabold ${getStatusStyle(order.status)}`}>
                              {order.status.replace("_", " ")}
                            </span>
                          </div>
                        </div>

                        {/* Customer & Fulfillment Details */}
                        <div className="bg-[#FAF8F5] border border-orange-100/50 rounded-2xl p-4 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-700">
                            <div>
                              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Customer Details</span>
                              <div className="flex items-center gap-1.5 mt-1 text-slate-900 font-black">
                                <User className="w-3.5 h-3.5 text-slate-500" />
                                <span>{order.deliveryDetails.address.fullName || "Guest Customer"}</span>
                              </div>
                              <div className="flex items-center gap-1.5 mt-1 text-slate-600 font-mono font-black text-[11px]">
                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                <a href={`tel:${order.deliveryDetails.address.phone}`} className="hover:underline hover:text-brand-pink transition-colors">
                                  {order.deliveryDetails.address.phone || "No Phone Provided"}
                                </a>
                              </div>
                            </div>

                            <div>
                              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Fulfillment Event</span>
                              <div className="flex items-center gap-1.5 mt-1 text-slate-900 font-black uppercase text-[10px]">
                                <ShoppingBag className="w-3.5 h-3.5 text-slate-500" />
                                <span>{order.deliveryDetails.method === "delivery" ? "🚀 Home Delivery" : "📦 Store Pickup"}</span>
                              </div>
                              {order.deliveryDetails.method === "pickup" ? (
                                <div className="flex items-center gap-1.5 mt-1 text-slate-600 font-mono text-[11px]">
                                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                                  <span>Slot: {order.deliveryDetails.pickupTime}</span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5 mt-1 text-slate-600 font-mono text-[11px]">
                                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                  <span>{order.deliveryDetails.address.zipCode ? `PIN: ${order.deliveryDetails.address.zipCode}` : "Local Dispatch"}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Address / Location Display for Home Delivery */}
                          {order.deliveryDetails.method === "delivery" && (
                            <div className="border-t border-orange-100/30 pt-2 text-xs">
                              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Delivery Address</span>
                              <p className="font-bold text-slate-800 leading-relaxed mt-0.5">
                                {order.deliveryDetails.address.street}, {order.deliveryDetails.address.city} {order.deliveryDetails.address.zipCode ? `(${order.deliveryDetails.address.zipCode})` : ""}
                              </p>
                            </div>
                          )}

                          {/* Courier / Special Instructions */}
                          {order.deliveryDetails.address.instructions && (
                            <div className="bg-orange-50/50 border border-orange-100/30 rounded-xl p-2.5 text-[11px] text-slate-600 italic font-medium leading-relaxed">
                              💡 <strong className="text-slate-700 not-italic">Instructions:</strong> "{order.deliveryDetails.address.instructions}"
                            </div>
                          )}
                        </div>

                        {/* Purchased content details row */}
                        <div className="border border-orange-100/50 rounded-2xl p-4 bg-white space-y-2">
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Items In This Scoop Order ({order.items.length})</span>
                          <div className="divide-y divide-orange-50">
                            {order.items.map((line, idx) => (
                              <div key={idx} className="py-2.5 flex justify-between gap-4 text-xs font-bold first:pt-0 last:pb-0">
                                <div className="space-y-0.5">
                                  <p className="font-black text-slate-850">
                                    {line.menuItem.name} <span className="text-brand-pink font-mono font-black">x {line.quantity}</span>
                                  </p>
                                  <p className="text-[10px] text-slate-500 capitalize font-medium">
                                    {line.serving.size} Cup {line.serving.type} serving
                                  </p>
                                  {line.selectedToppings.length > 0 && (
                                    <p className="text-[9.5px] text-[#FF7EB9] font-mono font-black">
                                      + toppings: {line.selectedToppings.join(", ")}
                                    </p>
                                  )}
                                </div>
                                <span className="font-mono text-slate-600 font-extrabold whitespace-nowrap">₹{(line.pricePerItem * line.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Payment Method, Total, & Delivery Action */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-orange-100/50 text-xs font-sans">
                          <div className="space-y-1">
                            <span className="text-slate-400 text-[10px] uppercase font-black tracking-wider font-mono block">Billing Summary</span>
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Selected Payment Method Display */}
                              {(() => {
                                let label = "Cash on Delivery";
                                let colorClass = "bg-orange-50 border-orange-100 text-orange-700";
                                if (order.paymentMethod === "upi") {
                                  label = "Paid via UPI QR Code";
                                  colorClass = "bg-emerald-50 border-emerald-100 text-[#449e48]";
                                } else if (order.paymentMethod === "wallet") {
                                  label = `Paid via Wallet [${order.upiIdUsed || "GPay/Paytm"}]`;
                                  colorClass = "bg-[#FFF2F8] border-[#FFE2F0] text-brand-pink";
                                }
                                return (
                                  <div className="flex flex-col gap-1 items-start">
                                    <span className={`px-2 py-0.5 rounded-lg border text-[9.5px] font-black uppercase tracking-wider font-mono flex items-center gap-1 ${colorClass}`}>
                                      <CreditCard className="w-3" />
                                      {label}
                                    </span>
                                    {order.paymentReferenceId ? (
                                      <span className="text-[9.5px] font-mono text-emerald-600 font-extrabold flex items-center gap-1">
                                        🛡️ Ref: <code className="bg-emerald-50/50 border border-emerald-100 px-1 py-0.2 rounded text-emerald-800 font-black">{order.paymentReferenceId}</code>
                                      </span>
                                    ) : (
                                      order.paymentMethod === "wallet" && (
                                        <span className="text-[9px] font-mono text-amber-600 font-extrabold">⚠️ Sandbox Collect - Offline verified</span>
                                      )
                                    )}
                                  </div>
                                );
                              })()}

                              {/* Order Amount Info */}
                              <span className="text-slate-800 font-bold text-xs">
                                Total: <strong className="text-brand-pink text-sm font-mono">₹{order.total.toFixed(2)}</strong>
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            {order.status !== "completed" ? (
                              <button
                                onClick={() => isActiveUserOrder 
                                  ? handleUpdateActiveStatus(order.id, order.status) 
                                  : handleUpdateMockStatus(order.id, order.status)
                                }
                                className="bg-[#449e48] hover:bg-emerald-700 text-white font-black py-2.5 px-4 rounded-xl text-[10px] uppercase tracking-wider transition-all shadow-sm active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer btn-bounce"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                Deliver Order
                              </button>
                            ) : (
                              <span className="text-[#449e48] font-mono text-[10px] font-black uppercase tracking-wider flex items-center gap-1 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Delivered & Fulfilled
                              </span>
                            )}

                            <button
                              onClick={() => handleDeleteOrder(order.id)}
                              className="p-2.5 bg-red-50 hover:bg-red-100 text-[#FF5A5F] hover:text-red-700 rounded-xl transition-all border border-red-100 active:scale-95 cursor-pointer"
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-orange-100 border-dashed">
              <p className="text-xs text-slate-400 font-bold">Fulfillment list completely vacant. Go ahead, customize and place some shop orders!</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
