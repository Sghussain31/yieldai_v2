import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { useTranslation } from 'react-i18next';

const VoiceButton = ({ onPress, isListening, disabled, size = 'large' }) => {
  const { t } = useTranslation();

  const sizeClasses = {
    large: 'w-32 h-32',
    medium: 'w-24 h-24',
    small: 'w-16 h-16',
  };

  const textSizeClasses = {
    large: 'text-lg',
    medium: 'text-base',
    small: 'text-sm',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isListening}
      className={`${sizeClasses[size]} rounded-full bg-earth-green items-center justify-center shadow-lg ${
        isListening ? 'bg-earth-darkGreen' : ''
      } ${disabled ? 'opacity-50' : ''}`}
      activeOpacity={0.8}
    >
      {isListening ? (
        <View className="items-center justify-center">
          <ActivityIndicator size="large" color="#ffffff" />
          <Text className={`${textSizeClasses[size]} text-white font-bold mt-2`}>
            {t('signup.listening')}
          </Text>
        </View>
      ) : (
        <Text className="text-6xl">🎤</Text>
      )}
    </TouchableOpacity>
  );
};

export default VoiceButton;

