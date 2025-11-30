// src/screens/categories/CategoriesScreen.js
import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Modal,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { categoriesAPI } from "../../api/endpoints";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from "../../utils/constants";

const CategoriesScreen = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState("all");
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState("INCOME");

  // === LOAD CATEGORIES ===
  const loadCategories = async () => {
    try {
      setLoading(true);

      const data = await categoriesAPI.getAll();
      let all = data.categories || data || [];

      all = all.map((c) => ({
        ...c,
        type: c.type.toLowerCase(), // normalize
      }));

      if (filter !== "all") {
        all = all.filter((c) => c.type === filter);
      }
      // Сортировка — новые сверху
all = all.sort((a, b) => b.id.localeCompare(a.id));

setCategories(all);

      setCategories(all);
    } catch (e) {
      Alert.alert("Ошибка", "Не удалось загрузить категории");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadCategories();
    }, [filter])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadCategories();
  };

  // === DELETE ===
  const handleDeleteCategory = async (id, name) => {
    Alert.alert("Удалить категорию", `Удалить "${name}"?`, [
      { text: "Отмена", style: "cancel" },
      {
        text: "Удалить",
        style: "destructive",
        onPress: async () => {
          try {
            await categoriesAPI.delete(id);
            loadCategories();
          } catch {
            Alert.alert("Ошибка", "Не удалось удалить категорию");
          }
        },
      },
    ]);
  };

  // === CREATE ===
  const handleCreateCategory = async () => {
    if (!newName.trim()) {
      return Alert.alert("Ошибка", "Введите название категории");
    }

    try {
      await categoriesAPI.create({
        name: newName.trim(),
        type: newType, // INCOME | EXPENSE
      });

      setModalVisible(false);
      setNewName("");
      setNewType("INCOME");
      loadCategories();
    } catch (e) {
      Alert.alert("Ошибка", "Не удалось создать категорию");
    }
  };

  // === RENDER CATEGORY ITEM ===
  const renderCategoryCard = ({ item }) => (
    <View style={styles.categoryCard}>
      <View style={styles.categoryLeft}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor:
                item.type === "income"
                  ? COLORS.success + "20"
                  : COLORS.danger + "20",
            },
          ]}
        >
          <Text style={styles.categoryIcon}>📁</Text>
        </View>

        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{item.name}</Text>
          <Text style={styles.categoryType}>
            {item.type === "income" ? "📈 Доход" : "📉 Расход"}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteCategory(item.id, item.name)}
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Категории</Text>

      {/* === FILTER BUTTONS === */}
      <View style={styles.filters}>
        {["all", "income", "expense"].map((ft) => (
          <TouchableOpacity
            key={ft}
            style={[
              styles.filterButton,
              filter === ft && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(ft)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === ft && styles.filterButtonTextActive,
              ]}
            >
              {ft === "all"
                ? "Все"
                : ft === "income"
                ? "Доходы"
                : "Расходы"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryCard}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      {/* === FLOATING BUTTON === */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>

      {/* === MODAL CREATE CATEGORY === */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Новая категория</Text>

            <TextInput
              style={styles.input}
              placeholder="Название"
              value={newName}
              onChangeText={setNewName}
            />

            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  newType === "INCOME" && styles.typeButtonActiveIncome,
                ]}
                onPress={() => setNewType("INCOME")}
              >
                <Text>📈 Доход</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeButton,
                  newType === "EXPENSE" && styles.typeButtonActiveExpense,
                ]}
                onPress={() => setNewType("EXPENSE")}
              >
                <Text>📉 Расход</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.createButton}
              onPress={handleCreateCategory}
            >
              <Text style={styles.createButtonText}>Создать</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Отмена</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    padding: SPACING.lg,
    color: COLORS.text,
  },
  filters: {
    flexDirection: "row",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterButtonText: {
    color: COLORS.textLight,
    fontWeight: "600",
  },
  filterButtonTextActive: { color: COLORS.white },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },

  // === CATEGORY CARD ===
  categoryCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  categoryLeft: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },

  categoryName: { fontSize: FONT_SIZES.lg, fontWeight: "600" },
  categoryType: { fontSize: FONT_SIZES.sm, color: COLORS.textLight },

  deleteButton: { padding: SPACING.sm },
  deleteIcon: { fontSize: 24 },

  // === FAB ===
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  fabIcon: {
    fontSize: 32,
    color: "#fff",
    marginTop: -2,
  },

  // === MODAL ===
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000077",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
  },
  modalTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    marginBottom: SPACING.md,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  typeSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },
  typeButton: {
    flex: 1,
    padding: SPACING.md,
    alignItems: "center",
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginHorizontal: 5,
  },
  typeButtonActiveIncome: {
    backgroundColor: COLORS.success + "20",
    borderColor: COLORS.success,
  },
  typeButtonActiveExpense: {
    backgroundColor: COLORS.danger + "20",
    borderColor: COLORS.danger,
  },
  createButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
  },
  createButtonText: { color: "#fff", fontWeight: "600" },
  cancelText: {
    textAlign: "center",
    marginTop: SPACING.md,
    color: COLORS.textLight,
  },
});

export default CategoriesScreen;
