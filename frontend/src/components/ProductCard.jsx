import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import * as Linking from 'expo-linking';

const ProductCard = ({ product }) => {
  const handlePress = async () => {
    try {
      const canOpen = await Linking.canOpenURL(product.link);
      if (canOpen) {
        await Linking.openURL(product.link);
      }
    } catch (error) {
      console.error('Error opening link:', error);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="bg-white rounded-xl p-4 mr-4 shadow-md w-48"
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: product.image }}
        className="w-full h-32 rounded-lg mb-2"
        resizeMode="cover"
      />
      <Text className="text-earth-darkGreen font-bold text-base mb-1" numberOfLines={2}>
        {product.name}
      </Text>
      <Text className="text-earth-amber font-bold text-lg">{product.price}</Text>
    </TouchableOpacity>
  );
};

export default ProductCard;

