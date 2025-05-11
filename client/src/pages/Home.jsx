import { Link } from 'react-router-dom';
import Terminal from '../components/Terminal';
import { eventInfo } from '../data/mockData';

const Home = () => {
  return (
    <div className="container">
      <section className="text-center mb-8">
        <h1 className="terminal-text text-4xl mb-2">Welcome to TAC/CTF</h1>
        <div className="typing-effect terminal-text mb-4" style={{ maxWidth: "600px" }}>
          Test your hacking skills in the ultimate cybersecurity competition
        </div>
        <div className="flex justify-center gap-4 mt-6">
          <Link to="/challenges" className="btn">
            View Challenges
          </Link>
          <Link to="/leaderboard" className="btn" style={{ backgroundColor: 'var(--accent-blue)' }}>
            Leaderboard
          </Link>
        </div>
      </section>
      
      <section className="mb-8">
        <div className="card">
          <h2 className="terminal-text text-xl mb-4">Event Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-secondary-bg p-4 rounded-md text-center">
              <div className="terminal-text">{eventInfo.status}</div>
              <div className="text-sm text-muted">Status</div>
            </div>
            <div className="bg-secondary-bg p-4 rounded-md text-center">
              <div className="terminal-text">{eventInfo.timeRemaining}</div>
              <div className="text-sm text-muted">Time Remaining</div>
            </div>
            <div className="bg-secondary-bg p-4 rounded-md text-center">
              <div className="terminal-text">{eventInfo.registeredTeams}</div>
              <div className="text-sm text-muted">Teams</div>
            </div>
            <div className="bg-secondary-bg p-4 rounded-md text-center">
              <div className="terminal-text">{eventInfo.totalChallenges}</div>
              <div className="text-sm text-muted">Challenges</div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="mb-8">
        <h2 className="terminal-text text-xl mb-4">Latest Announcements</h2>
        <Terminal 
          title="announcements.log"
          lines={[
            "$ cat /announcements/latest.log",
            "Loading latest announcements...",
            "----------------------------",
            `[${new Date().toLocaleDateString()}] Welcome to the CTF Platform!`,
            "This is where you'll receive important updates about the competition.",
            "----------------------------",
            "$ _"
          ]}
          typing={true}
        />
      </section>
      
      <section className="mb-8">
        <h2 className="terminal-text text-xl mb-4">Quick Start Guide</h2>
        <div className="card">
          <ol className="list-decimal pl-6 terminal-text">
            <li className="mb-2">Join a team or create your own</li>
            <li className="mb-2">Browse available challenges</li>
            <li className="mb-2">Solve challenges to earn points</li>
            <li className="mb-2">Check the leaderboard for your ranking</li>
            <li className="mb-2">Watch for announcements for hints and updates</li>
          </ol>
        </div>
      </section>
    </div>
  );
};

export default Home;