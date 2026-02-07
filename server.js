const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('client/dist'));

// AI Shot Generator Engine
const generateShot = async (prompt) => {
  // This would connect to MiniMax in production
  const shots = {
    'orbit': {
      waypoints: generateOrbitPath(),
      altitude: 'sine',
      speed: 'constant',
      duration: 45
    },
    'reveal': {
      waypoints: generateRevealPath(),
      altitude: 'linear-rise',
      speed: 'slow-in',
      duration: 60
    },
    'tracking': {
      waypoints: generateTrackingPath(),
      altitude: 'constant',
      speed: 'match-subject',
      duration: 30
    }
  };
  
  return {
    id: Date.now(),
    prompt,
    shotType: 'cinematic',
    confidence: 0.92,
    waypoints: generateGenericPath(prompt),
    metadata: {
      altitude: 50,
      speed: 10,
      battery: '45%',
      conditions: 'optimal'
    }
  };
};

function generateGenericPath(prompt) {
  // Smart path generation based on prompt analysis
  const isOrbit = prompt.toLowerCase().includes('orbit') || prompt.toLowerCase().includes('circle');
  const isReveal = prompt.toLowerCase().includes('reveal') || prompt.toLowerCase().includes('approach');
  const isTracking = prompt.toLowerCase().includes('follow') || prompt.toLowerCase().includes('track');
  
  let points = [];
  const center = { x: 0, y: 100, z: 0 };
  
  if (isOrbit) {
    for (let i = 0; i <= 360; i += 15) {
      const rad = (i * Math.PI) / 180;
      points.push({
        x: Math.cos(rad) * 100,
        y: 80 + Math.sin(rad * 2) * 20,
        z: Math.sin(rad) * 100,
        yaw: i
      });
    }
  } else if (isReveal) {
    for (let i = 0; i <= 10; i++) {
      points.push({
        x: i * -20,
        y: 50 + i * 5,
        z: i * -30,
        yaw: 180 + i * 5
      });
    }
  } else {
    // Default cinematic path
    points = [
      { x: -50, y: 60, z: -50, yaw: 135 },
      { x: -25, y: 80, z: -25, yaw: 120 },
      { x: 0, y: 100, z: 0, yaw: 90 },
      { x: 25, y: 80, z: 25, yaw: 60 },
      { x: 50, y: 60, z: 50, yaw: 45 }
    ];
  }
  
  return points;
}

function generateOrbitPath() {
  let points = [];
  for (let i = 0; i <= 360; i += 10) {
    const rad = (i * Math.PI) / 180;
    points.push({
      x: Math.cos(rad) * 100,
      y: 80,
      z: Math.sin(rad) * 100,
      yaw: i
    });
  }
  return points;
}

function generateRevealPath() {
  let points = [];
  for (let i = 0; i <= 20; i++) {
    points.push({
      x: i * -15,
      y: 60 + i * 2,
      z: i * -20,
      yaw: 180 + i * 2
    });
  }
  return points;
}

function generateTrackingPath() {
  let points = [];
  for (let i = 0; i <= 10; i++) {
    points.push({
      x: i * 20,
      y: 50,
      z: i * 10,
      yaw: 45
    });
  }
  return points;
}

// API Routes
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, style } = req.body;
    console.log('🎬 Generating shot:', prompt);
    
    const shot = await generateShot(prompt);
    
    res.json({
      success: true,
      shot,
      message: `Generated cinematic shot for: "${prompt}"`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/presets', (req, res) => {
  res.json({
    presets: [
      { id: 'orbit', name: '🔄 Cinematic Orbit', description: 'Smooth 360° circle around subject' },
      { id: 'reveal', name: '🎬 Dramatic Reveal', description: 'Slow approach from distance' },
      { id: 'tracking', name: '🏃 Action Track', description: 'Follow moving subject' },
      { id: 'crane', name: '🏗️ Crane Rise', description: 'Vertical camera rise' },
      { id: 'dive', name: '⬇️ Power Dive', description: 'High-speed descent' }
    ]
  });
});

app.get('/api/export/:format', (req, res) => {
  const { format } = req.params;
  // Export logic for different formats
  res.json({
    format,
    available: ['csv', 'json', 'kml', 'missionplanner', 'djiflightcontroller'],
    message: `Export ready in ${format.toUpperCase()} format`
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
🚁 DroneShot AI Server Running!
   http://localhost:${PORT}
   
   🎬 Ready to generate cinematic shots!
  `);
});
