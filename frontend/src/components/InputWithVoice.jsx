import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import VoiceButton from './VoiceButton';
import { voiceService } from '../services/voiceService';
import useStore from '../store/useStore';

const InputWithVoice = ({
  label,
  value,
  onChangeText,
  placeholder,
  onVoiceResult,
  question,
  autoFocus = false,
}) => {
  const [isListening, setIsListening] = useState(false);
  const { language } = useStore();

  const handleVoicePress = async () => {
    if (isListening) {
      await voiceService.stopListening();
      setIsListening(false);
      return;
    }

    // Speak the question first
    voiceService.setLanguage(language);
    await voiceService.speak(question, language);

    // Wait a bit before starting to listen
    setTimeout(async () => {
      setIsListening(true);
      await voiceService.startListening(
        (result) => {
          if (result && result.trim()) {
            onChangeText(result);
            if (onVoiceResult) {
              onVoiceResult(result);
            }
          }
          setIsListening(false);
          voiceService.stopListening();
        },
        (error) => {
          console.error('Voice recognition error:', error);
          setIsListening(false);
        }
      );
    }, 1500);
  };

  return (
    <View className="mb-6">
      <Text className="text-earth-darkGreen text-lg font-bold mb-2">{label}</Text>
      <View className="flex-row items-center" style={{ gap: 12 }}>
        <TextInput
          className="flex-1 border-2 border-earth-green rounded-lg px-4 py-3 text-lg bg-white"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          autoFocus={autoFocus}
          placeholderTextColor="#9ca3af"
        />
        <VoiceButton
          onPress={handleVoicePress}
          isListening={isListening}
          size="medium"
        />
      </View>
    </View>
  );
};

export default InputWithVoice;

