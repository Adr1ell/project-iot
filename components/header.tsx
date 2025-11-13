import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Header = () => {
  return (
    <div className="flex justify-between items-start mb-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">HI,</h1>
        <h1 className="text-2xl font-bold text-gray-800">DIOCTA</h1>
      </div>
      <div className="bg-blue-500 p-3 rounded-2xl">
        <span className="text-white text-xl">🔔</span>
      </div>
    </div>
  );
};