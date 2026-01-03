# iOS Deployment Target Fix

## The Problem
The build was failing with:
```
error: compiling for iOS 13.4, but module 'ExpoModulesCore' has a minimum deployment target of iOS 15.1
```

## The Solution
I've updated:
1. **Xcode Project** - Changed all `IPHONEOS_DEPLOYMENT_TARGET` from `13.4` to `15.1`
2. **Podfile** - Added automatic enforcement of iOS 15.1 minimum for all pod targets

## Rebuild Steps

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build artifacts
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods (to apply the new deployment target settings)
cd ios
pod install
cd ..

# Build
npx expo run:ios
```

## What Changed

### Xcode Project (`ios/GeodesyTrainingApp.xcodeproj/project.pbxproj`)
- All `IPHONEOS_DEPLOYMENT_TARGET = 13.4` → `15.1`

### Podfile (`ios/Podfile`)
- Added deployment target enforcement in `post_install` hook:
  ```ruby
  if config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < 15.1
    config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.1'
  end
  ```

This ensures all pods use iOS 15.1 minimum, matching ExpoModulesCore's requirement.

