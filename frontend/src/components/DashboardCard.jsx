import React from 'react';
import { View, Text } from 'react-native';

const DashboardCard = ({ title, children, className = '' }) => {
  return (
    <View className={`bg-white rounded-2xl p-5 shadow-lg mb-4 ${className}`}>
      <Text className="text-earth-darkGreen text-xl font-bold mb-3">{title}</Text>
      {children}
    </View>
  );
};

export default DashboardCard;

