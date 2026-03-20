import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function StatsSection() {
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
        <section ref={containerRef} className="w-full py-24 bg-black flex justify-center overflow-hidden relative">
            
            {/* Ambient Background Text */}
            <motion.div style={{ translateY: translate }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[15rem] md:text-[25rem] font-black text-white/[0.02] select-none pointer-events-none tracking-tighter mix-blend-screen">
                SCALE
            </motion.div>

            <div className="w-full max-w-[1400px] px-6 lg:px-12 relative z-10" style={{ perspective: "1200px" }}>
                <motion.div style={{ rotateX, scale }} className="w-full flex flex-col md:flex-row justify-between items-center gap-12 lg:gap-0 origin-top">
                    
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 pb-2">
                            2.4M+
                        </span>
                        <span className="text-lg md:text-xl text-zinc-400 font-medium tracking-wide uppercase">
                            Websites Generated
                        </span>
                    </div>

                    <div className="hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />

                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 pb-2">
                            150k
                        </span>
                        <span className="text-lg md:text-xl text-zinc-400 font-medium tracking-wide uppercase">
                            Active Creators
                        </span>
                    </div>

                    <div className="hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />

                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <span className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 pb-2">
                            ~1.2s
                        </span>
                        <span className="text-lg md:text-xl text-zinc-400 font-medium tracking-wide uppercase">
                            Avg. Generation Time
                        </span>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
