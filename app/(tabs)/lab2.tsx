import React, { useState } from 'react';
import { Image, View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ContactModal(): React.ReactElement {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: 16,
    },
    header: {
      paddingTop: 24,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: colorScheme === 'dark' ? '#333' : '#e0e0e0',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 14,
      color: colors.icon,
    },
    form: {
      paddingTop: 24,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: colorScheme === 'dark' ? '#444' : '#ddd',
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 12,
      fontSize: 16,
      color: colors.text,
      backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#f9f9f9',
    },
    textArea: {
      minHeight: 120,
      textAlignVertical: 'top',
    },
    footer: {
      marginTop: 24,
      gap: 12,
      paddingBottom: insets.bottom + 16,
    },
    sendButton: {
      backgroundColor: colors.tint,
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sendButtonText: {
      color: colors.background,
      fontSize: 16,
      fontWeight: '700',
    },
    cancelButton: {
      backgroundColor: colorScheme === 'dark' ? '#2a2a2a' : '#f0f0f0',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cancelButtonText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '600',
    },
  });

  const handleSend = (): void => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Message Sent',
      `Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`,
      [
        {
          text: 'OK',
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Six Seven</Text>
      </View>
      <Image source={require('@/assets/six-seven.png')} style={{margin: 8}}/>
    </SafeAreaView>
  );
}
