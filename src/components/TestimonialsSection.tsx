import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "CONEY PRIME helped us increase leads with AI video ads quickly. The results exceeded all our expectations.",
    name: "Sarah Johnson",
    role: "CEO, TechFlow Inc.",
  },
  {
    quote: "Our business scaled faster using their video marketing system. The ROI was incredible from month one.",
    name: "Marcus Chen",
    role: "Founder, GrowthLab",
  },
  {
    quote: "The quality of AI videos they produce is mind-blowing. Our social media engagement tripled in just 30 days.",
    name: "Emily Rodriguez",
    role: "Marketing Director, BrightScale",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Trusted by <span className="gold-text">Leaders</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl border border-border bg-card hover:gold-border transition-all duration-500"
            >
              <Quote size={32} className="text-primary/30 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
