import { MessageSquare, Wand2, TrendingUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Contact Us",
    description: "Reach out and tell us about your business goals and marketing needs.",
  },
  {
    icon: Wand2,
    step: "02",
    title: "We Create AI Video Ads",
    description: "Our team crafts high-converting AI video ads tailored to your brand.",
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Grow & Generate Revenue",
    description: "Deploy your videos and watch your business scale with measurable results.",
  },
];

const HowItWorks = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.1);

  return (
    <section className="section-padding bg-card/50 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">How It Works</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Simple. Fast. <span className="animated-gold-text">Effective.</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
            We create high-converting AI video ads for your business every month. You post them on your social media or use them for ads to attract more clients. It's the fastest way to grow without spending hours creating content.
          </p>
        </div>

        <div ref={gridRef} className={`grid md:grid-cols-3 gap-8 relative stagger-children ${gridVisible ? "visible" : ""}`}>
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          {steps.map((step) => (
            <div key={step.step} className="text-center relative group">
              <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6 relative transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-accent/20 icon-float">
                <step.icon size={32} className="text-primary-foreground" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-xs font-bold text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-accent">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-display font-bold mb-3 transition-colors duration-300 group-hover:text-accent">{step.title}</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
