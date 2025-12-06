import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import Badge from './Badge';
import { TIMELINE_EVENTS } from '../../data/appData';

export default function LiveTimeline({ isMod }) {
  const [events, setEvents] = useState(TIMELINE_EVENTS);
  const [newEvent, setNewEvent] = useState("");

  const addEvent = () => {
    if (!newEvent) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setEvents([{ id: Date.now(), time, title: newEvent, type: 'info' }, ...events]);
    setNewEvent("");
  };

  const removeEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  return (
    <div className="bg-slate-900 border-b border-slate-800 p-4 mb-6 relative overflow-hidden rounded-xl shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <h3 className="text-xs font-bold text-white uppercase tracking-widest">
            Chronologie Officielle
          </h3>
        </div>
        {isMod && <Badge color="red">Mode Modérateur</Badge>}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700">
        {isMod && (
          <div className="min-w-[200px] flex gap-2 items-center bg-slate-950 p-2 rounded-lg border border-slate-800">
            <input
              type="text"
              value={newEvent}
              onChange={(e) => setNewEvent(e.target.value)}
              placeholder="Évènement..."
              className="bg-transparent border-none text-xs text-white w-full focus:outline-none"
            />
            <button 
              onClick={addEvent} 
              className="bg-violet-600 text-white p-1.5 rounded hover:bg-violet-500 flex-shrink-0"
            >
              <PlusCircle size={14} />
            </button>
          </div>
        )}
        {events.map(event => (
          <div 
            key={event.id} 
            className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 min-w-max group hover:bg-slate-750 transition-colors"
          >
            <span className="text-slate-500 font-mono text-[10px] bg-slate-900 px-1.5 py-0.5 rounded">
              {event.time}
            </span>
            <span 
              className={`text-sm font-bold ${
                event.type === 'match' ? 'text-violet-400' : 
                event.type === 'alert' ? 'text-red-400' : 
                'text-white'
              }`}
            >
              {event.title}
            </span>
            {isMod && (
              <button 
                onClick={() => removeEvent(event.id)} 
                className="text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity ml-2"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
