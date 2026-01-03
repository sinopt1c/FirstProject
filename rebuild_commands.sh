#!/bin/bash
# Clean everything
rm -rf ios/build
rm -rf ios/Pods
rm -rf ios/Podfile.lock
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods
cd ios
pod install
cd ..

# Build
npx expo run:ios

