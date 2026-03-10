# FINIT - Professional 3D Design Studio

A professional-level, browser-based 3D design application built with React, Three.js, and TypeScript. Create, manipulate, and export complex 3D scenes with a modern, intuitive interface.

## Features

### 🎨 Core Design Tools
- **7 Primitive Shapes**: Cube, Sphere, Cylinder, Cone, Torus, Tetrahedron, Icosahedron
- **Full Transform Control**: Position, Rotation, and Scale with precise numerical input
- **Advanced Material Editor**: Color picker, Metalness/Roughness sliders, Emissive properties
- **Real-time Rendering**: Instant visual feedback on all changes

### 💡 Professional Lighting
- **Multiple Light Types**: Directional, Point, Spot, and Ambient lights
- **Shadow Support**: High-quality shadow casting and receiving
- **Dynamic Control**: Real-time intensity and color adjustment

### 🎯 Scene Management
- **Outliner Panel**: Hierarchical view of all objects and lights
- **Properties Panel**: Real-time property editing
- **Scene Export/Import**: Save and load as JSON

### 🖱️ Intuitive Controls
- Orbit, Zoom, Pan with standard 3D viewport controls
- Visual manipulation gizmos
- Click selection

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Add Objects**: Click Tools → Select a shape to add to the scene
2. **Select & Edit**: Click objects in the viewport or Outliner, edit in Properties panel
3. **Add Lights**: Click Tools → Select light type
4. **Save Your Work**: Click Tools → Export Scene to download JSON

## Project Structure

```
src/
├── components/          # React components for UI and 3D
├── store/              # Zustand state management
├── types/              # TypeScript definitions
└── App.tsx             # Main application
```

## Technology Stack

- React 18 + TypeScript
- Three.js + React Three Fiber
- Zustand for state management
- Vite for fast development

## Features Breakdown

**Object Tools**: Create 7 primitive shapes with full transform control
**Material System**: Physically-based rendering with metalness, roughness, and emissive properties
**Lighting**: Professional lighting setup with multiple light types and shadow mapping
**Scene Organization**: Outliner for hierarchy management
**File Operations**: Export/import scenes as JSON for sharing and collaboration

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 15+
- Any WebGL 2 capable browser

## License

MIT - © 2026 FINIT

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
