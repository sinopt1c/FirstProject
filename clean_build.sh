#!/bin/bash
# Clean build script for iOS

cd /Users/yaroslavalopatenko/Desktop/MaximProject

# 1. Clean Xcode derived data
echo "Cleaning Xcode derived data..."
rm -rf ~/Library/Developer/Xcode/DerivedData

# 2. Clean iOS build artifacts
echo "Cleaning iOS build artifacts..."
rm -rf ios/build
rm -rf ios/Pods
rm -rf ios/Podfile.lock

# 3. Reinstall pods
echo "Reinstalling pods..."
cd ios
pod install --repo-update
cd ..

echo "Done! Now run: npx expo run:ios"

