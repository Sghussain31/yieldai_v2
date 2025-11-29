import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import InputWithVoice from '../../components/InputWithVoice';
import VoiceButton from '../../components/VoiceButton';
import useStore from '../../store/useStore';
import { voiceService } from '../../services/voiceService';
import { authService } from '../../services/authService';
import { setAuthToken } from '../../services/storageService';

const SignupScreen = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { setCurrentUser, language } = useStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    username: '',
    password: '',
    location: '',
    district: '',
    village: '',
    landSize: '',
    soilType: '',
    mainCrop: '',
  });

  const steps = [
    {
      key: 'name',
      label: t('common.name'),
      question: t('signup.askName'),
      placeholder: t('signup.askName'),
    },
    {
      key: 'phone',
      label: t('common.phone'),
      question: t('signup.askPhone'),
      placeholder: t('signup.askPhone'),
      keyboardType: 'phone-pad',
    },
    {
      key: 'username',
      label: t('common.username'),
      question: t('signup.askUsername'),
      placeholder: t('signup.askUsername'),
    },
    {
      key: 'password',
      label: t('common.password'),
      question: t('signup.askPassword'),
      placeholder: t('signup.askPassword'),
      secureTextEntry: true,
    },
    {
      key: 'location',
      label: t('common.location'),
      question: t('signup.askLocation'),
      placeholder: t('signup.askLocation'),
    },
    {
      key: 'landSize',
      label: t('common.landSize'),
      question: t('signup.askLandSize'),
      placeholder: t('signup.askLandSize'),
      keyboardType: 'numeric',
    },
    {
      key: 'soilType',
      label: t('common.soilType'),
      question: t('signup.askSoilType'),
      placeholder: t('signup.askSoilType'),
    },
    {
      key: 'mainCrop',
      label: t('common.mainCrop'),
      question: t('signup.askMainCrop'),
      placeholder: t('signup.askMainCrop'),
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      askQuestion(0);
    }, 500);

    return () => {
      clearTimeout(timer);
      voiceService.stopListening();
    };
  }, []);

  const askQuestion = async (stepIndex) => {
    const step = steps[stepIndex];
    if (step) {
      voiceService.setLanguage(language);
      await voiceService.speak(step.question, language);
    }
  };

  const handleVoicePress = async () => {
    if (isListening) {
      await voiceService.stopListening();
      setIsListening(false);
      return;
    }

    const step = steps[currentStep];
    if (!step) return;

    await askQuestion(currentStep);

    setTimeout(async () => {
      setIsListening(true);
      await voiceService.startListening(
        (result) => {
          if (result && result.trim()) {
            const key = step.key;
            let value = result.trim();
            
            if (key === 'location') {
              const parts = value.split(/and|और|,/);
              if (parts.length >= 2) {
                setFormData((prev) => ({
                  ...prev,
                  district: parts[0].trim(),
                  village: parts[1].trim(),
                  location: value,
                }));
              } else {
                setFormData((prev) => ({ ...prev, [key]: value, location: value }));
              }
            } else {
              setFormData((prev) => ({ ...prev, [key]: value }));
            }

            setTimeout(() => {
              if (currentStep < steps.length - 1) {
                setCurrentStep(currentStep + 1);
                askQuestion(currentStep + 1);
              }
            }, 1000);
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

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      askQuestion(currentStep + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const { username, password } = formData;
      if (!username || !password) {
        throw new Error('Username and password are required.');
      }
      
      const response = await authService.register(username, password);
      
      if (response.access_token) {
        await setAuthToken(response.access_token);
        const user = await authService.getCurrentUser();
        setCurrentUser(user);
        // Navigation will be handled by AppNavigator
      } else {
        throw new Error('Registration failed, please try again.');
      }

    } catch (err) {
      setError(err.message);
      Alert.alert(t('common.error'), err.message);
    } finally {
      setLoading(false);
    }
  };

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const canProceed = formData[currentStepData?.key]?.trim()?.length > 0;

  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingTop: 40, paddingBottom: 40 }}
        >
          <View className="items-center mb-8">
            <Text className="text-earth-darkGreen text-3xl font-bold text-center mb-2">
              {t('signup.title')}
            </Text>
            <Text className="text-earth-brown text-lg text-center">
              {t('signup.subtitle')}
            </Text>
          </View>

          <View className="mb-6">
            <Text className="text-earth-green text-xl font-bold mb-4 text-center">
              {currentStepData?.label}
            </Text>

            <InputWithVoice
              label={currentStepData?.label}
              value={formData[currentStepData?.key] || ''}
              onChangeText={(text) => {
                setFormData((prev) => ({ ...prev, [currentStepData?.key]: text }));
              }}
              placeholder={currentStepData?.placeholder}
              question={currentStepData?.question}
              secureTextEntry={currentStepData?.secureTextEntry}
              keyboardType={currentStepData?.keyboardType}
              onVoiceResult={(result) => {
                // Already handled in handleVoicePress
              }}
            />
          </View>

          <View className="items-center mb-6">
            <VoiceButton
              onPress={handleVoicePress}
              isListening={isListening}
              size="large"
            />
            <Text className="text-earth-brown text-base mt-4 text-center">
              {t('signup.pleaseSpeak')}
            </Text>
          </View>

          {error && (
            <View className="bg-red-100 p-3 rounded-lg mb-4">
              <Text className="text-red-700 text-center">{error}</Text>
            </View>
          )}

          <View className="flex-row justify-between items-center mt-6">
            {currentStep > 0 && (
              <TouchableOpacity
                onPress={() => {
                  setCurrentStep(currentStep - 1);
                  askQuestion(currentStep - 1);
                }}
                className="bg-gray-300 px-6 py-3 rounded-lg"
              >
                <Text className="text-gray-700 font-bold">{t('common.back')}</Text>
              </TouchableOpacity>
            )}

            <View className="flex-1" />

            {!isLastStep ? (
              <TouchableOpacity
                onPress={handleNext}
                disabled={!canProceed}
                className={`px-6 py-3 rounded-lg ${
                  canProceed ? 'bg-earth-green' : 'bg-gray-300'
                }`}
              >
                <Text
                  className={`font-bold ${canProceed ? 'text-white' : 'text-gray-500'}`}
                >
                  {t('common.next')}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={!canProceed || loading}
                className={`px-6 py-3 rounded-lg ${
                  canProceed && !loading ? 'bg-earth-green' : 'bg-gray-300'
                }`}
              >
                <Text
                  className={`font-bold ${
                    canProceed && !loading ? 'text-white' : 'text-gray-500'
                  }`}
                >
                  {loading ? t('common.submitting') : t('common.submit')}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View className="mt-6">
            <Text className="text-center text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;

