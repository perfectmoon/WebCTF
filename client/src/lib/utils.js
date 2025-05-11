/**
 * Format a date for display in the terminal
 * @param {Date} date - The date to format
 * @returns {string} Formatted date string [YYYY-MM-DD HH:MM]
 */
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `[${year}-${month}-${day} ${hours}:${minutes}]`;
}

/**
 * Generate a countdown timer state from a target date
 * @param {Date} targetDate - The target date to count down to
 * @returns {Object} Countdown timer state
 */
export function getCountdownTimer(targetDate) {
  const now = new Date();
  const difference = targetDate - now;
  
  // Calculate time units
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isExpired: difference < 0
  };
}

/**
 * Get a color class based on challenge difficulty
 * @param {string} difficulty - The difficulty level (easy, medium, hard)
 * @returns {string} CSS class for that difficulty
 */
export function getDifficultyClass(difficulty) {
  const difficultyMap = {
    'easy': 'text-easy',
    'medium': 'text-medium',
    'hard': 'text-hard'
  };
  
  return difficultyMap[difficulty.toLowerCase()] || '';
}

/**
 * Get a color class based on challenge category
 * @param {string} category - The challenge category
 * @returns {string} CSS class for that category
 */
export function getCategoryClass(category) {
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

/**
 * Filter challenges based on category and difficulty
 * @param {Array} challenges - Array of challenge objects
 * @param {string} category - Category to filter by (or 'all')
 * @param {string} difficulty - Difficulty to filter by (or 'all')
 * @returns {Array} Filtered challenges
 */
export function filterChallenges(challenges, category, difficulty) {
  return challenges.filter(challenge => {
    const categoryMatch = category === 'all' || challenge.category.toLowerCase() === category.toLowerCase();
    const difficultyMatch = difficulty === 'all' || challenge.difficulty.toLowerCase() === difficulty.toLowerCase();
    
    return categoryMatch && difficultyMatch;
  });
}
