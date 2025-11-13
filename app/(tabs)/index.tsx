import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Header } from '@/components/ui/header';
import { GeneralInformation } from '@/components/ui/general-info';
import { RoomTabs } from '@/components/ui/room-tabs';
import { DevicesGrid } from '@/components/ui/devices-grid';
import { BottomNavigation } from '@/components/ui/bottom-navigation';

interface Device {
  id: number;
  name: string;
  brand: string;
  icon: string;
  isOn: boolean;
}

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeRoom, setActiveRoom] = useState<string>('Living Room');
  const [devices, setDevices] = useState<Device[]>([
    { id: 1, name: 'Light Bulbs', brand: 'Philips Fun 2', icon: '💡', isOn: true },
    { id: 2, name: 'Television', brand: 'Xiaomi Smart Tv', icon: '📺', isOn: true },
    { id: 3, name: 'Light Bulbs', brand: 'Philips Fun 2', icon: '💡', isOn: true },
    { id: 4, name: 'Light Bulbs', brand: 'Philips Fun 2', icon: '💡', isOn: true },
  ]);

  const toggleDevice = (id: number) => {
    setDevices(prevDevices => 
      prevDevices.map(device => 
        device.id === id ? { ...device, isOn: !device.isOn } : device
      )
    );
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    console.log('Active tab:', tab);
  };

  const handleRoomChange = (room: string) => {
    setActiveRoom(room);
    console.log('Active room:', room);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F9FF" />
      <View style={styles.container}>
        <View style={styles.content}>
          <Header />
          <GeneralInformation />
          <RoomTabs activeRoom={activeRoom} onRoomChange={handleRoomChange} />
        </View>
        
        <DevicesGrid devices={devices} onToggleDevice={toggleDevice} />
        
        <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  content: {
    padding: 24,
    paddingBottom: 16,
  },
});