// src/screens/profile/HelpScreen.js
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { SPACING, FONT_SIZES, COLORS } from '../../utils/constants';

export default function HelpScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Помощь</Text>
      <Text style={styles.text}>FAQ и инструкции будут добавлены позже.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, backgroundColor: COLORS.background },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  text: { fontSize: FONT_SIZES.md, marginTop: SPACING.md },
});
