import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Line, ComposedChart, CartesianGrid } from 'recharts';

export default function PredictionChart({ predictions = [] }) {
  
  const chartData = useMemo(() => {
    if (!Array.isArray(predictions)) return [];
    
    return predictions.map((p, index) => {
      // 🔍 تأمين قراءة التوقعات من الـ XGBoost بناءً على الـ Keys الحقيقية للـ API بتاعك
      const rawPredicted = p.predicted_consumption !== undefined ? p.predicted_consumption : (p.prediction || p.consumption || 0);
      const lowerBound = p.confidence_lower !== undefined ? p.confidence_lower : (rawPredicted * 0.92);
      const upperBound = p.confidence_upper !== undefined ? p.confidence_upper : (rawPredicted * 1.08);

      // تنسيق الوقت بشكل آمن
      let displayTime = `Hour ${index + 1}`;
      if (p.timestamp || p.time) {
        try {
          displayTime = new Date(p.timestamp || p.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          if (displayTime === 'Invalid Date') {
            displayTime = p.time || p.timestamp; // Fallback لو جاي String جاهز من Django
          }
        } catch (e) {
          displayTime = p.time || p.timestamp;
        }
      }

      return {
        time: displayTime,
        predicted: parseFloat(parseFloat(rawPredicted).toFixed(2)),
        lower: parseFloat(parseFloat(lowerBound).toFixed(2)),
        upper: parseFloat(parseFloat(upperBound).toFixed(2)),
        band: parseFloat((upperBound - lowerBound).toFixed(2)),
      };
    });
  }, [predictions]);

  return (
    <div className="p-6 bg-slate-900 rounded-2xl shadow-xl border border-slate-800">
      <h2 className="text-xl font-bold text-indigo-400 mb-4 flex items-center gap-2">
        🔮 Optimal XGBoost Load Forecast (Next 12h)
      </h2>
      <div className="h-[250px] w-100%">
        {chartData.length === 0 ? (
          <div className="text-center text-slate-500 pt-20 text-sm">Waiting for XGBoost Microgrid Stream...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <defs>
                <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0' }} 
              />
              
              {/* رسمة الـ Confidence Band (المدى الآمن للتنبؤ) */}
              <Area type="monotone" dataKey="upper" stroke="none" fill="#8b5cf611" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="#020617" />
              
              {/* الخط الأساسي للتنبؤ باللون الفايلوت السحري */}
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="#8b5cf6" 
                strokeWidth={3} 
                dot={{ r: 2, fill: '#8b5cf6' }}
                activeDot={{ r: 6 }}
                name="XGBoost Load" 
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}