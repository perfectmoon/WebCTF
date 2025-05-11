import { useState, useEffect } from 'react';
import Terminal from '../components/Terminal';
import { leaderboardData } from '../data/mockData';

const Leaderboard = () => {
  const [showTerminal, setShowTerminal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowTerminal(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Format leaderboard data for terminal display
  const formatLeaderboardForTerminal = () => {
    return [
      "$ cat /leaderboard/top_10.log",
      "Loading leaderboard data...",
      "----------------------------",
      "RANK | TEAM               | SCORE  | SOLVED",
      "-----+--------------------+--------+-------",
      ...leaderboardData.slice(0, 10).map(team => 
        `${team.rank.toString().padEnd(5)}| ${team.team.padEnd(20)}| ${team.score.toString().padEnd(8)}| ${team.solved}`
      ),
      "----------------------------",
      "$ _"
    ];
  };

  return (
    <div className="container">
      <h1 className="terminal-text text-2xl mb-6">Leaderboard</h1>
      
      {/* Visual Podium */}
      <div className="card mb-8">
        <div className="flex justify-center items-end h-64 relative mb-8">
          {/* Second Place */}
          <div className="absolute" style={{ left: 'calc(25% - 50px)', bottom: 0 }}>
            <div className="text-center">
              <div className="text-silver font-bold mb-2">{leaderboardData[1].team}</div>
              <div className="bg-secondary-bg w-[100px] h-[120px] flex items-center justify-center rounded-t-md">
                <span className="text-silver text-4xl font-bold">2</span>
              </div>
            </div>
          </div>
          
          {/* First Place */}
          <div className="absolute" style={{ left: 'calc(50% - 50px)', bottom: 0 }}>
            <div className="text-center">
              <div className="text-gold font-bold mb-2">{leaderboardData[0].team}</div>
              <div className="bg-secondary-bg w-[100px] h-[160px] flex items-center justify-center rounded-t-md">
                <span className="text-gold text-4xl font-bold">1</span>
              </div>
            </div>
          </div>
          
          {/* Third Place */}
          <div className="absolute" style={{ left: 'calc(75% - 50px)', bottom: 0 }}>
            <div className="text-center">
              <div className="text-bronze font-bold mb-2">{leaderboardData[2].team}</div>
              <div className="bg-secondary-bg w-[100px] h-[100px] flex items-center justify-center rounded-t-md">
                <span className="text-bronze text-4xl font-bold">3</span>
              </div>
            </div>
          </div>
          
          {/* Base */}
          <div className="absolute bottom-0 w-full h-4 bg-terminal-green"></div>
        </div>
        
        {/* Top 3 team info */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-silver text-xl">{leaderboardData[1].team}</div>
            <div className="text-silver font-bold">{leaderboardData[1].score} pts</div>
            <div className="text-sm text-muted">{leaderboardData[1].solved} challenges</div>
          </div>
          <div className="text-center">
            <div className="text-gold text-xl">{leaderboardData[0].team}</div>
            <div className="text-gold font-bold">{leaderboardData[0].score} pts</div>
            <div className="text-sm text-muted">{leaderboardData[0].solved} challenges</div>
          </div>
          <div className="text-center">
            <div className="text-bronze text-xl">{leaderboardData[2].team}</div>
            <div className="text-bronze font-bold">{leaderboardData[2].score} pts</div>
            <div className="text-sm text-muted">{leaderboardData[2].solved} challenges</div>
          </div>
        </div>
      </div>
      
      {/* Leaderboard Table */}
      <div className="card mb-8">
        <h2 className="terminal-text text-xl mb-4">Full Rankings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-color">
                <th className="text-left py-2 px-4 terminal-text">#</th>
                <th className="text-left py-2 px-4 terminal-text">Team</th>
                <th className="text-left py-2 px-4 terminal-text">Score</th>
                <th className="text-left py-2 px-4 terminal-text">Solved</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map(team => (
                <tr key={team.id} className="border-b border-border-color hover:bg-tertiary-bg">
                  <td className="py-3 px-4">
                    {team.rank <= 3 ? (
                      <span className={`
                        ${team.rank === 1 ? 'text-gold' : team.rank === 2 ? 'text-silver' : 'text-bronze'}
                        font-bold
                      `}>
                        {team.rank}
                      </span>
                    ) : team.rank}
                  </td>
                  <td className="py-3 px-4">{team.team}</td>
                  <td className="py-3 px-4">{team.score}</td>
                  <td className="py-3 px-4">{team.solved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Terminal view that appears when scrolled */}
      <div 
        className={`fixed bottom-20 right-5 w-96 transition-opacity duration-500 ${
          showTerminal ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Terminal
          title="top_teams.sh"
          lines={formatLeaderboardForTerminal()}
        />
      </div>
    </div>
  );
};

export default Leaderboard;