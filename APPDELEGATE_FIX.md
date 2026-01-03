# AppDelegate Fix

## The Problem
The AppDelegate was using an outdated API:
1. `EXAppDelegateWrapper` doesn't exist - should be `RCTAppDelegate`
2. Void methods were incorrectly using `return` statements
3. The implementation was mixing old and new APIs

## The Solution
1. Changed `EXAppDelegateWrapper` to `RCTAppDelegate` in `AppDelegate.h`
2. Fixed void methods to not return values in `AppDelegate.mm`

## Files Modified
- `ios/GeodesyTrainingApp/AppDelegate.h` - Changed superclass to `RCTAppDelegate`
- `ios/GeodesyTrainingApp/AppDelegate.mm` - Fixed void method return statements

## Rebuild Steps

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build artifacts
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Build
npx expo run:ios
```

## What Changed

### AppDelegate.h
- Changed: `@interface AppDelegate : EXAppDelegateWrapper`
- To: `@interface AppDelegate : RCTAppDelegate`

### AppDelegate.mm
- Fixed void methods to not use `return` statements
- Changed `return [super ...]` to `[super ...]` for void methods

The `moduleName` and `initialProps` properties are correct - they're part of `RCTAppDelegate`.

