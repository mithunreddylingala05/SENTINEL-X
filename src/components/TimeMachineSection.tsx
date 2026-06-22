import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, RotateCcw, History, Activity } from 'lucide-react';

export function TimeMachineSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Visual - Timeline UI */}
        <div className="relative flex items-center justify-center z-10 order-2 lg:order-1">
          <div className="glass-panel p-6 rounded-xl border border-purple-500/30 w-full max-w-md relative">
            <div className="flex justify-between items-center mb-6 border-b border-purple-500/20 pb-4">
              <div className="flex items-center gap-2">
                <Clock className="text-purple-500 w-5 h-5" />
                <span className="font-mono text-sm text-purple-500">
                  TEMPORAL ANALYSIS
                </span>
              </div>
              <span className="font-mono text-xs text-slate-400">
                T-MINUS 72H
              </span>
            </div>

            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-purple-500/20">
              {[
              {
                time: '-72:00:00',
                event: 'Domain Registered',
                type: 'Recon',
                color: 'text-slate-400',
                dot: 'bg-slate-400'
              },
              {
                time: '-48:12:30',
                event: 'Phishing SMS Blast',
                type: 'Attack',
                color: 'text-cyber-warning',
                dot: 'bg-cyber-warning'
              },
              {
                time: '-24:05:15',
                event: 'First Victim Compromised',
                type: 'Breach',
                color: 'text-cyber-alert',
                dot: 'bg-cyber-alert'
              },
              {
                time: '00:00:00',
                event: 'SENTINEL-X Intervention',
                type: 'Defense',
                color: 'text-cyber-success',
                dot: 'bg-cyber-success',
                active: true
              }].
              map((item, i) =>
              <div key={i} className="relative">
                  <div
                  className={`absolute -left-[30px] w-3 h-3 rounded-full ${item.dot} border-2 border-cyber-dark ${item.active ? 'animate-ping' : ''}`}>
                </div>
                  <div
                  className={`absolute -left-[30px] w-3 h-3 rounded-full ${item.dot} border-2 border-cyber-dark`}>
                </div>

                  <div className="font-mono text-[10px] text-slate-500 mb-1">
                    {item.time}
                  </div>
                  <div className={`font-mono text-sm ${item.color}`}>
                    {item.event}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-1 uppercase">
                    [{item.type}]
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center z-10 order-1 lg:order-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-purple-500"></div>
            <span className="font-mono text-purple-500 tracking-widest text-sm uppercase">
              Module 06
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Threat <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
              Time Machine
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            Rewind cyber attacks to their origin. By correlating historical DNS
            records, server logs, and dark web chatter, we reconstruct the
            entire kill chain to identify patient zero and the threat actors.
          </p>

          <div className="flex gap-4">
            <Link 
              to="/trace" 
              className="flex items-center gap-2 px-6 py-3 bg-purple-500/10 border border-purple-500 text-purple-500 font-mono text-sm hover:bg-purple-500 hover:text-white transition-colors rounded"
            >
              <RotateCcw className="w-4 h-4" />
              INITIATE REPLAY
            </Link>
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 px-6 py-3 bg-cyber-dark border border-slate-700 text-slate-300 font-mono text-sm hover:border-slate-500 transition-colors rounded"
            >
              <History className="w-4 h-4" />
              EXPORT LOGS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}