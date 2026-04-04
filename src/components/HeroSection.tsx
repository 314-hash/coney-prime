import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Volume2, VolumeX } from "lucide-react";
import {
  getBackgroundAudio,
  initBackgroundMusic,
  pauseBackgroundMusic,
  resumeBackgroundMusic,
} from "@/hooks/useBackgroundMusic";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showContent, setShowContent] = useState(false);
  const [videoSupported, setVideoSupported] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const fadeInContent = useCallback(() => {
    setShowContent(true);
  }, []);

  const fadeOutContent = useCallback(() => {
    setShowContent(false);
  }, []);

  // Start music on first user interaction
  const handleUserInteraction = useCallback(() => {
    if (userInteracted) return;
    setUserInteracted(true);
    initBackgroundMusic();
    setMusicPlaying(true);
  }, [userInteracted]);

  // Toggle music
  const toggleMusic = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = getBackgroundAudio();
    if (audio.paused) {
      audio.play().catch(() => {});
      setMusicPlaying(true);
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      // Video ended → resume music, show content
      resumeBackgroundMusic();
      if (userInteracted) setMusicPlaying(true);
      fadeInContent();
      fadeTimeoutRef.current = setTimeout(() => {
        fadeOutContent();
        setTimeout(() => {
          // Pause music when video restarts
          pauseBackgroundMusic();
          if (userInteracted) setMusicPlaying(false);
          video.play().catch(() => {});
        }, 1000);
      }, 3000);
    };

    const handlePlay = () => {
      // Pause music while video plays
      pauseBackgroundMusic();
      if (userInteracted) setMusicPlaying(false);
    };

    const handleError = () => {
      setVideoSupported(false);
      setShowContent(true);
    };

    video.addEventListener("ended", handleEnded);
    video.addEventListener("play", handlePlay);
    video.addEventListener("error", handleError);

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
  }, [fadeInContent, fadeOutContent, userInteracted]);

  return (
    <section
      className="relative min-h-screen flex items-end justify-center overflow-hidden bg-background"
      onClick={handleUserInteraction}
    >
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

      {/* Music toggle button */}
      {userInteracted && (
        <button
          onClick={toggleMusic}
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-background/60 backdrop-blur-sm border border-accent/20 text-foreground hover:bg-background/80 transition-all duration-300"
          aria-label={musicPlaying ? "Mute music" : "Unmute music"}
        >
          {musicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      )}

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
