import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useTotalStationStore } from '../store/useTotalStationStore';

const { width } = Dimensions.get('window');

export default function ControlPanel() {
  const {
    isPoweredOn,
    screenContent,
    viewMode,
    horizontalAngle,
    verticalAngle,
    setPowerState,
    setViewMode,
    adjustHorizontalAngle,
    adjustVerticalAngle,
    adjustHorizontalScrew,
    adjustVerticalScrew,
    adjustFocus,
  } = useTotalStationStore();

  const formatAngle = (angle: number) => {
    const degrees = Math.floor(angle);
    const minutes = Math.floor((angle - degrees) * 60);
    const seconds = Math.floor(((angle - degrees) * 60 - minutes) * 60);
    return `${degrees}°${minutes}'${seconds}"`;
  };

  const formatAngleCompact = (angle: number) => {
    const degrees = Math.floor(angle);
    const minutes = Math.floor((angle - degrees) * 60);
    const seconds = Math.floor(((angle - degrees) * 60 - minutes) * 60);
    return `${String(degrees).padStart(3, '0')}°${String(minutes).padStart(2, '0')}'${String(seconds).padStart(2, '0')}"`;
  };

  return (
    <View style={styles.container}>
      {/* TS60 Style Display Screen */}
      <View style={styles.screenContainer}>
        <View style={[styles.screen, !isPoweredOn && styles.screenOff]}>
          {isPoweredOn ? (
            <>
              {/* Status Bar */}
              <View style={styles.statusBar}>
                <Text style={styles.statusText}>TS60</Text>
                <Text style={styles.statusText}>●</Text>
                <Text style={styles.statusText}>READY</Text>
              </View>

              {/* Main Content Area */}
              <View style={styles.contentArea}>
                {/* Angle Display - TS60 Style */}
                <View style={styles.angleSection}>
                  <View style={styles.angleRow}>
                    <Text style={styles.angleLabel}>Hz:</Text>
                    <Text style={styles.angleValueLarge}>
                      {formatAngleCompact(horizontalAngle)}
                    </Text>
                  </View>
                  <View style={styles.angleRow}>
                    <Text style={styles.angleLabel}>V:</Text>
                    <Text style={styles.angleValueLarge}>
                      {formatAngleCompact(verticalAngle)}
                    </Text>
                  </View>
                </View>

                {/* Status/Info Line */}
                <View style={styles.infoLine}>
                  <Text style={styles.infoText}>{screenContent}</Text>
                </View>
              </View>

              {/* Function Key Labels (F1-F6) */}
              <View style={styles.functionKeyRow}>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F1</Text>
                </View>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F2</Text>
                </View>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F3</Text>
                </View>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F4</Text>
                </View>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F5</Text>
                </View>
                <View style={styles.functionKeyLabel}>
                  <Text style={styles.functionKeyText}>F6</Text>
                </View>
              </View>
            </>
          ) : (
            <View style={styles.offScreen}>
              <Text style={styles.offText}>LEICA</Text>
              <Text style={styles.offTextSmall}>TS60</Text>
            </View>
          )}
        </View>
      </View>

      {/* TS60 Style Keypad */}
      <View style={styles.keypad}>
        {/* Function Keys Row (F1-F6) */}
        <View style={styles.keypadRow}>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Measure');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F1</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Stakeout');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F2</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Programs');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F3</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Settings');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F4</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Data');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F5</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.functionButton, !isPoweredOn && styles.buttonDisabled]}
            disabled={!isPoweredOn}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setScreenContent('Tools');
              }
            }}
          >
            <Text style={styles.functionButtonText}>F6</Text>
          </TouchableOpacity>
        </View>

        {/* Navigation and Control Row */}
        <View style={styles.controlRow}>
          {/* Left side - Power and Menu */}
          <View style={styles.leftControls}>
            <TouchableOpacity
              style={[styles.button, styles.powerButton]}
              onPress={() => setPowerState(!isPoweredOn)}
            >
              <Text style={styles.buttonText}>PWR</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.menuButton, !isPoweredOn && styles.buttonDisabled]}
              onPress={() => {
                if (isPoweredOn) {
                  useTotalStationStore.getState().setScreenContent('Menu');
                  useTotalStationStore.getState().setCurrentMenu('main');
                }
              }}
              disabled={!isPoweredOn}
            >
              <Text style={styles.buttonText}>MENU</Text>
            </TouchableOpacity>
          </View>

          {/* Center - Navigation Pad */}
          <View style={styles.navContainer}>
            <TouchableOpacity
              style={[styles.navButton, styles.navUp, !isPoweredOn && styles.buttonDisabled]}
              disabled={!isPoweredOn}
              onPress={() => adjustVerticalAngle(1)}
            >
              <Text style={styles.navText}>↑</Text>
            </TouchableOpacity>
            <View style={styles.navRow}>
              <TouchableOpacity
                style={[styles.navButton, styles.navLeft, !isPoweredOn && styles.buttonDisabled]}
                disabled={!isPoweredOn}
                onPress={() => adjustHorizontalAngle(-1)}
              >
                <Text style={styles.navText}>←</Text>
              </TouchableOpacity>
              <View style={styles.navCenter}>
                <Text style={styles.navCenterText}>OK</Text>
              </View>
              <TouchableOpacity
                style={[styles.navButton, styles.navRight, !isPoweredOn && styles.buttonDisabled]}
                disabled={!isPoweredOn}
                onPress={() => adjustHorizontalAngle(1)}
              >
                <Text style={styles.navText}>→</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={[styles.navButton, styles.navDown, !isPoweredOn && styles.buttonDisabled]}
              disabled={!isPoweredOn}
              onPress={() => adjustVerticalAngle(-1)}
            >
              <Text style={styles.navText}>↓</Text>
            </TouchableOpacity>
          </View>

          {/* Right side - Measure and Enter */}
          <View style={styles.rightControls}>
            <TouchableOpacity
              style={[styles.button, styles.measureButton, !isPoweredOn && styles.buttonDisabled]}
              onPress={() => {
                if (isPoweredOn) {
                  useTotalStationStore.getState().setScreenContent('Measuring...');
                }
              }}
              disabled={!isPoweredOn}
            >
              <Text style={styles.buttonText}>MEAS</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.enterButton, !isPoweredOn && styles.buttonDisabled]}
              disabled={!isPoweredOn}
            >
              <Text style={styles.buttonText}>ENT</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Row - Additional Controls */}
        <View style={styles.bottomRow}>
          <TouchableOpacity
            style={[styles.button, styles.escapeButton, !isPoweredOn && styles.buttonDisabled]}
            onPress={() => {
              if (isPoweredOn) {
                useTotalStationStore.getState().setCurrentMenu(null);
                useTotalStationStore.getState().setScreenContent('Total Station Ready');
              }
            }}
            disabled={!isPoweredOn}
          >
            <Text style={styles.buttonText}>ESC</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.viewButton, !isPoweredOn && styles.buttonDisabled]}
            onPress={() => {
              if (isPoweredOn) {
                setViewMode(viewMode === 'thirdPerson' ? 'telescope' : 'thirdPerson');
              }
            }}
            disabled={!isPoweredOn}
          >
            <Text style={styles.buttonText}>
              {viewMode === 'thirdPerson' ? 'TEL' : '3D'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a2e', // TS60 dark blue-gray background
    borderTopWidth: 2,
    borderTopColor: '#2a2a3e',
    padding: 12,
    maxHeight: '45%',
  },
  screenContainer: {
    marginBottom: 15,
    alignItems: 'center',
  },
  screen: {
    width: width * 0.95,
    height: 160,
    backgroundColor: '#0a0a1a', // Very dark blue-black (TS60 screen color)
    borderRadius: 4,
    padding: 12,
    borderWidth: 2,
    borderColor: '#2a3a4a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  screenOff: {
    backgroundColor: '#000000',
    borderColor: '#1a1a1a',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3a4a',
  },
  statusText: {
    color: '#00ff88', // TS60 green color
    fontSize: 11,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  contentArea: {
    flex: 1,
    justifyContent: 'center',
  },
  angleSection: {
    marginBottom: 12,
  },
  angleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  angleLabel: {
    color: '#88ccaa', // Lighter green for labels
    fontSize: 14,
    fontFamily: 'monospace',
    fontWeight: '600',
    width: 35,
  },
  angleValueLarge: {
    color: '#00ff88', // Bright TS60 green
    fontSize: 20,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  infoLine: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#2a3a4a',
  },
  infoText: {
    color: '#88ccaa',
    fontSize: 12,
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  functionKeyRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#2a3a4a',
  },
  functionKeyLabel: {
    flex: 1,
    alignItems: 'center',
  },
  functionKeyText: {
    color: '#ffaa00', // TS60 amber/orange for function keys
    fontSize: 10,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  offScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offText: {
    color: '#444444',
    fontSize: 24,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  offTextSmall: {
    color: '#333333',
    fontSize: 16,
    fontFamily: 'monospace',
    marginTop: 4,
    letterSpacing: 1,
  },
  keypad: {
    gap: 10,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  leftControls: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
  },
  rightControls: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
    justifyContent: 'flex-end',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  functionButton: {
    flex: 1,
    backgroundColor: '#2a2a3e',
    padding: 8,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3a4a5a',
    minHeight: 36,
  },
  functionButtonText: {
    color: '#ffaa00', // Amber for function keys
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  button: {
    flex: 1,
    backgroundColor: '#2a2a3e',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3a4a5a',
    minHeight: 42,
    maxWidth: 80,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  powerButton: {
    backgroundColor: '#4a0000',
    borderColor: '#6a0000',
  },
  menuButton: {
    backgroundColor: '#003a4a',
    borderColor: '#005a6a',
  },
  measureButton: {
    backgroundColor: '#004a00',
    borderColor: '#006a00',
  },
  enterButton: {
    backgroundColor: '#004a00',
    borderColor: '#006a00',
  },
  escapeButton: {
    backgroundColor: '#4a0000',
    borderColor: '#6a0000',
    minWidth: 80,
  },
  viewButton: {
    backgroundColor: '#4a4a00',
    borderColor: '#6a6a00',
    minWidth: 80,
  },
  navContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navButton: {
    width: 36,
    height: 36,
    backgroundColor: '#2a2a3e',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3a4a5a',
  },
  navText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navCenter: {
    width: 36,
    height: 36,
    backgroundColor: '#004a00',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#006a00',
  },
  navCenterText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  navUp: {
    marginBottom: 4,
  },
  navDown: {
    marginTop: 4,
  },
});
