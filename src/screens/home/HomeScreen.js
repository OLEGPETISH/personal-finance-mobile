// src/screens/home/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { transactionsAPI } from '../../api/endpoints';
import TransactionCard from '../../components/TransactionCard';
import Button from '../../components/Button';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/constants';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
    console.log('User from context:', user);

  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({ income: 0, expense: 0, balance: 0 });
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
  try {
    setLoading(true);
    
    const transactionsData = await transactionsAPI.getAll({ limit: 5 });
    let list = transactionsData.transactions || transactionsData || [];

    // 🔥 СОРТИРОВКА ПО createdAt (если есть) иначе по date
    list = list.sort((a, b) => {
      const da = new Date(a.createdAt ?? a.date ?? 0).getTime();
      const db = new Date(b.createdAt ?? b.date ?? 0).getTime();
      return db - da;
    });

    // только первые 5
    list = list.slice(0, 5);

    setTransactions(list);

    const statsData = await transactionsAPI.getStats();
    setStats({
      income: statsData.income || 0,
      expense: statsData.expense || 0,
      balance: statsData.balance || 0,
    });
  } catch (error) {
    console.error('Error loading data:', error);
    Alert.alert('Ошибка', 'Не удалось загрузить данные');
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};



  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Привет, {user?.name || 'Пользователь'}! 👋</Text>
            <Text style={styles.subGreeting}>Как твои финансы сегодня?</Text>
          </View>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Текущий баланс</Text>
          <Text style={styles.balanceAmount}>
            {formatAmount(stats.balance)} MDL
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Доходы</Text>
              <Text style={[styles.statAmount, { color: COLORS.success }]}>
                +{formatAmount(stats.income)}
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Расходы</Text>
              <Text style={[styles.statAmount, { color: COLORS.danger }]}>
                -{formatAmount(stats.expense)}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Button
            title="Добавить транзакцию"
            onPress={() => navigation.navigate('AddTransaction')}
            icon={<Text style={styles.buttonIcon}>➕</Text>}
            fullWidth
          />
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Последние транзакции</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Transactions')}>
              <Text style={styles.seeAll}>Все →</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Загрузка...</Text>
            </View>
          ) : transactions.length > 0 ? (
            transactions.map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                onPress={() => {
                  // Навигация к деталям транзакции
                  console.log('Transaction pressed:', transaction.id);
                }}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📊</Text>
              <Text style={styles.emptyText}>Нет транзакций</Text>
              <Text style={styles.emptySubText}>
                Добавьте первую транзакцию
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  greeting: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subGreeting: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  balanceCard: {
    backgroundColor: COLORS.primary,
    margin: SPACING.lg,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  balanceLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    opacity: 0.9,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.white,
    marginVertical: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: SPACING.lg,
  },
  statItem: {
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.white,
    opacity: 0.3,
    marginHorizontal: SPACING.md,
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.white,
    opacity: 0.9,
  },
  statAmount: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SPACING.xs,
  },
  quickActions: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  buttonIcon: {
    fontSize: FONT_SIZES.lg,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  seeAll: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  emptySubText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
});

export default HomeScreen;