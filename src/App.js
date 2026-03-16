import React from 'react';
import { Routes, Route } from 'react-router-dom';
import InstrumentList from './components/InstrumentList';
import InstrumentDetail from './components/InstrumentDetail';
import NewInstrument from './components/NewInstrument';

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Hangszerbolt</h1>
      <Routes>
        <Route path="/" element={<InstrumentList />} />
        <Route path="/instruments/:id" element={<InstrumentDetail />} />
        <Route path="/uj-hangszer" element={<NewInstrument />} />
      </Routes>
    </div>
  );
}

export default App;
