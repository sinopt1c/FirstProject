# Clean and Rebuild Instructions

The file has been patched, but Xcode might be using cached build artifacts. Follow these steps:

## Step 1: Clean Everything

Run these commands in Terminal:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean Xcode derived data
rm -rf ~/Library/Developer/Xcode/DerivedData/GeodesyTrainingApp-*

# Clean iOS build artifacts
rm -rf ios/build

# Clean Pods (if you can - some files might be locked)
cd ios
rm -rf Pods Podfile.lock
cd ..
```

## Step 2: Reinstall Pods

```bash
cd ios
pod install
cd ..
```

## Step 3: Verify the Patch

Check that the file is patched:

```bash
grep -A 2 "RCTCallInvoker" node_modules/expo-modules-core/ios/JSI/EXJavaScriptRuntime.h
```

You should see:
```
// RCTCallInvoker.h was removed in React Native 0.73.6 - using ReactCommon/CallInvoker.h instead
#import <ReactCommon/CallInvoker.h>
```

NOT:
```
#import <React/RCTCallInvoker.h>
```

## Step 4: Build Again

```bash
npx expo run:ios
```

## If It Still Fails

If you still see the error, the Pods headers might be symlinks. Try:

```bash
# Manually patch the Pods headers
sed -i '' 's/#import <React\/RCTCallInvoker.h>/\/\/ RCTCallInvoker.h was removed in React Native 0.73.6\n#import <ReactCommon\/CallInvoker.h>/' ios/Pods/Headers/Public/ExpoModulesCore/ExpoModulesCore/EXJavaScriptRuntime.h
sed -i '' 's/#import <React\/RCTCallInvoker.h>/\/\/ RCTCallInvoker.h was removed in React Native 0.73.6\n#import <ReactCommon\/CallInvoker.h>/' ios/Pods/Headers/Private/ExpoModulesCore/ExpoModulesCore/EXJavaScriptRuntime.h

# Then rebuild
npx expo run:ios
```

