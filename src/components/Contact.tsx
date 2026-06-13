import React, { useState } from "react";
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, Award, CalendarRange
} from "lucide-react";
import { OFFICE_HOURS } from "../data/flavors";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Catering",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        // Clear form after submission
        setFormData({ name: "", email: "", subject: "Catering", message: "" });
      }, 500);
    }
  };

  return (
    <section id="contact-section" className="py-16 md:py-24 bg-white border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title elements */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-brand-pink font-mono text-xs uppercase tracking-widest font-black">
            Get in touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 mt-2">
            Visit Our Parlor & Sfoglina
          </h2>
          <p className="text-slate-600 md:text-sm mt-4 font-bold leading-relaxed">
            Have questions about allergens, want to book our vintage gelato cart for an event, or simply want to say ciao? We would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Information Details */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Hours card */}
            <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-slate-800 border-b border-orange-100 pb-3">
                <Clock className="w-5 h-5 text-brand-pink" />
                <h3 className="font-sans text-base font-black">Opening Hours</h3>
              </div>

              <div className="divide-y divide-orange-100">
                {OFFICE_HOURS.map((row, idx) => (
                  <div key={idx} className="pay-2.5 py-3 flex justify-between text-xs font-bold">
                    <span className="font-black text-slate-800">{row.day}</span>
                    <span className="font-mono text-slate-600 font-bold">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Contacts card */}
            <div className="bg-warm-cream border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-2.5 text-slate-800 border-b border-orange-100 pb-3">
                <MapPin className="w-5 h-5 text-brand-pink" />
                <h3 className="font-sans text-base font-black">Location & Contact</h3>
              </div>

              <div className="space-y-4 text-xs font-bold">
                {/* Physical address */}
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-white border border-orange-100 rounded-lg shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-brand-pink" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 uppercase tracking-wider text-[10px] mb-0.5 font-sans">Our Flagship Store</h4>
                    <p className="text-slate-600 leading-relaxed font-bold">Shop No 6, Ground Floor, Ashar Metro Towers, Pokharan Road No. 1, Samata Nagar, Thane West, Thane, Maharashtra 400606</p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-white border border-orange-100 rounded-lg shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-brand-pink" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 uppercase tracking-wider text-[10px] mb-0.5 font-sans">Call Us Directly</h4>
                    <p className="text-slate-600 font-mono font-black">09987937411</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
