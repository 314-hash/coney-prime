import { Play } from "lucide-react";

const portfolioItems = [
  { title: "E-Commerce Brand Launch", category: "AI Video Ad", duration: "30s" },
  { title: "Restaurant Promo", category: "Social Media", duration: "15s" },
  { title: "Bank Promo", category: "AI Video Ad", duration: "45s" },
  { title: "Real Estate Showcase", category: "AI Video Ad", duration: "60s" },
  { title: "Fitness Brand Story", category: "Social Media", duration: "8s" },
  { title: "Car Dealer", category: "AI Video Ad", duration: "30s" },
  { title: "AI Clone/Spokesmodel", category: "AI Video Ad", duration: "30s" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Our <span className="gold-text">Work</span> Speaks
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            We help businesses transform their marketing with AI video ads.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, i) => (
            <div
              key={item.title}
              className="group relative aspect-video rounded-xl overflow-hidden border border-border bg-secondary cursor-pointer hover:gold-border transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-background/80" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Play size={24} className="text-primary-foreground ml-1" />
                </div>
                <h3 className="font-display font-bold text-lg">{item.title}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-primary font-medium">{item.category}</span>
                  <span className="text-xs text-muted-foreground">• {item.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
