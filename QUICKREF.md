# 🎯 FINIT - Quick Reference Card

## ⚡ Quick Start
```bash
npm run dev              # Start development server
npm run build            # Build for production
# Open http://localhost:5173/
```

## 🎮 Viewport Controls
| Action | Control |
|--------|---------|
| Rotate | Right-click + drag |
| Zoom | Mouse wheel |
| Pan | Middle-click + drag |
| Select | Left-click |

## 🎨 Main Features at a Glance

### Objects
- 7 primitives (cube, sphere, cylinder, cone, torus, tetrahedron, icosahedron)
- Full 6DOF transformation (position, rotation, scale)
- Color picker + material controls
- Duplicate & delete functions

### Lighting
- 4 light types (directional, point, spot, ambient)
- Dynamic shadow casting
- Intensity & color controls
- Unlimited light quantity

### Materials
- **Metalness**: 0 (matte) → 1 (mirror)
- **Roughness**: 0 (glossy) → 1 (rough)
- **Color**: RGB picker
- **Emissive**: Glow effect

### Scene
- Outliner panel (object hierarchy)
- Properties panel (edit selected)
- Tools panel (add objects/lights)
- Export/Import as JSON

## 📊 Transform Values

### Position
- Axis: X, Y, Z
- Range: -∞ to +∞
- Unit: Generic (you decide)

### Rotation
- Axis: X, Y, Z
- Range: 0 to 2π radians
- Conversion: degrees × π/180 = radians

### Scale
- Axis: X, Y, Z (independent)
- 1.0 = normal, 0.5 = half, 2.0 = double
- 0 = hidden, negative = flipped

## 🌈 Material Presets

**Metal**: Metalness 0.9, Roughness 0.2, Color #c0c0c0
**Plastic**: Metalness 0.0, Roughness 0.8, Color any
**Glass**: Metalness 0.0, Roughness 0.1, Opacity 0.3
**Wood**: Metalness 0.0, Roughness 0.6, Color #8b4513

## 💡 Lighting Quick Tips

- **Directional**: Sun-like parallel rays, best for key light
- **Point**: Bulb-like radial light, good for fill light
- **Spot**: Flashlight-like cone, dramatic effects
- **Ambient**: Global light, prevents pitch black

## 📁 File Operations

```json
Export → Downloads scene.json with all objects/lights
Import → Load previous .json file into scene
Clear → Delete all objects (keeps default lights)
```

## ⚙️ Performance Guidelines

- <100 objects: 60 FPS ✅
- 100-300 objects: 30-60 FPS ✅
- 300-500 objects: 15-30 FPS ⚠️
- >500 objects: <15 FPS ❌

## 🔧 Tips & Tricks

1. **Name objects** descriptively in properties
2. **Export frequently** before major changes
3. **Use 3-point lighting** for professional look
4. **Group objects** with naming prefixes
5. **Keep shadows** on only important lights
6. **Test colors** with different materials

## 📱 Browser Support

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 15+  
✅ Edge 90+  
❌ Internet Explorer (not supported)  

## 🎬 Project Files

| File | Purpose |
|------|---------|
| README.md | Overview & features |
| GUIDE.md | User guide & tutorials |
| DOCUMENTATION.md | Complete reference |
| src/App.tsx | Main component |
| src/store/editorStore.ts | State management |

## 🚀 Next Steps

1. Open http://localhost:5173/
2. Add a cube (Tools → Cube)
3. Change its color (Properties → Material Color)
4. Add a light (Tools → Directional Light)
5. Export scene (Tools → Export Scene)
6. Experiment! 🎨

## 💬 Common Questions

**Q: How do I undo changes?**  
A: Export frequently; there's no built-in undo. Use version control with exported files.

**Q: Can I import 3D models?**  
A: Version 1.0 supports primitives only. OBJ/GLTF import coming soon.

**Q: What's the maximum scene size?**  
A: 500 objects recommended; larger scenes degrade performance.

**Q: How do I measure exact distances?**  
A: Use position values in Properties panel.

**Q: Can I animate objects?**  
A: Version 1.0 is static only. Animation timeline planned.

**Q: Can I export to other formats?**  
A: Scenes save as JSON. Direct 3D export planned for v2.

## 🎓 Learning Resources

Inside the App:
- Outliner: See object hierarchy
- Properties: Hover over fields for info
- Tooltips: Buttons show hints on hover

Documentation:
- GUIDE.md: Step-by-step tutorials
- DOCUMENTATION.md: Complete reference
- This file: Quick lookup

## 🔗 Technical Stack

- **Frontend**: React 18 + TypeScript
- **3D**: Three.js + React Three Fiber
- **State**: Zustand
- **Build**: Vite
- **Styling**: CSS 3

---

**Version 1.0** | © 2026 FINIT | Professional 3D Design in Browser

For detailed help, see GUIDE.md or DOCUMENTATION.md
