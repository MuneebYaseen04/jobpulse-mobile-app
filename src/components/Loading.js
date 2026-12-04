import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Loading({ message = 'Loading jobs...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#155EEF" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { padding: 35, alignItems: 'center' }, text: { color: '#667085', marginTop: 12, fontSize: 13 } });
