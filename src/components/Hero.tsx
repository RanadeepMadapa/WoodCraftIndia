import { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Award } from "lucide-react";

interface HeroProps {
  onCalculateWood: () => void;
  onShopNow: () => void;
}

export default function Hero({ onCalculateWood, onShopNow }: HeroProps) {
  const slides = [
    {
      title: "Royal Indian Woodcraft Estates",
      subtitle: "A-GRADE NATURAL TIMBER SELECTION",
      highlight: "Sagan (Teak) & Shisham (Rosewood)",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1600&auto=format&fit=crop&q=80",
      description: "Harvested responsibly from old-growth Indian forests, matured over 40 winters, cured to perfect 8% moisture equilibrium, and put together by traditional master artisans using zero VOC organic oils."
    },
    {
      title: "Ancient Craft. Modern Masterpieces.",
      subtitle: "ZERO NAILS. PURE INTERLOCKING JOINTS.",
      highlight: "Solid Mortise & Tenon Joinery",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&auto=format&fit=crop&q=80",
      description: "Our carpenters honor centuries-old royal court techniques. Every single bed frame, table joints, and wardrobe panel features authentic solid wood dowels and interlocking joinery that withstand century loadings."
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="luxury-hero" className="relative w-full overflow-hidden bg-timber-dark text-white rounded-b-[40px] shadow-2xl">
      {/* Slide Image with Parallax mask */}
      <div className="absolute inset-0 z-0">
        <img
          src={slides[activeSlide].image}
          alt="Luxury furniture background"
          className="w-full h-full object-cover opacity-35 scale-105 transition-all duration-1000 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-timber-dark via-timber-dark/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-timber-dark to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-32 pb-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Banner Left Information Content */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 bg-timber-brass/20 text-timber-brass px-3.5 py-1.5 rounded-full border border-timber-brass/30 animate-pulse text-xs uppercase font-mono tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            {slides[activeSlide].subtitle}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-timber-cream">
            {slides[activeSlide].title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-timber-brass to-timber-oak">
              {slides[activeSlide].highlight}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
            {slides[activeSlide].description}
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <button
              id="btn-hero-shop"
              onClick={onShopNow}
              className="bg-timber-teak hover:bg-timber-brass text-white hover:text-timber-dark px-7 py-3.5 rounded-xl font-display font-semibold transition-all shadow-lg shadow-timber-teak/25 flex items-center gap-2 group hover:scale-103"
            >
              Browse Showroom Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              id="btn-hero-calc"
              onClick={onCalculateWood}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-7 py-3.5 rounded-xl font-display font-semibold transition-all hover:scale-103 flex items-center gap-2"
            >
              Estimate Raw Wood Fitting Costs
            </button>
          </div>

          {/* Quick Slide Bullet Switchers */}
          <div className="flex gap-2.5 mt-4">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? "w-8 bg-timber-brass" : "w-2.5 bg-white/35 hover:bg-white/50"
                }`}
                aria-label={`Show slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Feature Highlights bento block */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="glassmorphism-dark p-6 rounded-2xl border-white/5 flex gap-4 premium-card-shadow hover:scale-102 transition-all">
            <div className="w-12 h-12 rounded-xl bg-timber-brass/10 border border-timber-brass/35 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-timber-brass" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-timber-cream text-sm">Authentic KYC Registered Sellers</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                Every wood vendor in our bazaar goes through mandatory Government identity and estate registration audits. No fake timber allowed.
              </p>
            </div>
          </div>

          <div className="glassmorphism-dark p-6 rounded-2xl border-white/5 flex gap-4 premium-card-shadow hover:scale-102 transition-all">
            <div className="w-12 h-12 rounded-xl bg-timber-teak/10 border border-timber-teak/35 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6 text-timber-teak" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-timber-cream text-sm">AI Product Recommendations</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                Powered by Gemini 3.5. Let master carpenter Arjan guide you dynamically relative to interior dimensions and wood oil durability limits.
              </p>
            </div>
          </div>

          <div className="glassmorphism-dark p-6 rounded-2xl border-white/5 flex gap-4 premium-card-shadow hover:scale-102 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-400/35 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-timber-cream text-sm">Traditional Saharanpur Heritage</h4>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                Connecting you directly with family artisans carrying the hereditary skills of Rajasthan doors & Kerala temple carvings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
