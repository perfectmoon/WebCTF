import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNavigation from './components/BottomNavigation';
import MatrixBackground from './components/MatrixBackground';

// Pages
import Home from './pages/Home';
import Announcements from './pages/Announcements';
import Leaderboard from './pages/Leaderboard';
import Challenges from './pages/Challenges';
import Team from './pages/Team';
import Profile from './pages/Profile';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-primary-bg">
        <h1 className="text-center terminal-text text-3xl mb-4">CTF PLATFORM</h1>
        <div className="terminal-text pulse">LOADING SYSTEM...</div>
      </div>
    );
  }

  return (
    <>
      <MatrixBackground />
      <Navbar />
      
      <div className="page-container with-navbar">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/team" element={<Team />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      
      <BottomNavigation />
    </>
  );
};

export default App;