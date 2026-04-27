import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, ActivityIndicator } from "react-native";
import API from "./src/services/api";
import { useEffect, useState } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkAuth();
  }, []);

    if (isLoggedIn === null) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="dark" />
        <Text style={styles.loadingLogo}>🍽️</Text>
        <Text style={styles.loadingTitle}>Calorease</Text>
        <ActivityIndicator size="large" color="#4f46e5" style={{ marginTop: 24 }} />
      </View>
    );
  }

   return <AppNavigator
      isLoggedIn={isLoggedIn}
      setIsLoggedIn={setIsLoggedIn}
    />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingLogo: {
    fontSize: 56,
    marginBottom: 12,
  },
  loadingTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1e293b",
    letterSpacing: 1,
  },
});
