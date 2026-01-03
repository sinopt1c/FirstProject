# Running the App in Xcode - Step by Step Guide

This guide walks you through setting up and running the Geodesy Training App in Xcode for iPhone development.

## Step 1: Install Prerequisites

### Install Node.js and npm
- Download from [nodejs.org](https://nodejs.org/)
- Verify installation:
  ```bash
  node --version  # Should be v18 or later
  npm --version
  ```

### Install CocoaPods
CocoaPods manages iOS dependencies:
```bash
sudo gem install cocoapods
```

Verify installation:
```bash
pod --version
```

## Step 2: Install Project Dependencies

```bash
cd "/Users/yaroslavalopatenko/Desktop/MaximProject"
npm install
```

## Step 3: Generate Native iOS Project (if not already done)

Expo will create the native iOS project files:

```bash
npm run prebuild:ios
```

This creates an `ios/` folder with the Xcode project structure.

**Note:** If the `ios/` folder already exists, you can skip this step.

## Step 4: Install iOS Dependencies (CocoaPods)

```bash
cd ios
pod install
cd ..
```

**What this does:** Installs all native iOS dependencies required by Expo and React Native.

**Note:** If you've already run `pod install` and the `Pods/` folder exists, you can skip this step unless you've added new native dependencies.

## Step 5: Open in Xcode

```bash
open ios/GeodesyTrainingApp.xcworkspace
```

⚠️ **CRITICAL:** Always open the `.xcworkspace` file, NOT the `.xcodeproj` file. The workspace includes CocoaPods dependencies.

## Step 6: Configure Xcode Project

### Select Your Target Device

1. At the top of Xcode, next to the Play button, click the device selector
2. Choose one of:
   - **iPhone Simulator** (e.g., "iPhone 15 Pro" or "iPhone 14")
   - **Your connected iPhone** (if you have one connected via USB)

### Configure Signing (for Physical Device)

If running on a physical iPhone:

1. In Xcode, select the project in the left sidebar
2. Select the **"geodesy-training-app"** target
3. Go to **"Signing & Capabilities"** tab
4. Check **"Automatically manage signing"**
5. Select your **Team** (your Apple Developer account)
   - If you don't have one, you can use a free Apple ID for development

## Step 7: Start the Development Server

**In a separate terminal window**, keep the Expo dev server running:

```bash
cd "/Users/yaroslavalopatenko/Desktop/MaximProject"
npm start
```

This server provides hot-reloading and updates your JavaScript code in real-time.

## Step 8: Build and Run

1. In Xcode, click the **Play button** (▶️) or press `Cmd + R`
2. Xcode will:
   - Build the native iOS app
   - Install it on your device/simulator
   - Launch the app

The first build may take a few minutes. Subsequent builds are faster.

## Troubleshooting

### "No such module" errors

If you see module import errors:
```bash
cd ios
pod install
cd ..
```
Then rebuild in Xcode (`Cmd + Shift + K` to clean, then `Cmd + R` to build).

### Build fails with signing errors

- Make sure you've selected a valid Team in Signing & Capabilities
- For simulator, signing is usually automatic
- For physical device, you need an Apple ID (free for development)

### App crashes on launch

1. Check the Xcode console for error messages
2. Make sure the Expo dev server is running (`npm start`)
3. Try cleaning the build: `Cmd + Shift + K` then rebuild

### "Unable to resolve module" errors

Make sure all npm dependencies are installed:
```bash
npm install
```

### CocoaPods issues

If `pod install` fails:
```bash
cd ios
pod deintegrate
pod install
cd ..
```

## Development Workflow

1. **Keep Expo server running:** `npm start` in one terminal
2. **Make code changes** in your editor
3. **Save files** - Expo will automatically reload
4. **In Xcode:** Use `Cmd + R` to rebuild if you:
   - Add new native dependencies
   - Modify `app.json` iOS settings
   - Change native code

## Project Structure After Prebuild

```
MaximProject/
├── ios/                          # Generated iOS project
│   ├── GeodesyTrainingApp/       # Main app code
│   ├── Podfile                   # CocoaPods dependencies
│   ├── GeodesyTrainingApp.xcworkspace  # Open this in Xcode!
│   └── GeodesyTrainingApp.xcodeproj
├── src/                          # Your React Native code
├── App.tsx
└── ...
```

## Next Steps

Once the app is running:
- The 3D scene should display the placeholder Total Station
- The control panel should be functional
- You can test on different iPhone models/sizes in the simulator

For production builds, you'll need to configure App Store distribution in Xcode, but for development, this setup is sufficient.

