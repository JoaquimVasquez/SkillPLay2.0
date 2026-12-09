// Web Speech API helper for Portuguese (pt-BR) pronunciation with speed and event hooks

export interface SpeakOptions {
  rate?: number; // 0.7 to 1.0
  onStart?: () => void;
  onEnd?: () => void;
}

export const speakPortuguese = (text: string, options?: SpeakOptions) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  try {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Clean text of markdown, quotes or brackets
    const cleanText = text.replace(/[*_#`"«»]/g, '').trim();
    if (!cleanText) {
      options?.onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.rate = options?.rate || 0.9;
    utterance.pitch = 1.05;

    // Pick best Portuguese voice if available
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(
      (v) =>
        v.lang === 'pt-BR' ||
        v.lang.startsWith('pt_BR') ||
        (v.lang.startsWith('pt') && v.name.toLowerCase().includes('brazil'))
    ) || voices.find((v) => v.lang.startsWith('pt'));

    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    utterance.onstart = () => {
      options?.onStart?.();
    };

    utterance.onend = () => {
      options?.onEnd?.();
    };

    utterance.onerror = () => {
      options?.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onEnd?.();
  }
};

export const stopSpeech = () => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};
