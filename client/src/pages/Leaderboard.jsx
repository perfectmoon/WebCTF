import { useRef, useEffect } from 'react';
import Terminal from '../components/Terminal';
import { leaderboardData } from '../data/mockData';

function Leaderboard() {
  const terminalRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const terminal = document.getElementById('terminal-leaderboard');
      if (terminal) {
        const scrollPosition = window.scrollY;
        const visualHeight = document.getElementById('visual-leaderboard').clientHeight;
        const triggerPosition = visualHeight - 100;
        
        if (scrollPosition > triggerPosition) {
          terminal.classList.add('animate__animated', 'animate__fadeIn');
          terminal.style.visibility = 'visible';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold font-mono mb-8">
          <i className="fas fa-trophy text-terminal mr-2"></i>
          Leaderboard
        </h1>
        
        {/* Visual Leaderboard */}
        <div id="visual-leaderboard" className="bg-dark-200 border border-dark-100 rounded-lg shadow-lg p-6 mb-12">
          {/* Top 3 Teams */}
          <div className="flex flex-col md:flex-row justify-center items-end space-y-6 md:space-y-0 md:space-x-8 mb-12">
            {/* 2nd Place */}
            <div className="order-2 md:order-1 flex flex-col items-center">
              <div className="bg-silver text-dark-300 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                2
              </div>
              <div className="h-32 w-24 bg-dark-100 rounded-t-lg flex items-end justify-center">
                <div className="text-center pb-2">
                  <p className="font-bold text-silver">{leaderboardData[1].team}</p>
                  <p className="text-sm">{leaderboardData[1].score} pts</p>
                </div>
              </div>
            </div>
            
            {/* 1st Place */}
            <div className="order-1 md:order-2 flex flex-col items-center">
              <div className="bg-gold text-dark-300 w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-4">
                1
              </div>
              <div className="h-40 w-24 bg-dark-100 rounded-t-lg flex items-end justify-center">
                <div className="text-center pb-2">
                  <p className="font-bold text-gold">{leaderboardData[0].team}</p>
                  <p className="text-sm">{leaderboardData[0].score} pts</p>
                </div>
              </div>
            </div>
            
            {/* 3rd Place */}
            <div className="order-3 flex flex-col items-center">
              <div className="bg-bronze text-dark-300 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                3
              </div>
              <div className="h-28 w-24 bg-dark-100 rounded-t-lg flex items-end justify-center">
                <div className="text-center pb-2">
                  <p className="font-bold text-bronze">{leaderboardData[2].team}</p>
                  <p className="text-sm">{leaderboardData[2].score} pts</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="p-4 bg-dark-100 rounded-lg">
              <p className="text-center text-light text-opacity-70 mb-1">Teams Participating</p>
              <p className="text-center text-2xl font-bold text-terminal">125</p>
            </div>
            <div className="p-4 bg-dark-100 rounded-lg">
              <p className="text-center text-light text-opacity-70 mb-1">Challenges Solved</p>
              <p className="text-center text-2xl font-bold text-cyberblue">1,843</p>
            </div>
            <div className="p-4 bg-dark-100 rounded-lg">
              <p className="text-center text-light text-opacity-70 mb-1">Highest Score</p>
              <p className="text-center text-2xl font-bold text-gold">{leaderboardData[0].score}</p>
            </div>
          </div>
          
          {/* Scroll prompt */}
          <div className="text-center text-light text-opacity-70 mt-8">
            <p>Scroll down for detailed rankings</p>
            <i className="fas fa-chevron-down animate-bounce mt-2"></i>
          </div>
        </div>
        
        {/* Terminal-style Leaderboard */}
        <div id="terminal-leaderboard" style={{ visibility: 'hidden' }}>
          <Terminal 
            title="leaderboard.sh"
            initialCommand="./view_leaderboard.sh --full"
            outputLines={[
              "Generating leaderboard... Done.",
              {
                content: (
                  <table className="w-full text-left">
                    <thead>
                      <tr>
                        <th className="pb-2 pr-4 text-status-info">#</th>
                        <th className="pb-2 pr-4 text-status-info">Team</th>
                        <th className="pb-2 pr-4 text-status-info">Score</th>
                        <th className="pb-2 text-status-info">Solved</th>
                        <th className="pb-2 text-status-info">Last Solve</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardData.map((team, index) => (
                        <tr key={index} className={team.color || ""}>
                          <td className="py-1 pr-4">{team.rank}</td>
                          <td className="py-1 pr-4">{team.team}</td>
                          <td className="py-1 pr-4">{team.score}</td>
                          <td className="py-1 pr-4">{team.solved}</td>
                          <td className="py-1">{team.lastSolve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              }
            ]}
            ref={terminalRef}
          />
        </div>
      </div>
    </section>
  );
}

export default Leaderboard;
