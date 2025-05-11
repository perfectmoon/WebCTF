import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import Terminal from '../components/Terminal';
import { eventInfo, announcements, categories } from '../data/mockData';
import { getCountdownTimer } from '../lib/utils';

function Home() {
  const [countdown, setCountdown] = useState({
    days: '02',
    hours: '18',
    minutes: '45',
    seconds: '32'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownTimer(eventInfo.endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-terminal">Cyber</span>
            <span className="text-cyberblue">CTF</span>
            <span className="text-light"> 2023</span>
          </h1>
          <p className="text-xl md:text-2xl font-light text-light max-w-3xl mx-auto mt-4">
            Test your hacking skills in the ultimate security competition
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link href="/challenges">
              <a className="bg-terminal text-dark-300 hover:bg-opacity-80 transition font-medium font-mono py-3 px-6 rounded-md">
                Start Hacking
              </a>
            </Link>
            <Link href="/leaderboard">
              <a className="border border-cyberblue text-cyberblue hover:bg-cyberblue hover:bg-opacity-20 transition font-medium font-mono py-3 px-6 rounded-md">
                View Leaderboard
              </a>
            </Link>
          </div>
        </div>

        {/* Event Countdown */}
        <div className="bg-dark-200 border border-dark-100 rounded-lg shadow-lg p-6 md:p-8 max-w-3xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold font-mono text-terminal">Event Status</h2>
            <span className="bg-status-success px-3 py-1 text-dark-300 text-sm font-medium rounded-full font-mono">
              {eventInfo.status}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-dark-300 rounded-lg p-4">
              <span className="text-terminal text-3xl font-bold font-mono">{countdown.days}</span>
              <span className="block text-light text-sm">Days</span>
            </div>
            <div className="bg-dark-300 rounded-lg p-4">
              <span className="text-terminal text-3xl font-bold font-mono">{countdown.hours}</span>
              <span className="block text-light text-sm">Hours</span>
            </div>
            <div className="bg-dark-300 rounded-lg p-4">
              <span className="text-terminal text-3xl font-bold font-mono">{countdown.minutes}</span>
              <span className="block text-light text-sm">Minutes</span>
            </div>
            <div className="bg-dark-300 rounded-lg p-4">
              <span className="text-terminal text-3xl font-bold font-mono">{countdown.seconds}</span>
              <span className="block text-light text-sm">Seconds</span>
            </div>
          </div>
        </div>

        {/* Event Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 text-center">
            <i className="fas fa-users text-4xl text-cyberblue mb-4"></i>
            <h3 className="text-xl font-bold font-mono mb-2">{eventInfo.teamsRegistered}</h3>
            <p className="text-light text-opacity-80">Teams Registered</p>
          </div>
          <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 text-center">
            <i className="fas fa-flag text-4xl text-hotpink mb-4"></i>
            <h3 className="text-xl font-bold font-mono mb-2">{eventInfo.challengesAvailable}</h3>
            <p className="text-light text-opacity-80">Challenges Available</p>
          </div>
          <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 text-center">
            <i className="fas fa-trophy text-4xl text-terminal mb-4"></i>
            <h3 className="text-xl font-bold font-mono mb-2">{eventInfo.prizePool}</h3>
            <p className="text-light text-opacity-80">Prize Pool</p>
          </div>
        </div>

        {/* Latest Announcements Preview */}
        <div className="mt-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold font-mono">Latest Announcements</h2>
            <Link href="/announcements">
              <a className="text-cyberblue hover:underline font-mono">
                View All <i className="fas fa-arrow-right ml-1"></i>
              </a>
            </Link>
          </div>
          <Terminal 
            title="announcements.sh"
            initialCommand="cat latest_announcements.txt"
            outputLines={[
              `[${announcements[0].timestamp}] ${announcements[0].title}: ${announcements[0].content}`,
              `[${announcements[1].timestamp}] ${announcements[1].content}`
            ]}
          />
        </div>

        {/* Categories Preview */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold font-mono mb-6">Challenge Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="bg-dark-200 border border-dark-100 hover:border-terminal rounded-lg p-6 transition-all cursor-pointer">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-lg font-bold font-mono ${category.color} mb-2`}>{category.name}</h3>
                    <p className="text-light text-opacity-80 text-sm">{category.description}</p>
                  </div>
                  <i className={`fas ${category.icon} text-2xl ${category.color}`}></i>
                </div>
                <div className="mt-4">
                  <span className="text-xs font-medium text-light">{category.count} challenges</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
