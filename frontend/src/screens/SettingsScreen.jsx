import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import DashboardCard from '../components/DashboardCard';
import LanguageSelector from '../components/LanguageSelector';
import useStore from '../store/useStore';

const SettingsScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user, logout } = useStore();

  const handleMenuPress = () => {
    navigation.goBack();
  };

  const handleProfilePress = () => {
    // Already on profile
  };

  const handleLogout = () => {
    Alert.alert(
      t('settings.logout'),
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.getParent()?.reset({
              index: 0,
              routes: [{ name: 'Signup' }],
            });
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header
        onMenuPress={handleMenuPress}
        onProfilePress={handleProfilePress}
        title={t('settings.title')}
      />

      <ScrollView className="flex-1 px-4 py-4">
        <DashboardCard title={t('settings.profile')}>
          {user && (
            <View style={{ gap: 12 }}>
              <View className="flex-row justify-between">
                <Text className="text-gray-600 font-semibold">{t('common.name')}:</Text>
                <Text className="text-earth-darkGreen font-bold">{user.name || 'N/A'}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-600 font-semibold">{t('common.phone')}:</Text>
                <Text className="text-earth-darkGreen font-bold">{user.phone || 'N/A'}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-600 font-semibold">{t('common.location')}:</Text>
                <Text className="text-earth-darkGreen font-bold">
                  {user.location || 'N/A'}
                </Text>
              </View>
            </View>
          )}
        </DashboardCard>

        <DashboardCard title={t('settings.language')}>
          <LanguageSelector />
        </DashboardCard>

        <DashboardCard title={t('settings.about')}>
          <Text className="text-gray-600">{t('settings.version')}</Text>
          <Text className="text-gray-500 text-sm mt-2">
            Smart Soil Advisory App - Helping farmers make better decisions
          </Text>
        </DashboardCard>

        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 rounded-lg p-4 mt-4 items-center"
        >
          <Text className="text-white font-bold text-lg">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

