import React from 'react';
import { Tabs } from 'expo-router';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { initializeApp } from '../src/app-init';
import { useTranslation } from 'react-i18next';

export default function RootLayout() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? MD3DarkTheme : MD3LightTheme;
  const { t } = useTranslation();

  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    initializeApp().then(() => setReady(true));
  }, []);

  if (!ready) return null;

  return (
    <PaperProvider theme={theme}>
      <Tabs screenOptions={{ headerShown: true }}>
        <Tabs.Screen name="workouts" options={{ title: t('workouts') }} />
        <Tabs.Screen name="history" options={{ title: t('history') }} />
        <Tabs.Screen name="progress" options={{ title: t('progress') }} />
        <Tabs.Screen name="plan" options={{ title: t('plan') }} />
        <Tabs.Screen name="settings" options={{ title: t('settings') }} />
      </Tabs>
    </PaperProvider>
  );
}