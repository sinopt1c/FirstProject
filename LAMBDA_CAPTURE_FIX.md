# Lambda Capture Syntax Fix

## The Problem
The build was failing with syntax errors like:
```
expected ',' or ']' in lambda capture list
```

This was caused by incorrect lambda capture syntax. When I changed `{std::move(...)}` to `= std::move(...)`, I forgot to remove the closing brace `}`, leaving `= std::move(...)}]` instead of `= std::move(...)]`.

## The Solution
Fixed all lambda captures by removing the trailing `}`:
- Changed `[=, var= std::move(var)}]` to `[=, var = std::move(var)]`
- Fixed typo: `attachaments` → `attachments`

## Files Modified
- `node_modules/expo-gl/common/EXWebGLMethods.cpp`

## Rebuild Steps

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean build artifacts
rm -rf ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Build
npx expo run:ios
```

## Progress Status

We're very close! All the major compatibility issues have been fixed:
- ✅ ExpoModulesCore compatibility with React Native 0.73.6
- ✅ iOS deployment target (15.1)
- ✅ ExpoGL allocator issues
- ✅ Lambda capture syntax

The build should work now!

