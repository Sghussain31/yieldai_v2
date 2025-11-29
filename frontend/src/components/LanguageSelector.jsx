import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import useStore from '../store/useStore';

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const { language, setLanguage } = useStore();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setLanguage(lang);
  };

  return (
    <View className="flex-row items-center" style={{ gap: 8 }}>
      <TouchableOpacity
        onPress={() => changeLanguage('en')}
        className={`px-3 py-1 rounded-lg ${
          language === 'en' ? 'bg-earth-green' : 'bg-gray-200'
        }`}
      >
        <Text
          className={`font-bold ${language === 'en' ? 'text-white' : 'text-gray-700'}`}
        >
          EN
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => changeLanguage('hi')}
        className={`px-3 py-1 rounded-lg ${
          language === 'hi' ? 'bg-earth-green' : 'bg-gray-200'
        }`}
      >
        <Text
          className={`font-bold ${language === 'hi' ? 'text-white' : 'text-gray-700'}`}
        >
          हिं
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LanguageSelector;

