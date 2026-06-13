import { IceCream, Heart, Github, Award, HeartHandshake } from "lucide-react";
import BrandLogo from "./BrandLogo";

interface FooterProps {
  onNavigate: (section: "home" | "menu" | "about" | "contact" | "checkout" | "staff") => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="app-footer" className="bg-brand-espresso text-slate-200 py-16 border-t border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-12">
          
          {/* Logo Column details */}
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <div 
              onClick={() => onNavigate("home")}
              className="flex items-center justify-center md:justify-start cursor-pointer group"
            >
              <BrandLogo variant="dark" />
            </div>
            
            <p className="text-xs text-slate-300 max-w-sm font-bold leading-relaxed">
              Serving the finest real Florentine gelato and dairy-free fruit sorbets. Slow-churned fresh every single morning using certified organic grass-fed dairy and premium DOP ingredients.
            </p>

            <div className="flex items-center gap-4 justify-center md:justify-start pt-2">
              <div className="flex items-center gap-1.5 text-[10px] text-brand-pink font-mono uppercase bg-white/5 border border-white/5 px-2.5 py-1 rounded-full font-black">
                <Award className="w-3 h-3" />
                <span>100% Certified DOP Nuts</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-rose-300 font-mono uppercase bg-white/5 border border-white/5 px-2.5 py-1 rounded-full font-black">
                <HeartHandshake className="w-3 h-3" />
                <span>Handcrafted Daily</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 text-center md:text-left space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-brand-pink font-mono">Taste Experience</h4>
            <ul className="space-y-2 text-xs font-bold text-slate-300">
              <li>
                <span onClick={() => onNavigate("home")} className="hover:text-brand-pink transition-colors cursor-pointer block py-1">
                  Sweet Home
                </span>
              </li>
              <li>
                <span onClick={() => onNavigate("menu")} className="hover:text-brand-pink transition-colors cursor-pointer block py-1">
                  Creamy Menu
                </span>
              </li>
              <li>
                <span onClick={() => onNavigate("about")} className="hover:text-brand-pink transition-colors cursor-pointer block py-1">
                  Our Story
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Details & Staff Access links */}
          <div className="md:col-span-4 text-center md:text-left space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#B5A591] font-mono">Resources</h4>
            <ul className="space-y-2 text-xs font-bold text-slate-300">
              <li>
                <span onClick={() => onNavigate("contact")} className="hover:text-brand-pink transition-colors cursor-pointer block py-1">
                  Find Our Parlor
                </span>
              </li>
              <li className="text-[10px] text-slate-400 pt-1.5 font-bold">
                Flagship: Shop No 6, Ground Floor, Ashar Metro Towers, Pokharan Road No. 1, Samata Nagar, Thane West, Thane, Maharashtra 400606
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar copyright information */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-slate-500">
          <p>© 2026 √Square Root Gelateria. All rights reserved.</p>
          <p className="flex items-center gap-1 justify-center font-bold">
            Made with <Heart className="w-3 h-3 text-brand-pink fill-brand-pink animate-pulse" /> from Florentine Recipes
          </p>
        </div>

      </div>
    </footer>
  );
}
