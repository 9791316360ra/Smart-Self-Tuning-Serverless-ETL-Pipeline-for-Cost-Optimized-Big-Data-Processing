import React from 'react';
import { Activity, Database, DollarSign, Clock } from 'lucide-react';

export function DashboardStats({ jobs }) {
  const totalJobs = jobs.length;
  
  const totalDataBytes = jobs.reduce((acc, job) => acc + (job.sizeMB * 1024 * 1024), 0);
  const formattedData = totalDataBytes > 1024 * 1024 * 1024 
    ? (totalDataBytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
    : (totalDataBytes / (1024 * 1024)).toFixed(2) + ' MB';

  const totalCost = jobs.reduce((acc, job) => acc + job.result.finalCost, 0).toFixed(4);
  const avgTime = jobs.length ? (jobs.reduce((acc, job) => acc + job.result.finalDuration, 0) / jobs.length).toFixed(1) : '0';

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
      <div className="glass-panel">
        <div className="flex items-center gap-4 mb-2">
          <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '10px', color: '#3B82F6' }}>
            <Activity size={24} />
          </div>
          <h3 style={{ color: 'var(--text-secondary)' }}>Total Events</h3>
        </div>
        <h2 className="title-gradient" style={{ fontSize: '2rem', marginTop: '10px' }}>{totalJobs}</h2>
      </div>

      <div className="glass-panel">
        <div className="flex items-center gap-4 mb-2">
          <div style={{ padding: '10px', background: 'rgba(138, 43, 226, 0.1)', borderRadius: '10px', color: '#8A2BE2' }}>
            <Database size={24} />
          </div>
          <h3 style={{ color: 'var(--text-secondary)' }}>Data Processed</h3>
        </div>
        <h2 className="title-gradient" style={{ fontSize: '2rem', marginTop: '10px' }}>{formattedData}</h2>
      </div>

      <div className="glass-panel">
        <div className="flex items-center gap-4 mb-2">
          <div style={{ padding: '10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '10px', color: '#10B981' }}>
            <DollarSign size={24} />
          </div>
          <h3 style={{ color: 'var(--text-secondary)' }}>Cumulative Cost</h3>
        </div>
        <h2 className="title-gradient" style={{ fontSize: '2rem', marginTop: '10px' }}>${totalCost}</h2>
      </div>

      <div className="glass-panel">
        <div className="flex items-center gap-4 mb-2">
          <div style={{ padding: '10px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '10px', color: '#F59E0B' }}>
            <Clock size={24} />
          </div>
          <h3 style={{ color: 'var(--text-secondary)' }}>Avg Processing Time</h3>
        </div>
        <h2 className="title-gradient" style={{ fontSize: '2rem', marginTop: '10px' }}>{avgTime}s</h2>
      </div>
    </div>
  );
}
