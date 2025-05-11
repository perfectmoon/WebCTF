import Terminal from '../components/Terminal';
import { teamInfo, teamMembers, teamActivity } from '../data/mockData';

function Team() {
  const formatTeamActivity = () => {
    const outputs = ["Displaying last 10 activities for team Binary Bandits:"];
    
    teamActivity.forEach(activity => {
      outputs.push({
        timestamp: `[${activity.timestamp}]`,
        user: activity.user,
        userClass: activity.userColor,
        action: `${activity.action} "${activity.challenge}"`,
        category: `(${activity.category}${activity.points ? `, ${activity.points} pts` : ''})`,
        status: activity.status,
        details: activity.details
      });
    });
    
    return outputs;
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold font-mono mb-8">
          <i className="fas fa-users text-terminal mr-2"></i>
          Team: <span className="text-cyberblue">{teamInfo.name}</span>
        </h1>
        
        {/* Team Stats Card */}
        <div className="bg-dark-200 border border-dark-100 rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold font-mono text-terminal mb-4">Team Information</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-light text-opacity-70 text-sm">Team Name</p>
                  <p className="font-medium">{teamInfo.name}</p>
                </div>
                <div>
                  <p className="text-light text-opacity-70 text-sm">Rank</p>
                  <p className="font-medium">
                    #{teamInfo.rank} <span className="text-terminal">(+{teamInfo.previousRank - teamInfo.rank} from yesterday)</span>
                  </p>
                </div>
                <div>
                  <p className="text-light text-opacity-70 text-sm">Score</p>
                  <p className="font-medium">{teamInfo.score} points</p>
                </div>
                <div>
                  <p className="text-light text-opacity-70 text-sm">Challenges Solved</p>
                  <p className="font-medium">{teamInfo.solved}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-bold font-mono text-terminal mb-4">Category Breakdown</h2>
              <div className="space-y-4">
                {teamInfo.categories.map((category, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">{category.name} ({category.solved}/{category.total})</span>
                      <span className="text-sm">{category.percentage}%</span>
                    </div>
                    <div className="w-full bg-dark-100 rounded-full h-2">
                      <div className={`${category.color} h-2 rounded-full`} style={{ width: `${category.percentage}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Team Members */}
        <h2 className="text-2xl font-bold font-mono mb-6">Team Members</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-dark-200 border border-dark-100 hover:border-terminal rounded-lg p-6 transition-all">
              <div className="flex space-x-4">
                <div className={`w-16 h-16 ${member.color} rounded-full flex items-center justify-center text-xl font-bold text-dark-300`}>
                  {member.displayName}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{member.username}</h3>
                  <p className={member.username === 'h4ck3r_01' ? 'text-terminal' : member.color.replace('bg-', 'text-')}>
                    {member.role}
                  </p>
                  <p className="text-sm text-light text-opacity-70 mt-2">{member.specialty}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-dark-100">
                <p className="text-sm mb-2">Contributions:</p>
                <div className="flex space-x-2">
                  {member.contributions.map((contribution, index) => (
                    <span key={index} className={`inline-block ${contribution.class} text-xs px-2 py-1 rounded font-mono`}>
                      {contribution.count} {contribution.category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Recent Activity */}
        <h2 className="text-2xl font-bold font-mono mt-12 mb-6">Recent Activity</h2>
        <Terminal 
          title="team_activity.log"
          initialCommand="cat team_activity.log | tail -10"
          outputLines={formatTeamActivity()}
        />
      </div>
    </section>
  );
}

export default Team;
