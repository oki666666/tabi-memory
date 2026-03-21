import { Stack } from 'expo-router';
import { Colors } from '@/constants/design';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.bgBase },
        animation: 'none',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="notify" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}
