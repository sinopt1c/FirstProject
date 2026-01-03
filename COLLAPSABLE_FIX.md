# Fixed collapsableChildren Error

I've fixed another compatibility issue! The `collapsableChildren` property was removed in React Native 0.73.6.

## What I Fixed

Commented out the `collapsableChildren` assignments in `SwiftUIViewProps.h` since this property no longer exists in React Native 0.73.6.

## Rebuild Steps

The file is already patched. Just rebuild:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods (to pick up the patched file)
cd ios
pod install
cd ..

# Build
npx expo run:ios
```

## Progress

✅ **Fixed:** `RCTCallInvoker.h` import error (patched expo-modules-core)
✅ **Fixed:** C++ header inclusion issue (wrapped in `#ifdef __cplusplus`)
✅ **Fixed:** Folly config file issue (added `FOLLY_NO_CONFIG=1`)
✅ **Fixed:** `collapsableChildren` property removed (commented out)

We're making great progress! The file is already patched, so after `pod install`, it should work.

