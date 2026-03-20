import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useAuthStore } from '../data/authStore';
import { CustomTextField } from '../../../common/components/CustomTextField';
import { CustomButton } from '../../../common/components/CustomButton';
import { NavigationService } from '../../../helpers/NavigationService';
import { Routes } from '../../../helpers/Routes';
// import { useSocialAuth } from '../../../helpers/SocialAuthHelper';

export const LoginScreen = () => {
  const { login, isLoading } = useAuthStore();
  // const { loginWithGoogle, loginWithFacebook } = useSocialAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (email && password) {
      await login(email, password);
      NavigationService.navigateToReplacement(Routes.homeScreen);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white p-6">
      <View className="flex-1 justify-center mt-10">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</Text>
        <Text className="text-gray-500 mb-8">Sign in to continue</Text>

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
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity className="self-end mb-8">
          <Text className="text-blue-600 font-medium">Forgot Password?</Text>
        </TouchableOpacity>

        <CustomButton
          title="Login"
          onPress={handleLogin}
          isLoading={isLoading}
        />

        <View className="flex-row items-center justify-center mt-8">
          <Text className="text-gray-500">Don't have an account? </Text>
          <TouchableOpacity onPress={() => NavigationService.navigateTo(Routes.signUpScreen)}>
            <Text className="text-blue-600 font-bold">Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* --- Social Login Boilerplate --- */}
        {/* <View className="mt-10">
          <Text className="text-center text-gray-500 font-medium mb-6">Or continue with</Text>
          <View className="flex-row justify-between">
            <TouchableOpacity onPress={loginWithGoogle} className="flex-1 bg-white border border-gray-200 py-3 rounded-xl mr-2 items-center">
              <Text className="font-semibold text-gray-800">Google</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={loginWithFacebook} className="flex-1 bg-[#1877F2] py-3 rounded-xl ml-2 items-center">
              <Text className="font-semibold text-white">Facebook</Text>
            </TouchableOpacity>
          </View>
        </View> */}
        {/* ---------------------------------- */}
      </View>
    </ScrollView>
  );
};
