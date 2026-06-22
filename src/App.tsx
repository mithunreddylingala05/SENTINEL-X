import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { DeepTrace } from './pages/DeepTrace';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';

export function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative w-full min-h-screen bg-cyber-darker text-slate-200">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trace" element={<DeepTrace />} />
        </Routes>
        
        {/* Global scanline effect */}
        <div className="scanlines"></div>
        
        {/* Global Vignette */}
        <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_150px_rgba(2,3,10,0.9)]"></div>
      </div>
    </Router>
  );
}