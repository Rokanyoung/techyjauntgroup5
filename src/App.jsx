import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import WelcomePage from './screens/WelcomePage/WelcomePage';
import SignUpLoginPage from './screens/SignUpLoginPage/SignUpLoginPage';
import ArtisanSignupPage from './screens/ArtisanSignUpPage/ArtisanSignUpPage';
import UserSignUpPage from './screens/UserSignUpPage/UserSignUpPage';

// Generic Stub Component for new screens
const GenericStub = ({ title }) => (
  <div className="stub-card">
    <h2 className="stub-title">{title}</h2>
    <p className="stub-text">Screen stub initialized. Ready for integration.</p>
    <Link to="/" className="stub-link">Return to Navigation Index</Link>
  </div>
);

// Navigation Index Component
const NavIndex = () => (
  <div className="nav-index-container">
    <h1 className="nav-index-title">Application Route Index</h1>
    <ul className="nav-index-list">
      {/* Existing App Routes */}
      <li><Link to="/welcome" className="nav-link">Welcome Page</Link></li>
      <li><Link to="/signuploginpage" className="nav-link">Sign Up / Login</Link></li>
      <li><Link to="/artisansignuppage" className="nav-link">Artisan Sign Up</Link></li>
      <li><Link to="/usersignuppage" className="nav-link">User Sign Up</Link></li>
      
      {/* Additional Routes */}
      <li><Link to="/otp" className="nav-link">1. OTP Verification</Link></li>
      <li><Link to="/post-job" className="nav-link">2. Post Job (Client)</Link></li>
      <li><Link to="/artisans" className="nav-link">3. Artisan Match List</Link></li>
      <li><Link to="/checkout" className="nav-link">4. Paystack Checkout</Link></li>
      <li><Link to="/whatsapp" className="nav-link">5. WhatsApp Deep Link</Link></li>
      <li><Link to="/complete" className="nav-link">6. Mark Complete & Rating</Link></li>
      <li><Link to="/artisan-dashboard" className="nav-link">7. Artisan Dashboard</Link></li>
      <li><Link to="/admin" className="nav-link">8. Admin Verification Queue</Link></li>
      <li><Link to="/profile" className="nav-link">9. User Profile (Stub)</Link></li>
    </ul>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Index Route */}
          <Route path="/" element={<NavIndex />} />

          {/* Existing Routes */}
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/signuploginpage" element={<SignUpLoginPage />} />
          <Route path="/artisansignuppage" element={<ArtisanSignupPage />} />
          <Route path="/usersignuppage" element={<UserSignUpPage />} />

          {/* New Stub Routes */}
          <Route path="/otp" element={<GenericStub title="OTP Verification Screen" />} />
          <Route path="/post-job" element={<GenericStub title="Post a Job Screen" />} />
          <Route path="/artisans" element={<GenericStub title="Available Artisans Match List" />} />
          <Route path="/checkout" element={<GenericStub title="Escrow Checkout Screen" />} />
          <Route path="/whatsapp" element={<GenericStub title="WhatsApp Handoff Screen" />} />
          <Route path="/complete" element={<GenericStub title="Job Completion & Rating Screen" />} />
          <Route path="/artisan-dashboard" element={<GenericStub title="Artisan Financial Dashboard" />} />
          <Route path="/admin" element={<GenericStub title="Admin Verification Queue" />} />
          <Route path="/profile" element={<GenericStub title="User Profile" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;








// import React from 'react';

// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import './App.css'

// import WelcomePage from './screens/WelcomePage/WelcomePage'

// import SignUpLoginPage from './screens/SignUpLoginPage/SignUpLoginPage';
// import ArtisanSignupPage from './screens/ArtisanSignUpPage/ArtisanSignUpPage';
// import UserSignUpPage from "./screens/UserSignUpPage/UserSignUpPage";



// function App() {



//   return (

//     <Router>



//     <div className="min-h-screen bg-gray-50 font-sans">

//       <Routes>

//         <Route path="/" element={<WelcomePage />} />



//         <Route path="/signuploginpage" element={<SignUpLoginPage/>} />

//         <Route path="/artisansignuppage" element={<ArtisanSignupPage/>} />
        
//         <Route path="/usersignuppage" element={<UserSignUpPage/>} />

//       </Routes>

//     </div>

     

//     </Router>

//   )

// }



// export default App

