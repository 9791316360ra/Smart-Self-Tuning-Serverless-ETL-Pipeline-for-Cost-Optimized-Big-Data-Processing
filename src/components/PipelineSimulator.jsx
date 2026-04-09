import React, { useState } from 'react';
import { DATA_FORMATS, COMPLEXITY_LEVELS } from '../SimulationEngine';
import { Play, Settings } from 'lucide-react';

export function PipelineSimulator({ onSimulate }) {
  const [size, setSize] = useState(150);
  const [unit, setUnit] = useState('MB');
  const [format, setFormat] = useState('CSV');
  const [complexity, setComplexity] = useState('Low');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Normalize size to MB for engine
    let sizeMB = Number(size);
    if (unit === 'GB') sizeMB *= 1024;
    if (unit === 'TB') sizeMB *= 1024 * 1024;

    onSimulate(sizeMB, format, complexity);
  };

  return (
    <div className="glass-panel h-full">
      <div className="flex items-center gap-2 mb-6">
        <Settings size={24} color="var(--accent-cyan)" />
        <h2>Job Configuration</h2>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Data Payload Size</label>
          <div className="flex gap-2">
            <input 
              type="number" 
              className="form-control" 
              value={size} 
              onChange={(e) => setSize(e.target.value)}
              min="1"
              required
            />
            <select 
              className="form-control" 
              style={{ width: '100px' }}
              value={unit} 
              onChange={(e) => setUnit(e.target.value)}
            >
              <option value="MB">MB</option>
              <option value="GB">GB</option>
              <option value="TB">TB</option>
            </select>
          </div>
        </div>

        <div className="form-group mt-4">
          <label className="form-label">Data Format</label>
          <select 
            className="form-control" 
            value={format} 
            onChange={(e) => setFormat(e.target.value)}
          >
            {DATA_FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div className="form-group mt-4">
          <label className="form-label">Transformation Complexity</label>
          <select 
            className="form-control" 
            value={complexity} 
            onChange={(e) => setComplexity(e.target.value)}
          >
            {COMPLEXITY_LEVELS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="text-secondary mt-2" style={{ fontSize: '0.8rem' }}>
            {complexity === 'Low' && 'Simple mapping and filtering. Low memory requirement.'}
            {complexity === 'Medium' && 'Aggregations and moderate joins. Higher baseline time.'}
            {complexity === 'High' && 'Complex window functions, heavy shuffling. Requires distributed compute often.'}
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full mt-6 flex items-center justify-center gap-2">
          <Play size={18} />
          Trigger Pipeline Event
        </button>
      </form>
    </div>
  );
}
