import React, { useState, useEffect } from "react";
import { 
  ShoppingCart, Trash2, MapPin, Clock, CreditCard, Wallet, Smartphone, Banknote,
  Percent, ArrowRight, ShieldCheck, ShoppingBag, Loader2, ArrowLeft, CheckCircle2, Ticket,
  AlertTriangle
} from "lucide-react";
import { MenuItem, ServingChoice, CartItem, PaymentMethod, DeliveryDetails, Order } from "../types";
import { TOPPINGS } from "../data/flavors";

interface CheckoutProps {
  cart: CartItem[];
  onUpdateCartQty: (cartId: string, quantity: number) => void;
  onRemoveFromCart: (cartId: string) => void;
  onClearCart: () => void;
  userEmail: string | null;
  onPlaceOrder: (order: Order) => void;
  currentOrder: Order | null;
  onResetOrder: () => void;
  onNavigate: (section: "home" | "menu" | "about" | "contact" | "checkout" | "staff") => void;
}

export default function Checkout({
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  onClearCart,
  userEmail,
  onPlaceOrder,
  currentOrder,
  onResetOrder,
  onNavigate
}: CheckoutProps) {
  // Navigation internal tabs: "cart" or "details"
  const [step, setStep] = useState<"cart" | "details">("cart");
  const [loading, setLoading] = useState<boolean>(false);

  // Delivery details Form
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [fullName, setFullName] = useState<string>("");
  const [street, setStreet] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [zipCode, setZipCode] = useState<string>("");
  const [phone, setPhone] = useState<string>("+91");
  const [instructions, setInstructions] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("12:00 PM - 12:30 PM");

  const [isVerifyingAddress, setIsVerifyingAddress] = useState<boolean>(false);
  const [addressValidationError, setAddressValidationError] = useState<string>("");

  // Payment Options State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  
  // UPI Input
  const [upiId, setUpiId] = useState<string>("");
  const [selectedWallet, setSelectedWallet] = useState<string>("gpay");

  // UPI/Wallet Sandbox Payment States
  const [upiRequestState, setUpiRequestState] = useState<"idle" | "sending" | "sent" | "verifying" | "approved">("idle");
  const [paymentReferenceId, setPaymentReferenceId] = useState<string>("");
  const [enteredUtr, setEnteredUtr] = useState<string>("");

  const handlePhoneInputChange = (val: string) => {
    let input = val;
    if (!input.startsWith("+91")) {
      input = "+91" + input.replace(/^\+?9?1?/, "");
    }
    const digits = input.slice(3).replace(/\D/g, "");
    setPhone("+91" + digits.slice(0, 10));
  };

  const handleSendPaymentRequest = () => {
    if (!upiId || !upiId.includes("@")) {
      alert("Invalid UPI VPA ID: Please specify a valid UPI ID (e.g. name@okaxis) to route the digital payment request.");
      return;
    }

    setUpiRequestState("sending");

    setTimeout(() => {
      const generatedRef = "MOCKTXN" + Math.floor(10000000 + Math.random() * 90000000);
      setPaymentReferenceId(generatedRef);
      setUpiRequestState("sent");
    }, 1500);
  };

  const handleVerifyPaymentStatus = () => {
    if (!enteredUtr) {
      alert("Please enter the 12-digit UPI Ref ID / UTR number from your payment receipt.");
      return;
    }
    const cleanUtr = enteredUtr.trim().replace(/\s/g, "");
    if (!/^\d{12}$/.test(cleanUtr)) {
      alert("Invalid Format: The UPI Transaction Ref ID / UTR must be exactly 12 digits (e.g., 312345678901) from your GPay/Paytm success screen.");
      return;
    }
    
    setUpiRequestState("verifying");
    setTimeout(() => {
      setUpiRequestState("approved");
      setPaymentReferenceId(cleanUtr);
    }, 1500);
  };

  // Promo code engine
  const [promoInput, setPromoInput] = useState<string>("");
  const [activePromo, setActivePromo] = useState<{ code: string; percent: number; dollar: number } | null>(null);
  const [promoError, setPromoError] = useState<string>("");
  const [promoSuccess, setPromoSuccess] = useState<string>("");

  // Pre-populate with Admin email info if signed in
  useEffect(() => {
    if (userEmail && !fullName) {
      const namePart = userEmail.split("@")[0];
      setFullName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
    }
  }, [userEmail]);

  // Cart values calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.pricePerItem * item.quantity), 0);
  
  // Discount
  const discount = activePromo 
    ? (activePromo.percent > 0 ? (subtotal * activePromo.percent) : activePromo.dollar) 
    : 0;
  
  // Waive delivery fee if subtotal is over ₹500 or user picks up
  const deliveryFee = (deliveryMethod === "pickup" || subtotal >= 500) ? 0 : 49;
  
  // Tax (8%)
  const tax = (subtotal - discount) * 0.08;
  const finalTotal = subtotal - discount + deliveryFee + tax;

  const handleApplyPromo = () => {
    setPromoError("");
    setPromoSuccess("");
    const code = promoInput.trim().toUpperCase();
    
    if (!code) {
      setPromoError("Please enter a promo code.");
      return;
    }

    if (code === "GELATOLUP") {
      setActivePromo({ code: "GELATOLUP", percent: 0.15, dollar: 0 });
      setPromoSuccess("Success! 15% discount applied to your bowl.");
    } else if (code === "FREEVANILLA") {
      // flat discount equivalent to Madagascar Vanilla price
      setActivePromo({ code: "FREEVANILLA", percent: 0, dollar: 99 });
      setPromoSuccess("Success! Waived ₹99.00 equivalent to a free single vanilla scoop.");
    } else {
      setPromoError("Invalid code. Try 'GELATOLUP' or 'FREEVANILLA'.");
    }
    setPromoInput("");
  };

  const handleRemovePromo = () => {
    setActivePromo(null);
    setPromoSuccess("");
  };

  const handlePlaceOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Phone number: starts with +91 and strictly 10 numeric digits following it
    const phoneDigits = phone.replace(/^\+91/, "").replace(/\D/g, "");
    if (!phone.startsWith("+91") || phoneDigits.length !== 10) {
      alert("Invalid Phone Number: Direct input must provide exactly 10 digits starting with the mandatory +91 country prefix.");
      return;
    }

    if (deliveryMethod === "delivery") {
      if (!street || !city || !zipCode) {
        alert("Please fill out complete delivery details.");
        return;
      }

      setLoading(true);
      setIsVerifyingAddress(true);
      setAddressValidationError("");

      // Simulate checking real geographical/street directory databases
      await new Promise((resolve) => setTimeout(resolve, 1400));

      const streetClean = street.trim();
      const hasNumber = /\d+/.test(streetClean); // Check for flat/building number
      const wordsCount = streetClean.split(/\s+/).filter(Boolean).length;
      const cleanZip = zipCode.trim();
      const isValidZip = /^[1-9][0-9]{5}$/.test(cleanZip); // Validate physical 6-digit Indian PIN/ZIP code

      if (!hasNumber) {
        setIsVerifyingAddress(false);
        setLoading(false);
        setAddressValidationError("Refused: Address does not appear to be real. Please specify a physical house, flat, plot, building, or apartment number.");
        alert("Verification Failed: Please input a real street address containing a house/flat/building number.");
        return;
      }

      if (wordsCount < 3) {
        setIsVerifyingAddress(false);
        setLoading(false);
        setAddressValidationError("Refused: Street address is too short. Please provide a complete, real locality/road name.");
        alert("Verification Failed: Street address must be a complete, real local area or road name.");
        return;
      }

      if (!isValidZip) {
        setIsVerifyingAddress(false);
        setLoading(false);
        setAddressValidationError("Refused: Non-existent ZIP/PIN code. Please specify a valid physical 6-digit postal code.");
        alert("Verification Failed: Pin/ZIP code must be a valid 6-digit postal code.");
        return;
      }

      setIsVerifyingAddress(false);
    } else {
      setLoading(true);
    }
    
    // Simulate payment transaction check
    setTimeout(() => {
      const details: DeliveryDetails = {
        method: deliveryMethod,
        address: {
          fullName,
          street: deliveryMethod === "delivery" ? street : "Cafe Pickup Counter",
          city: deliveryMethod === "delivery" ? city : "Artisanal Hub",
          zipCode: deliveryMethod === "delivery" ? zipCode : "400001",
          phone,
          instructions: instructions || undefined
        },
        pickupTime: deliveryMethod === "pickup" ? pickupTime : "Immediate Delivery"
      };

      const newOrder: Order = {
        id: `GELATO-${Math.floor(100000 + Math.random() * 900000)}`,
        items: [...cart],
        subtotal,
        discount,
        deliveryFee,
        tax,
        total: finalTotal,
        paymentMethod,
        deliveryDetails: details,
        status: "received",
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        upiVerified: paymentMethod === "upi",
        paymentReferenceId: paymentMethod === "upi" ? "UPI-SCAN" : undefined,
        upiIdUsed: paymentMethod === "upi" ? "UPI Scan QR Code" : undefined
      };

      onPlaceOrder(newOrder);
      setLoading(false);
      onClearCart();
    }, 1500);
  };

  // If order was successfully completed, display the receipt without the live tracker progress bar
  if (currentOrder) {
    return (
      <section className="py-16 bg-white min-h-[75vh] flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto px-4">
          <div className="bg-warm-cream border-2 border-orange-100 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 animate-scaleIn">
            
            {/* Header section in receipt */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-warm-cream border-2 border-orange-150 text-brand-pink rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10 text-brand-pink fill-pink-50" />
              </div>
              <h2 className="font-display text-3xl font-black text-slate-800">Order Placed Successfully!</h2>
              <p className="text-xs text-slate-500 font-mono font-bold">ORDER SERIAL: #{currentOrder.id}</p>
              <div className="inline-block mt-1 px-3 py-1 bg-[#4A5568] text-white text-[10px] font-black uppercase tracking-wider rounded-full">
                Status: {currentOrder.status === "completed" ? "Completed / Delivered" : "Received & Confirmed"}
              </div>
            </div>

            {/* Receipt invoice item summary details */}
            <div className="space-y-4">
              <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider border-b border-orange-100 pb-2">Your Order Summary</h4>
              <div className="divide-y divide-orange-100/60 max-h-48 overflow-y-auto">
                {currentOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between gap-4 text-xs font-bold">
                    <div>
                      <p className="font-extrabold text-slate-800">{item.menuItem.name} <span className="text-brand-pink font-mono text-[10px]">x{item.quantity}</span></p>
                      <p className="text-[10px] text-slate-400 capitalize">Style: {item.serving.size} {item.serving.type}</p>
                      {item.selectedToppings.length > 0 && (
                        <p className="text-[9px] text-[#FF9E7D] truncate max-w-[280px]">
                          Toppings: {item.selectedToppings.map(id => TOPPINGS.find(t => t.id === id)?.name || id).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-slate-700 shrink-0">₹{(item.pricePerItem * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white p-4 rounded-2xl border border-orange-100 space-y-1.5 text-xs font-bold">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{currentOrder.subtotal.toFixed(2)}</span>
                </div>
                {currentOrder.discount > 0 && (
                  <div className="flex justify-between text-brand-pink">
                    <span>Discount Code applied:</span>
                    <span className="font-mono">-₹{currentOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Estimated Delivery/Service:</span>
                  <span className="font-mono">{currentOrder.deliveryFee === 0 ? "FREE" : `₹${currentOrder.deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Sales Tax (8%):</span>
                  <span className="font-mono">₹{currentOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-800 font-extrabold pt-2 border-t border-orange-150 border-dashed text-sm">
                  <span>Grand Total Paid:</span>
                  <span className="font-mono text-brand-pink text-sm font-black">₹{currentOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Customer coordinates metadata receipt */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-650 border-t border-orange-100 pt-6 font-bold">
              <div>
                <p className="font-black text-slate-800 uppercase tracking-wider text-[10px] mb-1.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-pink" /> Delivery Destination
                </p>
                <p className="font-extrabold text-slate-800">{currentOrder.deliveryDetails.address.fullName}</p>
                <p>{currentOrder.deliveryDetails.address.street}</p>
                <p>{currentOrder.deliveryDetails.address.city}, {currentOrder.deliveryDetails.address.zipCode}</p>
                <p className="font-mono text-[11px] mt-0.5">{currentOrder.deliveryDetails.address.phone}</p>
              </div>

              <div>
                <p className="font-black text-slate-800 uppercase tracking-wider text-[10px] mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-orange-400" /> Fulfillment Details
                </p>
                <p className="font-extrabold text-slate-800 capitalize">{currentOrder.deliveryDetails.method === 'delivery' ? "Home Delivery Courier" : "Self Pickup Counter"}</p>
                <p className="text-brand-pink font-extrabold mt-1">
                  {currentOrder.deliveryDetails.method === 'delivery' ? "Estimated in 25-35 Mins" : `Time slot: ${currentOrder.deliveryDetails.pickupTime}`}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 capitalize leading-relaxed">Payment via: {currentOrder.paymentMethod.toUpperCase()}</p>
              </div>
            </div>

            {/* Back action */}
            <div className="pt-4 border-t border-orange-100 shrink-0 flex gap-4">
              <button 
                onClick={onResetOrder}
                className="w-full py-3.5 border border-orange-100 bg-white text-slate-700 text-xs font-bold rounded-2xl hover:bg-orange-50/50 transition-colors cursor-pointer select-none btn-bounce"
              >
                Place Another Order
              </button>
              <button 
                onClick={() => {
                  onResetOrder();
                  onNavigate("home");
                }}
                className="w-full py-3.5 bg-brand-pink text-white text-xs font-bold rounded-2xl hover:bg-brand-pink/90 transition-colors cursor-pointer select-none btn-bounce"
              >
                Return to Home
              </button>
            </div>

          </div>
        </div>
      </section>
    );
  }

  // Render empty cart state
  if (cart.length === 0) {
    return (
      <section className="py-20 bg-warm-cream min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto text-center px-4 space-y-5">
          <div className="w-16 h-16 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto text-brand-pink delicate-pulse shadow-sm border border-orange-100">
            <ShoppingCart className="w-8 h-8" />
          </div>
          <h3 className="font-sans text-3xl font-black text-slate-800">Your Bowl is Empty</h3>
          <p className="text-slate-600 text-xs font-bold max-w-xs mx-auto leading-relaxed">
            You haven't chosen any premium slow-churned gelato cups yet. Discover our artisanal list and add a customized scoop!
          </p>
          <button
            onClick={() => onNavigate("menu")}
            className="inline-flex items-center gap-1.5 bg-brand-pink hover:bg-brand-pink/90 text-white px-6 py-3.5 rounded-2xl text-xs font-black tracking-wide transition-all shadow-md cursor-pointer select-none btn-bounce"
          >
            Browse Gelato Menu
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20 bg-white border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step tab controls */}
        <div className="flex items-center justify-center gap-4 mb-10 max-w-md mx-auto">
          <button
            onClick={() => setStep("cart")}
            className={`w-full py-3.5 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer border ${
              step === "cart" 
                ? "bg-brand-pink text-white border-brand-pink shadow-md" 
                : "bg-warm-cream text-slate-600 border-orange-100 hover:bg-warm-cream/80"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            1. Review Bowl ({cart.reduce((s, i) => s + i.quantity, 0)})
          </button>
          
          <button
            onClick={() => setStep("details")}
            className={`w-full py-3.5 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer border ${
              step === "details" 
                ? "bg-brand-pink text-white border-brand-pink shadow-md" 
                : "bg-warm-cream text-slate-600 border-orange-100 hover:bg-warm-cream/80"
            }`}
          >
            <MapPin className="w-4 h-4" />
            2. Delivery & Payment
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Left column (Step conditional) */}
          <div className="lg:col-span-8 space-y-6">
            
            {step === "cart" ? (
              /* PANEL A: CART EDITING AND PRODUCT REVIEW */
              <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-orange-100 pb-4">
                  <h3 className="font-sans text-xl font-black text-slate-800">Manage Your Scoops</h3>
                  <button 
                    onClick={onClearCart}
                    className="text-xs text-red-500 hover:text-red-600 font-extrabold hover:underline flex items-center gap-1.5"
                  >
                    Clear Bowl
                  </button>
                </div>

                {/* Cart list layout */}
                <div className="divide-y divide-orange-100">
                  {cart.map((item) => (
                    <div key={item.cartId} className="py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      
                      {/* Product identity */}
                      <div className="flex gap-4">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-orange-100 shrink-0">
                          <img
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="font-sans text-sm font-black text-slate-800 leading-snug">{item.menuItem.name}</h4>
                          <p className="text-[11px] text-slate-500 capitalize font-bold mt-0.5">
                            {item.serving.size} • {item.serving.type} serving
                          </p>
                          {item.selectedToppings.length > 0 && (
                            <p className="text-[10px] text-brand-pink mt-1 italic font-bold truncate max-w-[280px]">
                              + {item.selectedToppings.map(id => TOPPINGS.find(t => t.id === id)?.name || id).join(", ")}
                            </p>
                          )}
                          {item.specialInstructions && (
                            <p className="text-[10px] text-orange-500 font-mono mt-1 font-bold">
                              Instructions: "{item.specialInstructions}"
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quantity & Actions and pricing row */}
                      <div className="flex items-center justify-between w-full md:w-auto gap-8 shrink-0">
                        {/* Quantity triggers bar */}
                        <div className="flex items-center bg-white border border-orange-100 rounded-xl px-2.5 py-1.5">
                          <button
                            onClick={() => onUpdateCartQty(item.cartId, item.quantity - 1)}
                            className="px-2 py-0.5 text-slate-600 hover:text-brand-pink text-xs font-black"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-black text-slate-800 font-mono min-w-[20px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateCartQty(item.cartId, item.quantity + 1)}
                            className="px-2 py-0.5 text-slate-600 hover:text-brand-pink text-xs font-black"
                          >
                            +
                          </button>
                        </div>

                        {/* Price & Delete trash bin */}
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <span className="block text-xs text-slate-400 font-mono font-bold">₹{item.pricePerItem.toFixed(2)} ea</span>
                            <span className="block font-sans font-black text-slate-800 text-sm mt-0.5">
                              ₹{(item.pricePerItem * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          
                          <button
                            onClick={() => onRemoveFromCart(item.cartId)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-lg transition-colors cursor-pointer border border-transparent hover:border-orange-100"
                            aria-label="Remove scoop"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Go with next checkout details steps */}
                <div className="pt-6 border-t border-orange-100 flex justify-between items-center bg-warm-cream/50">
                  <button
                    onClick={() => onNavigate("menu")}
                    className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-800 font-extrabold"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Continue Browsing
                  </button>

                  <button
                    onClick={() => setStep("details")}
                    className="flex items-center gap-1.5 bg-brand-pink hover:bg-brand-pink/90 text-white px-6 py-3.5 rounded-2xl text-xs font-black tracking-wide transition-all shadow-md cursor-pointer select-none btn-bounce"
                  >
                    Proceed to Delivery
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ) : (
              /* PANEL B: IN-DEPTH DELIVERY COORDINATES & SECURE PAYMENT CHANNELS */
              <form onSubmit={handlePlaceOrderSubmit} className="space-y-6">
                
                {/* 1. Fulfillment Delivery Method Choice */}
                <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 border-b border-orange-100 pb-3">
                    <ShoppingBag className="w-5 h-5 text-brand-pink" />
                    <h3 className="font-sans text-md font-black">1. How should we fulfill this?</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Delivery selection */}
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod("delivery")}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                        deliveryMethod === "delivery"
                          ? "bg-white border-brand-pink shadow-md"
                          : "bg-white/40 border-orange-100 hover:bg-white"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        deliveryMethod === "delivery" ? "border-brand-pink bg-brand-pink text-white" : "border-orange-100"
                      }`}>
                        {deliveryMethod === "delivery" && <CheckCircle2 className="w-3 h-3 fill-white text-white" />}
                      </div>
                      <div>
                        <span className="block text-xs font-black text-slate-800">Home Delivery</span>
                        <span className="block text-[10px] text-slate-500 font-mono mt-0.5">EST. 30 MINS • ₹49.00</span>
                      </div>
                    </button>

                    {/* Pickup selection */}
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod("pickup")}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                        deliveryMethod === "pickup"
                          ? "bg-white border-brand-pink shadow-md"
                          : "bg-white/40 border-orange-100 hover:bg-white"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        deliveryMethod === "pickup" ? "border-brand-pink bg-brand-pink text-white" : "border-orange-100"
                      }`}>
                        {deliveryMethod === "pickup" && <CheckCircle2 className="w-3 h-3 fill-white text-white" />}
                      </div>
                      <div>
                        <span className="block text-xs font-black text-slate-800">Pickup from Café</span>
                        <span className="block text-[10px] text-slate-500 font-mono mt-0.5">READY IN 10 MINS • FREE</span>
                      </div>
                    </button>
                  </div>

                  {/* Address / Pickup slot form conditionals */}
                  {deliveryMethod === "delivery" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 animate-fadeIn font-bold font-sans">
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Recipient Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gianna Moretti"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-sans"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Contact Phone Number</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. +91 9876543210"
                          value={phone}
                          onChange={(e) => handlePhoneInputChange(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-mono animate-fadeIn"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Street Address</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 1600 Amphitheatre Parkway"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">City</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mountain View"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">ZIP Code (6-digit PIN)</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 400001"
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-mono"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Special Courier Instructions (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. Ring side doorbell, leave on table"
                          value={instructions}
                          onChange={(e) => setInstructions(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-sans"
                        />
                      </div>

                      {isVerifyingAddress && (
                        <div className="sm:col-span-2 text-xs text-brand-pink font-extrabold flex items-center gap-1.5 animate-pulse pt-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Verifying address validity against physical postal directory...</span>
                        </div>
                      )}
                      {addressValidationError && (
                        <div className="sm:col-span-2 text-xs text-red-500 font-extrabold bg-red-50 border border-red-100 rounded-xl p-3 flex items-start gap-1.5 animate-fadeIn">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                          <span>{addressValidationError}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4 pt-2 animate-fadeIn font-bold font-sans">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Your Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Gianna"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-sans"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Your Contact Phone</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. +91 9876543210"
                            value={phone}
                            onChange={(e) => handlePhoneInputChange(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-orange-100 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink font-mono animate-fadeIn"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5 font-sans">Choose Pickup Time Window</label>
                        <select
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-orange-100 rounded-xl text-xs font-black text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink/20 focus:border-brand-pink"
                        >
                          <option value="11:30 AM - 12:00 PM">Today: 11:30 AM - 12:00 PM (Lunch Special)</option>
                          <option value="12:30 PM - 01:00 PM">Today: 12:30 PM - 01:00 PM</option>
                          <option value="03:00 PM - 03:30 PM">Today: 03:00 PM - 03:30 PM (Mid-day Treat)</option>
                          <option value="06:00 PM - 06:30 PM">Today: 06:00 PM - 06:30 PM (Sunsets)</option>
                          <option value="08:00 PM - 08:30 PM">Today: 08:00 PM - 08:30 PM (Late Night Scoop)</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Interactive Secure Payment Gateway */}
                <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 shadow-sm space-y-6">
                  <div className="flex items-center gap-2 text-slate-800 border-b border-orange-100 pb-3">
                    <CreditCard className="w-5 h-5 text-brand-pink" />
                    <h3 className="font-sans text-md font-black">2. Payment Methods</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-bold font-sans">
                    {[
                      { id: "upi", label: "UPI Scan QR Code", icon: Smartphone },
                      { id: "cod", label: "Cash on delivery", icon: Banknote }
                    ].map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                          className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer select-none font-bold ${
                            paymentMethod === m.id
                              ? "bg-white border-brand-pink text-brand-pink shadow-md hover:bg-white"
                              : "bg-white/40 border-orange-100 text-slate-600 hover:bg-white"
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${paymentMethod === m.id ? "text-brand-pink" : ""}`} />
                          <span className="text-[10px] uppercase tracking-wider font-sans font-black">{m.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* UPI INPUT WINDOW */}
                  {paymentMethod === "upi" && (() => {
                    const merchantUpiId = "9987937411@paytm";
                    const merchantPhone = "9987937411";
                    const merchantName = "Square Root Gelateria";
                    const upiPayload = `upi://pay?pa=${merchantUpiId}&pn=${encodeURIComponent(merchantName)}&am=${finalTotal.toFixed(2)}&cu=INR&tn=Gelato Order Bill`;
                    const qrGeneratorUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiPayload)}&color=2D3748&margin=10`;
                    
                    return (
                      <div className="p-6 bg-white border border-orange-100 rounded-[32px] relative space-y-6 animate-scaleIn font-sans shadow-sm text-center">
                        {/* Header Badge */}
                        <div className="text-center">
                          <span className="inline-block px-4 py-1.5 bg-[#FFF2EB] text-[#BF532C] text-[10px] font-black uppercase tracking-widest rounded-full">
                            GOOGLE PAY (GPAY) LINK
                          </span>
                        </div>

                        {/* Heading */}
                        <h4 className="text-lg font-serif font-black text-slate-800 tracking-tight leading-snug">
                          Direct-to-Merchant Payment Details
                        </h4>

                        {/* Centered QR code container card with soft orange glowing shadow */}
                        <div className="relative bg-white rounded-[32px] p-5 w-52 h-52 mx-auto flex items-center justify-center border border-orange-100/50 shadow-[0_12px_40px_rgba(251,146,60,0.18)] ring-1 ring-orange-50/50">
                          <img
                            src={qrGeneratorUrl}
                            alt="Scan to Pay"
                            className="w-44 h-44 object-contain"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Details Table Card */}
                        <div className="bg-[#FFFDFB]/60 border border-orange-100/70 rounded-2xl p-4 space-y-3 max-w-sm mx-auto text-left text-xs font-bold font-sans">
                          <div className="flex justify-between items-center py-1 border-b border-orange-50">
                            <span className="text-slate-500 font-extrabold text-[11px]">Merchant Business Name</span>
                            <span className="text-slate-950 font-black text-[11px] text-right">{merchantName}</span>
                          </div>
                          
                          <div className="flex justify-between items-center py-1 border-b border-orange-50">
                            <span className="text-slate-500 font-extrabold text-[11px]">Registered GPay Number</span>
                            <span className="text-slate-950 font-mono font-black text-[11px] text-right">{merchantPhone}</span>
                          </div>

                          <div className="flex justify-between items-center py-1">
                            <span className="text-slate-500 font-extrabold text-[11px]">Merchant UPI Handle ID</span>
                            <span className="px-2.5 py-1 bg-[#FFF2EB] border border-[#FFE1D1] text-[#BF532C] font-mono text-[11px] font-black rounded-lg">
                              {merchantUpiId}
                            </span>
                          </div>
                        </div>

                        {/* Outstanding Amount and Quick Deep Link */}
                        <div className="space-y-4">
                          <div className="text-center font-sans font-black text-[10px] uppercase tracking-widest text-[#3A2218]">
                            TOTAL OUTSTANDING AMOUNT: <span className="text-[#C2410C] font-mono text-base font-black ml-1">₹{finalTotal.toFixed(0)}</span>
                          </div>

                          {/* App Launch Button */}
                          <div className="flex justify-center">
                            <a 
                              href={upiPayload}
                              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 bg-[#4285F4] hover:bg-[#357AE8] text-white rounded-full text-[10px] font-black uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
                            >
                              <Smartphone className="w-3.5 h-3.5" /> Pay with Google Pay
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* COD HINT */}
                  {paymentMethod === "cod" && (
                    <div className="bg-white border border-orange-100 rounded-2xl p-4 text-xs text-slate-600 leading-relaxed font-bold animate-scaleIn">
                      <strong className="text-slate-800 font-black">Cash / Card on Delivery:</strong> Please ensure someone is present at the shipping coordinates to complete the cash exchange. Swipe-on-delivery terminals can be requested directly from our courier.
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setStep("cart")}
                    className="w-full py-3.5 border border-orange-100 bg-white text-slate-700 text-xs font-black rounded-2xl hover:bg-orange-50 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" /> Go Back to Bowl
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-brand-pink hover:bg-brand-pink/90 text-white text-xs font-black tracking-wide rounded-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer select-none btn-bounce"
                    id="checkout-finalize-order-btn"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing Your Order...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        {paymentMethod === "upi" ? (
                          `I have Paid • Place Order (₹${finalTotal.toFixed(0)})`
                        ) : (
                          `Place Order • cash on delivery (₹${finalTotal.toFixed(0)})`
                        )}
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Column Checkout Pricing details receipt */}
          <div className="lg:col-span-4 bg-warm-cream border border-orange-100 rounded-3xl p-6 shadow-sm sticky top-28 space-y-6">
            <h3 className="font-sans text-md font-black text-slate-800 border-b border-orange-100 pb-3">Order Price Invoice</h3>
            


            {/* List of items read only list */}
            <div className="space-y-3.5">
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-wider border-b border-orange-100 pb-1.5">Line Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              <div className="space-y-2 max-h-36 overflow-y-auto divide-y divide-orange-100 pr-1">
                {cart.map((item, index) => (
                  <div key={item.cartId} className={`flex justify-between items-baseline text-xs ${index > 0 ? "pt-2" : ""}`}>
                    <div>
                      <span className="font-black text-slate-800">{item.menuItem.name}</span>
                      <span className="text-[10px] text-slate-500 block font-bold">
                        {item.quantity} scoop{item.quantity > 1 ? "s" : ""} in {item.serving.size} {item.serving.type}
                      </span>
                    </div>
                    <span className="font-mono text-slate-700 font-bold">₹{(item.pricePerItem * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Calculations rows */}
            <div className="space-y-2 text-xs border-t border-orange-100 pt-4">
              <div className="flex justify-between text-slate-500 font-bold">
                <span>Subtotal:</span>
                <span className="font-mono">₹{subtotal.toFixed(2)}</span>
              </div>
              
              {activePromo && (
                <div className="flex justify-between text-red-500 font-bold items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 shrink-0" />
                    <span>{activePromo.code} Applied:</span>
                    <button onClick={handleRemovePromo} className="text-[9px] underline hover:text-red-700 font-black">Remove</button>
                  </span>
                  <span className="font-mono">-₹{discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500 font-bold">
                <span>Fulfillment Cost:</span>
                <span className="font-mono">{deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`}</span>
              </div>

              <div className="flex justify-between text-slate-500 font-bold">
                <span>Sales Tax (8%):</span>
                <span className="font-mono">₹{tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-800 border-t border-orange-100 pt-4 text-sm font-black font-sans">
                <span>Estimated Grand Total:</span>
                <span className="font-mono text-brand-pink text-md font-sans">₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Info and guarantee badge block */}
            <div className="pt-4 border-t border-orange-100">
              <div className="flex gap-2 items-center text-[10px] text-slate-600 font-bold">
                <ShieldCheck className="w-4 h-4 text-brand-pink shrink-0" />
                <span className="leading-tight font-black uppercase tracking-wider font-mono">Authenticity & Cold-Chain delivery Guaranteed</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
