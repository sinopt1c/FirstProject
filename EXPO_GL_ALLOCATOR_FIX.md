# ExpoGL Allocator Fix

## The Problem
The build was failing with:
```
error: no type named 'value_type' in 'std::allocator<const std::string>'
```

This was caused by `std::set<const std::string>` in `EXGLNativeContext.h`. You cannot have containers with const value types because the allocator would be `std::allocator<const std::string>`, which doesn't have a `value_type` member.

## The Solution
Changed `std::set<const std::string>` to `std::set<std::string>` in:
- `node_modules/expo-gl/common/EXGLNativeContext.h` (line 131)

## Files Modified
- `node_modules/expo-gl/common/EXGLNativeContext.h`

## Rebuild Steps

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build artifacts
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Reinstall pods
cd ios
pod install
cd ..

# Build
npx expo run:ios
```

## Note
This change is in `node_modules` and will be lost on `npm install`. Consider creating a patch file with `patch-package` if you want to persist this change.

