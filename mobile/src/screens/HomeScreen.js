import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import API from "../services/api";
import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import MealCard from "../components/MealCard";
import AddMealBar from "../components/AddMealBar";

export default function HomeScreen({ setIsLoggedIn }) {
  
  // 🔹 SAME as web
  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  });

  const [summary, setSummary] = useState(null);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 SAME fetch logic
  const fetchData = async () => {
    try {
      setLoading(true);

      const [summaryRes, mealsRes] = await Promise.all([
        API.get(`/summary/today?date=${selectedDate}`),
        API.get(`/meals/getall?date=${selectedDate}`),
      ]);

      setSummary(summaryRes.data);
      setMeals(mealsRes.data.allmeals);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);

      // 🔥 same logic as web
      if (
        err.response?.status === 404 &&
        err.response?.data?.message === "profile not found"
      ) {
        console.log("Redirect to setup profile");
        // navigation.navigate("SetupProfile") (if needed)
      }

    } finally {
      setLoading(false);
    }
  };

  // 🔹 SAME useEffect
  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  // 🔹 Loading UI
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4f46e5" />
        <Text style={styles.loadingText}>Loading your day...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screenContainer}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      {/* 🔹 SAME Header */}
      <Header
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        setIsLoggedIn={setIsLoggedIn}
      />

      {/* 🔹 Main Content */}
      <View style={styles.mainContent}>

        {/* 🔹 SAME Summary */}
        {summary && <SummaryCard summary={summary} />}

        {/* 🔹 SAME Meals logic */}
        {meals.length > 0 ? (
          <FlatList
            data={meals}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <MealCard meal={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.mealsList}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🥣</Text>
            <Text style={styles.emptyTitle}>No meals logged yet</Text>
            <Text style={styles.emptySubtitle}>
              Try adding something below
            </Text>
          </View>
        )}

      </View>

      {/* 🔹 SAME AddMealBar */}
      <AddMealBar refresh={fetchData} />

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 15,
    color: "#64748b",
    fontWeight: "500",
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 90,
  },
  mealsList: {
    paddingBottom: 16,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 20,
  },
});