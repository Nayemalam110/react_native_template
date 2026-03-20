import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useAuthStore } from '../data/authStore';
import { CustomTextField } from '../../../common/components/CustomTextField';
import { CustomButton } from '../../../common/components/CustomButton';
import { NavigationService } from '../../../helpers/NavigationService';
import { Routes } from '../../../helpers/Routes';

export const SignupScreen = () => {
  const { signup, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (email && password && name) {
      await signup(email, password);
      NavigationService.navigateToReplacement(Routes.homeScreen);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white p-6">
      <View className="flex-1 justify-center mt-10">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Create Account</Text>
        <Text className="text-gray-500 mb-8">Sign up to get started</Text>

        <CustomTextField
          label="Full Name"
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
        />

        <CustomTextField
          label="Email Address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <CustomTextField
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View className="mt-4 mb-8">
          <CustomButton
            title="Sign Up"
            onPress={handleSignup}
            isLoading={isLoading}
          />
        </View>

        <View className="flex-row items-center justify-center">
          <Text className="text-gray-500">Already have an account? </Text>
          <TouchableOpacity onPress={() => NavigationService.navigateTo(Routes.loginScreen)}>
            <Text className="text-blue-600 font-bold">Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
