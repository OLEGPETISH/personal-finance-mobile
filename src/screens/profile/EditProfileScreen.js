import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { profileAPI } from '../../api/endpoints';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

const EditProfileScreen = ({ navigation }) => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || !email.trim()) {
      return Alert.alert('Ошибка', 'Имя и email обязательны');
    }

    try {
      setLoading(true);
      const res = await profileAPI.update({
        name: name.trim(),
        email: email.trim(),
      });
      const updated = res.data || res;

      setUser((prev) => ({
        ...prev,
        name: updated.name,
        email: updated.email,
      }));

      Alert.alert('Готово', 'Профиль обновлён', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      console.log(e?.response?.data || e);
      Alert.alert(
        'Ошибка',
        e?.response?.data?.error || 'Не удалось обновить профиль'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Редактировать профиль</Text>
      </View>

      <View style={styles.form}>
        <Input
          label="Имя"
          value={name}
          onChangeText={setName}
          placeholder="Введите имя"
        />
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Введите email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Button
          title="Сохранить"
          onPress={handleSave}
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

export default EditProfileScreen;
