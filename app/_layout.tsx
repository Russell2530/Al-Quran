import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="detail" options={{ headerShown: false }} />
        <Stack.Screen name="pengaturanalquran" options={{ headerShown: false }} />
        <Stack.Screen name="notifikasi" options={{ headerShown: false }} />
        <Stack.Screen name="ai" options={{ headerShown: false }} />
        <Stack.Screen name="doaharian" options={{ headerShown: false }} />
        <Stack.Screen name="dzikir" options={{ headerShown: false }} />
        <Stack.Screen name="hadits" options={{ headerShown: false }} />
        <Stack.Screen name="arahkiblat" options={{ headerShown: false }} />
        <Stack.Screen name="asmaulhusna" options={{ headerShown: false }} />
        <Stack.Screen name="donasi" options={{ headerShown: false }} />
        <Stack.Screen name="lainnya" options={{ headerShown: false }} />
        <Stack.Screen name="kalenderhijriah" options={{ headerShown: false }} />
        <Stack.Screen name="zakat" options={{ headerShown: false }} />
        <Stack.Screen name="kajian" options={{ headerShown: false }} />
        <Stack.Screen name="doa-detail" options={{ headerShown: false }} />
        <Stack.Screen name="hadits-detail" options={{ headerShown: false }} />
        <Stack.Screen name="dzikir-detail" options={{ headerShown: false }} />
        <Stack.Screen name="faq" options={{ headerShown: false }} />
        <Stack.Screen name="privasi" options={{ headerShown: false }} />
        <Stack.Screen name="quranbookmark" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
