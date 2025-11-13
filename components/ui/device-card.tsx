import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Device {
  id: number;
  name: string;
  brand: string;
  icon: string;
  isOn: boolean;
}

interface DeviceCardProps {
  device: Device;
  onToggle: (id: number) => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ device, onToggle }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{device.icon}</Text>
        <TouchableOpacity
          onPress={() => onToggle(device.id)}
          style={[
            styles.toggle,
            device.isOn ? styles.toggleOn : styles.toggleOff
          ]}
          activeOpacity={0.7}
        >
          <View style={[
            styles.toggleCircle,
            device.isOn && styles.toggleCircleOn
          ]} />
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{device.name}</Text>
        <Text style={styles.brand}>{device.brand}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 20,
    width: '48%',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  icon: {
    fontSize: 36,
  },
  toggle: {
    width: 48,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    position: 'relative',
  },
  toggleOn: {
    backgroundColor: '#3B82F6',
  },
  toggleOff: {
    backgroundColor: '#D1D5DB',
  },
  toggleCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    position: 'absolute',
    left: 2,
  },
  toggleCircleOn: {
    left: 26,
  },
  info: {
    gap: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  brand: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});