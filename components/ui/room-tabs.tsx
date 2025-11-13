import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

interface RoomTabsProps {
  activeRoom: string;
  onRoomChange: (room: string) => void;
}

export const RoomTabs: React.FC<RoomTabsProps> = ({ activeRoom, onRoomChange }) => {
  const rooms = ['Living Room', 'Kitchen', 'Bathroom', 'Garage'];
  
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {rooms.map((room) => (
        <TouchableOpacity
          key={room}
          onPress={() => onRoomChange(room)}
          style={[
            styles.tab,
            room === activeRoom && styles.tabActive
          ]}
        >
          <Text style={[
            styles.tabText,
            room === activeRoom && styles.tabTextActive
          ]}>
            {room}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  contentContainer: {
    paddingRight: 24,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 16,
  },
  tabActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  tabTextActive: {
    color: '#1F2937',
    fontWeight: '600',
  },
});