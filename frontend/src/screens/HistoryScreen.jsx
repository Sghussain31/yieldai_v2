import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import DashboardCard from '../components/DashboardCard';
import useStore from '../store/useStore';

const HistoryScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useStore();

  const handleMenuPress = () => {
    // Menu functionality
  };

  const handleProfilePress = () => {
    navigation.navigate('Settings');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header
        onMenuPress={handleMenuPress}
        onProfilePress={handleProfilePress}
        title={t('history.title')}
      />

      <ScrollView className="flex-1 px-4 py-4">
        {user ? (
          <DashboardCard title="Your Profile History">
            <View style={{ gap: 12 }}>
              <View>
                <Text className="text-gray-600 font-semibold">Created:</Text>
                <Text className="text-earth-darkGreen">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : 'Recently'}
                </Text>
              </View>
              <View>
                <Text className="text-gray-600 font-semibold">Last Updated:</Text>
                <Text className="text-earth-darkGreen">Today</Text>
              </View>
            </View>
          </DashboardCard>
        ) : (
          <View className="items-center justify-center py-20">
            <Text className="text-gray-500 text-lg">{t('history.noHistory')}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HistoryScreen;

