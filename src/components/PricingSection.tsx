import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const freeTier = {
  name: "Free Sample",
  price: "FREE",
  period: "",
  description: "Try us out with a free AI video ad — no commitment needed.",
  features: [
    "1 AI Video Ad",
    "CONEY PRIME logo watermark in video",
    "Social media optimized format",
  ],
};

const plans = [
  {
    name: "Starter",
    price: "$99",
    period: "/month",
    description: "Perfect for small businesses getting started with AI video ads.",
    features: [
      "5 AI Video Ads (8 seconds each)",
      "Social media optimized formats",
      "Basic brand customization",
      "Delivery within 5 business days",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$1,999",
    period: "/month",
    description: "For growing businesses ready to scale their video marketing.",
    features: [
      "5 AI Video Ads (up to 50 seconds)",
      "Advanced brand customization",
      "All social media platforms",
      "Delivery within 5 business days",
      "Revisions included",
    ],
    popular: true,
  },
  {
    name: "Pro",
    price: "$21,000",
    period: "/year",
    description: "Best value for businesses committed to consistent growth.",
    features: [
      "Monthly: From 30secs 5 videos  + 4 videos (8 sec)",
      "AI Clone/Spokesmodel",
      "All platforms supported",
      "Delivery within 5 business days",
      "Revisions included",
    ],
    popular: false,
    savings: "Save 2,988 vs monthly billing",
  },
];

const PricingSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);

  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Pricing</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Invest in Your <span className="animated-gold-text">Growth</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Choose the plan that fits your business needs. All plans include premium AI video production.
          </p>
        </div>

        {/* Free Sample Tier */}
        <div className="max-w-md mx-auto mb-12">
          <div className="rounded-2xl p-8 border border-primary/30 bg-card text-center card-hover glow-border">
            <h3 className="text-xl font-display font-bold">{freeTier.name}</h3>
            <p className="text-muted-foreground text-sm mt-2">{freeTier.description}</p>
            <div className="mt-6 mb-8">
              <span className="text-4xl font-display font-bold animated-gold-text">{freeTier.price}</span>
            </div>
            <ul className="space-y-3 mb-8 text-left">
              {freeTier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <Check size={16} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="block text-center py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border border-primary/30 text-foreground hover:border-primary/60 hover:shadow-lg btn-press"
            >
              Get Your Free Sample
            </Link>
          </div>
        </div>

        <div ref={gridRef} className={`grid md:grid-cols-3 gap-8 stagger-children ${gridVisible ? "visible" : ""}`}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all duration-500 card-hover ${
                plan.popular
                  ? "border-primary bg-card gold-glow"
                  : "border-border bg-card hover:gold-glow"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-xs font-semibold text-primary-foreground flex items-center gap-1 shadow-lg">
                  <Star size={12} className="animate-[subtle-rotate_3s_ease-in-out_infinite]" /> Most Popular
                </div>
              )}

              {plan.savings && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-xs font-semibold text-primary-foreground shadow-lg">
                  {plan.savings}
                </div>
              )}

              <h3 className="text-xl font-display font-bold">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>

              <div className="mt-6 mb-8">
                <span className="text-4xl font-display font-bold gold-text">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`block text-center py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg btn-press ${
                  plan.popular
                    ? "gold-gradient text-primary-foreground hover:shadow-accent/20"
                    : "border border-primary/30 text-foreground hover:border-primary/60"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* Corporate Tier */}
        <div className="mt-12 rounded-2xl p-8 border border-border bg-card text-center max-w-2xl mx-auto card-hover">
          <h3 className="text-2xl font-display font-bold">Corporate / Enterprise / We create any volume video ads according to your needs.</h3>
          <p className="text-muted-foreground text-sm mt-2">
            Custom video ads for large organizations with dedicated support.
          </p>
          <div className="mt-6 mb-8">
            <span className="text-3xl font-display font-bold animated-gold-text">Contact for Pricing</span>
          </div>
          <Link
            to="/contact"
            className="inline-block gold-gradient text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/20 btn-press"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
