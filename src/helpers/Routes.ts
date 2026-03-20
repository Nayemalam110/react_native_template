export const Routes = {
  // Auth Routes
  loginScreen: '/(auth)/login' as const,
  signUpScreen: '/(auth)/signup' as const,
  forgotPWScreen: '/(auth)/forgot-password' as const,

  // Main App Routes
  homeScreen: '/(app)/' as const,
  productsScreen: '/(app)/product/' as const,
  productDetailsScreen: '/(app)/product/[id]' as const,
  profile: '/(app)/profile' as const,
};
