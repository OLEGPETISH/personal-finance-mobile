// src/utils/constants.js

// API Configuration
export const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.6:3000/api' // твой локальный IP
  : 'https://your-production-api.com/api';

// Colors
export const COLORS = {
  primary: '#2563eb',
  primaryDark: '#1e40af',
  secondary: '#64748b',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  background: '#f8fafc',
  card: '#ffffff',
  text: '#1e293b',
  textLight: '#64748b',
  textMuted: '#94a3b8',
  white: '#ffffff',
  black: '#000000',
  border: '#e2e8f0',
  inputBackground: '#f1f5f9',
  shadow: '#000000',
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Font Sizes
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};