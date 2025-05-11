import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useApp } from '../context/AppContext';

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const appContext = useApp();
  const currentUser = appContext?.currentUser || {
    username: 'h4ck3r_01'
  };

  const isActive = (path) => {
    if (path === '/' && location === '/') return true;
    if (path !== '/' && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-dark-200 border-b border-dark-100 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="text-terminal font-mono text-xl font-bold">
              Cyber<span className="text-cyberblue">CTF</span>
          </Link>
        </div>
        
        <div className="block lg:hidden">
          <button 
            className="flex items-center px-3 py-2 border rounded border-dark-100 text-light hover:text-terminal hover:border-terminal"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
        
        <div className={`${mobileMenuOpen ? 'block' : 'hidden'} w-full lg:flex lg:w-auto lg:items-center mt-4 lg:mt-0`}>
          <div className="lg:flex-grow">
            <Link href="/" className={`block mt-4 lg:inline-block lg:mt-0 text-light hover:text-terminal mr-6 nav-item ${isActive('/') ? 'active' : ''}`}>
                Home
            </Link>
            <Link href="/announcements" className={`block mt-4 lg:inline-block lg:mt-0 text-light hover:text-terminal mr-6 nav-item ${isActive('/announcements') ? 'active' : ''}`}>
                Announcements
            </Link>
            <Link href="/leaderboard" className={`block mt-4 lg:inline-block lg:mt-0 text-light hover:text-terminal mr-6 nav-item ${isActive('/leaderboard') ? 'active' : ''}`}>
                Leaderboard
            </Link>
            <Link href="/challenges" className={`block mt-4 lg:inline-block lg:mt-0 text-light hover:text-terminal mr-6 nav-item ${isActive('/challenges') ? 'active' : ''}`}>
                Challenges
            </Link>
            <Link href="/team" className={`block mt-4 lg:inline-block lg:mt-0 text-light hover:text-terminal mr-6 nav-item ${isActive('/team') ? 'active' : ''}`}>
                Team
            </Link>
          </div>
          <div className="lg:flex items-center">
            <Link href="/profile" className={`block lg:inline-block px-4 py-2 rounded text-light hover:bg-dark-100 mt-4 lg:mt-0 ${isActive('/profile') ? 'bg-dark-100' : ''}`}>
                <i className="fas fa-user mr-2"></i>
                <span>{currentUser.username}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
