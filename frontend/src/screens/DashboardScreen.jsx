import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import DashboardCard from '../components/DashboardCard';
import ProductCard from '../components/ProductCard';
import useStore from '../store/useStore';
import { recommendationService } from '../services/recommendationService';
import { PRODUCTS } from '../utils/constants';

const DashboardScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user, logout } = useStore();
  const [recommendation, setRecommendation] = useState(null);
  const [nitrogen, setNitrogen] = useState('');
  const [phosphorus, setPhosphorus] = useState('');
  const [potassium, setPotassium] = useState('');
  const [loadingRecommendation, setLoadingRecommendation] = useState(false);
  const [recommendationError, setRecommendationError] = useState(null);

  const fetchRecommendation = async () => {
    setLoadingRecommendation(true);
    setRecommendationError(null);
    try {
      if (!nitrogen || !phosphorus || !potassium) {
        throw new Error(t('dashboard.error.missingNutrients'));
      }
      const rec = await recommendationService.getRecommendation(
        parseFloat(nitrogen),
        parseFloat(phosphorus),
        parseFloat(potassium)
      );
      setRecommendation(rec);
    } catch (err) {
      setRecommendationError(err.message);
      Alert.alert(t('common.error'), err.message);
    } finally {
      setLoadingRecommendation(false);
    }
  };

  useEffect(() => {
    // Initial recommendation can be fetched if default or user-provided data is available
    // For now, we'll wait for explicit input
  }, []);

  const handleMenuPress = () => {
    Alert.alert('Menu', 'Menu options coming soon!');
  };

  const handleProfilePress = () => {
    navigation.navigate('Settings');
  };

  if (!user) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100 items-center justify-center">
        <Text className="text-lg">Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header
        onMenuPress={handleMenuPress}
        onProfilePress={handleProfilePress}
        title={t('dashboard.title')}
      />

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {/* Farm Summary Card */}
        <DashboardCard title={t('dashboard.farmSummary')} className="bg-green-50">
          <View style={{ gap: 8 }}>
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.username')}:</Text>
              <Text className="text-earth-darkGreen font-bold">{user.username || 'N/A'}</Text>
            </View>
            {/* The other user details (name, location, soilType, mainCrop, landSize) are not part of the backend User model currently. 
                They can be added to the backend /users/me endpoint response if needed in the future. */}
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.name')}:</Text>
              <Text className="text-earth-darkGreen font-bold">{user.name || 'N/A'}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.location')}:</Text>
              <Text className="text-earth-darkGreen font-bold">
                {user.location || user.district || 'N/A'}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.soilType')}:</Text>
              <Text className="text-earth-darkGreen font-bold">{user.soilType || 'N/A'}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.mainCrop')}:</Text>
              <Text className="text-earth-darkGreen font-bold">{user.mainCrop || 'N/A'}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-semibold">{t('common.landSize')}:</Text>
              <Text className="text-earth-darkGreen font-bold">
                {user.landSize ? `${user.landSize} acres` : 'N/A'}
              </Text>
            </View>
          </View>
        </DashboardCard>

        {/* Nutrient Input Card */}
        <DashboardCard title={t('dashboard.nutrientInput')}>
          <TextInput
            className="w-full bg-white px-4 py-3 rounded-lg mb-3 border border-gray-300"
            placeholder={t('dashboard.nitrogen')}
            keyboardType="numeric"
            value={nitrogen}
            onChangeText={setNitrogen}
          />
          <TextInput
            className="w-full bg-white px-4 py-3 rounded-lg mb-3 border border-gray-300"
            placeholder={t('dashboard.phosphorus')}
            keyboardType="numeric"
            value={phosphorus}
            onChangeText={setPhosphorus}
          />
          <TextInput
            className="w-full bg-white px-4 py-3 rounded-lg mb-3 border border-gray-300"
            placeholder={t('dashboard.potassium')}
            keyboardType="numeric"
            value={potassium}
            onChangeText={setPotassium}
          />
          <TouchableOpacity
            onPress={fetchRecommendation}
            disabled={loadingRecommendation}
            className={`w-full py-3 rounded-lg flex-row justify-center items-center ${
              loadingRecommendation ? 'bg-gray-400' : 'bg-earth-green'
            }`}
          >
            {loadingRecommendation ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-lg">{t('dashboard.getRecommendation')}</Text>
            )}
          </TouchableOpacity>
          {recommendationError && (
            <Text className="text-red-500 mt-2 text-center">{recommendationError}</Text>
          )}
        </DashboardCard>

        {/* Recommendations Card */}
        {recommendation && (
          <DashboardCard title={t('dashboard.recommendedForYou')}>
            <View style={{ gap: 12 }}>
              <View>
                <Text className="text-earth-brown font-bold text-base mb-1">
                  {t('dashboard.predictedYield')}:
                </Text>
                <Text className="text-gray-700">{recommendation.predictedYield}</Text>
              </View>
              <View>
                <Text className="text-earth-brown font-bold text-base mb-1">
                  {t('dashboard.cropAdvice')}:
                </Text>
                <Text className="text-gray-700">{recommendation.crop}</Text>
              </View>
              <View>
                <Text className="text-earth-brown font-bold text-base mb-1">
                  {t('dashboard.fertilizerAdvice')}:
                </Text>
                <Text className="text-gray-700">{recommendation.fertilizer}</Text>
              </View>
            </View>
          </DashboardCard>
        )}

        {/* Featured Products */}
        <View className="mt-2 mb-4">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-earth-darkGreen text-xl font-bold">
              {t('dashboard.featuredProducts')}
            </Text>
            <TouchableOpacity>
              <Text className="text-earth-amber font-semibold">{t('dashboard.viewAll')}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

