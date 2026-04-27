import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import API from "../services/api";

export default function SetupProfileScreen({ setIsLoggedIn }) {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    targetWeight: "",
    age: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);

    const payload = {
      height: Number(formData.height),
      weight: Number(formData.weight),
      targetWeight: Number(formData.targetWeight),
      age: Number(formData.age),
    };

    try {
      await API.post("/profile/setup", payload);

      console.log("Profile created");

      setIsLoggedIn(true); // 🔥 go to Home

    } catch (err) {
      console.log(err.response?.data || err.message);
      setError("Profile setup failed");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "age", label: "Age", placeholder: "Enter your age", unit: "years", icon: "🎂" },
    { key: "height", label: "Height", placeholder: "Enter your height", unit: "cm", icon: "📏" },
    { key: "weight", label: "Current Weight", placeholder: "Enter current weight", unit: "kg", icon: "⚖️" },
    { key: "targetWeight", label: "Target Weight", placeholder: "Enter target weight", unit: "kg", icon: "🎯" },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Header Section */}
          <View style={styles.headerSection}>
            <Text style={styles.headerIcon}>📊</Text>
            <Text style={styles.headerTitle}>Setup Your Profile</Text>
            <Text style={styles.headerSubtitle}>
              We'll calculate your daily nutrition targets based on your body metrics
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            {fields.map((field) => (
              <View key={field.key} style={styles.inputGroup}>
                <Text style={styles.label}>
                  {field.icon} {field.label}
                </Text>
                <View style={styles.inputRow}>
                  <TextInput
                    placeholder={field.placeholder}
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    onChangeText={(text) => handleChange(field.key, text)}
                    style={styles.input}
                  />
                  <View style={styles.unitBadge}>
                    <Text style={styles.unitText}>{field.unit}</Text>
                  </View>
                </View>
              </View>
            ))}

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>⚠️ {error}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.primaryButton, loading && styles.primaryButtonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.primaryButtonText}>Create Profile</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1e293b",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#1e293b",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  unitBadge: {
    backgroundColor: "#e0e7ff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginLeft: 10,
  },
  unitText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4f46e5",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  errorText: {
    color: "#dc2626",
    fontSize: 13,
    fontWeight: "500",
  },
  primaryButton: {
    backgroundColor: "#4f46e5",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    minHeight: 52,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});