import { useRef, useState, useCallback } from "react";
import { Play, Pause, X } from "lucide-react";
import { pauseForVideo, resumeAfterVideo } from "@/hooks/useBackgroundMusic";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const portfolioItems = [
  { title: "E-Commerce Brand Launch", category: "AI Video Ad", video: "/videos/ecommerce-brand.mp4" },
  { title: "Restaurant Promo", category: "Social Media", video: "/videos/restaurant-promo.mp4" },
  { title: "Bank Promo", category: "AI Video Ad", video: "/videos/bank-promo.mp4" },
  { title: "Real Estate Showcase", category: "AI Video Ad", video: "/videos/real-estate.mp4" },
  { title: "Fitness Brand Story", category: "Social Media", video: "/videos/fitness-brand.mp4" },
  { title: "Car Dealer", category: "AI Video Ad", video: "/videos/car-dealer.mp4" },
  { title: "AI Clone/Spokesmodel", category: "AI Video Ad", video: "/videos/ai-clone.mp4" },
  { title: "Healthcare / Clinic Promo", category: "AI Video Ad", video: "/videos/healthcare-clinic.mp4" },
];

const PortfolioCard = ({ item, onOpen }: { item: typeof portfolioItems[0]; onOpen: () => void }) => {
  return (
    <div
      className="group relative rounded-xl overflow-hidden border border-border bg-secondary cursor-pointer hover:gold-border card-hover transition-all duration-500 max-w-[220px] mx-auto w-full"
      style={{ aspectRatio: "9/16" }}
      onClick={onOpen}
    >
      {item.video && (
        <video src={item.video} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" playsInline muted />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80 transition-opacity duration-500 group-hover:from-black/10 group-hover:via-black/30 group-hover:to-black/70" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
        <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mb-3 transition-all duration-500 group-hover:scale-125 group-hover:shadow-xl group-hover:shadow-accent/30 shadow-lg">
          <Play size={24} className="text-primary-foreground ml-1" />
        </div>
        <h3 className="font-display font-bold text-lg text-white text-center drop-shadow-lg">{item.title}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs font-semibold gold-text drop-shadow-md">{item.category}</span>
        </div>
      </div>
    </div>
  );
};

const ReelsModal = ({ item, open, onClose }: { item: typeof portfolioItems[0] | null; open: boolean; onClose: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      resumeAfterVideo();
      setPlaying(false);
    } else {
      pauseForVideo();
      video.play().catch(() => {});
      setPlaying(true);
    }
  }, [playing]);

  const handleEnded = useCallback(() => {
    setPlaying(false);
    resumeAfterVideo();
  }, []);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      videoRef.current?.pause();
      resumeAfterVideo();
      setPlaying(false);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-none w-auto [&>button]:hidden">
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="relative rounded-2xl overflow-hidden bg-black shadow-2xl" style={{ width: "min(360px, 90vw)", aspectRatio: "9/16" }}>
            {item?.video && (
              <video
                ref={videoRef}
                src={item.video}
                className="absolute inset-0 w-full h-full object-cover"
                playsInline
                onEnded={handleEnded}
                onClick={togglePlay}
                autoPlay
                onPlay={() => { pauseForVideo(); setPlaying(true); }}
              />
            )}
            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer transition-opacity duration-300" onClick={togglePlay}>
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110">
                  <Play size={28} className="text-primary-foreground ml-1" />
                </div>
              </div>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); handleOpenChange(false); }}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-all duration-300 hover:scale-110"
            >
              <X size={18} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
              <h3 className="font-display font-bold text-lg text-white">{item?.title}</h3>
              <span className="text-sm gold-text font-semibold">{item?.category}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const PortfolioSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  return (
    <section id="portfolio" className="section-padding bg-card/50 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-4">
            Our <span className="animated-gold-text">Work</span> Speaks
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            We help businesses transform their marketing with AI video ads.
          </p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 stagger-children ${gridVisible ? "visible" : ""}`}>
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.title} item={item} onOpen={() => item.video && setSelectedItem(item)} />
          ))}
        </div>
      </div>

      <ReelsModal item={selectedItem} open={!!selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
};

export default PortfolioSection;
