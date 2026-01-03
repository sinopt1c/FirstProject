# Clean Build Commands (Zsh-Safe)

The `!` character causes issues in zsh. Use these commands instead:

## Option 1: Run the Script (Easiest)

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject
./clean_build.sh
```

Then:
```bash
npx expo run:ios
```

## Option 2: Run Commands Manually

Run these one at a time:

```bash
cd /Users/yaroslavalopatenko/Desktop/MaximProject

# Clean Xcode derived data
rm -rf ~/Library/Developer/Xcode/DerivedData

# Clean iOS build
rm -rf ios/build
rm -rf ios/Pods
rm -rf ios/Podfile.lock

# Reinstall pods
cd ios
pod install --repo-update
cd ..

# Build
npx expo run:ios
```

## What to Expect

After running these commands, the build should work because:
1. ✅ The `RCTCallInvoker.h` patch is already applied
2. ✅ Cleaning removes cached build artifacts
3. ✅ Fresh pod install ensures everything is up to date

Try the script first - it's the easiest!

