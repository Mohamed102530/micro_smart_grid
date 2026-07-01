import { useMemo } from 'react';

export function useAlerts(data, threshold) {
  return useMemo(() => {
    const map = new Map();
    data.forEach(d => {
      const key = d.timestamp.slice(0, 13);
      map.set(key, (map.get(key) || 0) + d.consumption);
    });
    return Array.from(map.entries())
      .filter(([, total]) => total > threshold)
      .slice(-5)
      .map(([ts, total]) => ({
        timestamp: ts + ':00:00.000Z',
        message: `Total consumption ${total.toFixed(1)} kW exceeds threshold of ${threshold} kW`,
        severity: total > threshold * 1.1 ? 'critical' : 'warning',
      }));
  }, [data, threshold]);
}
