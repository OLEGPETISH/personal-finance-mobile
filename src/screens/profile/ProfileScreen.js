// src/screens/profile/ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/constants';
import { exportAPI, importAPI, maintenanceAPI } from '../../api/endpoints';
import DocumentPicker from 'react-native-document-picker';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, loading } = useAuth();
  const [busy, setBusy] = useState(false);

  const handleLogout = () => {
    Alert.alert('Выход', 'Вы уверены, что хотите выйти?', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Выйти',
        style: 'destructive',
        onPress: async () => {
          const result = await logout();
          if (!result.success) {
            Alert.alert('Ошибка', result.error);
          }
        },
      },
    ]);
  };

  // ===== Импорт CSV =====
  const handleImportCsv = async () => {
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

      setBusy(true);
      const res = await importAPI.importCsv(formData);
      Alert.alert(
        'Импорт завершён',
        `Импортировано: ${res.data.imported}\nПропущено: ${res.data.skipped}`
      );
    } catch (e) {
      if (DocumentPicker.isCancel(e)) return;
      console.log('Import error:', e?.response?.data || e);
      Alert.alert('Ошибка', 'Не удалось импортировать CSV');
    } finally {
      setBusy(false);
    }
  };

  const MenuItem = ({ icon, title, onPress, danger = false }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.menuLeft}>
        <Text style={styles.menuIcon}>{icon}</Text>
        <Text style={[styles.menuTitle, danger && styles.menuTitleDanger]}>
          {title}
        </Text>
      </View>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Профиль</Text>
        </View>

        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'Пользователь'}</Text>
            <Text style={styles.userEmail}>{user?.email || ''}</Text>
          </View>
        </View>

        {/* Аккаунт */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Аккаунт</Text>
          <View style={styles.menuList}>
            <MenuItem
              icon="👤"
              title="Редактировать профиль"
              onPress={() => navigation.navigate('EditProfile')}
            />
            <MenuItem
              icon="🔒"
              title="Изменить пароль"
              onPress={() => navigation.navigate('ChangePassword')}
            />
          </View>
        </View>

        {/* Данные */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Данные</Text>
          <View style={styles.menuList}>
            <MenuItem
              icon="📥"
              title="Импорт данных (CSV)"
              onPress={handleImportCsv}
            />
            <MenuItem
  icon="🗑️"
  title="Очистить данные"
  danger
  onPress={() =>
    Alert.alert(
      'Очистить данные',
      'Вы уверены? Все ваши транзакции и категории будут удалены без возможности восстановления.',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Очистить',
          style: 'destructive',
          onPress: async () => {
            try {
              setBusy(true);
              await maintenanceAPI.clearAll();
              Alert.alert('Готово', 'Все ваши данные были очищены.');
            } catch (e) {
              console.log('Clear data error:', e?.response?.data || e);
              Alert.alert('Ошибка', 'Не удалось очистить данные');
            } finally {
              setBusy(false);
            }
          },
        },
      ],
    )
  }
/>

          </View>
        </View>

        {/* Поддержка */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Поддержка</Text>
          <View style={styles.menuList}>
            <MenuItem
              icon="📧"
              title="Связаться с нами"
              onPress={() =>
                Alert.alert(
                  'Связаться с нами',
                  'Разработчик: Oleg\n\nНажмите кнопку ниже, чтобы открыть почтовый клиент.',
                  [
                    {
                      text: 'Написать письмо',
                      onPress: () => {
                        // просто открываем mailto, почта скрыта внутри ссылки
                        const email = 'olegpetiw04nba' + '@gmail.com';
                        const url = `mailto:${email}?subject=Personal%20Finance%20App`;
                        // импортировать Linking не забыли :)
                        // но чтобы не ломать файл — делаем через require:
                        const { Linking } = require('react-native');
                        Linking.openURL(url).catch(() =>
                          Alert.alert(
                            'Ошибка',
                            'Не удалось открыть почтовый клиент'
                          )
                        );
                      },
                    },
                    { text: 'Отмена', style: 'cancel' },
                  ]
                )
              }
            />
            <MenuItem
              icon="ℹ️"
              title="О приложении"
              onPress={() =>
                Alert.alert(
                  'Personal Finance',
                  'Версия 1.0.0\n\nПриложение для учёта личных финансов.\nРазработчик: Oleg'
                )
              }
            />
          </View>
        </View>

        <View style={styles.logoutSection}>
          <Button
            title={busy || loading ? 'Пожалуйста, подождите...' : 'Выйти'}
            onPress={handleLogout}
            variant="danger"
            loading={loading}
            fullWidth
          />
        </View>

        <Text style={styles.version}>Версия 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollView: { flex: 1 },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  userInfo: { flex: 1 },
  userName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  userEmail: { fontSize: FONT_SIZES.md, color: COLORS.textLight },
  section: { marginBottom: SPACING.lg },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  menuList: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  menuIcon: { fontSize: 24, marginRight: SPACING.md },
  menuTitle: { fontSize: FONT_SIZES.md, color: COLORS.text },
  menuTitleDanger: { color: COLORS.danger },
  menuArrow: { fontSize: 24, color: COLORS.textLight },
  logoutSection: {
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  version: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingBottom: SPACING.xl,
  },
});

export default ProfileScreen;
