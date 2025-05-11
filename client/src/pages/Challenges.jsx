import { useState } from 'react';
import { challenges, categories } from '../data/mockData';
import { getCategoryClass, getDifficultyClass, filterChallenges } from '../lib/utils';

function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredChallenges = challenges.filter(challenge => {
    const categoryMatch = selectedCategory === 'all' || challenge.category.toLowerCase() === selectedCategory.toLowerCase();
    const difficultyMatch = selectedDifficulty === 'all' || challenge.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    const statusMatch = selectedStatus === 'all' || 
                       (selectedStatus === 'solved' && challenge.solved) || 
                       (selectedStatus === 'unsolved' && !challenge.solved);
    
    return categoryMatch && difficultyMatch && statusMatch;
  });

  const totalPages = Math.ceil(filteredChallenges.length / itemsPerPage);
  const paginatedChallenges = filteredChallenges.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold font-mono mb-8">
          <i className="fas fa-flag text-terminal mr-2"></i>
          Challenges
        </h1>
        
        {/* Filters */}
        <div className="bg-dark-200 border border-dark-100 rounded-lg p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4">
              <button 
                className={`${selectedCategory === 'all' ? 'bg-terminal text-dark-300' : 'text-light hover:bg-dark-100'} px-4 py-2 rounded-md text-sm font-medium`}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </button>
              
              {categories.map((category, index) => (
                <button 
                  key={index}
                  className={`${selectedCategory === category.name.toLowerCase() ? 'bg-terminal text-dark-300' : 'text-light hover:bg-dark-100'} px-4 py-2 rounded-md text-sm font-medium`}
                  onClick={() => setSelectedCategory(category.name.toLowerCase())}
                >
                  {category.name}
                </button>
              ))}
            </div>
            
            <div className="flex gap-4">
              <select 
                className="bg-dark-100 text-light border border-dark-100 rounded-md px-3 py-2 text-sm"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              
              <select 
                className="bg-dark-100 text-light border border-dark-100 rounded-md px-3 py-2 text-sm"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="solved">Solved</option>
                <option value="unsolved">Unsolved</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Challenge Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedChallenges.map((challenge) => (
            <div key={challenge.id} className="challenge-card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-block ${getCategoryClass(challenge.category)} text-xs px-2 py-1 rounded font-mono mb-2`}>
                    {challenge.category}
                  </span>
                  <h3 className="text-lg font-bold">{challenge.name}</h3>
                </div>
                <span className={`inline-block ${challenge.solved ? 'bg-dark-100 text-gray-400' : 'bg-green-900 bg-opacity-50 text-terminal'} text-xs px-2 py-1 rounded font-mono`}>
                  {challenge.points} pts
                </span>
              </div>
              <p className="text-light text-opacity-80 text-sm mb-4">{challenge.description}</p>
              <div className="flex justify-between items-center">
                <span className={`text-xs font-medium ${getDifficultyClass(challenge.difficulty)}`}>
                  {challenge.difficulty}
                </span>
                {challenge.solved ? (
                  <button className="bg-terminal text-dark-300 text-sm px-3 py-1 rounded-md">
                    Solved <i className="fas fa-check ml-1"></i>
                  </button>
                ) : (
                  <button className="bg-dark-100 hover:bg-terminal hover:text-dark-300 text-terminal text-sm px-3 py-1 rounded-md transition-colors">
                    Solve Challenge
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <nav className="inline-flex rounded-md shadow-sm">
              <button 
                className="inline-flex items-center px-3 py-2 text-sm font-medium bg-dark-200 text-light rounded-l-md hover:bg-dark-100 disabled:opacity-50"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <i className="fas fa-chevron-left mr-1"></i> Previous
              </button>
              
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button 
                    key={i}
                    className={`inline-flex items-center px-3 py-2 text-sm font-medium ${pageNum === currentPage ? 'bg-terminal text-dark-300' : 'bg-dark-200 text-light hover:bg-dark-100'}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              {totalPages > 5 && (
                <>
                  <span className="inline-flex items-center px-3 py-2 text-sm font-medium bg-dark-200 text-light">...</span>
                  <button 
                    className={`inline-flex items-center px-3 py-2 text-sm font-medium ${totalPages === currentPage ? 'bg-terminal text-dark-300' : 'bg-dark-200 text-light hover:bg-dark-100'}`}
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    {totalPages}
                  </button>
                </>
              )}
              
              <button 
                className="inline-flex items-center px-3 py-2 text-sm font-medium bg-dark-200 text-light rounded-r-md hover:bg-dark-100 disabled:opacity-50"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next <i className="fas fa-chevron-right ml-1"></i>
              </button>
            </nav>
          </div>
        )}
      </div>
    </section>
  );
}

export default Challenges;
