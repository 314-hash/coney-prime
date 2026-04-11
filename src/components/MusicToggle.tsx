import { useState, useEffect, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { initBackgroundMusic, toggleMute, getBackgroundAudio } from "@/hooks/useBackgroundMusic";

const MusicToggle = () => {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  // Sync state with actual audio
  useEffect(() => {
    const audio = getBackgroundAudio();
    const update = () => setPlaying(!audio.paused);
    audio.addEventListener("play", update);
    audio.addEventListener("pause", update);
    return () => {
      audio.removeEventListener("play", update);
      audio.removeEventListener("pause", update);
    };
  }, []);

  // Start music on first click anywhere
  useEffect(() => {
    if (started) return;
    const handler = () => {
      initBackgroundMusic();
      setStarted(true);
      setPlaying(true);
    };
    document.addEventListener("click", handler, { once: true });
    return () => document.removeEventListener("click", handler);
  }, [started]);

  const handleToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (!started) {
      initBackgroundMusic();
      setStarted(true);
      setPlaying(true);
      return;
    }
    const isPlaying = toggleMute();
    setPlaying(isPlaying);
  }, [started]);

  return (
    <button
      onClick={handleToggle}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-background/80 backdrop-blur-sm border border-border text-muted-foreground hover:text-foreground hover:bg-background/90 transition-all duration-300 shadow-md hover:shadow-lg"
      aria-label={playing ? "Mute music" : "Unmute music"}
    >
      {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
};

export default MusicToggle;
