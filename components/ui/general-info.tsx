import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const GeneralInformation: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>General Information</Text>
      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.weatherIcon}>🌧️</Text>
          <Text style={styles.label}>Rainy</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.tempValue}>25°C</Text>
          <Text style={styles.tempLabel}>Indoor Temp.</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.tempValue}>25°C</Text>
          <Text style={styles.tempLabel}>Outdoor Temp.</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoItem: {
    alignItems: 'center',
  },
  weatherIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: '#6B7280',
  },
  tempValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  tempLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});