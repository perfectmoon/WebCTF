import { NavLink } from 'react-router-dom';
import '../styles/navigation.css';

const BottomNavigation = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} end>
        <i className="fas fa-home nav-icon"></i>
        <span className="nav-text">Home</span>
      </NavLink>
      
      <NavLink to="/announcements" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
        <i className="fas fa-bullhorn nav-icon"></i>
        <span className="nav-text">Announcements</span>
      </NavLink>
      
      <NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
        <i className="fas fa-trophy nav-icon"></i>
        <span className="nav-text">Leaderboard</span>
      </NavLink>
      
      <NavLink to="/challenges" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
        <i className="fas fa-flag nav-icon"></i>
        <span className="nav-text">Challenges</span>
      </NavLink>
      
      <NavLink to="/team" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
        <i className="fas fa-users nav-icon"></i>
        <span className="nav-text">Team</span>
      </NavLink>
      
      <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
        <i className="fas fa-user nav-icon"></i>
        <span className="nav-text">Profile</span>
      </NavLink>
    </nav>
  );
};

export default BottomNavigation;