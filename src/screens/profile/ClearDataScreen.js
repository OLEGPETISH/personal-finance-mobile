// src/screens/profile/ClearDataScreen.js
import React from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import { dataAPI } from '../../api/endpoints';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

export default function ClearDataScreen() {
  const handleClear = () => {
    Alert.alert(
      "Подтверждение",
      "Вы уверены? Все данные будут удалены безвозвратно.",
      [
        { text: "Отмена", style: "cancel" },
        {
          text: "Очистить",
          style: "destructive",
          onPress: async () => {
            await dataAPI.clearAll();
            Alert.alert("Готово", "Все данные удалены");
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Очистить данные</Text>

      <View style={styles.content}>
        <Button
          title="Удалить все данные"
          variant="danger"
          fullWidth
          onPress={handleClear}
        />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, backgroundColor: COLORS.background },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  content: { marginTop: SPACING.xl },
});
