import React from 'react';
import { Link } from 'react-router-dom';
import { Map, MapPin, Navigation, Target } from 'lucide-react';

export function GeospatialSection() {
  return (
    <section className="relative min-h-screen flex items-center px-8 md:px-24 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-7xl mx-auto">
        {/* Left Visual - Heatmap UI */}
        <div className="relative flex items-center justify-center z-10 order-2 lg:order-1">
          <div className="glass-panel w-full aspect-square max-w-md rounded-full border border-cyber-accent/30 relative overflow-hidden flex items-center justify-center">
            {/* Grid */}
            <div className="absolute inset-0 cyber-grid opacity-30"></div>

            {/* Concentric Circles */}
            <div className="absolute inset-4 border border-cyber-accent/20 rounded-full"></div>
            <div className="absolute inset-12 border border-cyber-accent/20 rounded-full"></div>
            <div className="absolute inset-24 border border-cyber-accent/20 rounded-full"></div>

            {/* Crosshairs */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cyber-accent/30"></div>
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cyber-accent/30"></div>

            {/* Heatmap Blips */}
            <div className="absolute top-[30%] left-[40%] w-12 h-12 bg-cyber-alert/40 rounded-full blur-md animate-pulse"></div>
            <div className="absolute top-[30%] left-[40%] w-2 h-2 bg-cyber-alert rounded-full"></div>

            <div
              className="absolute bottom-[25%] right-[35%] w-16 h-16 bg-cyber-warning/30 rounded-full blur-md animate-pulse"
              style={{
                animationDelay: '1s'
              }}>
            </div>
            <div className="absolute bottom-[25%] right-[35%] w-2 h-2 bg-cyber-warning rounded-full"></div>

            <div
              className="absolute top-[60%] left-[20%] w-8 h-8 bg-cyber-blue/40 rounded-full blur-md animate-pulse"
              style={{
                animationDelay: '0.5s'
              }}>
            </div>
            <div className="absolute top-[60%] left-[20%] w-2 h-2 bg-cyber-blue rounded-full"></div>

            {/* Scanning Arc */}
            <div className="absolute inset-0 radar-sweep rounded-full"></div>

            {/* Center Target */}
            <Target className="absolute text-cyber-accent w-6 h-6 z-10" />
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center z-10 order-1 lg:order-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-cyber-accent"></div>
            <span className="font-mono text-cyber-accent tracking-widest text-sm uppercase">
              Module 04
            </span>
          </div>

          <h2 className="font-rajdhani text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Geospatial Crime <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-blue-500">
              Prediction Center
            </span>
          </h2>

          <p className="font-sans text-slate-300 mb-8 text-lg leading-relaxed">
            Predictive policing powered by spatial data. We map historical crime
            data against demographic shifts, telecom tower density, and
            financial transaction anomalies to forecast emerging threat
            clusters.
          </p>

          <div className="space-y-4">
            <div className="glass-panel p-4 rounded border-l-2 border-cyber-alert">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-xs text-slate-400">
                  CLUSTER ALPHA [JAMTARA]
                </span>
                <span className="font-mono text-xs text-cyber-alert">
                  94% PROBABILITY
                </span>
              </div>
              <div className="h-1 w-full bg-cyber-dark rounded overflow-hidden">
                <div className="h-full bg-cyber-alert w-[94%]"></div>
              </div>
            </div>

            <div className="glass-panel p-4 rounded border-l-2 border-cyber-warning">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-xs text-slate-400">
                  CLUSTER BETA [MEWAT]
                </span>
                <span className="font-mono text-xs text-cyber-warning">
                  78% PROBABILITY
                </span>
              </div>
              <div className="h-1 w-full bg-cyber-dark rounded overflow-hidden">
                <div className="h-full bg-cyber-warning w-[78%]"></div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link 
              to="/dashboard" 
              className="px-8 py-3 bg-cyber-accent text-cyber-dark font-rajdhani font-bold rounded hover:bg-cyber-accent/80 transition-all text-sm uppercase tracking-widest inline-flex items-center gap-2"
            >
               Open Geo-Intelligence <Navigation size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}