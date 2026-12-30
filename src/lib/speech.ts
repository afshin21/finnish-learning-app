import * as Speech from 'expo-speech';

/**
 * Pilot audio: on-device text-to-speech in Finnish.
 * Later this is replaced by pre-generated neural TTS files.
 */
export function speakFi(text: string) {
  Speech.stop();
  Speech.speak(text.replace(/\?$/, ''), { language: 'fi-FI', rate: 0.85 });
}
