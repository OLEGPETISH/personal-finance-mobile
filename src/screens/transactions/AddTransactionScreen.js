// src/screens/transactions/AddTransactionScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { transactionsAPI, categoriesAPI } from '../../api/endpoints';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/constants';

const AddTransactionScreen = ({ navigation }) => {
  const [type, setType] = useState('expense'); // income or expense
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadCategories();
  }, [type]);

  const loadCategories = async () => {
    try {
      const data = await categoriesAPI.getAll();

      // Нормализуем ENUM → lowercase
      const normalized = (data.categories || data || []).map((cat) => ({
        ...cat,
        type: cat.type.toLowerCase(),
      }));

      const filtered = normalized.filter((cat) => cat.type === type);
      setCategories(filtered);

      if (filtered.length > 0) {
        setCategoryId(filtered[0].id);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Введите корректную сумму';
    }

    if (!description.trim()) {
      newErrors.description = 'Введите описание';
    }

    if (!categoryId) {
      newErrors.category = 'Выберите категорию';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const transactionData = {
        type: type.toUpperCase(),           // FIX: "expense" -> "EXPENSE"
        amount: parseFloat(amount),
        description: description.trim(),
        categoryId: categoryId,             // FIX: cuid string, no parseInt
        date,
      };

      await transactionsAPI.create(transactionData);

      Alert.alert('Успешно', 'Транзакция добавлена', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('Error creating transaction:', error);
      Alert.alert('Ошибка', 'Не удалось создать транзакцию');
    } finally {
      setLoading(false);
    }
  };

  const renderTypeButton = (buttonType, label, icon) => (
    <TouchableOpacity
      style={[
        styles.typeButton,
        type === buttonType && styles.typeButtonActive,
        type === buttonType && buttonType === 'income' && styles.typeButtonIncome,
        type === buttonType && buttonType === 'expense' && styles.typeButtonExpense,
      ]}
      onPress={() => {
        setType(buttonType);
        setCategoryId(null);
      }}>
      <Text style={styles.typeIcon}>{icon}</Text>
      <Text
        style={[
          styles.typeButtonText,
          type === buttonType && styles.typeButtonTextActive,
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">

        {/* Type Selection */}
        <View style={styles.typeSelection}>
          {renderTypeButton('income', 'Доход', '📈')}
          {renderTypeButton('expense', 'Расход', '📉')}
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Сумма (MDL)"
            placeholder="0.00"
            value={amount}
            onChangeText={(text) => {
              const cleaned = text.replace(/[^0-9.]/g, '');
              setAmount(cleaned);
              if (errors.amount) setErrors({ ...errors, amount: '' });
            }}
            keyboardType="decimal-pad"
            error={errors.amount}
            style={styles.amountInput}
            inputStyle={styles.amountInputText}
          />

          <Input
            label="Описание"
            placeholder="Например: Покупка продуктов"
            value={description}
            onChangeText={(text) => {
              setDescription(text);
              if (errors.description) setErrors({ ...errors, description: '' });
            }}
            error={errors.description}
          />

          {/* Categories */}
          <View style={styles.categoriesSection}>
            <Text style={styles.label}>Категория</Text>

            {categories.length > 0 ? (
              <View style={styles.categoriesGrid}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryButton,
                      categoryId === category.id && styles.categoryButtonActive,
                    ]}
                    onPress={() => {
                      setCategoryId(category.id);
                      if (errors.category) setErrors({ ...errors, category: '' });
                    }}>
                    <Text style={styles.categoryIcon}>
                      {category.icon || '📁'}
                    </Text>
                    <Text
                      style={[
                        styles.categoryText,
                        categoryId === category.id && styles.categoryTextActive,
                      ]}
                      numberOfLines={1}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <Text style={styles.noCategories}>
                Нет категорий для "{type === 'income' ? 'доход' : 'расход'}"
              </Text>
            )}

            {errors.category && (
              <Text style={styles.errorText}>{errors.category}</Text>
            )}
          </View>

          <Input
            label="Дата"
            placeholder="YYYY-MM-DD"
            value={date}
            onChangeText={setDate}
            keyboardType="default"
          />
        </View>

        {/* Submit Button */}
        <View style={styles.footer}>
          <Button
            title="Добавить транзакцию"
            onPress={handleSubmit}
            loading={loading}
            fullWidth
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollView: { flex: 1 },
  scrollContent: { padding: SPACING.lg },
  typeSelection: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: SPACING.sm,
  },
  typeButtonActive: { borderColor: COLORS.primary },
  typeButtonIncome: {
    backgroundColor: COLORS.success + '15',
    borderColor: COLORS.success,
  },
  typeButtonExpense: {
    backgroundColor: COLORS.danger + '15',
    borderColor: COLORS.danger,
  },
  typeIcon: { fontSize: 24 },
  typeButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textLight,
  },
  typeButtonTextActive: { color: COLORS.text },
  form: { marginBottom: SPACING.lg },
  amountInput: { marginBottom: SPACING.lg },
  amountInputText: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  categoriesSection: { marginBottom: SPACING.md },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
    aspectRatio: 1,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: SPACING.sm,
  },
  categoryButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  categoryIcon: { fontSize: 32, marginBottom: SPACING.xs },
  categoryText: { fontSize: FONT_SIZES.xs, color: COLORS.textLight },
  categoryTextActive: { color: COLORS.primary, fontWeight: '600' },
  noCategories: {
    textAlign: 'center',
    color: COLORS.textLight,
    paddingVertical: SPACING.lg,
  },
  errorText: { color: COLORS.danger, fontSize: FONT_SIZES.xs },
  footer: { marginTop: SPACING.lg },
});

export default AddTransactionScreen;
