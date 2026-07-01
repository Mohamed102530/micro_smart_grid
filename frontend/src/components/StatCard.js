import React from 'react';

export default function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <div className="value" style={{ color }}>{value}</div>
      <div className="subtitle">{subtitle}</div>
    </div>
  );
}
