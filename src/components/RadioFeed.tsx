import React from 'react';
import { RadioMessage } from '../data/simulation';
import { Radio, Shield, Headphones } from 'lucide-react';

interface RadioFeedProps {
  messages: RadioMessage[];
}

export const RadioFeed: React.FC<RadioFeedProps> = ({ messages }) => {
  const getTimeAgo = (timestamp: number) => {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 5) return 'just now';
    if (diff < 60) return `${diff}s ago`;
    return `${Math.floor(diff / 60)}m ago`;
  };

  const getIcon = (type: RadioMessage['type']) => {
    switch (type) {
      case 'DRIVER':
        return <Headphones className="w-3 h-3" />;
      case 'ENGINEER':
        return <Radio className="w-3 h-3" />;
      case 'RACE_CONTROL':
        return <Shield className="w-3 h-3" />;
    }
  };

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-green rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          Team Radio
        </h2>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-f1-green animate-pulse-red" />
          <span className="text-[10px] text-f1-green font-mono">LIVE</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-f1-text-muted text-xs">
            Waiting for radio messages...
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg border transition-all duration-300 ${
                msg.type === 'RACE_CONTROL'
                  ? 'bg-yellow-500/5 border-yellow-500/20'
                  : 'bg-white/[0.02] border-white/[0.04]'
              } ${index === 0 ? 'animate-slide-in' : ''}`}
            >
              {/* Message Header */}
              <div className="flex items-center gap-2 mb-1.5">
                <div
                  className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono"
                  style={{
                    backgroundColor: msg.type === 'RACE_CONTROL' ? '#ffc10730' : msg.teamColor + '20',
                    color: msg.type === 'RACE_CONTROL' ? '#ffc107' : msg.teamColor,
                  }}
                >
                  {getIcon(msg.type)}
                  <span>{msg.driverShortName}</span>
                </div>
                <span className="text-[9px] text-f1-text-muted font-mono ml-auto">
                  {getTimeAgo(msg.timestamp)}
                </span>
              </div>

              {/* Message Body */}
              <p className={`text-xs leading-relaxed ${
                msg.type === 'RACE_CONTROL' ? 'text-yellow-300/90 font-semibold uppercase' : 'text-white/80'
              }`}>
                {msg.type === 'ENGINEER' && <span className="text-f1-text-muted">🎧 </span>}
                {msg.type === 'DRIVER' && <span className="text-f1-text-muted">🎤 </span>}
                {msg.type === 'RACE_CONTROL' && <span className="text-yellow-400">⚠ </span>}
                {msg.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
