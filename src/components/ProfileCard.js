import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import AppButton from './AppButton';

export default function ProfileCard({ profile, onEdit }) {
  const { theme } = useTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const initials = useMemo(
    () =>
      profile.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join(''),
    [profile.name]
  );

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border
        }
      ]}
    >
      <View style={[styles.avatarRing, { borderColor: theme.colors.primary }]}>
        {imageFailed ? (
          <View style={[styles.avatarFallback, { backgroundColor: theme.colors.primarySoft }]}>
            <Text style={[styles.initials, { color: theme.colors.accent }]}>{initials}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: profile.avatar }}
            style={styles.avatar}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <Text style={[styles.name, { color: theme.colors.text }]}>{profile.name}</Text>
      <Text style={[styles.bio, { color: theme.colors.muted }]}>{profile.bio}</Text>
      <AppButton title="Edit" onPress={onEdit} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center'
  },
  avatarRing: {
    width: 126,
    height: 126,
    borderRadius: 63,
    borderWidth: 3,
    padding: 4,
    marginBottom: 18
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 58
  },
  avatarFallback: {
    width: '100%',
    height: '100%',
    borderRadius: 58,
    alignItems: 'center',
    justifyContent: 'center'
  },
  initials: {
    fontSize: 34,
    fontWeight: '900'
  },
  name: {
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 10
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 22
  },
  button: {
    alignSelf: 'stretch'
  }
});
