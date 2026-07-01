import React from 'react';

export default function UnitTable({ readings }) {
  return (
    <>
      <h2 style={{ marginBottom: 12, color: '#cbd5e1' }}>Unit Status</h2>
      <table>
        <thead>
          <tr>
            <th>Unit ID</th>
            <th>Consumption (kW)</th>
            <th>Voltage (V)</th>
            <th>Current (A)</th>
          </tr>
        </thead>
        <tbody>
          {readings.map(r => (
            <tr key={r.unit_id}>
              <td>{r.unit_id}</td>
              <td>{r.consumption.toFixed(2)}</td>
              <td>{r.voltage.toFixed(1)}</td>
              <td>{r.current.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
