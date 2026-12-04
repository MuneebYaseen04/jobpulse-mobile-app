import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function JobHeader({
  title = "Find your next opportunity",
  subtitle = "Fresh opportunities, all in one place.",
}) {
  return (
    <View style={styles.header}>
      <Text style={styles.brand}>JobPulse</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 12, paddingBottom: 20 },
  brand: {
    color: "#155EEF",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 0.5,
    marginBottom: 15,
  },
  title: { color: "#101828", fontSize: 25, fontWeight: "900", lineHeight: 32 },
  subtitle: { color: "#667085", fontSize: 13, marginTop: 6 },
});
