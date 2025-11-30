import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { profileAPI } from '../../api/endpoints';   // <-- ВАЖНО
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

const ChangePasswordScreen = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirm) {
      return Alert.alert('Ошибка', 'Заполните все поля');
    }
    if (newPassword.length < 6) {
      return Alert.alert('Ошибка', 'Пароль должен содержать минимум 6 символов');
    }
    if (newPassword !== confirm) {
      return Alert.alert('Ошибка', 'Пароли не совпадают');
    }

    try {
      setLoading(true);

      await profileAPI.changePassword({
        currentPassword,
        newPassword,
      });

      Alert.alert('Готово', 'Пароль успешно изменён', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      console.log('Change password error:', e?.response?.data || e);
      Alert.alert(
        'Ошибка',
        e?.response?.data?.error || 'Не удалось изменить пароль'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Изменить пароль</Text>
      </View>

      <View style={styles.form}>
        <Input
          label="Текущий пароль"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          placeholder="Введите текущий пароль"
          secureTextEntry
        />
        <Input
          label="Новый пароль"
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="Минимум 6 символов"
          secureTextEntry
        />
        <Input
          label="Подтверждение нового пароля"
          value={confirm}
          onChangeText={setConfirm}
          placeholder="Повторите пароль"
          secureTextEntry
        />

        <Button
          title="Сохранить"
          onPress={handleChangePassword}
          loading={loading}
          fullWidth
          style={{ marginTop: SPACING.lg }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  form: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
});

export default ChangePasswordScreen;
