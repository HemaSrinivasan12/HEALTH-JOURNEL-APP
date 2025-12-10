import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Exercise from './pages/Exercise.jsx';
// import Meditation from './pages/Meditation.jsx';
// import Sleep from './pages/Sleep.jsx';
import Nutrition from './pages/Nutrition.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import MedicalDetails from './pages/MedicalDetails.jsx';
// import Appointments from './pages/Appointments.jsx';
// import PersonalDetails from './pages/PersonalDetails.jsx';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/*" element={
            <>
              <Navbar />
              <main className="main-content-area">
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/exercise" element={<Exercise />} />
                  {/* <Route path="/meditation" element={<Meditation />} /> */}
                  {/* <Route path="/sleep" element={<Sleep />} /> */}
                  <Route path="/nutrition" element={<Nutrition />} />
                  <Route path="/medical-details" element={<MedicalDetails />} />
                  {/* <Route path="/appointments" element={<Appointments />} /> */}
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </main>
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;