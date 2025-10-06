import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import LibrarianDashboard from './components/LibrarianDashboard';
import IssueReturnPage from './pages/IssueReturnPage';
import StudentProfilePage from './pages/StudentProfilePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        {/* These should be protected routes */}
        <Route path="/dashboard" element={<LibrarianDashboard />} />
        <Route path="/issue-return" element={<IssueReturnPage />} />
        <Route path="/student-profile" element={<StudentProfilePage />} />
      </Routes>
    </Router>
  );
}

export default App;