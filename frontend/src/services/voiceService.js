import * as Speech from 'expo-speech';
import Voice from '@react-native-voice/voice';
import { Platform } from 'react-native';

class VoiceService {
  constructor() {
    this.isListening = false;
    this.onResults = null;
    this.onError = null;
    this.currentLanguage = 'en-US';

    Voice.onSpeechStart = () => {
      this.isListening = true;
    };

    Voice.onSpeechEnd = () => {
      this.isListening = false;
    };

    Voice.onSpeechResults = (e) => {
      if (e.value && e.value.length > 0 && this.onResults) {
        this.onResults(e.value[0]);
      }
    };

    Voice.onSpeechError = (e) => {
      console.error('Voice error:', e);
      if (this.onError) {
        this.onError(e);
      }
    };
  }

  setLanguage(lang) {
    this.currentLanguage = lang === 'hi' ? 'hi-IN' : 'en-US';
  }

  async speak(text, language = 'en') {
    try {
      const langCode = language === 'hi' ? 'hi-IN' : 'en-US';
      await Speech.speak(text, {
        language: langCode,
        pitch: 1.0,
        rate: 0.9,
      });
    } catch (error) {
      console.error('Speech error:', error);
    }
  }

  async startListening(onResults, onError) {
    try {
      this.onResults = onResults;
      this.onError = onError;

      if (this.isListening) {
        await this.stopListening();
      }

      await Voice.start(this.currentLanguage);
    } catch (error) {
      console.error('Start listening error:', error);
      if (onError) {
        onError(error);
      }
    }
  }

  async stopListening() {
    try {
      await Voice.stop();
      this.isListening = false;
    } catch (error) {
      console.error('Stop listening error:', error);
    }
  }

  async destroy() {
    try {
      await Voice.destroy();
      this.isListening = false;
    } catch (error) {
      console.error('Destroy voice error:', error);
    }
  }
}

export const voiceService = new VoiceService();

