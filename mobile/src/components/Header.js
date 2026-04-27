import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Header({
  selectedDate,
  onDateChange,
  setIsLoggedIn,
}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const stored = await AsyncStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    setIsLoggedIn(false);
  };

  // 🔹 Format date
  const toLocalDateStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  // 🔹 Generate 7 days
  const generateDays = () => {
    const center = new Date(selectedDate + "T00:00:00");
    const arr = [];

    for (let i = -3; i <= 3; i++) {
      const d = new Date(center);
      d.setDate(d.getDate() + i);

      const fullDate = toLocalDateStr(d);

      arr.push({
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
        date: d.getDate(),
        fullDate,
        active: fullDate === selectedDate,
      });
    }

    return arr;
  };

  const days = generateDays();

  // 🔹 Dynamic title
  const getTitle = () => {
    const today = new Date().toISOString().split("T")[0];

    if (selectedDate === today) return "Today";

    return new Date(selectedDate).toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
    });
  };

  return (
    <View style={styles.headerContainer}>
      {/* 🔹 TOP ROW */}
      <View style={styles.topRow}>
        {/* LEFT */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>
            {user ? `Hi, ${user.name.split(" ")[0]} 👋` : getTitle()}
          </Text>

          <Text style={styles.dateText}>
            {getTitle()}
          </Text>
        </View>

        {/* RIGHT ICONS */}
        <View style={styles.iconsRow}>
          
          {/* ⚡ streak */}
          <View style={styles.streakBadge}>
            <Text style={styles.streakIcon}>⚡</Text>
            <Text style={styles.streakCount}>1</Text>
          </View>

          {/* 🔓 logout */}
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.iconButton}
            activeOpacity={0.7}
          >
            <Text style={styles.iconText}>🔓</Text>
          </TouchableOpacity>

          {/* 🔗 share */}
          <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
            <Text style={styles.iconText}>🔗</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* 🔹 CALENDAR STRIP */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.calendarContainer}
      >
        <View style={styles.calendarRow}>
          {days.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => onDateChange(item.fullDate)}
              activeOpacity={0.7}
              style={[
                styles.calendarDay,
                item.active && styles.calendarDayActive,
              ]}
            >
              <Text
                style={[
                  styles.calendarDayLabel,
                  item.active && styles.calendarDayLabelActive,
                ]}
              >
                {item.day}
              </Text>

              <Text
                style={[
                  styles.calendarDayNumber,
                  item.active && styles.calendarDayNumberActive,
                ]}
              >
                {item.date}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#fff",
    paddingTop: 52,
    paddingBottom: 14,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  greetingSection: {},
  greetingText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e293b",
    letterSpacing: 0.2,
  },
  dateText: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 2,
    fontWeight: "500",
  },
  iconsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fef3c7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  streakIcon: {
    fontSize: 14,
  },
  streakCount: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "700",
    color: "#92400e",
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 16,
  },
  calendarContainer: {
    paddingRight: 10,
  },
  calendarRow: {
    flexDirection: "row",
    gap: 8,
  },
  calendarDay: {
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "#f8fafc",
    minWidth: 48,
  },
  calendarDayActive: {
    backgroundColor: "#4f46e5",
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  calendarDayLabel: {
    fontSize: 11,
    color: "#94a3b8",
    fontWeight: "500",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  calendarDayLabelActive: {
    color: "rgba(255,255,255,0.8)",
  },
  calendarDayNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#334155",
  },
  calendarDayNumberActive: {
    color: "#fff",
  },
});