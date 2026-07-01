import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function RandomForest() {
  const [predictionData, setPredictionData] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/predict/random-forest/')
      .then(res => setPredictionData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-green-600 mb-4">Random Forest Regressor 🌲</h2>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="predicted_consumption" fill="#10b981" name="RF Prediction" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}