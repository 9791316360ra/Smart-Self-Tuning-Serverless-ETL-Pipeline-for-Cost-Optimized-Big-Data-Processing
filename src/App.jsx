import React, { useState } from 'react';
import { DashboardStats } from './components/DashboardStats';
import { ArchitectureVisualizer } from './components/ArchitectureVisualizer';
import { PipelineSimulator } from './components/PipelineSimulator';
import { JobHistory } from './components/JobHistory';
import { simulateRoutingDecision } from './SimulationEngine';

function App() {
  const [jobs, setJobs] = useState([]);

  const handleSimulate = (sizeMB, format, complexity) => {
    const result = simulateRoutingDecision(sizeMB, format, complexity);
    
    const newJob = {
      id: result.id,
      sizeMB,
      format,
      complexity,
      result,
      timestamp: result.timestamp
    };
    
    // Add to top of list
    setJobs(prev => [newJob, ...prev]);
  };

  const lastJob = jobs.length > 0 ? jobs[0] : null;

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      <header className="flex items-center justify-between" style={{ padding: '40px 0', borderBottom: '1px solid var(--border-light)', marginBottom: '32px' }}>
        <div>
          <h1 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Serverless Auto-Tuning ETL</h1>
          <p className="text-secondary" style={{ fontSize: '1.1rem' }}>
            Telemetry and Simulation Dashboard for dynamic pipeline routing
          </p>
        </div>
      </header>

      <DashboardStats jobs={jobs} />

      <div className="grid gap-6 mb-8" style={{ gridTemplateColumns: '1fr 350px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <ArchitectureVisualizer lastJob={lastJob} />
          <JobHistory jobs={jobs} />
        </div>
        
        <div style={{ position: 'sticky', top: '24px', height: 'fit-content' }}>
          <PipelineSimulator onSimulate={handleSimulate} />
        </div>
      </div>
    </div>
  );
}

export default App;
