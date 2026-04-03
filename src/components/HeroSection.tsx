import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="AI Video Production"
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <Play size={14} className="text-primary fill-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Video Marketing</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Scale Your Business with{" "}
          <span className="gold-text">AI Video Ads</span>{" "}
          That Convert
        </h1>

        <p className="text-lg max-w-2xl mx-auto mb-10 opacity-0 animate-fade-up sm:text-2xl font-bold text-inherit" style={{ animationDelay: "0.3s" }}>
          We create high-performing powerful AI video ads with humor that grab attention, engage audiences, and deliver maximum ROI. We help businesses grow, attract clients, and increase revenue.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <Link
            to="/pricing"
            className="gold-gradient text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold transition-transform duration-200 hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <Link
            to="/contact"
            className="bg-[hsl(340_20%_18%)] border border-[hsl(340_30%_35%/0.4)] text-foreground px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 hover:bg-[hsl(340_22%_22%)] hover:border-[hsl(340_30%_40%/0.5)] inline-flex items-center justify-center"
          >
            Book a Free Consultation
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto opacity-0 animate-fade-up" style={{ animationDelay: "0.5s" }}>
          {[
            { value: "500+", label: "Videos Created" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "3x", label: "Average ROI" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-display font-bold gold-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
