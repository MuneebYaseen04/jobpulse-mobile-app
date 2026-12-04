import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { formatDate } from "../utils/formatDate";

export default function JobDetailsScreen({ route }) {
  const { job } = route.params;
  const [copied, setCopied] = useState(false);

  const copyDescription = async () => {
    await Clipboard.setStringAsync(job.description || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <ScrollView style={styles.safe} contentContainerStyle={styles.container}>
      {job.media_url ? (
        <Image
          source={{ uri: job.media_url }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : null}
      <View style={styles.card}>
        <View style={styles.metaRow}>
          <Text
            style={[
              styles.type,
              job.type === "Internship" && styles.internship,
            ]}
          >
            {job.type}
          </Text>
          <Text style={styles.date}>{formatDate(job.created_at)}</Text>
        </View>
        <Text style={styles.title}>{job.title}</Text>
        <Text style={styles.label}>Job description</Text>
        <Text selectable style={styles.description}>
          {job.description}
        </Text>
        <Pressable onPress={copyDescription} style={styles.copyButton}>
          <Text style={styles.copyText}>
            {copied ? "Copied!" : "Copy description"}
          </Text>
        </Pressable>
        <Text style={styles.note}>
          This listing is provided for information. JobPulse does not accept
          applications inside the app.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F7FB" },
  container: { padding: 18, paddingBottom: 35 },
  image: {
    width: "100%",
    height: 210,
    borderRadius: 18,
    marginBottom: 16,
    backgroundColor: "#E9EEF6",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8ECF3",
    padding: 18,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  type: {
    color: "#155EEF",
    backgroundColor: "#EAF1FF",
    borderRadius: 20,
    overflow: "hidden",
    paddingHorizontal: 11,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: "800",
  },
  internship: { color: "#087443", backgroundColor: "#E7F8EF" },
  date: { color: "#8993A4", fontSize: 11 },
  title: {
    color: "#101828",
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "900",
    marginBottom: 22,
  },
  label: { color: "#344054", fontWeight: "800", fontSize: 14, marginBottom: 9 },
  description: { color: "#475467", fontSize: 14, lineHeight: 23 },
  copyButton: {
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: "#155EEF",
    alignItems: "center",
    paddingVertical: 14,
  },
  copyText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  note: {
    color: "#98A2B3",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 18,
    textAlign: "center",
  },
});
