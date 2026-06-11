import React, { createContext, useContext, useMemo, useState } from 'react';

const darkTheme = {
  name: 'dark',
  colors: {
    background: '#09090B',
    surface: '#121216',
    surfaceElevated: '#1A1417',
    primary: '#E11D48',
    primarySoft: '#3B0712',
    accent: '#FB7185',
    text: '#F8FAFC',
    muted: '#A1A1AA',
    border: '#3F1D26',
    input: '#18181B',
    danger: '#F43F5E',
    success: '#22C55E'
  }
};

const lightTheme = {
  name: 'light',
  colors: {
    background: '#FFF7F8',
    surface: '#FFFFFF',
    surfaceElevated: '#FFF1F2',
    primary: '#BE123C',
    primarySoft: '#FFE4E6',
    accent: '#E11D48',
    text: '#1F1115',
    muted: '#6B5B62',
    border: '#F3C7D0',
    input: '#FFFFFF',
    danger: '#E11D48',
    success: '#16A34A'
  }
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);

  const value = useMemo(
    () => ({
      isDark,
      theme: isDark ? darkTheme : lightTheme,
      toggleTheme: () => setIsDark((current) => !current)
    }),
    [isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
}
