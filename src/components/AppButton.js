import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function AppButton({ title, onPress, variant = 'primary', style }) {
  const { theme } = useTheme();
  const isGhost = variant === 'ghost';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isGhost ? theme.colors.primarySoft : theme.colors.primary,
          borderColor: isGhost ? theme.colors.border : theme.colors.primary,
          opacity: pressed ? 0.78 : 1
        },
        style
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: isGhost ? theme.colors.accent : '#FFFFFF'
          }
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18
  },
  text: {
    fontSize: 16,
    fontWeight: '800'
  }
});
