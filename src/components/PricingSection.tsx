import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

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
      "Email support",
      "Delivery within 5 business days",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$299",
    period: "/month",
    description: "For growing businesses ready to scale their video marketing.",
    features: [
      "5 AI Video Ads (up to 50 seconds)",
      "Advanced brand customization",
      "All social media platforms",
      "Priority support",
      "Delivery within 3 business days",
      "Revisions included",
    ],
    popular: true,
  },
  {
    name: "Pro",
    price: "$3,600",
    period: "/year",
    description: "Best value for businesses committed to consistent growth.",
    features: [
      "Monthly: 5 videos (50 sec) + 4 videos (8 sec)",
      "Full brand integration",
      "All platforms supported",
      "Dedicated account manager",
      "48-hour delivery",
      "Unlimited revisions",
      "Logo design included",
    ],
    popular: false,
    savings: "Save $1,188/year vs monthly",
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Pricing</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Invest in Your <span className="gold-text">Growth</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Choose the plan that fits your business needs. All plans include premium AI video production.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all duration-500 hover:gold-glow ${
                plan.popular
                  ? "border-primary bg-card gold-glow"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-xs font-semibold text-primary-foreground flex items-center gap-1">
                  <Star size={12} /> Most Popular
                </div>
              )}

              {plan.savings && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-xs font-semibold text-primary-foreground">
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
                className={`block text-center py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 ${
                  plan.popular
                    ? "gold-gradient text-primary-foreground"
                    : "border border-primary/30 text-foreground hover:border-primary/60"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
