import { useRef, useState, useCallback } from "react";
import { Play, Pause } from "lucide-react";
import { pauseForVideo, resumeAfterVideo } from "@/hooks/useBackgroundMusic";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const portfolioItems = [
  { title: "E-Commerce Brand Launch", category: "AI Video Ad", duration: "30s", video: "/videos/ecommerce-brand.mp4" },
  { title: "Restaurant Promo", category: "Social Media", duration: "15s", video: "/videos/restaurant-promo.mp4" },
  { title: "Bank Promo", category: "AI Video Ad", duration: "45s", video: "/videos/bank-promo.mp4" },
  { title: "Real Estate Showcase", category: "AI Video Ad", duration: "60s", video: "/videos/real-estate.mp4" },
  { title: "Fitness Brand Story", category: "Social Media", duration: "8s", video: "/videos/fitness-brand.mp4" },
  { title: "Car Dealer", category: "AI Video Ad", duration: "30s", video: "/videos/car-dealer.mp4" },
  { title: "AI Clone/Spokesmodel", category: "AI Video Ad", duration: "30s", video: "/videos/ai-clone.mp4" },
  { title: "Healthcare / Clinic Promo", category: "AI Video Ad", duration: "30s", video: "" },
];

const PortfolioCard = ({ item }: { item: typeof portfolioItems[0] }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || !item.video) return;
    if (playing) {
      video.pause();
      resumeAfterVideo();
      setPlaying(false);
    } else {
      document.querySelectorAll("video").forEach((v) => { if (v !== video) v.pause(); });
      pauseForVideo();
      video.play().catch(() => {});
      setPlaying(true);
    }
  }, [playing, item.video]);

  const handleEnded = useCallback(() => {
    setPlaying(false);
    resumeAfterVideo();
  }, []);

  return (
    <div
      className="group relative rounded-xl overflow-hidden border border-border bg-secondary cursor-pointer hover:gold-border card-hover transition-all duration-500 max-w-[220px] mx-auto w-full"
      style={{ aspectRatio: "9/16" }}
      onClick={handlePlay}
    >
      {item.video && (
        <video ref={videoRef} src={item.video} className="absolute inset-0 w-full h-full object-cover" playsInline onEnded={handleEnded} />
      )}
      {!playing && <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />}
      {!playing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
          <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <Play size={24} className="text-primary-foreground ml-1" />
          </div>
          <h3 className="font-display font-bold text-lg text-white text-center drop-shadow-lg">{item.title}</h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs font-semibold gold-text drop-shadow-md">{item.category}</span>
            <span className="text-xs text-white/80 font-medium drop-shadow-md">• {item.duration}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const PortfolioSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);

  return (
    <section id="portfolio" className="section-padding bg-card/50 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Our <span className="gold-text">Work</span> Speaks
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            We help businesses transform their marketing with AI video ads.
          </p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 stagger-children ${gridVisible ? "visible" : ""}`}>
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
