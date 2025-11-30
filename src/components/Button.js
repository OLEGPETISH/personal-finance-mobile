// src/components/Button.js
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../utils/constants';

const Button = ({
  title,
  onPress,
  variant = 'primary', // primary, secondary, danger, outline
  size = 'medium', // small, medium, large
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const styles = [baseStyles.button];

    // Variant styles
    switch (variant) {
      case 'primary':
        styles.push(baseStyles.primaryButton);
        break;
      case 'secondary':
        styles.push(baseStyles.secondaryButton);
        break;
      case 'danger':
        styles.push(baseStyles.dangerButton);
        break;
      case 'outline':
        styles.push(baseStyles.outlineButton);
        break;
      default:
        styles.push(baseStyles.primaryButton);
    }

    // Size styles
    switch (size) {
      case 'small':
        styles.push(baseStyles.smallButton);
        break;
      case 'large':
        styles.push(baseStyles.largeButton);
        break;
      default:
        styles.push(baseStyles.mediumButton);
    }

    // State styles
    if (disabled || loading) {
      styles.push(baseStyles.disabledButton);
    }

    if (fullWidth) {
      styles.push(baseStyles.fullWidth);
    }

    return styles;
  };

  const getTextStyle = () => {
    const styles = [baseStyles.text];

    // Variant text styles
    switch (variant) {
      case 'primary':
        styles.push(baseStyles.primaryText);
        break;
      case 'secondary':
        styles.push(baseStyles.secondaryText);
        break;
      case 'danger':
        styles.push(baseStyles.dangerText);
        break;
      case 'outline':
        styles.push(baseStyles.outlineText);
        break;
    }

    // Size text styles
    switch (size) {
      case 'small':
        styles.push(baseStyles.smallText);
        break;
      case 'large':
        styles.push(baseStyles.largeText);
        break;
      default:
        styles.push(baseStyles.mediumText);
    }

    return styles;
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? COLORS.primary : COLORS.white}
          size="small"
        />
      ) : (
        <View style={baseStyles.content}>
          {icon && <View style={baseStyles.icon}>{icon}</View>}
          <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const baseStyles = StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: SPACING.sm,
  },
  text: {
    fontWeight: '600',
  },

  // Variants
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
  },
  dangerButton: {
    backgroundColor: COLORS.danger,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  // Sizes
  smallButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  mediumButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  largeButton: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },

  // Text colors
  primaryText: {
    color: COLORS.white,
  },
  secondaryText: {
    color: COLORS.white,
  },
  dangerText: {
    color: COLORS.white,
  },
  outlineText: {
    color: COLORS.primary,
  },

  // Text sizes
  smallText: {
    fontSize: FONT_SIZES.sm,
  },
  mediumText: {
    fontSize: FONT_SIZES.md,
  },
  largeText: {
    fontSize: FONT_SIZES.lg,
  },

  // States
  disabledButton: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
});

export default Button;