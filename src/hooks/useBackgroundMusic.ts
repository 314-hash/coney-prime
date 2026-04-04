let audioInstance: HTMLAudioElement | null = null;
let isInitialized = false;

export function getBackgroundAudio(): HTMLAudioElement {
  if (!audioInstance) {
    audioInstance = new Audio("/bg-music.mp3");
    audioInstance.loop = true;
    audioInstance.volume = 0.3;
  }
  return audioInstance;
}

export function initBackgroundMusic() {
  if (isInitialized) return;
  isInitialized = true;
  const audio = getBackgroundAudio();
  audio.play().catch(() => {});
}

export function pauseBackgroundMusic() {
  audioInstance?.pause();
}

export function resumeBackgroundMusic() {
  if (isInitialized && audioInstance) {
    audioInstance.play().catch(() => {});
  }
}
