import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import TotalStationScene from './src/components/TotalStationScene';
import ControlPanel from './src/components/ControlPanel';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.sceneContainer}>
        <TotalStationScene />
      </View>
      <ControlPanel />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  sceneContainer: {
    flex: 1,
  },
});

