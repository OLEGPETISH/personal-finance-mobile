// src/screens/profile/ContactScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/constants';

export default function ContactScreen() {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!message.trim()) return Alert.alert("Ошибка", "Введите сообщение");
    Alert.alert("Отправлено", "Спасибо за ваше сообщение!");
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Связаться с нами</Text>

      <View style={styles.form}>
        <Input
          label="Сообщение"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={5}
        />

        <Button title="Отправить" fullWidth onPress={handleSend} />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, backgroundColor: COLORS.background },
  title: { fontSize: FONT_SIZES.xxl, fontWeight: 'bold' },
  form: { marginTop: SPACING.lg },
});
