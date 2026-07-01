import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';

// شلنا صفحات الموديلات المنفصلة لأننا دمجناهم كلهم في الـ Dashboard بـ Logic واحد
function App() {
  return (
    <Router>
      <div className="min-h-screen" style={{ backgroundColor: '#0f172a' }}>
        {/* تم حذف الـ Navbar بالكامل ليكون التحكم من داخل الداشبورد فقط */}
        
        <main>
          <Routes>
            {/* الصفحة الرئيسية هي الـ Dashboard اللي فيها كل الموديلات */}
            <Route path="/" element={<Dashboard />} />
            
            {/* أي رابط قديم هيرجعك برضه للداشبورد الموحدة */}
            <Route path="/linear" element={<Dashboard />} />
            <Route path="/random-forest" element={<Dashboard />} />
            <Route path="/gradient-boost" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;