import Terminal from '../components/Terminal';
import { announcements } from '../data/mockData';

function Announcements() {
  const renderAnnouncementOutputs = () => {
    const outputs = ["Fetching announcements... Done."];
    
    announcements.forEach(announcement => {
      const typeClass = `text-status-${announcement.type === 'terminal' ? 'terminal' : announcement.type}`;
      outputs.push({
        timestamp: `[${announcement.timestamp}]`,
        content: announcement.title,
        class: typeClass
      });
      
      outputs.push({
        content: announcement.content,
        indent: true
      });
      
      if (announcement.details && announcement.details.length > 0) {
        announcement.details.forEach(detail => {
          outputs.push({
            content: detail,
            indent: true
          });
        });
      }
      
      // Add a blank line between announcements
      outputs.push("");
    });
    
    return outputs;
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold font-mono mb-8">
          <i className="fas fa-bullhorn text-terminal mr-2"></i>
          Announcements
        </h1>
        
        <Terminal 
          title="announcements.sh"
          initialCommand="./view_announcements.sh"
          outputLines={renderAnnouncementOutputs()}
          height="h-[70vh]"
        />
      </div>
    </section>
  );
}

export default Announcements;
