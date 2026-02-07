# DroneShot AI 🤖🚁

AI-powered cinematic drone shot generator. Describe your shot in natural language, get optimized flight paths.

## Features

- 🎬 **Natural Language Input** - "Orbiting reveal of a mountain at golden hour"
- 🛸 **Smart Flight Paths** - Generates smooth waypoint trajectories
- 📐 **3D Visualization** - Preview your shot before flying
- 📤 **Multi-Format Export** - DJI, Mission Planner, QGroundControl, CSV
- 🎨 **Cinematic Presets** - Crane, orbit, tracking, reveal shots

## Quick Start

```bash
npm install
npm run dev
```

## Usage

1. Describe your shot
2. AI generates waypoints + altitude curves
3. Preview in 3D
4. Export to your drone controller

## Architecture

- **AI Engine** - MiniMax for shot analysis & path generation
- **3D Viewer** - Three.js for visualization
- **Export Engine** - Multi-format flight path conversion

## License

MIT
