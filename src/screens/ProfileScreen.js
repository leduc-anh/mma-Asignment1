import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import ProfileCard from '../components/ProfileCard';
import Screen from '../components/Screen';
import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen({ navigation, profile }) {
  const { theme } = useTheme();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Personal Profile</Text>
        <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
          Your profile information is stored in local React state.
        </Text>
      </View>
      <ProfileCard profile={profile} onEdit={() => navigation.navigate('EditProfile')} />
      <AppButton
        title="Theme Settings"
        variant="ghost"
        onPress={() => navigation.navigate('Settings')}
        style={styles.settingsButton}
      />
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
  },
  settingsButton: {
    marginTop: 14
  }
});
