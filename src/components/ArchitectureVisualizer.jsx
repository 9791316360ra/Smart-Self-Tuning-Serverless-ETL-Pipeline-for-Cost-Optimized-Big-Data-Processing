import React, { useEffect, useState } from 'react';
import { Database, Zap, ArrowRight, Settings, Box, CloudLightning } from 'lucide-react';

export function ArchitectureVisualizer({ lastJob }) {
  const [activeRoute, setActiveRoute] = useState(null);

  useEffect(() => {
    if (lastJob) {
      setActiveRoute(lastJob.result.chosenService);
      
      // Flash the route color and reset after animation
      const timer = setTimeout(() => {
        setActiveRoute(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [lastJob]);

  const isLambda = lastJob?.result?.chosenService === 'AWS Lambda';
  const isGlue = lastJob?.result?.chosenService === 'AWS Glue';

  return (
    <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
      <h2 style={{ marginBottom: '24px' }}>Serverless Auto-Tuning Architecture</h2>
      
      <div className="flex items-center justify-between" style={{ padding: '20px 0', position: 'relative' }}>
        
        {/* S3 Source */}
        <div style={{ textAlign: 'center', zIndex: 10 }}>
          <div className="glass-panel" style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto', background: 'rgba(59, 130, 246, 0.2)' }}>
            <Database size={32} color="#3B82F6" />
          </div>
          <div className="mt-2 text-secondary" style={{ fontSize: '0.85rem' }}>Raw Data (S3)</div>
        </div>

        <ArrowRight size={24} color="var(--text-muted)" />
        
        {/* Router / Tuning Engine */}
        <div style={{ textAlign: 'center', zIndex: 10 }}>
          <div className={`glass-panel ${activeRoute ? 'active' : ''}`} style={{ width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', margin: '0 auto', border: '2px solid rgba(0, 240, 255, 0.4)' }}>
            <Settings size={32} color="var(--accent-cyan)" className={activeRoute ? "animate-pulse" : ""} />
            <div style={{ fontSize: '0.7rem', marginTop: '4px', textTransform: 'uppercase', color: 'var(--accent-cyan)' }}>Tuning Engine</div>
          </div>
        </div>

        {/* Dynamic Flow lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center' }}>
          {/* Top Route: Lambda */}
          <div className="flex items-center gap-2">
            <svg width="100" height="24" viewBox="0 0 100 24" style={{ opacity: isLambda ? 1 : 0.2 }}>
              <line x1="0" y1="12" x2="100" y2="12" stroke={isLambda ? "#F59E0B" : "var(--border-light)"} strokeWidth="3" className={isLambda ? "data-flow-path" : ""} />
              {isLambda && <polygon points="100,12 90,6 90,18" fill="#F59E0B" />}
            </svg>
            <div className={`glass-panel ${isLambda ? 'active' : ''}`} style={{ borderColor: isLambda ? '#F59E0B' : 'var(--border-light)', padding: '12px', minWidth: '150px', textAlign: 'center' }}>
               <Zap size={24} color={isLambda ? "#F59E0B" : "var(--text-muted)"} style={{ margin: '0 auto 8px auto' }} />
               <div style={{ fontSize: '0.85rem', color: isLambda ? '#fff' : 'var(--text-muted)' }}>AWS Lambda</div>
            </div>
          </div>
          
          {/* Bottom Route: Glue */}
          <div className="flex items-center gap-2">
            <svg width="100" height="24" viewBox="0 0 100 24" style={{ opacity: isGlue ? 1 : 0.2 }}>
              <line x1="0" y1="12" x2="100" y2="12" stroke={isGlue ? "#8A2BE2" : "var(--border-light)"} strokeWidth="3" className={isGlue ? "data-flow-path" : ""} />
              {isGlue && <polygon points="100,12 90,6 90,18" fill="#8A2BE2" />}
            </svg>
            <div className={`glass-panel ${isGlue ? 'active' : ''}`} style={{ borderColor: isGlue ? '#8A2BE2' : 'var(--border-light)', padding: '12px', minWidth: '150px', textAlign: 'center' }}>
               <Box size={24} color={isGlue ? "#8A2BE2" : "var(--text-muted)"} style={{ margin: '0 auto 8px auto' }} />
               <div style={{ fontSize: '0.85rem', color: isGlue ? '#fff' : 'var(--text-muted)' }}>AWS Glue (Spark)</div>
            </div>
          </div>
        </div>

        <ArrowRight size={24} color="var(--text-muted)" />
        
        {/* S3 Target */}
        <div style={{ textAlign: 'center', zIndex: 10 }}>
          <div className="glass-panel" style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto', background: 'rgba(16, 185, 129, 0.2)' }}>
             <Database size={32} color="#10B981" />
          </div>
          <div className="mt-2 text-secondary" style={{ fontSize: '0.85rem' }}>Processed Data</div>
        </div>
      </div>
      
      {/* Background glow effects */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, transparent 70%)', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />
    </div>
  );
}
