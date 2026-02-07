import { useState, useEffect } from 'react';
import DroneViewer from './DroneViewer';
import ShotList from './ShotList';

function App() {
  const [prompt, setPrompt] = useState('');
  const [shots, setShots] = useState([]);
  const [selectedShot, setSelectedShot] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateShot = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      
      const data = await response.json();
      if (data.success) {
        setShots([...shots, data.shot]);
        setSelectedShot(data.shot);
      }
    } catch (error) {
      console.error('Error:', error);
    }
    
    setLoading(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚁 DroneShot AI</h1>
        <p>AI-powered cinematic drone shot generator</p>
      </header>
      
      <main className="main">
        <div className="input-section">
          <textarea
            placeholder="Describe your shot... e.g., 'Cinematic orbit around a castle at sunset'
            
Or try presets: orbit, reveal, tracking, crane, dive"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && e.shiftKey && generateShot()}
          />
          <button onClick={generateShot} disabled={loading}>
            {loading ? '🎬 Generating...' : '🚀 Generate Shot'}
          </button>
        </div>
        
        <div className="content">
          <div className="viewer-section">
            <DroneViewer shot={selectedShot} />
          </div>
          
          <div className="sidebar">
            <ShotList shots={shots} onSelect={setSelectedShot} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
