import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { DeviceCard } from './device-card';

interface Device {
  id: number;
  name: string;
  brand: string;
  icon: string;
  isOn: boolean;
}

interface DevicesGridProps {
  devices: Device[];
  onToggleDevice: (id: number) => void;
}

export const DevicesGrid: React.FC<DevicesGridProps> = ({ devices, onToggleDevice }) => {
  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.grid}>
        {devices.map((device) => (
          <DeviceCard 
            key={device.id} 
            device={device} 
            onToggle={onToggleDevice}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  contentContainer: {
    paddingBottom: 96,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});