import { Link } from 'react-router-dom';
import { userProfile } from '../data/mockData';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-secondary-bg border-b border-terminal-green">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo and Site Name */}
        <Link to="/" className="flex items-center">
          <span className="text-2xl mr-2">🛡️</span>
          <span className="text-xl terminal-text font-bold">TANCTF</span>
        </Link>
        
        {/* User Profile Section */}
        <div className="flex items-center">
          <div className="flex items-center bg-tertiary-bg rounded-full px-3 py-1 mr-4">
            <span className="text-sm text-muted mr-2">Rank:</span>
            <span className="text-sm terminal-text">#{userProfile.rank}</span>
          </div>
          
          <div className="flex items-center bg-tertiary-bg rounded-full px-3 py-1 mr-4">
            <span className="text-sm text-muted mr-2">Points:</span>
            <span className="text-sm terminal-text">{userProfile.score}</span>
          </div>
          
          <Link to="/profile" className="flex items-center">
            <div className="flex items-center bg-tertiary-bg rounded-full px-2 py-1">
              <span className="text-xl mr-2">{userProfile.avatar}</span>
              <span className="text-sm">{userProfile.username}</span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;