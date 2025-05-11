import Terminal from '../components/Terminal';
import { userProfile } from '../data/mockData';

function Profile() {
  const formatUserActivity = () => {
    const outputs = ["Displaying recent activity:"];
    
    userProfile.recentActivity.forEach(activity => {
      outputs.push({
        timestamp: `[${activity.timestamp}]`,
        content: `${activity.action} "${activity.challenge}" (${activity.category}${activity.points ? `, ${activity.points} pts` : ''})${activity.details ? ` - ${activity.details}` : ''}`,
        class: activity.status
      });
    });
    
    return outputs;
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold font-mono mb-8">
          <i className="fas fa-user text-terminal mr-2"></i>
          Profile
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="col-span-1">
            <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 sticky top-24">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-terminal rounded-full flex items-center justify-center text-2xl font-bold text-dark-300 mb-4">
                  {userProfile.displayName}
                </div>
                <h2 className="text-xl font-bold mb-1">{userProfile.username}</h2>
                <p className="text-light text-opacity-70 mb-4">Member since {userProfile.memberSince}</p>
                <div className="w-full border-t border-dark-100 my-4"></div>
                <div className="w-full">
                  <div className="flex justify-between mb-2">
                    <span className="text-light text-opacity-70">Team:</span>
                    <span className="font-medium text-cyberblue">{userProfile.team}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-light text-opacity-70">Rank:</span>
                    <span className="font-medium">#{userProfile.rank}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-light text-opacity-70">Score:</span>
                    <span className="font-medium">{userProfile.score} pts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-light text-opacity-70">Solved:</span>
                    <span className="font-medium">{userProfile.solvedCount} challenges</span>
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-dark-100 my-4"></div>
              <div className="space-y-2">
                <button className="w-full bg-dark-100 hover:bg-dark-300 text-light px-4 py-2 rounded-md text-sm font-medium text-left">
                  <i className="fas fa-cog mr-2"></i> Account Settings
                </button>
                <button className="w-full bg-dark-100 hover:bg-dark-300 text-light px-4 py-2 rounded-md text-sm font-medium text-left">
                  <i className="fas fa-bell mr-2"></i> Notifications
                </button>
                <button className="w-full bg-dark-100 hover:bg-dark-300 text-light px-4 py-2 rounded-md text-sm font-medium text-left">
                  <i className="fas fa-lock mr-2"></i> Security
                </button>
                <button className="w-full bg-dark-100 hover:bg-dark-300 text-light px-4 py-2 rounded-md text-sm font-medium text-left">
                  <i className="fas fa-question-circle mr-2"></i> Help & Support
                </button>
              </div>
            </div>
          </div>
          
          {/* Profile Main Content */}
          <div className="col-span-2">
            {/* User Stats */}
            <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold font-mono mb-4">Your Performance</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-dark-100 rounded-lg p-4 text-center">
                  <p className="text-sm text-light text-opacity-70 mb-1">Total Score</p>
                  <p className="text-2xl font-bold text-terminal">{userProfile.statistics.totalScore}</p>
                </div>
                <div className="bg-dark-100 rounded-lg p-4 text-center">
                  <p className="text-sm text-light text-opacity-70 mb-1">Challenges</p>
                  <p className="text-2xl font-bold text-cyberblue">{userProfile.statistics.challengesSolved}</p>
                </div>
                <div className="bg-dark-100 rounded-lg p-4 text-center">
                  <p className="text-sm text-light text-opacity-70 mb-1">Attempts</p>
                  <p className="text-2xl font-bold text-hotpink">{userProfile.statistics.attempts}</p>
                </div>
                <div className="bg-dark-100 rounded-lg p-4 text-center">
                  <p className="text-sm text-light text-opacity-70 mb-1">Success Rate</p>
                  <p className="text-2xl font-bold text-status-warning">{userProfile.statistics.successRate}%</p>
                </div>
              </div>
              
              <h3 className="text-lg font-bold mb-3">Category Performance</h3>
              <div className="space-y-4">
                {userProfile.statistics.categories.map((category, index) => (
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
            
            {/* Solved Challenges */}
            <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold font-mono mb-4">Solved Challenges</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-dark-100">
                      <th className="pb-3 pr-4 text-light text-opacity-70">Challenge</th>
                      <th className="pb-3 pr-4 text-light text-opacity-70">Category</th>
                      <th className="pb-3 pr-4 text-light text-opacity-70">Points</th>
                      <th className="pb-3 text-light text-opacity-70">Solved At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userProfile.solvedChallenges.map((challenge, index) => (
                      <tr key={index} className={index < userProfile.solvedChallenges.length - 1 ? "border-b border-dark-100" : ""}>
                        <td className="py-3 pr-4">{challenge.name}</td>
                        <td className="py-3 pr-4">
                          <span className={`inline-block ${getCategoryClass(challenge.category)} text-xs px-2 py-1 rounded font-mono`}>
                            {challenge.category}
                          </span>
                        </td>
                        <td className="py-3 pr-4">{challenge.points}</td>
                        <td className="py-3">{challenge.solvedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-center">
                <button className="text-cyberblue hover:underline text-sm">View all solved challenges</button>
              </div>
            </div>
            
            {/* Activity Log */}
            <Terminal 
              title="activity_log.sh"
              initialCommand="./view_activity.sh --recent"
              outputLines={formatUserActivity()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function getCategoryClass(category) {
  const categoryMap = {
    'web': 'bg-web text-cyberblue',
    'crypto': 'bg-crypto text-purple-400',
    'forensics': 'bg-forensics text-hotpink',
    'reverse': 'bg-reverse text-orange-400',
    'pwn': 'bg-pwn text-red-400',
    'misc': 'bg-dark-100 text-light'
  };
  
  return categoryMap[category.toLowerCase()] || 'bg-dark-100 text-light';
}

export default Profile;
