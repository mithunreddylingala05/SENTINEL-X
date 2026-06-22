import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Cpu, HardDrive, Wifi, ShieldAlert, ArrowRight } from 'lucide-react';

export function CommandCenterSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="w-full max-w-7xl mx-auto z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-cyber-blue"></div>
            <span className="font-mono text-cyber-blue tracking-widest text-sm uppercase">
              Module 07
            </span>
            <div className="w-8 h-[2px] bg-cyber-blue"></div>
          </div>
          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white leading-tight">
            Command Center <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-accent">
              Dashboard
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="glass-panel p-5 rounded-lg border border-cyber-blue/30">
              <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm border-b border-cyber-blue/20 pb-2">
                <Terminal className="w-4 h-4" />
                LIVE FEED
              </div>
              <div className="space-y-2 h-48 overflow-hidden font-mono text-[10px] text-slate-400">
                <div className="text-cyber-success">
                  &gt; Node 44 connected. Syncing...
                </div>
                <div>&gt; Analyzing packet dump #8992...</div>
                <div className="text-cyber-warning">
                  &gt; Anomaly detected in subnet 192.168.x.x
                </div>
                <div>&gt; Rerouting traffic through proxy...</div>
                <div className="text-cyber-alert">
                  &gt; ALERT: Unauthorized access attempt blocked.
                </div>
                <div>&gt; Updating firewall rules...</div>
                <div className="text-cyber-success">&gt; System optimal.</div>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-lg border border-cyber-blue/30">
              <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm border-b border-cyber-blue/20 pb-2">
                <Cpu className="w-4 h-4" />
                AI COMPUTE
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1">
                    <span>NEURAL NET LOAD</span>
                    <span className="text-cyber-blue">87%</span>
                  </div>
                  <div className="h-1 w-full bg-cyber-dark rounded overflow-hidden">
                    <div className="h-full bg-cyber-blue w-[87%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-400 mb-1">
                    <span>MEMORY ALLOCATION</span>
                    <span className="text-cyber-blue">64%</span>
                  </div>
                  <div className="h-1 w-full bg-cyber-dark rounded overflow-hidden">
                    <div className="h-full bg-cyber-blue w-[64%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column - Main Radar/Globe */}
          <div className="glass-panel p-6 rounded-lg border border-cyber-accent/50 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_0%,transparent_70%)]"></div>

            <div className="w-48 h-48 rounded-full border border-cyber-accent/30 relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 radar-sweep rounded-full"></div>
              <div className="absolute inset-4 border border-cyber-accent/20 rounded-full"></div>
              <div className="absolute inset-8 border border-cyber-accent/20 rounded-full"></div>
              <ShieldAlert className="text-cyber-accent w-12 h-12 z-10" />

              {/* Floating blips */}
              <div className="absolute top-10 left-10 w-2 h-2 bg-cyber-alert rounded-full animate-ping"></div>
              <div
                className="absolute bottom-12 right-16 w-2 h-2 bg-cyber-warning rounded-full animate-ping"
                style={{
                  animationDelay: '0.5s'
                }}>
              </div>
            </div>

            <div className="font-mono text-2xl text-white mb-1">DEFCON 3</div>
            <div className="font-mono text-xs text-cyber-accent tracking-widest uppercase">
              Elevated Threat Level
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="glass-panel p-5 rounded-lg border border-cyber-blue/30">
              <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm border-b border-cyber-blue/20 pb-2">
                <Wifi className="w-4 h-4" />
                NETWORK STATUS
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-2 bg-cyber-dark/50 rounded border border-cyber-blue/10">
                  <div className="font-mono text-xl text-cyber-success mb-1">
                    99.9%
                  </div>
                  <div className="font-mono text-[9px] text-slate-500">
                    UPTIME
                  </div>
                </div>
                <div className="text-center p-2 bg-cyber-dark/50 rounded border border-cyber-blue/10">
                  <div className="font-mono text-xl text-cyber-blue mb-1">
                    14ms
                  </div>
                  <div className="font-mono text-[9px] text-slate-500">
                    LATENCY
                  </div>
                </div>
                <div className="text-center p-2 bg-cyber-dark/50 rounded border border-cyber-blue/10">
                  <div className="font-mono text-xl text-cyber-blue mb-1">
                    1.2TB
                  </div>
                  <div className="font-mono text-[9px] text-slate-500">
                    BANDWIDTH
                  </div>
                </div>
                <div className="text-center p-2 bg-cyber-dark/50 rounded border border-cyber-blue/10">
                  <div className="font-mono text-xl text-cyber-alert mb-1">
                    42
                  </div>
                  <div className="font-mono text-[9px] text-slate-500">
                    ACTIVE THREATS
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-lg border border-cyber-blue/30">
              <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm border-b border-cyber-blue/20 pb-2">
                <HardDrive className="w-4 h-4" />
                DATA VAULT
              </div>
              <div className="flex items-center justify-between">
                <div className="font-mono text-sm text-slate-300">
                  Encrypted Storage
                </div>
                <div className="font-mono text-sm text-cyber-success">
                  SECURE
                </div>
              </div>
              <div className="mt-2 h-2 w-full bg-cyber-dark rounded-full overflow-hidden flex">
                <div className="h-full bg-cyber-blue w-[40%]"></div>
                <div className="h-full bg-cyber-success w-[30%]"></div>
                <div className="h-full bg-cyber-warning w-[15%]"></div>
              </div>
              <div className="flex justify-between mt-2 font-mono text-[9px] text-slate-500">
                <span>USED: 85%</span>
                <span>TOTAL: 50PB</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <Link 
            to="/dashboard" 
            className="px-12 py-4 bg-cyber-blue text-cyber-dark font-rajdhani font-bold rounded-lg shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] hover:scale-105 transition-all text-sm uppercase tracking-[0.2em] flex items-center gap-4"
          >
            Access Operations Center
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}