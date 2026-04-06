import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Hero from './components/Hero';
import AuthPage from './components/AuthPage';
import StudentRecordManager from './components/StudentRecordManager';
import Profile from './components/Profile';

const AcademicRecordApp = () => {
  const [currentUser, setCurrentUser] = useState(localStorage.getItem('srm_session') || null);
  const navigate = useNavigate();

  const handleAuthSuccess = (username) => {
    setCurrentUser(username);
    navigate('/records');
  };

  const handleLogout = () => {
    localStorage.removeItem('srm_session');
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <Layout currentUser={currentUser} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<Hero currentUser={currentUser} />} />
        <Route 
          path="/login" 
          element={
            currentUser ? <Navigate to="/records" /> : <AuthPage onAuthSuccess={handleAuthSuccess} />
          } 
        />
        <Route 
          path="/records" 
          element={
            currentUser ? <StudentRecordManager /> : <Navigate to="/login" />
          } 
        />
        <Route 
          path="/profile" 
          element={
            currentUser ? <Profile currentUser={currentUser} /> : <Navigate to="/login" />
          } 
        />
      </Routes>
    </Layout>
  );
};

const RootApp = () => (
  <Router>
    <AcademicRecordApp />
  </Router>
);

export default RootApp;
