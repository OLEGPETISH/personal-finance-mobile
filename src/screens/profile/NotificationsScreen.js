// src/screens/profile/NotificationsScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

export default function NotificationsScreen() {
  const [enabled, setEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Уведомления</Text>

      <View style={styles.row}>
        <Text style={styles.text}>Разрешить уведомления</Text>
        <Switch value={enabled} onValueChange={setEnabled} />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, backgroundColor: COLORS.background },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  row: {
    marginTop: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: { fontSize: FONT_SIZES.lg },
});
