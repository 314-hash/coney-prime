import { createContext, useContext } from "react";

let audioInstance: HTMLAudioElement | null = null;
let initialized = false;
let manuallyMuted = false;

export function getBackgroundAudio(): HTMLAudioElement {
  if (!audioInstance) {
    audioInstance = new Audio("/bg-music.mp3");
    audioInstance.loop = true;
    audioInstance.volume = 0.3;
  }
  return audioInstance;
}

export function initBackgroundMusic() {
  if (initialized) return;
  initialized = true;
  manuallyMuted = false;
  const audio = getBackgroundAudio();
  audio.play().catch(() => {});
}

export function pauseForVideo() {
  if (audioInstance && !audioInstance.paused) {
    audioInstance.pause();
  }
}

export function resumeAfterVideo() {
  if (initialized && !manuallyMuted && audioInstance) {
    audioInstance.play().catch(() => {});
  }
}

export function toggleMute(): boolean {
  const audio = getBackgroundAudio();
  if (audio.paused) {
    manuallyMuted = false;
    audio.play().catch(() => {});
    return true;
  } else {
    manuallyMuted = true;
    audio.pause();
    return false;
  }
}

export function isInitialized() {
  return initialized;
}

export function isMuted() {
  return manuallyMuted;
}
