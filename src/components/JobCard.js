import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDate } from '../utils/formatDate';

export default function JobCard({ job, onPress }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      {job.media_url ? (
        <Image source={{ uri: job.media_url }} style={styles.image} resizeMode="cover" />
      ) : null}
      <View style={styles.content}>
        <View style={styles.metaRow}>
          <Text style={[styles.type, job.type === 'Internship' && styles.internship]}>{job.type}</Text>
          <Text style={styles.date}>{formatDate(job.created_at)}</Text>
        </View>
        <Text style={styles.title}>{job.title}</Text>
        <Text style={styles.description} numberOfLines={3}>{job.description}</Text>
        <Text style={styles.readMore}>View details  →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#E8ECF3' },
  pressed: { opacity: 0.88 },
  image: { width: '100%', height: 180, backgroundColor: '#E9EEF6' },
  content: { padding: 16 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  type: { color: '#155EEF', backgroundColor: '#EAF1FF', overflow: 'hidden', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 5, fontSize: 11, fontWeight: '800' },
  internship: { color: '#087443', backgroundColor: '#E7F8EF' },
  date: { color: '#8993A4', fontSize: 11 },
  title: { color: '#182230', fontSize: 18, fontWeight: '800', marginBottom: 7 },
  description: { color: '#667085', fontSize: 13, lineHeight: 20 },
  readMore: { color: '#155EEF', fontWeight: '800', fontSize: 13, marginTop: 13 }
});
