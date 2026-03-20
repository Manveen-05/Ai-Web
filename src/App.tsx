import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import DemoOne from "./components/demo";
import FeaturesSection from "./components/FeaturesSection";
import FeaturesGrid from "./components/FeaturesGrid";
import ExperienceSection from "./components/ExperienceSection";
import HowItWorksSection from "./components/HowItWorksSection";
import UseCasesSection from "./components/UseCasesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import IntegrationsSection from "./components/IntegrationsSection";
import StatsSection from "./components/StatsSection";
import PricingSection from "./components/PricingSection";
import CTASection from "./components/CTASection";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() { setIsMobile(window.innerWidth <= 768); }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const translate = useTransform(scrollYProgress, [0, 0.5], [0, -150]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="min-h-screen w-full bg-zinc-50 font-sans flex flex-col">
      <div className="p-2 w-full">
        <main ref={containerRef} className="relative min-h-[calc(100vh-1rem)] w-full bg-black text-white flex flex-col items-center justify-center px-6 overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-2xl">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              src="https://u-static.haozhaopian.net/uid_70c00ac01e314a67bd0b8b09aad61bda/videoremover/5658e775406545f58303fa43c45dca29.mp4"
              className="w-full h-full object-cover opacity-100"
            />
            {/* Subtle Glow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/10 to-transparent pointer-events-none" />
          </div>

          {/* Header Navigation */}
          <header className="absolute top-0 left-0 w-full px-8 py-6 flex items-center justify-between z-30">
            <div className="flex-1">
              <span className="text-xl font-bold tracking-tight">RoboSite.</span>
            </div>

            <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
              {[
                { name: "Magic", href: "#features" },
                { name: "Work", href: "#work" },
                { name: "Pricing", href: "#pricing" },
                { name: "Say Hi", href: "#contact" }
              ].map((item) => (
                <button 
                  key={item.name} 
                  onClick={() => document.getElementById(item.href.substring(1))?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/80 hover:text-white transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </nav>

            <div className="flex-1 flex justify-end">
              <button className="text-[11px] font-bold tracking-[0.2em] uppercase hover:text-white/70 transition-colors">
                START NOW
              </button>
            </div>
          </header>

          {/* Hero Content with Scroll Animation */}
          <motion.div 
            style={{ translateY: translate, rotateX, scale }}
            className="relative z-20 max-w-4xl w-full flex flex-col items-center text-center space-y-6 origin-bottom"
          >
            <div className="space-y-0">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-5xl md:text-7xl lg:text-8xl font-light italic tracking-tight leading-tight"
              >
                Magic Websites
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter leading-[0.8] uppercase"
              >
                BUILT FAST
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-xl mx-auto text-sm md:text-base text-white/90 font-medium leading-relaxed drop-shadow-md"
            >
              We use super smart robots to build your dream site in seconds. No waiting. No stress. Just pure magic.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-4"
            >
              <button className="px-10 py-3.5 bg-white text-black font-bold rounded-full transition-all duration-300 hover:scale-105 tracking-widest text-[10px] uppercase shadow-lg">
                CREATE MY SITE
              </button>
            </motion.div>
          </motion.div>

          {/* Bottom Left Supporting Text */}
          <div className="absolute bottom-12 left-12 z-30 space-y-6 hidden md:block">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-xl md:text-2xl font-light italic leading-tight max-w-[280px] drop-shadow-md">
                Tell the AI what you want. Watch it happen.
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase group"
            >
              EXPLORE THE FUTURE
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Bottom Right Vertical Text */}
          <div className="absolute bottom-12 right-12 z-30 hidden md:block">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-col items-center gap-4"
            >
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase [writing-mode:vertical-rl] text-white/40">
                SCROLL DOWN
              </span>
            </motion.div>
          </div>
        </main>
      </div>
      
      {/* Existing Sections */}
      <DemoOne />
      <FeaturesSection />
      <FeaturesGrid />
      <ExperienceSection />
      
      {/* New Landing Page Sections */}
      <HowItWorksSection />
      <UseCasesSection />
      <TestimonialsSection />
      <IntegrationsSection />
      <StatsSection />
      <PricingSection />
      <CTASection />
      
    </div>
  );
}
