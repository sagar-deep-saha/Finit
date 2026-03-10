# 🎨 FINIT - Professional 3D Design Studio

## Complete Application Overview

Welcome to **FINIT**, a professional-grade, browser-based 3D design application. This comprehensive guide covers everything you need to know about the application.

---

## 📋 Table of Contents

1. [System Overview](#system-overview)
2. [Installation & Setup](#installation--setup)
3. [Core Features](#core-features)
4. [User Interface](#user-interface)
5. [Detailed Usage Guide](#detailed-usage-guide)
6. [Advanced Features](#advanced-features)
7. [File Format & Interoperability](#file-format--interoperability)
8. [Performance Optimization](#performance-optimization)
9. [Troubleshooting](#troubleshooting)
10. [Architecture & Development](#architecture--development)

---

## System Overview

### What is FINIT?

FINIT is a full-featured 3D design application that runs entirely in your web browser. It combines professional-grade graphics rendering with an intuitive interface designed for both beginners and experienced 3D designers.

### Key Capabilities

- **Real-time 3D Rendering**: WebGL-based Three.js rendering engine
- **Object Manipulation**: Full 6DOF (6 degrees of freedom) transformation
- **Advanced Lighting**: Multiple light types with dynamic shadows
- **Physical Material System**: PBR (Physically-Based Rendering) materials
- **Non-destructive Workflow**: Export/import scenes at any time
- **Zero Installation**: Works in any modern web browser

### System Requirements

- **Browser**: Chrome 90+, Firefox 88+, Safari 15+, Edge 90+
- **Internet**: Not required after initial load
- **Hardware**: Dedicated GPU recommended (most computers from 2015+)
- **RAM**: 2GB+ for complex scenes (500+ objects)

---

## Installation & Setup

### Quick Start (Recommended)

**On Windows:**
```bash
# Double-click start.bat
# Or run in PowerShell:
.\start.bat
```

**On macOS/Linux:**
```bash
# Run the start script
bash start.sh
```

### Manual Setup

```bash
# Navigate to project directory
cd c:\Users\DELL\Documents\GitHub\FINIT

# Install dependencies (one-time only)
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173/
```

### Production Deployment

```bash
# Build optimized version
npm run build

# Output goes to dist/ folder
# Upload dist/ contents to web server
```

---

## Core Features

### 1. **Object Creation & Management**

**Available Primitives:**
- **Cube** (Box): Perfect for architectural models
- **Sphere**: Ideal for characters, planets, or organic shapes
- **Cylinder**: Useful for pipes, columns, and containers
- **Cone**: Great for trees, mountains, or pointed objects
- **Torus**: Ring shapes for jewelry, wheels, donuts
- **Tetrahedron**: Simple geometric form (4 faces)
- **Icosahedron**: Geodesic shape (20 faces)

**Object Operations:**
- Create unlimited objects
- Transform (position, rotate, scale) each object independently
- Duplicate objects with automatic positioning
- Delete unwanted objects
- Rename for organization

### 2. **Transform System**

Every object has three independent transform axes:

**Position (X, Y, Z)**
- Moves object in 3D space
- Range: -∞ to +∞ (unlimited)
- Units: Generic (can represent cm, m, km - your choice)

**Rotation (X, Y, Z)**
- Rotates around each axis independently
- Units: Radians (0 to 2π for full rotation)
- Conversion: degrees × π/180 = radians

**Scale (X, Y, Z)**
- Makes object larger or smaller
- 1.0 = normal size, 0.5 = half size, 2.0 = double size
- Can use 0 to hide, negative values flip

### 3. **Material System**

**Physical-Based Rendering (PBR)**

Each object has a sophisticated material with:

**Base Color**
- RGB color picker (0-255 or hex)
- Determines object's primary color
- Affected by lighting

**Metalness (0 to 1)**
- 0 = Non-metallic (plastic, rubber, wood)
- 0.5 = Semi-metallic (some reflectivity)
- 1.0 = Pure metal (mirror-like reflection)
- Metals reflect environment proportionally

**Roughness (0 to 1)**
- 0 = Polished/Glossy (sharp reflections)
- 0.5 = Satin/Matte (soft reflections)
- 1.0 = Rough (diffuse, no reflection)
- Roughness spreads light reflection over surface

**Emissive Properties**
- Emissive Color: Color the object glows in
- Emissive Intensity: 0 (no glow) to 1+ (bright glow)
- Makes object appear to emit light
- Useful for light sources, screens, neon

**Transparency**
- Opacity: 0 (invisible) to 1 (opaque)
- Transparent flag: Enable/disable transparency rendering
- Useful for glass, water, smoke effects

### 4. **Lighting System**

**Types of Lights:**

1. **Directional Light**
   - Parallel rays (like sunlight)
   - Casts sharp shadows
   - Position affects only direction
   - Best for: Key lighting, outdoor scenes

2. **Point Light**
   - Radiates in all directions from a point
   - No harsh shadows (soft falloff)
   - Realistic bulb/lamp behavior
   - Best for: Indoor scenes, decorative lighting

3. **Spot Light**
   - Cone-shaped directional light
   - Like a flashlight or stage light
   - Casts sharp shadows within cone
   - Best for: Dramatic lighting, focused areas

4. **Ambient Light**
   - Global illumination (affects entire scene)
   - No source, no shadows
   - Prevents complete darkness
   - Default: 0.4 intensity for soft shadows

**Light Properties:**
- **Intensity**: 0 (off) to 3+ (very bright)
- **Color**: RGB color picker
- **Position**: X, Y, Z (except ambient light)
- **Cast Shadows**: Enable/disable shadow rendering

**Shadow Settings (Automatic):**
- Resolution: 2048x2048 (high quality)
- Coverage: Optimized for typical scenes
- No manual configuration needed

### 5. **Scene Management**

**Outliner Panel**
- Hierarchical display of all objects and lights
- Click to select any item
- See object/light types at a glance
- Organization and navigation

**Properties Panel**
- Edit selected object or light properties
- Real-time preview of changes
- Duplicate and delete buttons
- Material adjustment sliders

**Tools Panel**
- Add new objects and lights
- Scene background color
- Import/Export functionality
- Clear scene (reset)

**Viewport**
- 3D visualization of scene
- Orbit controls for viewing
- Click to select objects
- Ground grid for reference

---

## User Interface

### Main Components

```
┌─────────────────────────────────────────────────────┐
│  FINIT - 3D Design Studio       [Outliner Tools Properties] │
├──────────────┬──────────────────┬──────────────────────┤
│              │                  │                      │
│  Outliner    │   3D Viewport    │   Properties Panel   │
│  Panel       │                  │   or Tools Panel     │
│              │                  │                      │
│  • Objects   │  • Orbit Control │  • Position/Rotation │
│  • Lights    │  • Grid Helper   │  • Scale            │
│              │  • Click Select  │  • Material         │
└──────────────┴──────────────────┴──────────────────────┘
│  © 2026 FINIT - Professional 3D Design in Browser    │
└─────────────────────────────────────────────────────┘
```

### Panel Descriptions

1. **Header Bar**
   - Application title and version badge
   - Toggle buttons for each panel
   - Shows which panels are visible (highlighted in blue)

2. **Outliner Panel (Left)**
   - Lists all objects in scene
   - Lists all lights in scene
   - Expandable sections for organization
   - Blue highlight shows selected item
   - Click any item to select it

3. **3D Viewport (Center)**
   - Main 3D view
   - Grid floor for spatial reference
   - Lighting preview
   - Manipulation gizmos when rotating

4. **Tools Panel (Left-Center)**
   - 7 buttons to add primitive shapes
   - 3 buttons to add different light types
   - Scene background color picker
   - Export/Import buttons
   - Clear scene button

5. **Properties Panel (Right)**
   - Name editor for selected item
   - Transform controls (Position, Rotation, Scale)
   - Material editor (for objects)
   - Light properties (for lights)
   - Duplicate and Delete buttons

---

## Detailed Usage Guide

### Workflow: Creating a Simple Scene

#### Step 1: Add Base Object
```
1. Click "Tools" button in header
2. Click "Cube" under "Add Objects"
3. Blue cube appears at origin (0,0,0) and is selected
```

#### Step 2: Transform Object
```
1. In Properties panel, change Position:
   - X: 0 → 3
   - Y: 0 (leave as is)
   - Z: 0 (leave as is)
2. Cube moves 3 units to the right
```

#### Step 3: Rotate Object
```
1. In Properties panel, change Rotation:
   - X: 0 → 0.785 (45 degrees)
   - Y: 0.785
   - Z: 0 (leave as is)
2. Cube rotates diagonally
```

#### Step 4: Scale Object
```
1. In Properties panel, change Scale:
   - X: 1 → 2
   - Y: 2
   - Z: 2
2. Cube becomes 2x larger in all dimensions
```

#### Step 5: Edit Material
```
1. In Properties panel, click Color picker
2. Select a new color (e.g., green)
3. Adjust metalness: 0.2 (less shiny)
4. Adjust roughness: 0.7 (matte appearance)
5. Cube now shows new material
```

#### Step 6: Add Lighting
```
1. Click "Tools"
2. Click "+ Point Light" under "Add Lights"
3. Select the light in Outliner
4. In Properties, set Position:
   - X: 5
   - Y: 5
   - Z: 3
5. Adjust intensity to 1.5 for brighter light
6. Light illuminates the cube
```

#### Step 7: Save Scene
```
1. Click "Tools"
2. Click "Export Scene"
3. File downloads as "scene.json"
4. Save in safe location
```

---

## Advanced Features

### Custom Scene Organization

**Best Practices:**
1. Give objects descriptive names
2. Group related objects together (name prefixes)
3. Create lighting rigs (multiple lights working together)
4. Use consistent scale/units throughout

**Example Naming Convention:**
```
Furniture_Desk
Furniture_Chair
Lighting_Key
Lighting_Fill
Lighting_Back
Props_Lamp_Base
Props_Lamp_Shade
```

### Material Mixing

**Metallic Objects:**
```
Metalness: 0.9 | Roughness: 0.2 | Color: #c0c0c0
Creates chrome, aluminum, polished metal
```

**Rubber/Plastic:**
```
Metalness: 0.0 | Roughness: 0.8 | Color: any
Creates matte plastic appearance
```

**Ceramic/Glossy:**
```
Metalness: 0.0 | Roughness: 0.1 | Color: any
Creates smooth, glossy ceramic look
```

**Wood:**
```
Metalness: 0.0 | Roughness: 0.6 | Color: #8b4513
Creates natural wood appearance
```

### Lighting Setups

**3-Point Lighting (Professional)**
```
1. Key Light (Directional)
   - Position: (5, 3, 3)
   - Intensity: 1.0
   - Main light source

2. Fill Light (Point)
   - Position: (-3, 2, 4)
   - Intensity: 0.4
   - Softens shadows

3. Back Light (Directional)
   - Position: (0, 4, -5)
   - Intensity: 0.6
   - Separates object from background
```

**Ambient + Key (Simple)**
```
1. Ambient Light
   - Intensity: 0.3
   - Color: #ffffff
   - Global fill

2. Directional Light
   - Position: (5, 5, 3)
   - Intensity: 1.0
   - Main illumination
```

---

## File Format & Interoperability

### JSON Scene Format

All scenes are stored as JSON, making them:
- Human-readable
- Version-controllable (Git)
- Shareable with others
- Editable in text editors (advanced)

### Scene File Structure

```json
{
  "backgroundColor": "#1a1a1a",
  
  "objects": [
    {
      "id": "abc123",
      "type": "cube",
      "name": "Main Object",
      "visible": true,
      "position": {"x": 0, "y": 0, "z": 0},
      "rotation": {"x": 0, "y": 0, "z": 0},
      "scale": {"x": 1, "y": 1, "z": 1},
      "material": {
        "color": "#ff6b6b",
        "metalness": 0.5,
        "roughness": 0.5,
        "emissive": "#000000",
        "emissiveIntensity": 0,
        "opacity": 1,
        "transparent": false
      }
    }
  ],
  
  "lights": [
    {
      "id": "light1",
      "type": "directional",
      "name": "Sun Light",
      "visible": true,
      "position": {"x": 5, "y": 5, "z": 5},
      "intensity": 1,
      "color": "#ffffff",
      "castShadow": true
    }
  ]
}
```

### Exporting Scenes

**Purpose:** Save work, share designs, backup projects

**Steps:**
1. Tools Panel → "Export Scene"
2. Browser downloads scene.json
3. Rename file for organization (e.g., "living_room_v2.json")
4. Keep backups of important designs

### Importing Scenes

**Purpose:** Load previously saved designs, restore from backup

**Steps:**
1. Tools Panel → "Import Scene"
2. Select .json file from computer
3. Scene loads (replaces current scene)
4. Verify all objects loaded correctly

**Warning:** Import clears current scene - export first if needed!

---

## Performance Optimization

### Guidelines by Scene Complexity

**Light (Fast)**
- Objects: <100
- Lights: 1-2
- Performance: 60 FPS on mid-range GPU
- Best for: Prototyping, presentations

**Medium (Good)**
- Objects: 100-300
- Lights: 2-3
- Performance: 30-60 FPS
- Best for: Most professional work

**Heavy (Slow)**
- Objects: 300-500
- Lights: 3-4
- Performance: 15-30 FPS
- Best for: Final renders (use background render instead)

**Beyond Limits**
- Objects: >500
- Performance: <15 FPS
- Recommendation: Export/import to reduce memory, or split into multiple scenes

### Optimization Techniques

1. **Reduce Light Count**
   - Directional lights are cheaper than point lights
   - Disable shadows on non-critical lights
   - Use ambient light for fill instead of point lights

2. **Simplify Geometry**
   - Use cube instead of imported complex mesh
   - Combine objects that don't move independently
   - Lower resolution where detail isn't visible

3. **Memory Management**
   - Export scene regularly
   - Clear unused objects
   - Reimport to reset memory

4. **Viewport Optimization**
   - Disable grid if not needed (not implemented but planned)
   - Pan/rotate smoothly (avoid sudden movements)
   - Use simpler materials for temporary objects

---

## Troubleshooting

### Common Issues & Solutions

**Issue: Blank White Screen**
- Cause: WebGL not supported or disabled
- Solution: Update browser, try Chrome instead

**Issue: Objects Not Visible**
- Cause: Camera too close or scene bounds off-screen
- Solution: Scroll to zoom out, double-click to reset view

**Issue: Slow Performance**
- Cause: Too many objects/lights or weak GPU
- Solution: Reduce object count, disable shadows, export/reimport

**Issue: Import Fails**
- Cause: Corrupted or incorrect JSON format
- Solution: Verify file is valid JSON, re-export reference file

**Issue: Materials Look Wrong**
- Cause: Lighting not set up correctly
- Solution: Add directional light, increase intensity

**Issue: Shadows Not Visible**
- Cause: Light not casting shadows or too dim
- Solution: Enable castShadow on light, increase intensity

**Issue: Can't Rotate View**
- Cause: Trying wrong mouse button
- Solution: Use RIGHT-click, not left-click

**Issue: Duplicated Object Overlaps Original**
- Cause: Intentional design (offset +2 on X only)
- Solution: Manually move duplicated object in properties

---

## Architecture & Development

### Technology Stack

**Frontend Framework**
- React 18: Component-based UI
- TypeScript: Type safety, better IDE support
- CSS 3: Styling and layout

**3D Graphics**
- Three.js: WebGL abstraction and utilities
- React Three Fiber: Bridge between React and Three.js
- @react-three/drei: Pre-built 3D components (OrbitControls, PivotControls)

**State Management**
- Zustand: Lightweight store
- Centralized scene state
- Real-time reactive updates

**Build & Development**
- Vite: Lightning-fast dev server, optimized builds
- TypeScript Compiler: Type checking
- ESLint: Code quality (configured)

### Project Structure

```
src/
├── components/              # React UI components
│   ├── Scene.tsx           # 3D scene + object rendering
│   ├── PropertiesPanel.tsx # Property editor UI
│   ├── PropertiesPanel.css # Property panel styles
│   ├── ToolsPanel.tsx      # Tools & scene controls UI
│   ├── ToolsPanel.css      # Tools panel styles
│   ├── Outliner.tsx        # Scene hierarchy UI
│   └── Outliner.css        # Outliner styles
│
├── store/
│   └── editorStore.ts      # Zustand state store
│                           # Manages all scene data
│
├── types/
│   └── index.ts            # TypeScript interfaces
│                           # Defines data structures
│
├── App.tsx                 # Main app component
├── App.css                 # Main app layout
├── main.tsx                # App entry point
└── index.css               # Global styles
```

### State Management (Zustand)

**EditorStore provides:**
- Objects array (all 3D objects)
- Lights array (all light sources)
- Selected object/light tracking
- Scene background color
- Actions for all operations

**Key Actions:**
```typescript
// Object operations
addObject(type: ObjectType)
removeObject(id: string)
updateObject(id: string, updates: Partial<Object3D>)
selectObject(id: string | null)
duplicateObject(id: string)

// Light operations
addLight(type: LightType)
removeLight(id: string)
updateLight(id: string, updates: Partial<Light>)
selectLight(id: string | null)

// Scene operations
setBackgroundColor(color: string)
clearScene()
exportScene()
importScene(data: string)
```

### Data Flow

```
User Input (UI)
      ↓
React Event Handler
      ↓
Zustand Action
      ↓
State Update
      ↓
Component Re-render
      ↓
Three.js Mesh Update
      ↓
Visual Change in Viewport
```

### Extending the Application

**Add New Object Type:**
1. Add to `types/index.ts` ObjectType union
2. Add geometry case in `Scene.tsx` getGeometry()
3. Add button in `ToolsPanel.tsx`

**Add New Material Property:**
1. Extend `MaterialProperties` in `types/index.ts`
2. Add control in `PropertiesPanel.tsx`
3. Apply in mesh material in `Scene.tsx`

**Add New Light Property:**
1. Extend `Light` in `types/index.ts`
2. Add control in `PropertiesPanel.tsx`
3. Apply in light component in `Scene.tsx`

---

## Tips for Best Results

### Design Principles

1. **Lighting is Key**
   - Good lighting makes everything look better
   - Spend time setting up lights properly
   - 3-point lighting is a standard approach

2. **Material Consistency**
   - Use similar metalness/roughness for related objects
   - Metallic objects need different roughness than non-metallic
   - Reference real-world materials

3. **Composition**
   - Use grid as compositional guide
   - Position key objects off-center for interest
   - Use depth (Z-axis) for layering

4. **Performance Awareness**
   - Export early and often
   - Keep scene organized
   - Merge similar objects to reduce count

### Workflow Tips

1. **Prototype First**
   - Use simple shapes to block out composition
   - Add details later
   - Export frequently

2. **Iterative Design**
   - Make small changes
   - Export version updates (v1, v2, v3)
   - Review previous versions if needed

3. **Collaboration**
   - Share exported JSON files with team
   - Version files clearly
   - Keep notes on design decisions

4. **Backup Strategy**
   - Export before major changes
   - Use date stamps in filenames
   - Keep offline backups

---

## Support & Resources

### Documentation Files

- **README.md**: Quick overview and feature list
- **GUIDE.md**: Comprehensive user guide
- **This File**: Complete reference documentation

### Online Resources

- Three.js Documentation: https://threejs.org/docs/
- React Documentation: https://react.dev/
- WebGL Concepts: https://www.khronos.org/webgl/

### Getting Help

For issues or questions:
1. Check Troubleshooting section above
2. Review this documentation
3. Verify your browser is supported
4. Try exporting and reimporting scene

---

## License & Attribution

**FINIT v1.0**  
© 2026 Professional 3D Design Studio  
Built with React, Three.js, and WebGL

### Open Source Libraries

- React: https://react.dev/
- Three.js: https://threejs.org/
- Zustand: https://github.com/pmndrs/zustand
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber/
- Drei: https://github.com/pmndrs/drei
- Vite: https://vitejs.dev/

---

## Changelog

### Version 1.0 (Initial Release)
- ✅ 7 primitive shapes
- ✅ Full transform controls
- ✅ Advanced material system
- ✅ 4 light types with shadows
- ✅ Scene export/import
- ✅ Real-time outliner
- ✅ Properties editor
- ✅ Orbit controls
- ✅ Grid reference

### Planned Features
- Mesh import (OBJ, GLTF)
- Animation timeline
- Physics simulation
- Custom shaders
- Collaborative editing
- Mobile/touch support
- Material library
- Advanced rendering modes

---

**Thank you for using FINIT!**

For the best experience, take your time learning the tools, experiment with different materials and lighting setups, and don't hesitate to export and backup your designs.

*Happy creating! 🎨✨*
