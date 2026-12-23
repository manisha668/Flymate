
import React from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView
} from "react-native";
import colors from "../constants/colors";

export default function NotificationsScreen({ navigation }) {
  const notifications = [
    {
      icon: "✈️",
      title: "Flight Update",
      message: "Your flight AI 302 is on time.",
      time: "10 minutes ago",
    },
    {
      icon: "🚪",
      title: "Boarding Reminder",
      message: "Boarding at Gate 24 starts at 6:10 PM.",
      time: "20 minutes ago",
    },
    {
      icon: "🧳",
      title: "Baggage Update",
      message: "Your baggage has been loaded.",
      time: "30 minutes ago",
    },
    {
      icon: "📍",
      title: "Airport Reminder",
      message: "Please proceed to the security check.",
      time: "1 hour ago",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹  Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.subtitle}>Stay updated throughout your journey.</Text>

      {notifications.map((item, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.icon}>{item.icon}</Text>

          <View style={styles.details}>
            <Text style={styles.heading}>{item.title}</Text>
            <Text style={styles.message}>{item.message}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  back: {
    color: colors.primary,
    fontSize: 17,
    marginTop: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 20,
  },
  subtitle: {
    color: colors.gray,
    marginTop: 6,
    marginBottom: 22,
  },
  card: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    marginBottom: 14,
  },
  icon: {
    fontSize: 28,
    marginRight: 15,
  },
  details: {
    flex: 1,
  },
  heading: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 16,
  },
  message: {
    color: colors.text,
    marginTop: 6,
    lineHeight: 21,
  },
  time: {
    color: colors.gray,
    fontSize: 12,
    marginTop: 8,
  },
});
