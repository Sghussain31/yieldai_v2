import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LanguageSelector from './LanguageSelector';
import useStore from '../store/useStore';

const Header = ({ onMenuPress, onProfilePress, title }) => {
  const { user } = useStore();

  return (
    <View className="bg-earth-green px-4 py-3 flex-row items-center justify-between">
      <TouchableOpacity onPress={onMenuPress} className="p-2">
        <Text className="text-white text-2xl">☰</Text>
      </TouchableOpacity>

      {title && (
        <Text className="text-white text-lg font-bold flex-1 text-center">{title}</Text>
      )}

      <View className="flex-row items-center" style={{ gap: 12 }}>
        <LanguageSelector />
        <TouchableOpacity onPress={onProfilePress} className="p-2">
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center">
            <Text className="text-earth-green text-xl font-bold">
              {user?.name?.[0]?.toUpperCase() || '👤'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

