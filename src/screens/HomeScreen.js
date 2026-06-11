import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import Screen from '../components/Screen';
import { useTheme } from '../context/ThemeContext';

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();

  return (
    <Screen center>
      <View style={styles.content}>
        <Text style={[styles.eyebrow, { color: theme.colors.accent }]}>Assignment 1</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>Welcome to your profile</Text>
        <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
          Manage your personal information, update your bio, and switch the app theme.
        </Text>
        <View style={styles.actions}>
          <AppButton title="View Profile" onPress={() => navigation.navigate('Profile')} />
          <AppButton
            title="Settings"
            variant="ghost"
            onPress={() => navigation.navigate('Settings')}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 14
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  title: {
    fontSize: 38,
    lineHeight: 44,
    fontWeight: '900'
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 26,
    marginBottom: 10
  },
  actions: {
    gap: 12
  }
});
