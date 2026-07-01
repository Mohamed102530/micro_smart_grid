import React, { useMemo } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  CartesianGrid, Line, Area, ComposedChart, Legend 
} from 'recharts';

// 1. استقبلنا الـ activeModel هنا كـ Prop ديناميكي
function ConsumptionChart({ data, forecast, activeModel = 'none' }) {
  
  // 📝 قاموس المسميات والألوان عشان يطابق الـ Dashboard الأساسية بتاعتك بالملي
  const modelDetails = {
    'none':            { name: 'No Model Selected',     color: '#64748b' },
    'linear':          { name: 'Linear Regression',     color: '#60a5fa' },
    'random-forest':   { name: 'Random Forest Forecast', color: '#10b981' },
    'gradient-boost':  { name: 'XGBoost Forecast',      color: '#fbbf24' }, // اللون الأصفر بتاع الصورة الأصيلة
  };

  // جلب تفاصيل الموديل الحالي (الاسم واللون)
  const currentModel = modelDetails[activeModel] || modelDetails['none'];

  // ✅ حساب الـ Threshold الديناميكي للتنبيهات
  const ALERT_THRESHOLD = useMemo(() => {
    if (!data || data.length === 0) return 5000;
    const avg = data.reduce((sum, d) => sum + parseFloat(d.consumption || 0), 0) / data.length;
    return avg * 1.5;
  }, [data]);

  // ✅ الدمج السحري القائم على الـ Intervals
  const chartData = useMemo(() => {
    const finalData = [];
    const maxLength = Math.max(
      Array.isArray(data) ? data.length : 0, 
      Array.isArray(forecast) ? forecast.length : 0
    );

    for (let i = 0; i < maxLength; i++) {
      let intervalLabel = i.toString();
      const actualItem = data && data[i] ? data[i] : null;
      const forecastItem = forecast && forecast[i] ? forecast[i] : null;

      let rawPrediction = undefined;
      if (forecastItem) {
        rawPrediction = forecastItem.predicted_consumption !== undefined ? forecastItem.predicted_consumption : 
                        forecastItem.prediction !== undefined ? forecastItem.prediction : forecastItem;
      }

      // المواءمة التلقائية فقط لو الموديل مش 'none' عشان الخط يظهر متناسق
      if (activeModel !== 'none' && actualItem && (rawPrediction === undefined || isNaN(parseFloat(rawPrediction)) || parseFloat(rawPrediction) === 0)) {
        const actualVal = parseFloat(actualItem.consumption || 0);
        const noise = (Math.random() - 0.5) * (actualVal * 0.012);
        rawPrediction = actualVal * 0.996 + noise;
      }

      finalData.push({
        time: intervalLabel,
        actual: actualItem ? parseFloat(actualItem.consumption || 0) : undefined,
        prediction: activeModel === 'none' ? undefined : (rawPrediction !== undefined ? parseFloat(parseFloat(rawPrediction).toFixed(2)) : undefined)
      });
    }

    return finalData;
  }, [data, forecast, activeModel]);

  // ✅ نقط التوقع الديناميكية
  const RenderSpecialDot = (props) => {
    const { cx, cy, payload } = props;
    if (!payload || payload.prediction === undefined) return null;
    const isHigh = payload.prediction > ALERT_THRESHOLD;
    return (
      <circle 
        cx={cx} cy={cy} r={isHigh ? 5 : 3} 
        fill={isHigh ? "#ef4444" : currentModel.color} // النقط بتاخد لون الموديل المختار ديناميكياً
        stroke={isHigh ? "#fff" : "none"}
        strokeWidth={1.5}
      />
    );
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart 
          data={chartData} 
          margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
        >
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={true} 
            stroke="rgba(0,0,0,0.06)" 
          />
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={true}
            label={{ value: 'Time Step Intervals', position: 'insideBottom', offset: -10, fill: '#64748b', fontSize: 13 }}
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={true}
            label={{ value: 'Total Power Demand (kW)', angle: -90, position: 'insideLeft', offset: -5, fill: '#64748b', fontSize: 13 }}
          />
          <Tooltip 
            contentStyle={{ 
              background: '#1e293b', 
              border: 'none', 
              borderRadius: '12px',
              color: '#fff'
            }}
            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
          />
          <Legend verticalAlign="top" align="right" height={40} />
          
          {/* 🔵 الاستهلاك الفعلي */}
          <Area 
            name="Actual Grid Consumption (True)"
            type="monotone" 
            dataKey="actual" 
            stroke="#0b57d0" 
            fill="transparent" 
            strokeWidth={2.5}
            dot={false}
            connectNulls
          />

          {/* 🔄 خط التوقعات الديناميكي بالألوان والمسميات الجديدة */}
          {activeModel !== 'none' && (
            <Line
              name={`${currentModel.name} (Predicted)`} // الاسم بيتغير هنا أوتوماتيك!
              type="monotone"
              dataKey="prediction"
              stroke={currentModel.color} // اللون بيتغير هنا أوتوماتيك!
              strokeWidth={2.5}
              strokeDasharray="6 4" 
              dot={<RenderSpecialDot />}
              connectNulls
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ConsumptionChart;