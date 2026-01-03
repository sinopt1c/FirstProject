# ExpoGL C++ Lambda Capture Fix

## The Problem
The build was failing with:
```
error: no type named 'value_type' in 'std::allocator<const std::string>'
```

This was caused by the C++14 generalized lambda capture syntax `[=, var{std::move(var)}]` which can cause issues with newer C++ standard libraries.

## The Solution
I've fixed:
1. **Lambda captures** - Changed from `[=, var{std::move(var)}]` to `[=, var = std::move(var)]` in:
   - `EXWebGLMethods.cpp` (all instances)
   - `EXWebGLMethodsHelpers.h` (all instances)

2. **C++ Standard** - Added C++20 standard setting for ExpoGL in Podfile

## Files Modified
- `node_modules/expo-gl/common/EXWebGLMethods.cpp`
- `node_modules/expo-gl/common/EXWebGLMethodsHelpers.h`
- `ios/Podfile`

## Rebuild Steps

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build artifacts
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods (to apply the C++20 setting)
cd ios
pod install
cd ..

# Build
npx expo run:ios
```

## Note
These changes are in `node_modules` and will be lost on `npm install`. Consider creating a patch file with `patch-package` if you want to persist these changes.

