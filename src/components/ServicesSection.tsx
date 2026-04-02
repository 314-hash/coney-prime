import { Video, Palette, Share2 } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "AI Video Ads",
    description: "Professional AI-generated video ads from 8 to 60+ seconds, optimized for social media platforms to maximize engagement and conversions.",
  },
  {
    icon: Palette,
    title: "Logo Design",
    description: "Premium logo design that captures your brand identity and positions your business as a market leader in your industry.",
  },
  {
    icon: Share2,
    title: "Social Media Content",
    description: "Scroll-stopping social media content creation designed to grow your audience, boost engagement, and drive sales.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Our Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Everything You Need to{" "}
            <span className="gold-text">Dominate</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From AI video ads to full brand identity, we provide the tools your business needs to scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl border border-border bg-card hover:gold-border hover:gold-glow transition-all duration-500"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
