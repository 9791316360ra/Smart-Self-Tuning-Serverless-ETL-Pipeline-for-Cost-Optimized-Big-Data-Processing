import React from 'react';
import { Server, Zap } from 'lucide-react';

export function JobHistory({ jobs }) {
  if (jobs.length === 0) {
    return (
      <div className="glass-panel text-center" style={{ padding: '40px' }}>
        <p className="text-secondary">No pipeline jobs executed yet.</p>
        <p className="text-muted" style={{ fontSize: '0.85rem' }}>Configure a job payload and trigger the pipeline.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ overflowX: 'auto' }}>
      <h3 className="mb-4">Recent Pipeline Executions</h3>
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>ID</th>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Payload</th>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Complexity</th>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Chosen Service</th>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Est. Cost</th>
            <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Est. Time</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }} className="slide-in">
              <td style={{ padding: '12px 8px', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                #{job.id}
              </td>
              <td style={{ padding: '12px 8px' }}>
                <div style={{ fontWeight: 500 }}>
                  {job.sizeMB > 1024 ? (job.sizeMB / 1024).toFixed(2) + ' GB' : job.sizeMB + ' MB'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{job.format}</div>
              </td>
              <td style={{ padding: '12px 8px' }}>
                <span className={`badge ${job.complexity === 'High' ? 'badge-orange' : job.complexity === 'Medium' ? 'badge-blue' : 'badge-green'}`}>
                  {job.complexity}
                </span>
              </td>
              <td style={{ padding: '12px 8px' }}>
                 <div className="flex items-center gap-2">
                    <span className={`badge ${job.result.color}`}>
                      {job.result.chosenService}
                    </span>
                 </div>
                 <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', maxWidth: '200px' }}>
                   {job.result.reason}
                 </div>
              </td>
              <td style={{ padding: '12px 8px', color: '#10B981', fontWeight: 500 }}>
                ${job.result.finalCost.toFixed(5)}
              </td>
              <td style={{ padding: '12px 8px' }}>
                {job.result.finalDuration.toFixed(1)}s
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
