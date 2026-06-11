import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggleSwitch() {
  const { isDark, theme, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          opacity: pressed ? 0.82 : 1
        }
      ]}
    >
      <View>
        <Text style={[styles.title, { color: theme.colors.text }]}>Dark mode</Text>
        <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
          {isDark ? 'Black and red theme is active' : 'Light rose theme is active'}
        </Text>
      </View>
      <View
        style={[
          styles.track,
          {
            backgroundColor: isDark ? theme.colors.primary : theme.colors.primarySoft,
            borderColor: theme.colors.border
          }
        ]}
      >
        <View
          style={[
            styles.thumb,
            {
              alignSelf: isDark ? 'flex-end' : 'flex-start',
              backgroundColor: isDark ? '#FFFFFF' : theme.colors.primary
            }
          ]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    minHeight: 86,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20
  },
  track: {
    width: 58,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    padding: 4,
    justifyContent: 'center'
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12
  }
});
