# Fixing Memory Corruption Crash

## The Problem
The app crashes with memory corruption in `convertFollyDynamicToId` at line 35. This happens when React Native tries to convert JavaScript values to Objective-C objects for native module calls.

The crash address `0x64656c6280` is in a GPU Carveout reserved region, indicating invalid memory access.

## Possible Causes
1. **Patch causing memory corruption** - One of our patches might be corrupting memory
2. **Compatibility issue** - React Native 0.73.6 + Expo SDK 50 might have incompatibilities
3. **Native module initialization** - A native module is being called with invalid parameters

## Solution 1: Remove All Patches Temporarily

Try removing patches to see if they're causing the issue:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Backup patches
mkdir -p patches_backup
cp -r patches/* patches_backup/

# Remove patches
rm -rf patches/*

# Update package.json to skip patch-package
# (Already done - postinstall is disabled)

# Clean and rebuild
rm -rf ios/build ios/Pods ios/Podfile.lock
rm -rf ~/Library/Developer/Xcode/DerivedData/GeodesyTrainingApp-*

cd ios
pod install
cd ..

npx expo run:ios
```

## Solution 2: Check Expo/React Native Compatibility

The combination of Expo SDK 50 and React Native 0.73.6 might have issues. Try:

```bash
# Check current versions
npm ls expo react-native

# Try updating to latest compatible versions
npx expo install --fix

# Or try a different Expo SDK version
npx expo install expo@latest
```

## Solution 3: Use Expo Go Instead

If development build continues to crash, try using Expo Go:

```bash
# Install Expo Go on simulator
npx expo client:install:ios

# Run with Expo Go
npx expo start
# Then press 'i' to open in Expo Go
```

## Solution 4: Check for Known Issues

This might be a known issue with:
- React Native 0.73.6 + Expo SDK 50
- iOS 26.2 simulator
- M3 Mac architecture

Check Expo GitHub issues or React Native issues for similar crashes.

