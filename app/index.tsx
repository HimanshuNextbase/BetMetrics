import { Redirect } from 'expo-router';

export default function Root() {
  // Redirect to splash screen for onboarding
  return <Redirect href="/splash" />;
}
