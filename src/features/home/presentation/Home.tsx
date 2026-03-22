import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../auth/data/authStore';
import { NavigationService } from '../../../helpers/NavigationService';
import { Routes } from '../../../helpers/Routes';

export const HomeScreen = () => {
  const { t } = useTranslation();
  const { user } = useAuthStore();

  return (
    <ScrollView className="flex-1 bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-2">{t('home.dashboard')}</Text>
      <Text className="text-gray-500 mb-8">
        {t('home.welcomeUser', { name: user?.email || 'User' })}
      </Text>

      <View className="flex-row flex-wrap justify-between">
        <TouchableOpacity
          onPress={() => NavigationService.navigateTo(Routes.productsScreen)}
          className="w-[48%] bg-blue-600 p-6 rounded-2xl mb-4 items-center shadow-sm"
        >
          <Text className="text-white font-bold text-lg">{t('home.products')}</Text>
          <Text className="text-blue-100 text-sm mt-1">{t('home.viewCatalog')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => NavigationService.navigateTo(Routes.profile)}
          className="w-[48%] bg-white p-6 rounded-2xl mb-4 items-center shadow-sm border border-gray-100"
        >
          <Text className="text-gray-900 font-bold text-lg">{t('home.profile')}</Text>
          <Text className="text-gray-500 text-sm mt-1">{t('home.manageAccount')}</Text>
        </TouchableOpacity>
      </View>

      <View className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <Text className="text-xl font-bold text-gray-900 mb-4">{t('home.highlights')}</Text>
        <View className="bg-blue-50 p-4 rounded-xl mb-3">
          <Text className="font-semibold text-blue-800 border-b border-blue-100 pb-2 mb-2">
            {t('home.newFeature')}
          </Text>
          <Text className="text-blue-600 mt-1">{t('home.featureDescription')}</Text>
        </View>
      </View>
    </ScrollView>
  );
};
