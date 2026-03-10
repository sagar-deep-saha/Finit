#!/bin/bash
# FINIT - Quick Start Script

echo "🎨 FINIT - Professional 3D Design Studio"
echo "========================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

echo "🚀 Starting development server..."
echo ""
echo "The application will be available at:"
echo "  👉 http://localhost:5173/"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
