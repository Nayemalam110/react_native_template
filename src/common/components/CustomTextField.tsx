import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';

interface CustomTextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export const CustomTextField: React.FC<CustomTextFieldProps> = ({ label, error, ...props }) => {
  return (
    <View className="mb-4 w-full">
      <Text className="text-gray-700 font-medium mb-1">{label}</Text>
      <TextInput
        className={`bg-gray-100 px-4 py-3 rounded-xl border ${
          error ? 'border-red-500' : 'border-gray-200'
        }`}
        placeholderTextColor="#9ca3af"
        {...props}
      />
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
};
