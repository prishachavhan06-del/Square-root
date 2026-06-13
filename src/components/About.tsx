import { Star, ShieldCheck, Heart, Quote, Milk, Sparkles, Coffee } from "lucide-react";
// @ts-ignore
import aboutImg from "../assets/images/gelato_about_hd_1781250755977.jpg";
import { REVIEWS } from "../data/flavors";

export default function About() {
  return (
    <section id="about-section" className="py-16 md:py-24 bg-white border-b border-orange-100 relative">
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-brand-pink/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Shop Image Panel */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-orange-100 aspect-4/3 sm:aspect-16/10 lg:aspect-square">
              <img
                src={aboutImg}
                alt="Charming design facade of √Square Root parlor with pastel awnings and outdoor rustic chairs"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>
            
            {/* Overlay badge with metrics detail */}
            <div className="absolute -top-6 -right-4 md:right-4 bg-warm-cream border-2 border-orange-100 rounded-3xl p-5 shadow-lg max-w-[200px] animate-pulse">
              <span className="block text-2xl font-display font-extrabold text-brand-pink">100%</span>
              <span className="block text-xs font-bold text-slate-850 mt-0.5 leading-tight">All-Natural Sourced Ingredients</span>
              <span className="block text-[10px] text-orange-500 font-mono mt-1 leading-none uppercase font-bold">NO PRESERVATIVES</span>
            </div>
          </div>

          {/* Core Story Narrative Block */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-2">
              <span className="text-brand-pink font-sans text-xs uppercase tracking-widest font-extrabold block bg-brand-pink/10 px-3 py-1 rounded-full w-fit">
                Our Story & Philosophy
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-3xl font-black text-slate-800 leading-tight">
                Chasing the Perfect Scoop Since 2012
              </h2>
            </div>

            <div className="space-y-4 text-slate-650 text-sm font-bold leading-relaxed">
              <p>
                Founded by Master Gelatiere Francesco Moretti, <strong className="text-brand-pink font-semibold">√Square Root Gelateria</strong> was born out of a simple, beautiful obsession: to recreate the dense, velvety texture and pure authentic flavor profiles of historic Florence.
              </p>
              <p>
                Unlike standard commercial ice creams, our authentic Italian gelato has significantly <strong className="text-[#FF9E7D] font-semibold">less air (overrun)</strong> and is served at a slightly warmer, velvety temperature. This ensures your tastebuds experience an immediate explosion of pure flavor, un-numbed by excess ice crystals.
              </p>
              <p>
                We work directly with certified bio-dynamic local growers to purchase our key ingredients. From the volcanic soils of Mount Etna to organic strawberry farms and grass-fed dairy cooperatives, we protect the pedigree of every single scoop we serve.
              </p>
            </div>

            {/* Micro Feature Layout Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-4 bg-warm-cream p-4 rounded-2xl border border-orange-100">
                <div className="p-2.5 bg-brand-pink text-white rounded-xl shrink-0 shadow-md shadow-brand-pink/15">
                  <Milk className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">A2 Grass-Fed Dairy</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-bold">Directly sourced organic, non-homogenized pure dairy.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-warm-cream p-4 rounded-2xl border border-orange-100">
                <div className="p-2.5 bg-orange-400 text-white rounded-xl shrink-0 shadow-md shadow-orange-400/15">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">Florentine Method</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-bold">Slow, low-shearing churning for unmatched silky thickness.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic Reviews Section */}
        <div className="mt-20 pt-16 border-t border-orange-100">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[#FF9E7D] font-mono text-[10px] uppercase tracking-widest font-black bg-orange-50 px-3 py-1 rounded-full">Feedback</span>
            <h3 className="font-sans text-2xl font-black text-slate-800 mt-3">Loved by Connoisseurs</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-warm-cream p-6 rounded-3xl border border-orange-100 shadow-sm flex flex-col justify-between card-hover"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating ? "text-orange-400 fill-orange-400" : "text-orange-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-xs font-bold italic text-slate-700 leading-relaxed font-sans">
                    "{review.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-orange-100 flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-slate-800 leading-none">{review.author}</span>
                    <span className="block text-[9px] text-[#FF9E7D] font-mono mt-1 leading-none uppercase font-bold">{review.date}</span>
                  </div>
                  
                  {review.verified && (
                    <div className="flex items-center gap-1 text-[9px] text-emerald-600 font-mono font-bold uppercase bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
