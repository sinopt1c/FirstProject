import React, { Suspense } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment } from '@react-three/drei';
import { useTotalStationStore } from '../store/useTotalStationStore';
import TotalStationModel from './TotalStationModel';

// Camera component for different view modes
function Camera({ viewMode }: { viewMode: 'thirdPerson' | 'telescope' }) {
  if (viewMode === 'telescope') {
    // Telescope view: camera positioned at eyepiece looking through telescope
    return (
      <PerspectiveCamera
        makeDefault
        position={[0, 0.4, -0.1]}
        fov={50}
        near={0.01}
        far={1000}
      />
    );
  } else {
    // Third person view: camera positioned to view the instrument
    return (
      <PerspectiveCamera
        makeDefault
        position={[1.5, 1.2, 1.5]}
        fov={60}
        near={0.1}
        far={1000}
      />
    );
  }
}

// Lighting setup
function Lighting() {
  return (
    <>
      {/* Main directional light (sun) */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {/* Fill light */}
      <directionalLight position={[-3, 2, -3]} intensity={0.3} />
      {/* Ambient light */}
      <ambientLight intensity={0.4} />
      {/* Point light for display glow */}
      <pointLight position={[0, 0.44, 0.31]} intensity={0.5} color="#00ff88" />
    </>
  );
}

// Loading fallback
function LoadingFallback() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#00ff88" />
    </View>
  );
}

export default function TotalStationScene() {
  const {
    viewMode,
    horizontalAngle,
    verticalAngle,
    horizontalScrewRotation,
    verticalScrewRotation,
    focusLevel,
  } = useTotalStationStore();

  return (
    <View style={styles.container}>
      <Canvas
        style={styles.canvas}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
        shadows
      >
        <Suspense fallback={null}>
          {/* Camera */}
          <Camera viewMode={viewMode} />

          {/* Lighting */}
          <Lighting />

          {/* Environment (optional - adds realistic lighting) */}
          <Environment preset="sunset" />

          {/* Grid helper for reference */}
          {viewMode === 'thirdPerson' && (
            <Grid
              args={[10, 10]}
              cellColor="#333333"
              sectionColor="#555555"
              cellThickness={0.5}
              sectionThickness={1}
              position={[0, 0, 0]}
            />
          )}

          {/* TS60 Total Station Model */}
          <TotalStationModel
            horizontalAngle={horizontalAngle}
            verticalAngle={verticalAngle}
            horizontalScrewRotation={horizontalScrewRotation}
            verticalScrewRotation={verticalScrewRotation}
            focusLevel={focusLevel}
            viewMode={viewMode}
          />

          {/* Orbit controls for third person view */}
          {viewMode === 'thirdPerson' && (
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={0.5}
              maxDistance={5}
              minPolarAngle={0}
              maxPolarAngle={Math.PI / 2}
              target={[0, 0.3, 0]}
            />
          )}
        </Suspense>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  canvas: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
});
