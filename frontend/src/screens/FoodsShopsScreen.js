
import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView
} from "react-native";
import colors from "../constants/colors";

export default function FoodsShopsScreen({ navigation }) {
  const [category, setCategory] = useState("Dining");

  const places = {
    Dining: [
      { name: "Costa Coffee", time: "6 AM – 10 PM", rating: "4.5 ⭐", icon: "☕" },
      { name: "Starbucks", time: "6 AM – 12 AM", rating: "4.6 ⭐", icon: "🥤" },
      { name: "Food Court", time: "7 AM – 11 PM", rating: "4.3 ⭐", icon: "🍔" },
    ],
    Shopping: [
      { name: "Duty Free Shop", time: "Open 24 hours", rating: "4.5 ⭐", icon: "🛍️" },
      { name: "Travel Essentials", time: "6 AM – 10 PM", rating: "4.2 ⭐", icon: "🎒" },
    ],
    Services: [
      { name: "Airport Lounge", time: "Open 24 hours", rating: "4.7 ⭐", icon: "🛋️" },
      { name: "Information Desk", time: "Open 24 hours", rating: "4.4 ⭐", icon: "ℹ️" },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹  Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Foods & Shops</Text>
      <Text style={styles.subtitle}>Explore airport facilities</Text>

      <View style={styles.tabs}>
        {["Dining", "Shopping", "Services"].map(item => (
          <TouchableOpacity
            key={item}
            style={[styles.tab, category === item && styles.activeTab]}
            onPress={() => setCategory(item)}
          >
            <Text style={[
              styles.tabText,
              category === item && styles.activeText
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {places[category].map((place, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.icon}>{place.icon}</Text>
          <View style={styles.details}>
            <Text style={styles.name}>{place.name}</Text>
            <Text style={styles.time}>Open · {place.time}</Text>
            <Text style={styles.rating}>{place.rating}</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.mapButton}>
        <Text style={styles.mapText}>📍  View Map</Text>
      </TouchableOpacity>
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
  tabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  tab: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 20,
    width: "31%",
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: colors.secondary,
  },
  tabText: {
    color: colors.primary,
    fontWeight: "600",
  },
  activeText: {
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },
  icon: {
    fontSize: 35,
    marginRight: 15,
  },
  details: {
    flex: 1,
  },
  name: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 16,
  },
  time: {
    color: colors.gray,
    marginTop: 5,
  },
  rating: {
    color: colors.secondary,
    marginTop: 4,
  },
  mapButton: {
    backgroundColor: "#DDF1FA",
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  mapText: {
    color: colors.primary,
    fontWeight: "bold",
  },
});
