import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Smartphone, BellRing, Lock } from 'lucide-react';

export function CitizenShieldSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex flex-col justify-center z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-cyber-success"></div>
            <span className="font-mono text-cyber-success tracking-widest text-sm uppercase">
              Module 05
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Citizen Fraud <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-success to-emerald-500">
              Shield
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            The frontline defense. An API-driven layer integrating directly with
            banking apps and telecom providers to warn citizens of potential
            scams before the transaction completes.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 rounded-lg border border-cyber-success/20 hover:border-cyber-success/50 transition-colors">
              <BellRing className="text-cyber-success w-6 h-6 mb-2" />
              <div className="font-mono text-sm text-white">
                Pre-emptive Alerts
              </div>
              <div className="font-sans text-xs text-slate-400 mt-1">
                SMS & Push notifications
              </div>
            </div>
            <div className="glass-panel p-4 rounded-lg border border-cyber-success/20 hover:border-cyber-success/50 transition-colors">
              <Lock className="text-cyber-success w-6 h-6 mb-2" />
              <div className="font-mono text-sm text-white">Auto-Block</div>
              <div className="font-sans text-xs text-slate-400 mt-1">
                Malicious links & APKs
              </div>
            </div>
          </div>

          <div className="mt-10">
             <Link 
              to="/dashboard" 
              className="px-8 py-3 bg-cyber-success text-cyber-dark font-rajdhani font-bold rounded hover:bg-cyber-success/80 transition-all text-sm uppercase tracking-widest inline-flex items-center gap-2"
            >
               Join Signal Network <Smartphone size={16} />
            </Link>
          </div>
        </div>

        {/* Right Visual - Mobile UI Mockup */}
        <div className="relative flex items-center justify-center z-10">
          <div className="w-[280px] h-[580px] rounded-[3rem] border-[8px] border-slate-800 bg-cyber-darker relative overflow-hidden shadow-[0_0_50px_rgba(0,255,102,0.15)]">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>

            {/* Screen Content */}
            <div className="absolute inset-0 p-4 pt-12 flex flex-col">
              <div className="flex justify-between items-center mb-8">
                <div className="font-mono text-xs text-slate-400">9:41</div>
                <div className="flex gap-1">
                  <div className="w-4 h-3 bg-slate-400 rounded-sm"></div>
                  <div className="w-4 h-3 bg-slate-400 rounded-sm"></div>
                </div>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-cyber-alert/20 flex items-center justify-center mb-6 relative animate-pulse">
                  <div className="absolute inset-0 rounded-full border-2 border-cyber-alert animate-ping"></div>
                  <Shield className="text-cyber-alert w-10 h-10" />
                </div>

                <h3 className="font-rajdhani text-2xl text-white mb-2 text-center">
                  TRANSACTION BLOCKED
                </h3>
                <p className="font-sans text-xs text-slate-400 text-center mb-8 px-4">
                  This UPI ID has been flagged by SENTINEL-X for fraudulent
                  activity.
                </p>

                <div className="w-full bg-slate-800/50 rounded-xl p-4 mb-4 border border-cyber-alert/30">
                  <div className="font-mono text-[10px] text-slate-500 mb-1">
                    PAYEE
                  </div>
                  <div className="font-mono text-sm text-white mb-3">
                    unknown@upi
                  </div>
                  <div className="font-mono text-[10px] text-slate-500 mb-1">
                    AMOUNT
                  </div>
                  <div className="font-mono text-lg text-cyber-alert">
                    ₹ 50,000
                  </div>
                </div>

                <button className="w-full py-3 rounded-lg bg-cyber-alert text-white font-mono text-sm tracking-wider hover:bg-red-600 transition-colors">
                  REPORT TO CYBER CELL
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}