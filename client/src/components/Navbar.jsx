import { Link } from 'react-router-dom';
import { userProfile } from '../data/mockData';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-100 border-b border-terminal-green shadow-lg" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="mx-auto px-6 py-3 flex items-center justify-between" style={{ width: 'calc(100% - 32px)' }}>
        {/* Logo and Site Name - Left Side */}
        <Link to="/" className="flex items-center">
          <span className="text-2xl mr-2">🛡️</span>
          <span className="text-xl terminal-text font-bold">TANCTF</span>
        </Link>
        
        {/* User Profile Section - Right Side */}
        <div className="flex items-center bg-secondary-bg rounded-lg border border-border-color p-2">
          {/* User Stats - Desktop View */}
          <div className="hidden md:flex items-center mr-3">
            <div className="flex items-center mr-3">
              <span className="text-sm text-muted mr-1">Rank:</span>
              <span className="text-sm terminal-text">#{userProfile.rank}</span>
            </div>
            
            <div className="flex items-center">
              <span className="text-sm text-muted mr-1">Points:</span>
              <span className="text-sm terminal-text">{userProfile.score}</span>
            </div>
          </div>
          
          {/* User Profile */}
          <Link to="/profile" className="flex items-center">
            <div className="bg-tertiary-bg rounded-full p-1 md:p-2 flex items-center">
              <span className="text-xl mr-1 md:mr-2">{userProfile.avatar}</span>
              <span className="text-xs md:text-sm">{userProfile.username}</span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;