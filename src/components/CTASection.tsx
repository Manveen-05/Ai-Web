import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function CTASection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        function handleResize() { setIsMobile(window.innerWidth <= 768); }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const scaleRange = isMobile ? [0.8, 1] : [1.05, 1];
    const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], scaleRange);
    const translate = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

    return (
        <section id="contact" ref={containerRef} className="w-full bg-[#020617] flex justify-center pb-24 pt-12 overflow-hidden relative">
            
            {/* Ambient Background Floor Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[400px] bg-gradient-to-t from-cyan-600/20 via-purple-600/10 to-transparent blur-[80px] rounded-t-full pointer-events-none" />
            
            {/* Horizon Line Floor */}
            <div className="absolute bottom-0 w-[150%] md:w-[120%] h-[500px] border-t border-cyan-500/30 rounded-t-[100%] bg-white/[0.01] shadow-[0_-20px_60px_rgba(8,145,178,0.15)] pointer-events-none left-1/2 -translate-x-1/2" />

            <div className="w-full max-w-[1400px] px-6 lg:px-12 relative z-10 flex flex-col items-center text-center mt-20 mb-32" style={{ perspective: "1200px" }}>
                
                <motion.div style={{ translateY: translate }} className="flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/50 border border-cyan-500/20 text-cyan-300 text-sm font-medium mb-8 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                        <Sparkles className="w-4 h-4" />
                        Join 10,000+ creators building the future
                    </div>
                    
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-8 max-w-4xl leading-[0.9]">
                        Stop coding. 
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                            Start launching.
                        </span>
                    </h2>
                    
                    <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-2xl mb-12">
                        The world's most powerful AI web builder is ready. Turn your ideas into production-ready websites in seconds.
                    </p>
                </motion.div>
                
                <motion.div style={{ rotateX, scale }} className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md origin-top">
                    <button className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-2xl transition-all duration-300 hover:scale-105 tracking-wide text-lg shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                        Get Started Free
                        <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className="w-full sm:w-auto px-10 py-5 bg-transparent text-white font-semibold rounded-2xl transition-all duration-300 hover:bg-white/5 border border-white/20 tracking-wide text-lg flex items-center justify-center">
                        Book a Demo
                    </button>
                </motion.div>

            </div>

            {/* Simple Footer built-in */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm border-t border-white/10 pt-6 px-6 z-20">
                <p>© 2026 RoboSite Inc. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-white transition-colors">GitHub</a>
                    <a href="#" className="hover:text-white transition-colors">Discord</a>
                </div>
            </div>

        </section>
    );
}
