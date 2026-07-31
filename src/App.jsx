import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import WelcomePage from './screens/WelcomePage/WelcomePage'
import SignUpLoginPage from './screens/SignUpLoginPage/SignUpLoginPage';

function App() {

  return (
    <Router>

    <div className="min-h-screen bg-gray-50 font-sans">
      <Routes>
        <Route path="/" element={<WelcomePage />} />

        <Route path="/signuploginpage" element={<SignUpLoginPage/>} />
      </Routes>
    </div>
      
    </Router>
  )
}

export default App
