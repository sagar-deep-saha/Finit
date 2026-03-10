# FINIT - 3D Design Studio Installation & Usage Guide

## 🎯 Quick Start

The application is ready to use! The dev server is running at **http://localhost:5173/**

### ✅ What's Included

Your FINIT 3D Design Studio includes:

#### Core Features
- **7 3D Primitives**: Cube, Sphere, Cylinder, Cone, Torus, Tetrahedron, Icosahedron
- **Advanced Materials**: PBR rendering with metalness, roughness, and emissive properties
- **Professional Lighting**: Directional, Point, Spot, and Ambient lights with shadows
- **Scene Management**: Outliner, Properties panel, and real-time editing
- **File Operations**: Export/Import scenes as JSON

#### UI Components
1. **Header Bar**: Toggle panels and view application info
2. **Outliner Panel** (Left): Hierarchical view of objects and lights
3. **3D Viewport** (Center): Main 3D editor with orbit controls
4. **Tools Panel** (Left-Center): Add objects, lights, and manage scene
5. **Properties Panel** (Right): Edit selected object/light properties

---

## 🚀 Running the Application

### Development Mode (Recommended for Development)
```bash
cd c:\Users\DELL\Documents\GitHub\FINIT
npm run dev
```
Then open: **http://localhost:5173/**

### Production Build
```bash
npm run build
```
Output will be in the `dist/` folder, optimized for deployment.

---

## 📖 User Guide

### 1. Adding Objects
1. Click the **"Tools"** button in the top-right header
2. Under "Add Objects" section, click any shape button
3. The object appears at origin (0, 0, 0) and is automatically selected
4. Adjust properties in the Properties panel on the right

### 2. Manipulating Objects
**Viewport Controls:**
- **Rotate**: Right-click + drag mouse
- **Zoom**: Scroll mouse wheel
- **Pan**: Middle-click + drag (or Shift + Right-click)
- **Select**: Left-click on any object

**Properties Panel:**
When an object is selected, adjust:
- **Position (X, Y, Z)**: Spatial location
- **Rotation (X, Y, Z)**: Euler angles in radians
- **Scale (X, Y, Z)**: Individual axis scaling
- **Material Color**: RGB color picker
- **Metalness**: 0 (matte) to 1 (shiny mirror)
- **Roughness**: 0 (glossy) to 1 (rough/diffuse)

### 3. Working with Lights
1. Click **Tools** → Select light type:
   - **Directional Light**: Sun-like light with parallel rays
   - **Point Light**: Omnidirectional light radiating from a point
   - **Spot Light**: Cone-shaped directional light
   - **Ambient Light**: Global illumination (added by default)

2. Select light from **Outliner** panel (left side)
3. Adjust in Properties panel:
   - **Position**: X, Y, Z coordinates (not for ambient)
   - **Intensity**: 0 to 3+ strength
   - **Color**: Light color picker

### 4. Scene Management
**Outliner Panel (Left):**
- View all objects and lights in hierarchy
- Click any item to select it
- Selected items highlight in blue

**Tools Panel:**
- **Background Color**: Click color picker to customize scene background
- **Export Scene**: Download current scene as JSON
- **Import Scene**: Load previously saved scenes
- **Clear Scene**: Remove all objects (keeps default lights)

### 5. Saving & Loading Designs
**Export:**
1. Click **Tools** → **Export Scene**
2. A JSON file downloads with all objects, lights, and properties
3. Share this file with others or keep as backup

**Import:**
1. Click **Tools** → **Import Scene**
2. Select a previously exported .json file
3. Scene loads with all objects and settings restored

### 6. Duplicating Objects
1. Select an object
2. Click **"Duplicate"** in Properties panel
3. New object created with +2 offset on X-axis

### 7. Deleting Objects
1. Select object or light
2. Click **"Delete"** in Properties panel
3. Item removed from scene (cannot undo - export first if unsure)

---

## 🎨 Material Properties Guide

### Color
- Use color picker to select RGB color for object
- Default is red (#ff6b6b)

### Metalness (0 to 1)
- **0**: Completely matte, no metallic appearance
- **0.5**: Semi-metallic appearance
- **1**: Mirror-like perfect metal

### Roughness (0 to 1)
- **0**: Perfectly glossy, mirror-like
- **0.5**: Semi-rough, satin-like
- **1**: Completely rough, diffuse matte

### Emissive Properties
- Emissive Color: Makes object glow in a specific color
- Emissive Intensity: Strength of the glow effect
- Useful for creating light sources or glowing elements

---

## 🎬 Viewport Hotkeys & Controls

| Action | Control |
|--------|---------|
| Rotate View | Right-click + drag |
| Zoom In/Out | Mouse wheel scroll |
| Pan View | Middle-click + drag |
| Select Object | Left-click on object |
| Reset View | Double-click middle mouse |

---

## 📁 Project Structure

```
FINIT/
├── src/
│   ├── components/              # React components
│   │   ├── Scene.tsx            # 3D rendering & objects
│   │   ├── PropertiesPanel.tsx  # Property editor
│   │   ├── ToolsPanel.tsx       # Tools & scene controls
│   │   └── Outliner.tsx         # Scene hierarchy
│   ├── store/
│   │   └── editorStore.ts       # State management (Zustand)
│   ├── types/
│   │   └── index.ts             # TypeScript definitions
│   ├── App.tsx                  # Main application
│   └── main.tsx                 # Entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript config
└── README.md                    # Project documentation
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework & components |
| **TypeScript** | Type-safe JavaScript |
| **Three.js** | 3D graphics engine |
| **React Three Fiber** | React bridge to Three.js |
| **Zustand** | Lightweight state management |
| **Vite** | Fast build tool & dev server |
| **CSS 3** | Styling |

---

## 💡 Tips & Best Practices

### Performance
- Keep scene to <500 objects for smooth performance
- Use 3-4 lights maximum for good FPS
- Disable shadows on non-essential lights
- Use simpler geometries for complex scenes

### Design
- Start with directional light for main key light
- Add point lights for fill light
- Use ambient light for global illumination
- Organize objects logically in Outliner

### Workflow
- Export frequently while designing
- Use descriptive object names in Outliner
- Group related objects by naming convention
- Backup important scenes

### Export Optimization
- Export your scene before clearing
- Use version numbers in filenames (scene_v1.json)
- Keep backup copies of designs
- Test import on fresh scene before relying on it

---

## 🌐 Browser Compatibility

✅ **Supported:**
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 15+
- Any WebGL 2 capable browser

❌ **Not Supported:**
- Internet Explorer (deprecated)
- Mobile browsers (touch controls not optimized)
- Old browsers without WebGL support

---

## 📊 Scene File Format (JSON)

When you export a scene, it contains:

```json
{
  "objects": [
    {
      "id": "unique-id",
      "type": "cube",
      "position": {"x": 0, "y": 0, "z": 0},
      "rotation": {"x": 0, "y": 0, "z": 0},
      "scale": {"x": 1, "y": 1, "z": 1},
      "material": {
        "color": "#ff6b6b",
        "metalness": 0.5,
        "roughness": 0.5
      },
      "name": "Cube"
    }
  ],
  "lights": [
    {
      "id": "light-id",
      "type": "directional",
      "position": {"x": 5, "y": 5, "z": 5},
      "intensity": 1,
      "color": "#ffffff"
    }
  ],
  "backgroundColor": "#1a1a1a"
}
```

---

## ❓ Troubleshooting

### Issue: Nothing appears in viewport
- **Solution**: Try zooming out (scroll wheel) or clicking the grid helper to reorient

### Issue: Changes not visible immediately
- **Solution**: The viewport auto-updates; if stuck, try rotating the view

### Issue: Import fails silently
- **Solution**: Verify the JSON file format is correct; export a test scene to see format

### Issue: Lights not casting shadows
- **Solution**: Only Directional, Point, and Spot lights cast shadows; check light intensity

### Issue: Performance is slow
- **Solution**: Reduce number of objects/lights or export/reimport to reduce memory

---

## 🚀 Future Features Roadmap

Coming in future versions:
- [ ] GLTF/OBJ file import
- [ ] Advanced material library
- [ ] Animation timeline
- [ ] Physics simulation
- [ ] Custom shaders
- [ ] Collaborative editing
- [ ] Mobile support with touch controls

---

## 📝 Notes for Developers

### Adding New Primitive Shapes
Edit `src/store/editorStore.ts` and `src/components/Scene.tsx` to add new geometry types.

### Customizing UI
Styling files: `src/App.css`, `src/components/*.css`

### Extending Features
State management: `src/store/editorStore.ts` (Zustand)
Type definitions: `src/types/index.ts`

### Building for Deployment
```bash
npm run build
# Upload the dist/ folder to web server
```

---

## 📞 Support & Feedback

For issues or feature requests, refer to project documentation.

---

**Happy designing! 🎨✨**

*FINIT v1.0 - Professional 3D Design in Your Browser*
