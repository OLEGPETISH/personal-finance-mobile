// src/screens/profile/AboutScreen.js
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { SPACING, FONT_SIZES, COLORS } from '../../utils/constants';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>О приложении</Text>

      <Text style={styles.text}>
        Personal Finance — приложение для учёта доходов и расходов.
        Версия 1.0.0
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, backgroundColor: COLORS.background },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  text: { marginTop: SPACING.md, fontSize: FONT_SIZES.md },
});
