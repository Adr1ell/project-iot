import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>HI,</Text>
        <Text style={styles.greeting}>DIOCTA</Text>
      </View>
      <TouchableOpacity style={styles.notificationButton}>
        <Text style={styles.notificationIcon}>🔔</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  notificationButton: {
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 16,
  },
  notificationIcon: {
    fontSize: 20,
  },
});