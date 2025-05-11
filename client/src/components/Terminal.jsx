import { useState, useEffect } from 'react';
import '../styles/terminal.css';

const Terminal = ({ title = 'terminal', lines = [], typing = false, initialDelay = 500 }) => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showCursor, setShowCursor] = useState(true);
  
  useEffect(() => {
    // Cursor blinking effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorInterval);
  }, []);
  
  useEffect(() => {
    if (!typing) {
      setVisibleLines(lines);
      return;
    }
    
    setVisibleLines([]);
    
    // Typing effect
    let currentLineIndex = 0;
    const typeNextLine = () => {
      if (currentLineIndex < lines.length) {
        setVisibleLines(prev => [...prev, lines[currentLineIndex]]);
        currentLineIndex++;
        
        // Schedule next line with random delay to simulate typing
        setTimeout(typeNextLine, Math.random() * 1000 + 500);
      }
    };
    
    // Start typing after initial delay
    const timer = setTimeout(typeNextLine, initialDelay);
    
    return () => {
      clearTimeout(timer);
    };
  }, [lines, typing, initialDelay]);
  
  return (
    <div className="terminal">
      <div className="terminal-controls">
        <div className="terminal-control terminal-close"></div>
        <div className="terminal-control terminal-minimize"></div>
        <div className="terminal-control terminal-expand"></div>
      </div>
      <div className="terminal-title">{title}</div>
      <div className="terminal-content">
        {visibleLines.map((line, index) => (
          <div key={index} className="terminal-line">
            {line}
          </div>
        ))}
        <div className="terminal-prompt">
          {showCursor && <span className="terminal-cursor"></span>}
        </div>
      </div>
    </div>
  );
};

export default Terminal;