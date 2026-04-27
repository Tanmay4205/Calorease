import { View, Text, StyleSheet } from "react-native";

export default function MealCard({ meal }) {
  const { name, calories, protein, carbs, fats, date } = meal;

  const time = new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const macroColors = {
    calories: "#f59e0b",
    carbs: "#3b82f6",
    protein: "#10b981",
    fat: "#a855f7",
  };

  const ProgressBar = ({ label, value, max }) => {
    const percentage = Math.min((value / max) * 100, 100);

    return (
      <View style={styles.progressContainer}>
        <Text style={styles.progressLabel}>{label}</Text>

        <Text style={styles.progressValue}>
          {value}
          {label !== "calories" ? "g" : ""}
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${percentage}%`,
                backgroundColor: macroColors[label] || "#4f46e5",
              },
            ]}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.card}>
      {/* Top Row: meal type + time */}
      <View style={styles.cardTopRow}>
        <View style={styles.mealTypeBadge}>
          <Text style={styles.mealTypeText}>
            {name.split(",")[0]}
          </Text>
        </View>
        <Text style={styles.timeText}>🕐 {time}</Text>
      </View>

      {/* Meal Name */}
      <Text style={styles.mealName}>{name}</Text>

      {/* Macros Row */}
      <View style={styles.macrosRow}>
        <ProgressBar label="calories" value={calories} max={2000} />
        <ProgressBar label="carbs" value={carbs} max={250} />
        <ProgressBar label="protein" value={protein} max={150} />
        <ProgressBar label="fat" value={fats} max={70} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  mealTypeBadge: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  mealTypeText: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  timeText: {
    fontSize: 12,
    color: "#94a3b8",
    fontWeight: "500",
  },
  mealName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 14,
    lineHeight: 22,
  },
  macrosRow: {
    flexDirection: "row",
    gap: 10,
  },
  progressContainer: {
    flex: 1,
  },
  progressLabel: {
    fontSize: 10,
    color: "#94a3b8",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  progressValue: {
    fontWeight: "700",
    fontSize: 14,
    color: "#1e293b",
    marginBottom: 6,
  },
  progressTrack: {
    height: 5,
    backgroundColor: "#f1f5f9",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
});