import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeScene } from '../components/ThreeScene';
import { HeroSection } from '../components/HeroSection';
import { DigitalArrestSection } from '../components/DigitalArrestSection';
import { FraudNetworkSection } from '../components/FraudNetworkSection';
import { CounterfeitSection } from '../components/CounterfeitSection';
import { GeospatialSection } from '../components/GeospatialSection';
import { CitizenShieldSection } from '../components/CitizenShieldSection';
import { TimeMachineSection } from '../components/TimeMachineSection';
import { CommandCenterSection } from '../components/CommandCenterSection';
import { FinalSection } from '../components/FinalSection';

gsap.registerPlugin(ScrollTrigger);

export function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const sections = containerRef.current.querySelectorAll('section');
    
    sections.forEach((section, index) => {
      if (index === 0) return;
      
      const content = 
        section.querySelector('.grid') || 
        section.querySelector('.max-w-4xl') || 
        section.querySelector('.max-w-7xl');
        
      if (content) {
        gsap.fromTo(
          content,
          { y: 100, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              end: 'center center',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-cyber-darker text-slate-200">
      <ThreeScene />
      <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_150px_rgba(2,3,10,0.9)]"></div>
      <HeroSection />
      <DigitalArrestSection />
      <FraudNetworkSection />
      <CounterfeitSection />
      <GeospatialSection />
      <CitizenShieldSection />
      <TimeMachineSection />
      <CommandCenterSection />
      <FinalSection />
    </div>
  );
}
