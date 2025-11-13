import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface NavButtonProps {
  tab: string;
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isMic?: boolean;
}

const NavButton: React.FC<NavButtonProps> = ({ 
  tab, 
  iconName, 
  label, 
  activeTab, 
  onTabChange, 
  isMic = false 
}) => {
  if (isMic) {
    return (
      <TouchableOpacity
        onPress={() => onTabChange(tab)}
        style={styles.micButton}
        activeOpacity={0.8}
      >
        <Ionicons name={iconName} size={28} color="white" />
      </TouchableOpacity>
    );
  }

  const isActive = activeTab === tab;

  return (
    <TouchableOpacity
      onPress={() => onTabChange(tab)}
      style={styles.navButton}
      activeOpacity={0.7}
    >
      <Ionicons 
        name={iconName} 
        size={24} 
        color={isActive ? '#3B82F6' : '#9CA3AF'}
      />
      <Text style={[
        styles.navLabel,
        isActive && styles.navLabelActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.container}>
      <View style={styles.navContent}>
        <NavButton 
          tab="home" 
          iconName="home" 
          label="Home" 
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <NavButton 
          tab="camera" 
          iconName="camera" 
          label="Camera" 
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <View style={styles.spacer} />
        <NavButton 
          tab="graph" 
          iconName="bar-chart" 
          label="Graphchart" 
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
        <NavButton 
          tab="settings" 
          iconName="settings" 
          label="Setting" 
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </View>
      <NavButton 
        tab="mic" 
        iconName="mic" 
        label="" 
        activeTab={activeTab}
        onTabChange={onTabChange}
        isMic={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 32,
    paddingTop: 8,
    paddingBottom: 24,
  },
  navContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    alignItems: 'center',
    gap: 4,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
    marginTop: 4,
  },
  navLabelActive: {
    color: '#3B82F6',
  },
  spacer: {
    width: 60,
  },
  micButton: {
    position: 'absolute',
    left: '50%',
    bottom: 40,
    marginLeft: -28,
    backgroundColor: '#3B82F6',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});