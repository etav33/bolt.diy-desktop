import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Providers } from './providers';

export default function Layout() {
  useEffect(() => {
    // noop for now
  }, []);
  return (
    <Providers>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </Providers>
  );
}
