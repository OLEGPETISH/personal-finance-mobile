import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import DocumentPicker from 'react-native-document-picker';
import { importAPI } from '../../api/endpoints';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

const ImportDataScreen = () => {
  const [loading, setLoading] = useState(false);

  const handleImport = async () => {
    try {
      const picked = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.plainText, 'text/csv'],
      });

      const formData = new FormData();
      formData.append('file', {
        uri: picked.uri,
        name: picked.name || 'import.csv',
        type: picked.type || 'text/csv',
      });

      setLoading(true);
      const res = await importAPI.importCsv(formData);
      const data = res.data || res;

      Alert.alert(
        'Готово',
        `Данные импортированы.\nИмпортировано: ${data.imported}\nПропущено: ${data.skipped}`
      );
    } catch (e) {
      if (DocumentPicker.isCancel(e)) return;
      console.log(e);
      Alert.alert('Ошибка', 'Не удалось импортировать CSV');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Импорт CSV</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>
          Загрузите CSV-файл для импорта данных.
        </Text>

        <Button
          title="Выбрать CSV файл"
          fullWidth
          onPress={handleImport}
          loading={loading}
          style={{ marginTop: SPACING.xl }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  content: { padding: SPACING.lg },
  description: { fontSize: FONT_SIZES.md, color: COLORS.textLight },
});

export default ImportDataScreen;
