import { View, Text, StyleSheet } from "react-native";

export default function SummaryCard({ summary }) {
  if (!summary) return null;

  const { consumed, targets, remaining } = summary;

  return (
    <View style={styles.container}>
      
      {/* 🔔 Reminder Banner */}
      <View style={styles.reminderBanner}>
        <View style={styles.reminderLeft}>
          <Text style={styles.reminderIcon}>⏰</Text>
          <View>
            <Text style={styles.reminderTitle}>
              Stay on track every day
            </Text>
            <Text style={styles.reminderSubtitle}>
              Tap to set daily reminders
            </Text>
          </View>
        </View>
        <Text style={styles.reminderArrow}>›</Text>
      </View>

      {/* 🔹 Cards Row */}
      <View style={styles.cardsRow}>
        
        {/* 🔥 Calories Card */}
        <View style={styles.caloriesCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderIcon}>🔥</Text>
            <Text style={styles.cardHeaderTitle}>Calories</Text>
          </View>

          <View style={styles.cardContent}>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {consumed?.calories || 0}
              </Text>
              <Text style={styles.statLabel}>Food</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Exercise</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.remainingValue]}>
                {remaining?.calories || 0}
              </Text>
              <Text style={styles.statLabel}>Left</Text>
            </View>

          </View>
        </View>

        {/* 🥗 Macros Card */}
        <View style={styles.macrosCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderIcon}>🧬</Text>
            <Text style={styles.cardHeaderTitle}>Macros</Text>
          </View>

          <View style={styles.cardContent}>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {consumed?.carbs || 0}
                <Text style={styles.statTarget}>/{targets?.carbs || 0}</Text>
              </Text>
              <Text style={styles.statLabel}>Carbs</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {consumed?.protein || 0}
                <Text style={styles.statTarget}>/{targets?.protein || 0}</Text>
              </Text>
              <Text style={styles.statLabel}>Protein</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {consumed?.fats || 0}
                <Text style={styles.statTarget}>/{targets?.fats || 0}</Text>
              </Text>
              <Text style={styles.statLabel}>Fat</Text>
            </View>

          </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  reminderBanner: {
    backgroundColor: "#fefce8",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#fef08a",
  },
  reminderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  reminderIcon: {
    fontSize: 22,
  },
  reminderTitle: {
    fontWeight: "700",
    fontSize: 14,
    color: "#854d0e",
  },
  reminderSubtitle: {
    fontSize: 12,
    color: "#a16207",
    marginTop: 2,
  },
  reminderArrow: {
    fontSize: 24,
    color: "#ca8a04",
    fontWeight: "300",
  },
  cardsRow: {
    flexDirection: "row",
    gap: 12,
  },
  caloriesCard: {
    flex: 1,
    backgroundColor: "#eff6ff",
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  macrosCard: {
    flex: 1,
    backgroundColor: "#f5f3ff",
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#ede9fe",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 6,
  },
  cardHeaderIcon: {
    fontSize: 16,
  },
  cardHeaderTitle: {
    fontWeight: "700",
    fontSize: 14,
    color: "#1e293b",
    letterSpacing: 0.2,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontWeight: "800",
    fontSize: 15,
    color: "#1e293b",
  },
  statTarget: {
    fontWeight: "500",
    fontSize: 11,
    color: "#94a3b8",
  },
  remainingValue: {
    color: "#4f46e5",
  },
  statLabel: {
    fontSize: 10,
    color: "#64748b",
    marginTop: 4,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#cbd5e1",
    opacity: 0.4,
  },
});