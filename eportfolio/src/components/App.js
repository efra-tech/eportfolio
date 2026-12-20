import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './Navbar';
import Bio from './Bio';
import Resume from './Resume';
import Portfolio from './Portfolio';
import Footer from './Footer';

import 'bootstrap/dist/css/bootstrap.min.css';

// Refresh Token for firebase deploy = 1//06P0ZrkzI1cqICgYIARAAGAYSNwF-L9IrPCltSa48nyiodhAZkzYLWPp5Ze1uvKLj53VMXUvRqxArAt10xRj8kxocAoA3ffljmGA

export default function App(props) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Navbar />
      </header>

      <div className="app-content">
        <main className="app-main">
          <Routes>
            <Route path='/' element={ <Bio /> } />
            <Route path='resume' element={ <Resume /> } />
            <Route path='portfolio' element={ <Portfolio /> } />
            <Route path='*' element={ <Navigate to='/' /> } />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
