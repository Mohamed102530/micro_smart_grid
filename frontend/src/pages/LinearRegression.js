import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function LinearRegression() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // هتبعت ريكويست للـ API اللي بيحسب الـ Linear Regression في Django
    axios.get('http://127.0.0.1:8000/api/predict/linear/')
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">Linear Regression Analysis 📈</h2>
      <p className="text-gray-600 mb-6">توقع الاستهلاك بناءً على الانحدار الخطي البسيط.</p>
      
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Legend />
            {/* الاستهلاك الحقيقي */}
            <Line type="monotone" dataKey="actual" stroke="#8884d8" name="Actual Load" />
            {/* خط التوقع */}
            <Line type="linear" dataKey="prediction" stroke="#82ca9d" strokeWidth={3} name="Linear Prediction" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}