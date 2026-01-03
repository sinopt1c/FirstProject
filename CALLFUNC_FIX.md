# Fixed CallFunc API Changes

I've fixed the `CallFunc` signature changes for React Native 0.73.6.

## What I Fixed

In React Native 0.73.6, `CallFunc` changed from `std::function<void(jsi::Runtime&)>` to `std::function<void()>` - it no longer takes a runtime parameter!

**Fixed files:**
1. `ios/TestUtils/TestingJSCallInvoker.h` - Removed runtime parameter from `invokeAsync` and `invokeSync`
2. `common/cpp/TestingSyncJSCallInvoker.h` - Removed runtime parameter from `invokeAsync` and `invokeSync`

## Changes Made

- **Before:** `func(*runtime.lock())` 
- **After:** `func()` (no runtime parameter)

The runtime is now captured in the lambda/function itself, not passed as a parameter.

## Rebuild Steps

The files are already patched. Just rebuild:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods (to pick up the patched files)
cd ios
pod install
cd ..

# Build
npx expo run:ios
```

## Complete Fix Summary

✅ **Fixed:** `RCTCallInvoker.h` import error
✅ **Fixed:** C++ header inclusion issue
✅ **Fixed:** Folly config file issue
✅ **Fixed:** `collapsableChildren` in SwiftUIViewProps
✅ **Fixed:** Shadow node traits and Yoga display issues
✅ **Fixed:** Yoga API changes (Dimension enum and StyleSizeLength)
✅ **Fixed:** CompactValue API usage
✅ **Fixed:** CallFunc signature changes (no runtime parameter)

All compatibility issues should now be resolved! The patch file has been updated with all fixes.

