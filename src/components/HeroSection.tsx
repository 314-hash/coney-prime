import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showContent, setShowContent] = useState(false);
  const [videoSupported, setVideoSupported] = useState(true);
  const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const fadeInContent = useCallback(() => {
    setShowContent(true);
  }, []);

  const fadeOutContent = useCallback(() => {
    setShowContent(false);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      fadeInContent();
      // Fade out before restart after 3 seconds of showing
      fadeTimeoutRef.current = setTimeout(() => {
        fadeOutContent();
        setTimeout(() => {
          video.play().catch(() => {});
        }, 1000);
      }, 3000);
    };

    const handlePlay = () => {
      // On subsequent plays, content is already hidden
    };

    const handleError = () => {
      setVideoSupported(false);
      setShowContent(true);
    };

    video.addEventListener("ended", handleEnded);
    video.addEventListener("play", handlePlay);
    video.addEventListener("error", handleError);

    // Try autoplay
    video.play().catch(() => {
      setVideoSupported(false);
      setShowContent(true);
    });

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("error", handleError);
      if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    };
  }, [fadeInContent, fadeOutContent]);

  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden bg-background">
      {/* Video Background */}
      {videoSupported ? (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
      )}

      {/* Bottom gradient overlay for text readability */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-1000"
        style={{ opacity: showContent ? 1 : 0 }}
      />

      {/* Hero Content - pinned to bottom */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-12 sm:pb-16 transition-all duration-1000 ease-out"
        style={{
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(30px)",
        }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 mb-6">
          <Play size={14} className="text-accent fill-accent" />
          <span className="text-sm text-muted-foreground">AI-Powered Video Marketing</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-4">
          Scale Your Business with{" "}
          <span className="gold-text">AI Video Ads</span>{" "}
          That Convert
        </h1>

        <p className="text-base max-w-2xl mx-auto mb-8 sm:text-xl font-bold text-foreground">
          We create high-performing powerful AI video ads with humor that grab attention, engage audiences, and deliver maximum ROI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/pricing"
            className="gold-gradient text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold transition-transform duration-200 hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <Link
            to="/contact"
            className="bg-[hsl(340_20%_92%)] border border-[hsl(340_30%_80%/0.4)] text-foreground px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 hover:bg-[hsl(340_22%_88%)] hover:border-[hsl(340_30%_70%/0.5)] inline-flex items-center justify-center"
          >
            Book a Free Consultation
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {[
            { value: "500+", label: "Videos Created" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "3x", label: "Average ROI" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-display font-bold gold-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
