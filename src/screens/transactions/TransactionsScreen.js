// src/screens/transactions/TransactionsScreen.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { transactionsAPI } from '../../api/endpoints';
import TransactionCard from '../../components/TransactionCard';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
} from '../../utils/constants';

const TransactionsScreen = ({ navigation }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');

  const loadTransactions = async () => {
    try {
      setLoading(true);

      const data = await transactionsAPI.getAll();
      let all = data.transactions || data || [];

      all = all.map((t) => ({
        ...t,
        type: t.type.toString().toLowerCase(),
      }));

      if (filter !== 'all') {
        all = all.filter((t) => t.type === filter);
      }

      all = all.sort((a, b) => {
  const da = new Date(a.date || a.createdAt).getTime();
  const db = new Date(b.date || b.createdAt).getTime();

  if (db !== da) return db - da; // сортируем по дате

  // если даты одинаковые — сортируем по createdAt
  const ca = new Date(a.createdAt ?? 0).getTime();
  const cb = new Date(b.createdAt ?? 0).getTime();

  return cb - ca;
});


      setTransactions(all);
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось загрузить транзакции');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleDelete = (transaction) => {
    Alert.alert(
      'Удалить транзакцию?',
      `"${transaction.description || 'Без описания'}" будет удалена.`,
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await transactionsAPI.delete(transaction.id);
              loadTransactions();
            } catch (err) {
              Alert.alert('Ошибка', 'Не удалось удалить транзакцию');
            }
          },
        },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [filter])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadTransactions();
  };

  const renderFilterButton = (type, label) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        filter === type && styles.filterButtonActive,
      ]}
      onPress={() => setFilter(type)}
    >
      <Text
        style={[
          styles.filterButtonText,
          filter === type && styles.filterButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Транзакции</Text>
      </View>

      <View style={styles.filters}>
        {renderFilterButton('all', 'Все')}
        {renderFilterButton('income', 'Доходы')}
        {renderFilterButton('expense', 'Расходы')}
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TransactionCard
            transaction={item}
            onPress={() => console.log('press')}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTransaction')}
      >
        <Text style={styles.fabIcon}>➕</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: COLORS.white,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: SPACING.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
  fabIcon: {
    fontSize: 28,
    color: COLORS.white,
  },
});

export default TransactionsScreen;
