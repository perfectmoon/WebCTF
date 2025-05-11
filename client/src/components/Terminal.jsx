import { useEffect, useRef, useState } from 'react';

function Terminal({ title, initialCommand, commands, outputLines, height = 'auto', fullHeight = false }) {
  const [cursorVisible, setCursorVisible] = useState(true);
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    // Blink cursor effect
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Scroll to bottom when output changes
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [outputLines]);

  const terminalClasses = fullHeight ? "terminal h-full" : `terminal ${height}`;

  return (
    <div className={terminalClasses}>
      <div className="terminal-header">
        <div className="flex items-center">
          <div className="dot dot-red"></div>
          <div className="dot dot-yellow"></div>
          <div className="dot dot-green"></div>
        </div>
        <div className="text-xs text-light text-opacity-70">{title || 'terminal.sh'}</div>
      </div>
      <div className="terminal-body" ref={terminalBodyRef}>
        {initialCommand && (
          <p className="terminal-line">
            <span className="terminal-prompt">admin@cyberctf:~$</span>
            <span className="terminal-command">{initialCommand}</span>
          </p>
        )}
        
        {commands && commands.map((cmd, index) => (
          <p key={`cmd-${index}`} className="terminal-line">
            <span className="terminal-prompt">{cmd.prompt || 'admin@cyberctf:~$'}</span>
            <span className="terminal-command">{cmd.text}</span>
          </p>
        ))}
        
        {outputLines && outputLines.map((line, index) => {
          if (typeof line === 'string') {
            return (
              <p key={`line-${index}`} className="terminal-line terminal-output">
                {line}
              </p>
            );
          } else {
            // For complex line objects with formatting
            return (
              <div key={`line-${index}`} className={`terminal-line ${line.indent ? 'terminal-indent' : ''}`}>
                {line.timestamp && <span className="terminal-timestamp">{line.timestamp}</span>}
                {line.user && <span className={`terminal-user ${line.userClass || ''}`}>{line.user}</span>}
                {line.action && <span className="terminal-action">{line.action}</span>}
                {line.category && <span className={`terminal-category ${line.categoryClass || ''}`}>{line.category}</span>}
                {line.challenge && <span className={`terminal-challenge ${line.status || ''}`}>{line.challenge}</span>}
                {line.details && <span className="terminal-details">{line.details}</span>}
                {line.content && <span className={line.class || ''}>{line.content}</span>}
              </div>
            );
          }
        })}
        
        <p className="terminal-line mt-4">
          <span className="terminal-prompt">admin@cyberctf:~$</span>
          <span className={`cursor ${cursorVisible ? 'visible' : 'invisible'}`}></span>
        </p>
      </div>
    </div>
  );
}

export default Terminal;
