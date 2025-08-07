import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Items from './pages/Items';
import ItemDetail from './pages/ItemDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Items />} />
      </Routes>
    </Router>
  );
}

export default App;

