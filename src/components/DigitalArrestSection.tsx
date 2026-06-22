import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneOff, AlertTriangle, Fingerprint, Crosshair, ArrowRight } from 'lucide-react';
export function DigitalArrestSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex flex-col justify-center z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-cyber-alert"></div>
            <span className="font-mono text-cyber-alert tracking-widest text-sm uppercase">
              Module 01
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Digital Arrest <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-alert to-orange-500">
              Detection Engine
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            Real-time voice print analysis and VoIP tracing to detect
            impersonation of law enforcement officials. The AI engine flags
            high-pressure coercion tactics and spoofed official numbers
            instantly.
          </p>

          <div className="flex gap-4 mb-8">
            <Link to="/trace" className="px-6 py-3 bg-cyber-alert/10 border border-cyber-alert/50 text-cyber-alert font-mono text-xs uppercase tracking-widest hover:bg-cyber-alert hover:text-white transition-all flex items-center gap-2">
              Trace Signal <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {[
            {
              icon: PhoneOff,
              text: 'VoIP Number Spoofing Detected',
              status: 'BLOCKED'
            },
            {
              icon: Fingerprint,
              text: 'Voice Deepfake Probability: 94%',
              status: 'ALERT'
            },
            {
              icon: AlertTriangle,
              text: 'Coercion Lexicon Match',
              status: 'CRITICAL'
            }].
            map((item, i) =>
            <div
              key={i}
              className="glass-panel p-4 flex items-center justify-between border-l-2 border-cyber-alert/50 hover:border-cyber-alert transition-colors">
              
                <div className="flex items-center gap-4">
                  <item.icon className="text-cyber-alert w-5 h-5" />
                  <span className="font-mono text-sm text-slate-200">
                    {item.text}
                  </span>
                </div>
                <span
                className={`font-mono text-xs px-2 py-1 rounded bg-cyber-alert/20 text-cyber-alert`}>
                
                  {item.status}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex items-center justify-center z-10">
          {/* Radar Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-full max-w-md aspect-square rounded-full border border-cyber-alert/30 relative overflow-hidden">
              <div className="absolute inset-0 border border-cyber-alert/20 rounded-full scale-75"></div>
              <div className="absolute inset-0 border border-cyber-alert/10 rounded-full scale-50"></div>
              <div className="absolute inset-0 radar-sweep rounded-full"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyber-alert/20"></div>
              <div className="absolute left-1/2 top-0 w-[1px] h-full bg-cyber-alert/20"></div>
            </div>
          </div>

          {/* Target UI */}
          <div className="glass-panel p-6 rounded-xl border border-cyber-alert/30 w-full max-w-md relative z-10 backdrop-blur-xl">
            <div className="flex justify-between items-start mb-6 border-b border-cyber-alert/20 pb-4">
              <div>
                <div className="font-mono text-xs text-cyber-alert mb-1">
                  TARGET ACQUIRED
                </div>
                <div className="font-mono text-lg text-white">
                  UNKNOWN CALLER
                </div>
                <div className="font-mono text-xs text-slate-400 mt-1">
                  ID: +91 98*** ***45
                </div>
              </div>
              <Crosshair className="text-cyber-alert w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Threat Level</span>
                  <span className="text-cyber-alert">98%</span>
                </div>
                <div className="h-1.5 w-full bg-cyber-dark rounded-full overflow-hidden">
                  <div className="h-full bg-cyber-alert w-[98%]"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-4">
                <div className="bg-cyber-dark/50 p-2 rounded border border-cyber-alert/10">
                  <div className="font-mono text-[10px] text-slate-500">
                    LOCATION
                  </div>
                  <div className="font-mono text-xs text-slate-300">
                    PROXY IP DETECTED
                  </div>
                </div>
                <div className="bg-cyber-dark/50 p-2 rounded border border-cyber-alert/10">
                  <div className="font-mono text-[10px] text-slate-500">
                    PATTERN
                  </div>
                  <div className="font-mono text-xs text-slate-300">
                    KNOWN SYNDICATE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}