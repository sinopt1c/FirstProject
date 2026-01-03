# Geodesy Training App - Total Station Simulator

A mobile application for training land surveyors (geodesists) by simulating the operation of a Total Station (Electronic Tachymeter).

## Tech Stack

- **Framework:** React Native (Expo)
- **3D Engine:** React Three Fiber (Three.js)
- **State Management:** Zustand

## Features

### Current Implementation

1. **Interactive 3D Environment**
   - Placeholder 3D model of a Total Station (geometric shapes)
   - Orbit controls for rotating around the instrument and zooming
   - Grid helper for spatial reference

2. **Control Panel**
   - Functional keypad with Power, Menu, Measure, Enter, Escape buttons
   - Navigation arrows
   - LCD screen display showing:
     - Power state
     - Real-time horizontal (Hz) and vertical (V) angles
     - Menu navigation

3. **View Modes**
   - Third Person View (default): View the instrument from outside
   - Telescope View: Toggle to view through the lens (to be implemented)

4. **State Management**
   - Zustand store managing:
     - Instrument angles (horizontal/vertical)
     - Screw rotations
     - Focus level
     - Power state
     - Screen content
     - Menu state

## Project Structure

```
├── App.tsx                    # Main app entry point
├── src/
│   ├── components/
│   │   ├── TotalStationScene.tsx    # 3D scene container
│   │   ├── TotalStationModel.tsx    # 3D model component
│   │   └── ControlPanel.tsx         # UI control panel
│   └── store/
│       └── useTotalStationStore.ts  # Zustand state management
├── package.json
├── app.json
└── README.md
```

## Setup Instructions

### Prerequisites

- **Node.js** (v18 or later)
- **npm** or **yarn**
- **Xcode** (latest version) - for iOS development
- **CocoaPods** - for iOS dependencies (install with `sudo gem install cocoapods`)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Generate native iOS project:**
   ```bash
   npm run prebuild:ios
   ```
   
   This creates the `ios/` folder with the native Xcode project.

3. **Install iOS dependencies (CocoaPods):**
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running in Xcode

1. **Open the project in Xcode:**
   ```bash
   open ios/geodesy-training-app.xcworkspace
   ```
   
   ⚠️ **Important:** Always open the `.xcworkspace` file, not the `.xcodeproj` file (CocoaPods requires the workspace).

2. **In Xcode:**
   - Select your target device (iPhone simulator or connected physical device)
   - Click the **Play** button (▶️) or press `Cmd + R` to build and run

3. **Start the Expo development server** (in a separate terminal):
   ```bash
   npm start
   ```
   
   This keeps the JavaScript bundle updated during development.

### Alternative: Quick Development with Expo Go

For faster iteration during development, you can use Expo Go:

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **On your iPhone:**
   - Install the **Expo Go** app from the App Store
   - Scan the QR code shown in the terminal
   - The app will load on your device

**Note:** Some native modules (like `expo-gl` for 3D) may require a development build. If you encounter issues with Expo Go, use the Xcode method above.

### Rebuilding Native Code

If you add new native dependencies or modify `app.json` iOS settings:

```bash
npm run prebuild:clean  # Clean and regenerate native projects
cd ios && pod install && cd ..  # Reinstall CocoaPods dependencies
```

Then reopen the workspace in Xcode.

## Next Steps (To Be Implemented)

1. **3D Model Enhancement**
   - Replace placeholder with detailed .gltf/.glb model of a Total Station
   - Add realistic textures and materials

2. **Gesture Controls**
   - Implement rotation gestures for tangent screws
   - Add pinch-to-zoom for focus ring
   - Swipe gestures for angle adjustments

3. **Telescope View Mode**
   - Implement camera transition to telescope view
   - Add reticle overlay (crosshair with stadia lines)
   - Create training field background scene
   - Implement focus blur effect

4. **Functional Screws**
   - Make horizontal/vertical tangent screws interactive
   - Add visual feedback for screw rotations
   - Implement fine-tuning mechanics

5. **Menu System**
   - Implement full menu navigation
   - Add configuration options
   - Job management features

6. **Training Scenarios**
   - Add target/prism poles in the scene
   - Implement measurement simulation
   - Add training exercises

## Assets Needed

### 3D Models
- **Total Station Model:** A detailed 3D model in .gltf or .glb format
  - Recommended sources:
    - Sketchfab (Leica Viva TS15, Leica TS16, Topcon DS-105)
    - Custom modeling
  - The model should have separate parts for:
    - Base/tripod head
    - Main body
    - Telescope
    - Control panel
    - Tangent screws (for interaction)

### Images/Textures
- **Control Panel Textures:** High-resolution images of Total Station control panels for reference
- **Reticle Image:** Crosshair/reticle overlay for telescope view
- **Training Field Background:** Landscape image or 3D environment for telescope view

### Icons
- App icon (1024x1024)
- Splash screen (recommended: 1242x2436 for iOS, 1080x1920 for Android)
- Adaptive icon for Android

## Notes

- The current implementation uses geometric shapes (cylinders, boxes) as placeholders
- The code is structured to easily accept a .gltf model via the `useGLTF` hook from `@react-three/drei`
- All state is managed through Zustand for easy access across components
- The 3D scene uses React Three Fiber for optimal performance on mobile devices

## Development

The app is structured to be modular and extensible. Key areas for enhancement:

- **TotalStationModel.tsx:** Replace geometric shapes with actual 3D model
- **TotalStationScene.tsx:** Add telescope view camera and reticle overlay
- **ControlPanel.tsx:** Enhance button functionality and menu system
- **useTotalStationStore.ts:** Add more state for advanced features

## License

[Add your license here]

