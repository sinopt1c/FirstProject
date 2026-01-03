# Fix RCTCallInvoker.h Build Error

## The Problem
The error `'React/RCTCallInvoker.h' file not found` occurs because:
1. React Native headers aren't being found properly
2. There was a duplicate `ExpoModulesCore` pod declaration in Podfile (I've already fixed this)
3. Build cache needs to be cleared

## Solution Steps

### Step 1: Clean Everything
Run these commands in Terminal:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Remove all build artifacts
rm -rf ios/build
rm -rf ios/Pods
rm -rf ios/Podfile.lock

# Clean Xcode derived data (optional but recommended)
rm -rf ~/Library/Developer/Xcode/DerivedData/GeodesyTrainingApp-*

# If node_modules has permission issues, reinstall them
# rm -rf node_modules
# npm install
```

### Step 2: Reinstall Pods
```bash
cd ios
pod deintegrate  # Remove any existing pod integration
pod install --repo-update
cd ..
```

### Step 3: Clean Xcode Build
1. Open Xcode
2. Open `ios/GeodesyTrainingApp.xcworkspace`
3. Press `Cmd + Shift + K` (Product → Clean Build Folder)
4. Close Xcode

### Step 4: Try Building Again

**Option A: Using Expo (Recommended)**
```bash
npx expo run:ios
```

**Option B: Using Xcode**
1. Open `ios/GeodesyTrainingApp.xcworkspace` in Xcode
2. Select a simulator (e.g., iPhone 15 Pro)
3. Press `Cmd + R` to build and run

## What I Fixed

I removed the duplicate `ExpoModulesCore` pod declaration from your Podfile. The line:
```ruby
pod 'ExpoModulesCore', :path => '../node_modules/expo-modules-core'
```
was removed because `use_expo_modules!` already includes it, and having it twice was causing conflicts.

## If It Still Fails

### Check React Native Version Compatibility
Expo SDK 50 should work with React Native 0.73.6. If issues persist:

```bash
# Check installed versions
npm ls expo react-native expo-modules-core

# Update Expo packages to compatible versions
npx expo install --fix
```

### Alternative: Use Expo Development Build
If Xcode build continues to fail, use Expo's build system:

```bash
# This handles the native build automatically
npx expo run:ios
```

This command:
- Builds the native iOS app
- Installs it on the simulator
- Connects to Metro bundler
- Often more reliable than manual Xcode builds

## Why This Happened

The `RCTCallInvoker.h` error typically occurs when:
1. React Native headers aren't in the search path
2. Pods aren't properly linked
3. Build cache is corrupted
4. There are duplicate pod declarations (which we fixed)

The fix I applied (removing duplicate ExpoModulesCore) should resolve the module dependency issue. The cleaning steps will ensure a fresh build.

