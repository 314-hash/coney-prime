import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <img
        src={heroBg}
        alt="Coney Prime - Performance Ads Powered by AI"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 mb-6 glow-border">
          <Play size={14} className="text-accent fill-accent" />
          <span className="text-sm text-muted-foreground">AI-Powered Video Marketing</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-4">
          Scale Your Business with{" "}
          <span className="animated-gold-text">AI Video Ads</span>{" "}
          That Convert
        </h1>

        <p className="text-base max-w-2xl mx-auto mb-8 sm:text-xl font-bold text-foreground">
          We create high-performing powerful AI video ads with humor that grab attention, engage audiences, and deliver maximum ROI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/pricing"
            className="gold-gradient text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/20 inline-flex items-center justify-center gap-2 btn-press"
          >
            Get Started <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="group relative border-2 border-accent text-primary px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-accent/30 inline-flex items-center justify-center btn-press bg-transparent overflow-hidden"
            style={{
              color: 'hsl(150 40% 22%)',
              WebkitTextStroke: '0.5px hsl(43 74% 49%)',
            }}
          >
            <span className="absolute inset-0 bg-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 group-hover:text-accent-foreground transition-colors duration-500" style={{ WebkitTextStroke: 'unset' }}>
              Book a Free Consultation
            </span>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {[
            { value: "500+", label: "Videos Created" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "3x", label: "Average ROI" },
          ].map((stat, i) => (
            <div key={stat.label} style={{ transitionDelay: `${i * 0.15 + 0.3}s` }} className="transition-all duration-700">
              <div className="text-2xl sm:text-3xl font-display font-bold gold-text counter-animate">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
