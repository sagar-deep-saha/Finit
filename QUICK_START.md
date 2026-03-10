# FINIT v2.0 - Quick Reference Guide

## 🎯 At a Glance

**What:** Browser-based professional 3D CAD/CAM design platform
**Version:** 2.0 Beta
**Status:** UI Complete, Backend Algorithms Pending
**Build Time:** ~2-3 seconds
**Bundle Size:** 312 KB gzipped

---

## ⚡ Quick Commands

### Development

```bash
npm run dev          # Start development server (http://localhost:5173/)
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Check code quality
```

### Quick Terminal Cheats (PowerShell)

```powershell
# One-liner to start
cd $env:USERPROFILE\Documents\GitHub\FINIT; npm run dev

# Build and preview
npm run build; npm run preview

# Full clean rebuild
Remove-Item -Recurse -Force node_modules; npm install; npm run dev
```

---

## 🎨 UI Layout

```
┌─────────────────────────────────────────────────────────┐
│ FINIT v2.0 Pro | Pro Mode ✓ | Version Badge | Menu    │ ← Header
├──────────────────────────────────────────────────────────┤
│ │          │                    │ ⚙️ 📦 📊 🤖 ⚙️       │
│ │ Outliner │   Viewport         │ ←  Tabs (Pro Mode)   │
│ │ (Scene   │   (3D View)        │                      │
│ │ Tree)    │   (OrbitControls)  │ ← Professional Panel │
│ │          │                    │                      │
│ │ Objects  │   Ground Plane     │ Mesh Import/Export   │
│ │ Lights   │   Grid             │ Simulation           │
│ │          │                    │ Generative Design    │
│ │          │                    │ Manufacturing        │
├──────────────────────────────────────────────────────────┤
│ Tools Panel (left) | Properties Panel (right - hidden    │
│ in Pro Mode)                                              │
└─────────────────────────────────────────────────────────┘
```

---

## 🎮 User Workflows

### Workflow 1: Basic Design (2 minutes)

```
1. Open http://localhost:5173/
2. Tools → Add Cube
3. Tools → Add Sphere
4. Select Sphere in Outliner
5. Properties → Scale: 1.5
6. Ctrl+S or Pro Mode → Mesh → Export as JSON
```

**Output:** JSON file with scene saved

### Workflow 2: Professional Analysis (5 minutes)

```
1. Click "Pro Mode" button (header)
2. Select object
3. Pro Mode → Analysis → Stress Analysis
4. Wait 3-5 seconds
5. View results with color heatmap
6. Click "Pro Mode" to toggle back to standard view
```

**Output:** Stress analysis results with safety factor

### Workflow 3: Manufacturing Prep (10 minutes)

```
1. Pro Mode → AI Design
2. Select design goal (Minimize Weight)
3. Generate Designs (wait ~4 seconds)
4. Review 5 solutions ranked by fitness
5. Click Apply on best solution
6. Pro Mode → CAM → 5-Axis CNC
7. View toolpath with estimated time/cost
8. Pro Mode → Mesh → Export as STL
```

**Output:** Design optimized and ready for CNC

---

## 🔑 Keyboard Reference

| Key | Action | Notes |
|-----|--------|-------|
| F12 | Open DevTools | Check console for errors |
| Ctrl+S | Save Scene | Triggers JSON export |
| Delete | Remove Object | Select first, then delete |
| Tab | Cycle through UI | For keyboard navigation |
| Escape | Deselect Object | Clear selection |
| Right-click | Context Menu | Not yet implemented |

### Mouse Controls

| Action | Control | Details |
|--------|---------|---------|
| Rotate | Click + Drag | OrbitControls |
| Zoom | Scroll Wheel | In/Out |
| Pan | Shift + Click + Drag | Move view |
| Select | Left Click in Viewport | Click object or Outliner |

---

## 🎯 Feature Status Matrix

### v1.0 Features (Complete) ✅

| Feature | Status | Details |
|---------|--------|---------|
| 7 Primitives | ✅ | Cube, Sphere, Cylinder, Cone, Torus, Plane, Dodecahedron |
| Transform | ✅ | Position, Rotation, Scale |
| Lighting | ✅ | Directional, Point, Spot, Ambient |
| Materials | ✅ | Color, Metallic, Roughness, Emissive |
| Outliner | ✅ | Scene hierarchy view |
| Export/Import | ✅ | JSON format (STL/3MF coming) |

### v2.0 Features (Beta)

| Feature | UI Status | Backend Status | Timeline |
|---------|-----------|-----------------|----------|
| Mesh Import | ✅ Complete | ⏳ Pending | Week 1-2 |
| Mesh Export | ✅ Complete | ⏳ Pending | Week 1-2 |
| Stress Analysis | ✅ Complete | ⏳ Mock Data | Week 3-4 |
| Thermal Analysis | ✅ Complete | ⏳ Mock Data | Week 3-4 |
| Fluid Dynamics | ✅ Complete | ⏳ Mock Data | Week 3-4 |
| Impact Analysis | ✅ Complete | ⏳ Mock Data | Week 3-4 |
| Vibration Analysis | ✅ Complete | ⏳ Mock Data | Week 3-4 |
| Generative Design | ✅ Complete | ⏳ Mock Data | Week 4-5 |
| CNC Toolpath | ✅ Complete | ⏳ Mock Data | Week 5-6 |
| 3D Print Prep | ✅ Complete | ⏳ Mock Data | Week 6 |

---

## 📊 Material Properties Reference

### Quick Material Lookup

**Aluminum 6061-T6**
- Density: 2,700 kg/m³
- Strength: 275 MPa
- Cost: $2.50/kg
- Best For: CNC, Casting
- Carbon: 8.5 kg CO₂/kg

**Stainless Steel 304**
- Density: 8,000 kg/m³
- Strength: 215 MPa
- Cost: $5.00/kg
- Best For: CNC, Corrosion resistance
- Carbon: 6.2 kg CO₂/kg

**Titanium Ti-6Al-4V**
- Density: 4,510 kg/m³
- Strength: 880 MPa
- Cost: $15.00/kg
- Best For: 5-Axis CNC, Aerospace
- Carbon: 12.5 kg CO₂/kg

**PLA Plastic**
- Density: 1,250 kg/m³
- Strength: 50 MPa
- Cost: $0.20/kg
- Best For: FDM 3D Printing
- Carbon: 2.1 kg CO₂/kg

**Nylon 6**
- Density: 1,140 kg/m³
- Strength: 70 MPa
- Cost: $0.25/kg
- Best For: FDM 3D Printing, Flexible parts
- Carbon: 2.5 kg CO₂/kg

---

## 🛠️ Common Issues & Fixes

### Problem: "npm not found"
```powershell
# Solution: Install Node.js from https://nodejs.org/
# Verify installation:
node --version
npm --version
```

### Problem: "Port 5173 already in use"
```bash
# Solution 1: Kill process on port 5173
# Windows PowerShell:
netstat -ano | findstr :5173

# Solution 2: Use different port
npm run dev -- --port 5174
```

### Problem: "WebGL not supported"
```
Solution: Use Chrome/Firefox with WebGL enabled
Check: https://www.khronos.org/webgl/wiki/Getting_Started
Alternative: Enable hardware acceleration in browser settings
```

### Problem: "Build fails with TypeScript errors"
```bash
# Solution: Check for compilation errors
npm run build

# Common issues:
# - Unused imports (auto-fix with lint:fix)
# - Type mismatches (check tsconfig.json strict mode)
# - Missing dependencies (npm install)
```

### Problem: "3D objects not rendering"
```
Check:
1. Open DevTools (F12)
2. Check Console tab for WebGL errors
3. Verify Three.js is loaded (check Network tab)
4. Try importing scene as test (Pro Mode → Mesh → JSON)
5. Check browser GPU/WebGL support
```

---

## 📈 Performance Checklist

### Before Deployment

- [ ] `npm run build` completes without errors
- [ ] Bundle size < 400 KB gzipped (currently 312 KB ✅)
- [ ] No console warnings or errors
- [ ] Viewport maintains 60 FPS
- [ ] Professional mode tabs switch instantly
- [ ] File operations complete within 5 seconds
- [ ] Memory usage stays < 150 MB
- [ ] No memory leaks (DevTools check)

### Optimization Tips

```javascript
// Monitor performance in DevTools

// Check frame rate:
// DevTools → Performance tab → Record interaction → Stop

// Check memory:
// DevTools → Memory tab → Take heap snapshot

// Monitor state size:
console.log(
  'Store size:',
  JSON.stringify(professionalStore.getState()).length,
  'bytes'
)

// Profile rendering:
// React DevTools → Profiler tab
```

---

## 🔄 State Management Quick Tips

### Access Editor Store

```javascript
// In browser console:
import { useEditorStore } from './store/editorStore'

// Get current state:
const state = useEditorStore.getState()
console.log(state.objects)
console.log(state.lights)

// Direct modification (testing only):
useEditorStore.setState({ ... })
```

### Access Professional Store

```javascript
// In browser console:
import { useProfessionalStore } from './store/professionalStore'

// Get current state:
const state = useProfessionalStore.getState()
console.log(state.materials)
console.log(state.simulationResults)

// Direct modification (testing only):
useProfessionalStore.setState({ ... })
```

---

## 📦 Deployment Checklist

### For Production

```bash
# 1. Build production bundle
npm run build

# 2. Verify bundle
ls -lh dist/assets/

# 3. Test production build locally
npm run preview

# 4. Deploy to hosting
# Option A: GitHub Pages
# Option B: Vercel
# Option C: Netlify
# Option D: Self-hosted (AWS, DigitalOcean, etc.)

# 5. Verify production deployment
# - Check bundle loads quickly
# - Verify all features work
# - Check performance metrics
# - Monitor for errors (Sentry/LogRocket)
```

### Hosting Recommendations

| Service | Free Tier | Ideal For | Setup Time |
|---------|-----------|-----------|-----------|
| Vercel | Yes | Vite projects | < 5 min |
| Netlify | Yes | Static + functions | < 5 min |
| GitHub Pages | Yes | Documentation | < 10 min |
| AWS Amplify | Limited | Enterprise | 10-20 min |
| Fly.io | Yes | Full-stack | 15-30 min |

---

## 🐛 Debugging Techniques

### Enable Verbose Logging

```typescript
// In main.tsx, before render:
if (process.env.DEBUG) {
  const editorStore = useEditorStore.getState()
  const profStore = useProfessionalStore.getState()
  console.log('Editor Store:', editorStore)
  console.log('Professional Store:', profStore)
}
```

### Monitor State Changes

```typescript
// In any component:
import { useShallow } from 'zustand/react/shallow'

export function DebugPanel() {
  const objects = useEditorStore(useShallow(state => state.objects))
  
  useEffect(() => {
    console.log('Objects changed:', objects)
  }, [objects])
  
  return null
}
```

### Profile Rendering

```typescript
// In App.tsx:
import { Profiler } from 'react'

function onRenderCallback(id, phase, actualDuration) {
  console.log(`${id} (${phase}) took ${actualDuration}ms`)
}

export default function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      {/* App components */}
    </Profiler>
  )
}
```

---

## 🎓 Learning Resources

### In-Project Resources
- `PROFESSIONAL_FEATURES.md` - Feature documentation
- `IMPLEMENTATION_ROADMAP.md` - Architecture & implementation plan
- `TESTING_GUIDE.md` - QA procedures
- `README_v2.0.md` - Comprehensive project guide

### External Resources
- **Three.js Docs**: https://threejs.org/docs/
- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber/
- **Zustand**: https://github.com/pmndrs/zustand
- **Vite Guide**: https://vitejs.dev/guide/

### Video Tutorials
- Three.js Fundamentals: https://threejs.org/manual/
- React 3D Graphics: https://www.youtube.com/watch?v=kRbS0HwCjnA
- WebGL Basics: https://www.khronos.org/webgl/

---

## 🚀 Next Steps

### If You're a User
1. Read `PROFESSIONAL_FEATURES.md`
2. Follow workflows in this guide
3. Report issues with clear steps
4. Suggest features you want

### If You're a Developer
1. Read `IMPLEMENTATION_ROADMAP.md`
2. Choose a backend algorithm to implement
3. Follow the detailed implementation guide
4. Write tests and documentation
5. Submit a PR!

### If You Want to Deploy
1. Run `npm run build`
2. Choose hosting from options above
3. Deploy production bundle
4. Monitor for errors
5. Iterate based on user feedback

---

## 📞 Support Resources

| Need | Resource | Link |
|------|----------|------|
| Feature Tutorial | PROFESSIONAL_FEATURES.md | This repo |
| Architecture | IMPLEMENTATION_ROADMAP.md | This repo |
| Testing Info | TESTING_GUIDE.md | This repo |
| Full Docs | README_v2.0.md | This repo |
| React Help | React Docs | https://react.dev |
| Three.js Help | Three.js Docs | https://threejs.org/docs |

---

## 🎯 Version History

### v2.0 (Current - Beta)
- Professional UI framework complete
- 5 professional tabs fully implemented
- Material library system
- Mock data for all algorithms
- TypeScript strict mode
- 312 KB gzipped bundle

### v1.0 (Previous - Stable)
- 7 primitive shapes
- Transform controls
- 4 lighting types
- Material system
- JSON export/import
- Scene outliner

### v0.1 (Initial)
- Basic 3D viewport
- Simple object manipulation
- Grid and ground plane

---

## 💡 Pro Tips

1. **Save Often**: Use Ctrl+S or export JSON frequently
2. **Test in Chrome**: Best performance and WebGL support
3. **Use DevTools**: F12 is your friend for debugging
4. **Check Console**: Errors appear here before they're visible
5. **Profile Performance**: Use Performance tab for bottlenecks
6. **Read Documentation**: Most answers are in the guides

---

## 🏆 Achievement Checklist

Track your FINIT mastery:

- [ ] Created first 3D object
- [ ] Modified object properties
- [ ] Added lighting to scene
- [ ] Activated Professional Mode
- [ ] Ran stress analysis
- [ ] Generated design alternatives
- [ ] Prepared for CNC manufacturing
- [ ] Exported scene as JSON
- [ ] Imported mesh file (when implemented)
- [ ] Generated 3D print file (when implemented)

---

## 📝 Quick Syntax Reference

### Adding Objects (TypeScript)

```typescript
import { useEditorStore } from './store/editorStore'

function MyComponent() {
  const addObject = useEditorStore(state => state.addObject)
  
  return (
    <button onClick={() => addObject('cube')}>
      Add Cube
    </button>
  )
}
```

### Using Professional Store

```typescript
import { useProfessionalStore } from './store/professionalStore'

function Analysis() {
  const { 
    currentSimulationType,
    setCurrentSimulationType,
    simulationResults
  } = useProfessionalStore()
  
  return (
    <div>
      Current: {currentSimulationType}
      Results: {simulationResults.length}
    </div>
  )
}
```

### 3D Rendering (React Three Fiber)

```typescript
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

export function Viewport() {
  return (
    <Canvas>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial />
      </mesh>
      <OrbitControls />
    </Canvas>
  )
}
```

---

## 🔗 Quick Links

| Resource | URL |
|----------|-----|
| GitHub Repo | (Add your repo URL) |
| Live Demo | (Add deployment URL) |
| Documentation | ./PROFESSIONAL_FEATURES.md |
| Implementation | ./IMPLEMENTATION_ROADMAP.md |
| Testing | ./TESTING_GUIDE.md |
| Full README | ./README_v2.0.md |

---

**FINIT v2.0 Quick Reference**
*Last Updated: January 2024*
*Print this page for quick offline access!*
