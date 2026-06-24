import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="lab1"
        options={{
          title: 'Lab1',
          tabBarIcon: ({ color }) => <Ionicons name="clipboard" size={28} color="gray"/>,
        }}
      />
      <Tabs.Screen
        name="lab2"
        options={{
          title: 'Lab2',
          tabBarIcon: ({ color }) => <Ionicons name="document-text-outline" size={28} color="gray"/>,
        }}
      />
    </Tabs>
  );
}
