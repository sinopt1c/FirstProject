# Assets Needed for Geodesy Training App

This document outlines the 3D models, images, and other assets needed to complete the Total Station simulator.

## 3D Models

### Primary: Total Station Model

**Format:** `.gltf` or `.glb` (preferred)

**Requirements:**
- Detailed, realistic model of a Total Station
- Separate parts/meshes for interactive components:
  - Base/tripod head (main body)
  - Telescope assembly
  - Control panel area
  - Horizontal tangent screw (should be rotatable)
  - Vertical tangent screw (should be rotatable)
  - Focus ring on telescope

**Recommended Models:**
1. **Leica Viva TS15 Total Station** - Available on Sketchfab
   - URL: https://sketchfab.com/3d-models/leica-viva-ts15-total-station-423e298cea434cfeb07f4bdfee7badf6
   - Format: Usually available in .gltf/.glb

2. **Leica TS16 Robotic Total Station** - Available on Sketchfab
   - URL: https://sketchfab.com/3d-models/leica-ts16-robotic-total-station-d29d807ef62d4e9d8eee2c82d597e4be

3. **Topcon DS-105 Total Station** - Available on Fab
   - URL: https://www.fab.com/listings/f6b6fc5d-9f4e-4245-aab2-3830f4f1ef91

**Usage:**
- Place the model file in `assets/models/total-station.glb` (or `.gltf`)
- The code in `TotalStationModel.tsx` can be updated to use:
  ```typescript
  import { useGLTF } from '@react-three/drei';
  const { scene } = useGLTF('/assets/models/total-station.glb');
  ```

### Secondary: Training Field Environment

**Format:** `.gltf` or `.glb`, or use procedural generation

**Requirements:**
- Landscape/field scene for telescope view background
- Prism poles/targets for training exercises
- Survey markers
- Ground reference points

**Options:**
1. Use a simple procedural scene (planes, boxes for targets)
2. Import a 3D environment model
3. Use a skybox/panoramic image

## Images & Textures

### Control Panel Reference

**Purpose:** Design reference for the UI control panel

**Sources:**
- Real Total Station control panel photos
- Manufacturer documentation
- Field systems documentation: https://help.fieldsystems.trimble.com/siteworks/en/measuring-total-station-control-panel.htm

### Reticle/Crosshair Overlay

**Format:** PNG with transparency

**Requirements:**
- Standard surveyor's crosshair/reticle
- Include stadia lines (for distance measurement)
- Transparent background
- High resolution (at least 512x512)

**Design:**
- Center crosshair (horizontal + vertical lines)
- Stadia lines above and below center
- Optional: Circle for centering
- Color: Usually white or yellow for visibility

**Usage:**
- Overlay in telescope view mode
- Place in `assets/images/reticle.png`

### Training Field Background

**Format:** Panoramic image (360°) or skybox textures

**Requirements:**
- Realistic outdoor surveying environment
- Clear sky
- Visible horizon
- Optional: Survey targets in distance

**Usage:**
- Background for telescope view
- Can be a simple gradient or full 360° panorama

## App Icons & Splash Screens

### App Icon
- **Size:** 1024x1024 pixels
- **Format:** PNG
- **Design:** Total Station icon or app logo
- **Location:** `assets/icon.png`

### Splash Screen
- **iOS:** 1242x2436 pixels (recommended)
- **Android:** 1080x1920 pixels (recommended)
- **Format:** PNG
- **Design:** App branding with Total Station imagery
- **Location:** `assets/splash.png`

### Android Adaptive Icon
- **Foreground:** 1024x1024 pixels
- **Background:** Solid color or gradient
- **Format:** PNG
- **Location:** `assets/adaptive-icon.png`

### Web Favicon
- **Size:** 48x48 or 64x64 pixels
- **Format:** PNG or ICO
- **Location:** `assets/favicon.png`

## Implementation Notes

### Loading 3D Models

Once you have a `.glb` or `.gltf` model:

1. Place it in `assets/models/total-station.glb`
2. Update `TotalStationModel.tsx`:

```typescript
import { useGLTF } from '@react-three/drei';

export default function TotalStationModel({ horizontalAngle, verticalAngle }) {
  const { scene, nodes, materials } = useGLTF('/assets/models/total-station.glb');
  
  // Make the model interactive
  // Access specific parts via nodes (e.g., nodes.HorizontalScrew)
  
  return <primitive object={scene} />;
}

// Preload the model
useGLTF.preload('/assets/models/total-station.glb');
```

### Adding Reticle Overlay

In telescope view mode, add the reticle as an overlay:

```typescript
// In TotalStationScene.tsx or TelescopeView component
<Image 
  source={require('../assets/images/reticle.png')} 
  style={styles.reticle}
  resizeMode="contain"
/>
```

## Asset Sources & Licensing

**Important:** Ensure you have proper licensing for any 3D models or images you use:

- **Sketchfab:** Check license type (usually CC Attribution or similar)
- **Custom Models:** If commissioning, ensure commercial use rights
- **Stock Images:** Use royalty-free or purchase appropriate licenses

## Current Status

✅ **Placeholder Implementation:** The app currently uses geometric shapes (cylinders, boxes) as placeholders
✅ **Structure Ready:** Code is structured to easily accept real 3D models
⏳ **Awaiting Assets:** Realistic 3D model and textures needed for production

## Next Steps

1. Acquire or create a detailed Total Station 3D model
2. Design/create reticle overlay image
3. Create or source training field background
4. Design app icons and splash screens
5. Update components to use real assets instead of placeholders

