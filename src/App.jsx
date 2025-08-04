
import { useState } from 'react'
import './App.css'
import React from "react";
import { BrowserRouter as Router ,Routes, Route, HashRouter } from "react-router-dom";
import Abo from './components/Abo';
import Cont  from './components/Cont';
import Serv from './components/Serv';
import Ho from './components/Ho';
import Shop from './components/Shop';

import Log from './components/Log';

import Sign from './components/Sign';


function App() {
    const [count, setCount] = useState(0)

  return (
     <div style={{ backgroundColor: 'gainsboro'}}>
              <HashRouter>
      <Routes>
       <Route path="/" element={<Ho/>} />
        <Route path="/Sign" element={<Sign/>} />
        <Route path="/Serv" element={<Serv/>} />

        <Route path="/Shop" element={<Shop />} />
        <Route path="/Log" element={<Log/>} />

        <Route path="/Cont" element={<Cont />} />
        <Route path="/Abo" element={<Abo/>} />

      </Routes>
    </HashRouter>
    </div>
  );
}

export default App;