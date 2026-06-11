import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import ThemeToggleSwitch from '../components/ThemeToggleSwitch';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { theme } = useTheme();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
        <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
          Theme state is shared across every screen with Context API.
        </Text>
      </View>
      <ThemeToggleSwitch />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 18
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
    marginBottom: 6
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22
  }
});
