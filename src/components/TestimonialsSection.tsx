import { Star, Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  { quote: "CONEY PRIME helped us increase leads with AI video ads quickly. The results exceeded all our expectations.", name: "Sarah Johnson", role: "CEO, TechFlow Inc." },
  { quote: "Our business scaled faster using their video marketing system. The ROI was incredible from month one.", name: "Marcus Chen", role: "Founder, GrowthLab" },
  { quote: "The quality of AI videos they produce is mind-blowing. Our social media engagement tripled in just 30 days.", name: "Emily Rodriguez", role: "Marketing Director, BrightScale" },
  { quote: "We saw a 200% increase in customer inquiries after launching our first AI video campaign with CONEY PRIME.", name: "David Park", role: "Owner, Park Dental Group" },
  { quote: "Their team delivered stunning video ads that perfectly captured our brand voice. Highly recommend!", name: "Lisa Thompson", role: "CMO, StyleHaven" },
  { quote: "CONEY PRIME transformed our social media presence. We went from invisible to industry leaders in 3 months.", name: "James Okafor", role: "Founder, FreshBite Restaurants" },
  { quote: "The speed and quality of their AI-generated ads is unmatched. We now have a constant flow of new clients.", name: "Anna Müller", role: "CEO, Müller Real Estate" },
  { quote: "As a small business, we couldn't afford traditional video production. CONEY PRIME made it accessible and effective.", name: "Carlos Rivera", role: "Owner, Rivera Auto Sales" },
  { quote: "Every video they create converts. Our ad spend ROI improved by 4x since partnering with CONEY PRIME.", name: "Priya Sharma", role: "VP Marketing, CloudSync" },
  { quote: "Professional, creative, and results-driven. CONEY PRIME is the best investment we've made for our marketing.", name: "Michael Wright", role: "Director, Wright Financial" },
];

const TestimonialsSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);

  return (
    <section className="section-padding relative z-10">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Trusted by <span className="animated-gold-text">Leaders</span>
          </h2>
        </div>

        <div ref={gridRef} className={`grid md:grid-cols-3 gap-8 stagger-children ${gridVisible ? "visible" : ""}`}>
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group p-8 rounded-2xl border border-border bg-card hover:gold-border card-hover transition-all duration-500"
            >
              <Quote size={32} className="text-primary/30 mb-4 transition-all duration-500 group-hover:text-accent/60 group-hover:scale-110" />
              <p className="text-muted-foreground leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary transition-transform duration-300" style={{ transitionDelay: `${j * 0.05}s` }} />
                ))}
              </div>
              <div>
                <div className="font-semibold transition-colors duration-300 group-hover:text-accent">{t.name}</div>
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
