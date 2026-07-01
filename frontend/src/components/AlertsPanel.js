import React from 'react';

export default function AlertsPanel({ alerts }) {
  return (
    <div className="card">
      <h2>Active Alerts</h2>
      {alerts.length === 0 ? (
        <p style={{ color: '#64748b', textAlign: 'center', padding: 20 }}>No active alerts — all systems normal.</p>
      ) : (
        <div className="alerts-list">
          {alerts.map((a, i) => (
            <div key={i} className={`alert-item ${a.severity}`}>
              <strong>{a.severity === 'critical' ? '🔴' : '🟡'}</strong> {a.message}
              <div style={{ fontSize: '0.75rem', marginTop: 4, opacity: 0.7 }}>
                {new Date(a.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
