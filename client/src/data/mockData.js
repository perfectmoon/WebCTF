// Event information
export const eventInfo = {
  name: "CyberCTF 2023",
  status: "Live",
  endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 18 * 60 * 60 * 1000 + 45 * 60 * 1000 + 32 * 1000), // 2 days, 18 hours, 45 minutes, 32 seconds from now
  teamsRegistered: 125,
  challengesAvailable: 48,
  prizePool: "$15,000"
};

// Announcements
export const announcements = [
  {
    timestamp: "2023-11-05 09:15",
    type: "info",
    title: "New challenge released",
    content: "We've just released a new Web challenge: \"Broken Authentication\"",
    details: [
      "Difficulty: Medium | Points: 400",
      "Description: A login portal with some interesting security flaws. Find the admin password and capture the flag!"
    ]
  },
  {
    timestamp: "2023-11-04 22:30",
    type: "success",
    title: "Server maintenance completed",
    content: "All systems are back online after the scheduled maintenance.",
    details: [
      "No scores or submissions were affected during the downtime."
    ]
  },
  {
    timestamp: "2023-11-04 18:45",
    type: "warning",
    title: "Scheduled maintenance",
    content: "We'll be performing server maintenance from 20:00 to 22:30 UTC.",
    details: [
      "The platform will be unavailable during this time. We apologize for any inconvenience."
    ]
  },
  {
    timestamp: "2023-11-03 14:20",
    type: "info",
    title: "Hint released for \"Memory Lane\"",
    content: "Stuck on the Forensics challenge \"Memory Lane\"? We've released a hint:",
    details: [
      "\"The process you're looking for was running with elevated privileges. Check the loaded modules.\""
    ]
  },
  {
    timestamp: "2023-11-02 11:30",
    type: "info",
    title: "Challenge update",
    content: "We've fixed a bug in the \"Binary Bomb\" challenge that was causing unintended behavior.",
    details: [
      "If you've been struggling with phase 3, give it another try now!"
    ]
  },
  {
    timestamp: "2023-11-01 00:01",
    type: "terminal",
    title: "Welcome to CyberCTF 2023!",
    content: "The competition has officially begun! Good luck to all participants.",
    details: [
      "Remember:",
      "• Don't share flags or solutions",
      "• Attacking the platform infrastructure is not part of the challenge",
      "• Have fun and learn something new!"
    ]
  }
];

// Leaderboard data
export const leaderboardData = [
  { rank: 1, team: "HackerElite", score: 9750, solved: "42/48", lastSolve: "2023-11-05 06:32 UTC", color: "text-gold" },
  { rank: 2, team: "ByteBrigade", score: 8420, solved: "39/48", lastSolve: "2023-11-05 04:17 UTC", color: "text-silver" },
  { rank: 3, team: "SecurityNinja", score: 7890, solved: "36/48", lastSolve: "2023-11-05 01:45 UTC", color: "text-bronze" },
  { rank: 4, team: "0xDEADBEEF", score: 7150, solved: "34/48", lastSolve: "2023-11-04 22:09 UTC" },
  { rank: 5, team: "Cyber_Dragons", score: 6980, solved: "33/48", lastSolve: "2023-11-04 23:51 UTC" },
  { rank: 6, team: "Shell_Shocked", score: 6720, solved: "32/48", lastSolve: "2023-11-04 21:38 UTC" },
  { rank: 7, team: "Binary_Beasts", score: 6550, solved: "31/48", lastSolve: "2023-11-04 19:20 UTC" },
  { rank: 8, team: "Packet_Punchers", score: 5980, solved: "29/48", lastSolve: "2023-11-05 03:12 UTC" },
  { rank: 9, team: "C4ptureF14g", score: 5820, solved: "28/48", lastSolve: "2023-11-04 18:45 UTC" },
  { rank: 10, team: "Overflow_Crew", score: 5680, solved: "27/48", lastSolve: "2023-11-04 17:39 UTC" }
];

// Challenge categories
export const categories = [
  { name: "Web", count: 12, icon: "fa-globe", description: "SQL injection, XSS, CSRF, and more", color: "text-cyberblue" },
  { name: "Crypto", count: 10, icon: "fa-key", description: "Ciphers, hashes, and encryption", color: "text-purple-400" },
  { name: "Forensics", count: 8, icon: "fa-search", description: "File analysis, memory dumps, network packets", color: "text-hotpink" },
  { name: "Reverse", count: 6, icon: "fa-microchip", description: "Binary analysis and exploitation", color: "text-orange-400" },
  { name: "Pwn", count: 12, icon: "fa-bug", description: "Buffer overflows, ROP chains, heap exploitation", color: "text-red-400" }
];

// Challenges
export const challenges = [
  {
    id: 1,
    name: "Broken Authentication",
    category: "Web",
    points: 400,
    difficulty: "Medium",
    description: "A login portal with some interesting security flaws. Find the admin password and capture the flag!",
    solved: false
  },
  {
    id: 2,
    name: "RSA Rookie",
    category: "Crypto",
    points: 200,
    difficulty: "Easy",
    description: "A basic RSA implementation with some common weaknesses. Can you decrypt the message?",
    solved: false
  },
  {
    id: 3,
    name: "Memory Lane",
    category: "Forensics",
    points: 600,
    difficulty: "Hard",
    description: "Analyze this memory dump and find the malicious process that was running on the system.",
    solved: false
  },
  {
    id: 4,
    name: "Binary Bomb",
    category: "Reverse",
    points: 500,
    difficulty: "Medium",
    description: "Disarm the binary bomb by finding the correct inputs for each phase. Be careful not to detonate it!",
    solved: true
  },
  {
    id: 5,
    name: "Cookie Monster",
    category: "Web",
    points: 300,
    difficulty: "Medium",
    description: "This website stores sensitive information in cookies. Can you find and exploit it?",
    solved: false
  },
  {
    id: 6,
    name: "Stack Smash",
    category: "Pwn",
    points: 700,
    difficulty: "Hard",
    description: "A classic buffer overflow challenge. Overwrite the return address and get a shell!",
    solved: false
  },
  {
    id: 7,
    name: "Hidden Message",
    category: "Forensics",
    points: 400,
    difficulty: "Medium",
    description: "There's a message hidden in this image. Can you extract it?",
    solved: true
  },
  {
    id: 8,
    name: "Cipher Mystery",
    category: "Crypto",
    points: 350,
    difficulty: "Medium",
    description: "Decode this mysterious cipher to reveal the flag.",
    solved: false
  }
];

// Team information
export const teamInfo = {
  name: "Binary Bandits",
  rank: 14,
  previousRank: 16,
  score: 4950,
  solved: "24/48",
  categories: [
    { name: "Web", solved: 8, total: 12, percentage: 67, color: "bg-cyberblue" },
    { name: "Crypto", solved: 7, total: 10, percentage: 70, color: "bg-purple-400" },
    { name: "Forensics", solved: 4, total: 8, percentage: 50, color: "bg-hotpink" },
    { name: "Reverse", solved: 3, total: 6, percentage: 50, color: "bg-orange-400" },
    { name: "Pwn", solved: 2, total: 12, percentage: 17, color: "bg-red-400" }
  ]
};

// Team members
export const teamMembers = [
  {
    id: 1,
    username: "h4ck3r_01",
    displayName: "HB",
    role: "Team Captain",
    specialty: "Web & Crypto Specialist",
    color: "bg-cyberblue",
    contributions: [
      { category: "Web", count: 10, class: "bg-web text-cyberblue" },
      { category: "Crypto", count: 8, class: "bg-crypto text-purple-400" }
    ]
  },
  {
    id: 2,
    username: "Packet_Chaser",
    displayName: "PC",
    role: "Member",
    specialty: "Forensics Expert",
    color: "bg-hotpink",
    contributions: [
      { category: "Forensics", count: 7, class: "bg-forensics text-hotpink" },
      { category: "Web", count: 3, class: "bg-web text-cyberblue" }
    ]
  },
  {
    id: 3,
    username: "BinarySamurai",
    displayName: "BS",
    role: "Member",
    specialty: "Reverse Engineering & Pwn",
    color: "bg-orange-400",
    contributions: [
      { category: "Reverse", count: 6, class: "bg-reverse text-orange-400" },
      { category: "Pwn", count: 4, class: "bg-pwn text-red-400" }
    ]
  },
  {
    id: 4,
    username: "CryptoExplorer",
    displayName: "CE",
    role: "Member",
    specialty: "Cryptography Specialist",
    color: "bg-purple-400",
    contributions: [
      { category: "Crypto", count: 12, class: "bg-crypto text-purple-400" },
      { category: "Web", count: 2, class: "bg-web text-cyberblue" }
    ]
  }
];

// Team activity
export const teamActivity = [
  {
    timestamp: "2023-11-05 08:42",
    user: "h4ck3r_01",
    userColor: "text-cyberblue",
    action: "solved challenge",
    challenge: "Cookie Monster",
    category: "Web",
    points: 300,
    status: "text-status-success"
  },
  {
    timestamp: "2023-11-05 07:15",
    user: "BinarySamurai",
    userColor: "text-orange-400",
    action: "attempted challenge",
    challenge: "Stack Smash",
    category: "Pwn",
    status: "text-status-error",
    details: "Incorrect flag"
  },
  {
    timestamp: "2023-11-05 06:30",
    user: "CryptoExplorer",
    userColor: "text-purple-400",
    action: "solved challenge",
    challenge: "RSA Rookie",
    category: "Crypto",
    points: 200,
    status: "text-status-success"
  },
  {
    timestamp: "2023-11-05 05:48",
    user: "Packet_Chaser",
    userColor: "text-hotpink",
    action: "attempted challenge",
    challenge: "Memory Lane",
    category: "Forensics",
    status: "text-status-error",
    details: "Incorrect flag"
  },
  {
    timestamp: "2023-11-05 03:22",
    user: "h4ck3r_01",
    userColor: "text-cyberblue",
    action: "downloaded challenge files for",
    challenge: "Broken Authentication",
    category: "Web",
    status: "text-light"
  },
  {
    timestamp: "2023-11-04 23:51",
    user: "BinarySamurai",
    userColor: "text-orange-400",
    action: "solved challenge",
    challenge: "Binary Bomb",
    category: "Reverse",
    points: 500,
    status: "text-status-success"
  },
  {
    timestamp: "2023-11-04 22:17",
    user: "Packet_Chaser",
    userColor: "text-hotpink",
    action: "downloaded challenge files for",
    challenge: "Memory Lane",
    category: "Forensics",
    status: "text-light"
  },
  {
    timestamp: "2023-11-04 21:05",
    user: "CryptoExplorer",
    userColor: "text-purple-400",
    action: "attempted challenge",
    challenge: "RSA Rookie",
    category: "Crypto",
    status: "text-status-error",
    details: "Incorrect flag"
  },
  {
    timestamp: "2023-11-04 20:33",
    user: "BinarySamurai",
    userColor: "text-orange-400",
    action: "downloaded challenge files for",
    challenge: "Binary Bomb",
    category: "Reverse",
    status: "text-light"
  },
  {
    timestamp: "2023-11-04 19:48",
    user: "h4ck3r_01",
    userColor: "text-cyberblue",
    action: "downloaded challenge files for",
    challenge: "Cookie Monster",
    category: "Web",
    status: "text-light"
  }
];

// User profile
export const userProfile = {
  username: "h4ck3r_01",
  displayName: "HB",
  memberSince: "November 2022",
  team: "Binary Bandits",
  rank: 14,
  score: 1850,
  solvedCount: 15,
  statistics: {
    totalScore: 1850,
    challengesSolved: "15/48",
    attempts: 42,
    successRate: 36,
    categories: [
      { name: "Web", solved: 6, total: 12, percentage: 50, color: "bg-cyberblue" },
      { name: "Crypto", solved: 5, total: 10, percentage: 50, color: "bg-purple-400" },
      { name: "Forensics", solved: 2, total: 8, percentage: 25, color: "bg-hotpink" },
      { name: "Reverse", solved: 1, total: 6, percentage: 17, color: "bg-orange-400" },
      { name: "Pwn", solved: 1, total: 12, percentage: 8, color: "bg-red-400" }
    ]
  },
  solvedChallenges: [
    { name: "Cookie Monster", category: "Web", points: 300, solvedAt: "2023-11-05 08:42" },
    { name: "RSA Rookie", category: "Crypto", points: 200, solvedAt: "2023-11-05 06:30" },
    { name: "SQLi Fun", category: "Web", points: 250, solvedAt: "2023-11-04 16:15" },
    { name: "Secret Message", category: "Crypto", points: 150, solvedAt: "2023-11-04 14:22" },
    { name: "Basic Buffer", category: "Pwn", points: 350, solvedAt: "2023-11-03 19:08" }
  ],
  recentActivity: [
    { timestamp: "2023-11-05 08:42", action: "Solved challenge", challenge: "Cookie Monster", category: "Web", points: 300, status: "text-status-success" },
    { timestamp: "2023-11-05 08:15", action: "Attempted challenge", challenge: "Cookie Monster", category: "Web", status: "text-status-error", details: "Incorrect flag" },
    { timestamp: "2023-11-05 07:30", action: "Attempted challenge", challenge: "Cookie Monster", category: "Web", status: "text-status-error", details: "Incorrect flag" },
    { timestamp: "2023-11-05 06:45", action: "Downloaded challenge files for", challenge: "Broken Authentication", category: "Web", status: "text-light" },
    { timestamp: "2023-11-05 03:22", action: "Downloaded challenge files for", challenge: "Cookie Monster", category: "Web", status: "text-light" },
    { timestamp: "2023-11-04 22:17", action: "Viewed hint for", challenge: "SQLi Fun", category: "Web", status: "text-light" },
    { timestamp: "2023-11-04 21:05", action: "Attempted challenge", challenge: "Binary Bomb", category: "Reverse", status: "text-status-error", details: "Incorrect flag" },
    { timestamp: "2023-11-04 16:15", action: "Solved challenge", challenge: "SQLi Fun", category: "Web", points: 250, status: "text-status-success" }
  ]
};
