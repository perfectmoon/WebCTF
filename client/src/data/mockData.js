// Mock data for the CTF platform

export const eventInfo = {
  name: "CyberCTF 2023",
  status: "Active",
  timeRemaining: "48:12:33",
  registeredTeams: 142,
  totalChallenges: 36
};

export const announcements = [
  {
    id: 1,
    date: "2023-05-10",
    time: "14:30",
    title: "Welcome to CyberCTF 2023!",
    content: "The competition has officially begun. Good luck to all participants!"
  },
  {
    id: 2,
    date: "2023-05-10",
    time: "16:45",
    title: "New Challenge Released",
    content: "A new web challenge 'SQL Injection 101' has been added to the platform."
  },
  {
    id: 3,
    date: "2023-05-11",
    time: "09:15",
    title: "Server Maintenance",
    content: "The platform will be down for maintenance from 03:00 to 04:00 UTC tomorrow."
  },
  {
    id: 4,
    date: "2023-05-11",
    time: "12:00",
    title: "Challenge Update",
    content: "The 'Binary Exploitation 201' challenge has been updated with a hint."
  },
  {
    id: 5,
    date: "2023-05-11",
    time: "15:30",
    title: "Midway Results",
    content: "Team 'HackMasters' is currently in the lead with 4500 points!"
  }
];

export const leaderboardData = [
  { id: 1, rank: 1, team: "HackMasters", score: 4500, solved: 18 },
  { id: 2, rank: 2, team: "ByteBusters", score: 4200, solved: 17 },
  { id: 3, rank: 3, team: "CodeBreakers", score: 3800, solved: 15 },
  { id: 4, rank: 4, team: "Cybernetics", score: 3500, solved: 14 },
  { id: 5, rank: 5, team: "BinaryBombers", score: 3200, solved: 13 },
  { id: 6, rank: 6, team: "HexHackers", score: 3000, solved: 12 },
  { id: 7, rank: 7, team: "PacketPirates", score: 2800, solved: 11 },
  { id: 8, rank: 8, team: "ShellShockers", score: 2600, solved: 10 },
  { id: 9, rank: 9, team: "RootAccess", score: 2400, solved: 9 },
  { id: 10, rank: 10, team: "BufferOverflow", score: 2200, solved: 8 },
  { id: 11, rank: 11, team: "ZeroDays", score: 2000, solved: 7 },
  { id: 12, rank: 12, team: "SQLInjectores", score: 1800, solved: 6 }
];

export const challengeCategories = [
  { id: 1, name: "Web", count: 8, icon: "fa-globe" },
  { id: 2, name: "Crypto", count: 6, icon: "fa-key" },
  { id: 3, name: "Forensics", count: 7, icon: "fa-search" },
  { id: 4, name: "Binary", count: 5, icon: "fa-microchip" },
  { id: 5, name: "Misc", count: 4, icon: "fa-puzzle-piece" },
  { id: 6, name: "Reversing", count: 6, icon: "fa-undo" }
];

export const challenges = [
  {
    id: 1,
    name: "SQL Injection 101",
    category: "Web",
    difficulty: "Easy",
    points: 100,
    solved: false,
    description: "A simple login form vulnerable to SQL injection. Can you bypass it?"
  },
  {
    id: 2,
    name: "Hidden Message",
    category: "Crypto",
    difficulty: "Medium",
    points: 200,
    solved: true,
    description: "There's a hidden message in this image. Can you find it?"
  },
  {
    id: 3,
    name: "Memory Dump",
    category: "Forensics",
    difficulty: "Hard",
    points: 300,
    solved: false,
    description: "Analyze this memory dump to find the key."
  },
  {
    id: 4,
    name: "Buffer Overflow",
    category: "Binary",
    difficulty: "Medium",
    points: 250,
    solved: false,
    description: "Exploit the buffer overflow vulnerability to get the flag."
  },
  {
    id: 5,
    name: "Caesar's Secret",
    category: "Crypto",
    difficulty: "Easy",
    points: 100,
    solved: true,
    description: "Decode this message encrypted with Caesar cipher."
  },
  {
    id: 6,
    name: "Network Packet Analysis",
    category: "Forensics",
    difficulty: "Medium",
    points: 200,
    solved: false,
    description: "Analyze this PCAP file to find the malicious traffic."
  },
  {
    id: 7,
    name: "Reverse Engineering 101",
    category: "Reversing",
    difficulty: "Medium",
    points: 250,
    solved: false,
    description: "Reverse engineer this binary to find the password."
  },
  {
    id: 8,
    name: "XSS Challenge",
    category: "Web",
    difficulty: "Medium",
    points: 200,
    solved: false,
    description: "Exploit the XSS vulnerability to steal the admin cookie."
  }
];

export const teamInfo = {
  name: "HackElite",
  rank: 15,
  score: 1750,
  solvedChallenges: 7,
  members: [
    { id: 1, username: "CaptainCyber", role: "Team Leader", avatar: "👨‍💻", score: 750 },
    { id: 2, username: "BinaryNinja", role: "Binary Expert", avatar: "👩‍💻", score: 500 },
    { id: 3, username: "WebWizard", role: "Web Specialist", avatar: "👨‍💻", score: 300 },
    { id: 4, username: "CryptoQueen", role: "Cryptography", avatar: "👩‍💻", score: 200 }
  ],
  stats: {
    web: { solved: 2, total: 8 },
    crypto: { solved: 1, total: 6 },
    forensics: { solved: 2, total: 7 },
    binary: { solved: 1, total: 5 },
    misc: { solved: 0, total: 4 },
    reversing: { solved: 1, total: 6 }
  }
};

export const userProfile = {
  username: "CaptainCyber",
  avatar: "👨‍💻",
  role: "Team Leader",
  team: "HackElite",
  score: 750,
  rank: 15,
  joinDate: "2023-01-15",
  solvedChallenges: [
    { id: 2, name: "Hidden Message", category: "Crypto", points: 200 },
    { id: 5, name: "Caesar's Secret", category: "Crypto", points: 100 },
    { id: 8, name: "XSS Challenge", category: "Web", points: 200 },
    { id: 12, name: "Cookie Theft", category: "Web", points: 150 },
    { id: 15, name: "Memory Forensics", category: "Forensics", points: 100 }
  ],
  stats: {
    totalSolved: 5,
    totalPoints: 750,
    categories: {
      web: { solved: 2, total: 8 },
      crypto: { solved: 2, total: 6 },
      forensics: { solved: 1, total: 7 },
      binary: { solved: 0, total: 5 },
      misc: { solved: 0, total: 4 },
      reversing: { solved: 0, total: 6 }
    }
  }
};