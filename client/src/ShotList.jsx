import { useState, useEffect } from 'react';

export default function ShotList({ shots, onSelect }) {
  const [presets, setPresets] = useState([]);
  
  useEffect(() => {
    fetch('http://localhost:3000/api/presets')
      .then(r => r.json())
      .then(data => setPresets(data.presets));
  }, []);
  
  const exportShot = (format) => {
    alert(`Exporting to ${format.toUpperCase()} format...`);
  };
  
  return (
    <div className="shot-list">
      <h3>🎬 Shot Presets</h3>
      {presets.map(preset => (
        <button 
          key={preset.id}
          className="preset-btn"
          onClick={() => onSelect && onSelect({ prompt: preset.name, waypoints: [], metadata: { altitude: 50, speed: 10 } })}
        >
          <span>{preset.name}</span>
          <small>{preset.description}</small>
        </button>
      ))}
      
      {shots.length > 0 && (
        <>
          <h3>📁 Your Shots</h3>
          {shots.map(shot => (
            <button key={shot.id} className="shot-btn" onClick={() => onSelect(shot)}>
              <span>{shot.prompt}</span>
              <small>{shot.waypoints?.length} waypoints</small>
            </button>
          ))}
          
          <div className="export-buttons">
            <h4>💾 Export</h4>
            {['csv', 'json', 'kml', 'missionplanner'].map(fmt => (
              <button key={fmt} onClick={() => exportShot(fmt)}>
                {fmt.toUpperCase()}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
