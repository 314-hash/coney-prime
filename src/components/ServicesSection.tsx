import { Video, Share2, Music } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import aiVideoAdsImg from "@/assets/ai-video-ads.png";
import socialMediaImg from "@/assets/social-media-content.png";
import musicJinglesImg from "@/assets/music-jingles.png";

const services = [
  {
    icon: Video,
    title: "AI Video Ads",
    description: "Professional AI-generated video ads from 8 to 60+ seconds, optimized for social media platforms to maximize engagement and conversions.",
    image: aiVideoAdsImg,
  },
  {
    icon: Share2,
    title: "Social Media Content",
    description: "Scroll-stopping social media content creation designed to grow your audience, boost engagement, and drive sales.",
    image: socialMediaImg,
  },
  {
    icon: Music,
    title: "Music Jingles",
    description: "Custom AI-generated music jingles for your brand or product that stick in your audience's mind and elevate your marketing campaigns.",
    image: musicJinglesImg,
  },
];

const ServicesSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.1);

  return (
    <section id="services" className="section-padding relative z-10">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Our Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Everything You Need to{" "}
            <span className="animated-gold-text">Dominate</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From AI video ads to full brand identity, we help your business to scale.
          </p>
        </div>

        <div ref={gridRef} className={`grid md:grid-cols-3 gap-8 stagger-children ${gridVisible ? "visible" : ""}`}>
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl border border-border bg-card hover:gold-border hover:gold-glow card-hover transition-all duration-500 flex flex-col overflow-hidden"
            >
              {"image" in service && service.image ? (
                <div className="overflow-hidden rounded-xl mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-accent/20">
                  <service.icon size={24} className="text-primary-foreground" />
                </div>
              )}
              <h3 className="text-xl font-display font-bold mb-3 transition-colors duration-300 group-hover:text-accent">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
