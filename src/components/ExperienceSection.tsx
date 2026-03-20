import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Star, ArrowRight, Bot, Wand2, Zap } from "lucide-react";

export default function ExperienceSection() {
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
        <section ref={containerRef} className="w-full px-4 md:px-6 py-12 lg:py-24 bg-zinc-50 flex justify-center overflow-hidden">
            <div className="relative w-full max-w-[1400px] min-h-[550px] lg:min-h-[600px] bg-[#020617] rounded-[2rem] md:rounded-[3rem] shadow-2xl flex flex-col justify-center overflow-hidden">
            
                {/* Asymmetrical Glowing Swoop Background */}
                <div 
                    className="absolute pointer-events-none w-[250vw] h-[250vw] md:w-[150vw] md:h-[150vw]"
                    style={{
                        left: '49.7%', /* Exactly 49.7% as requested */
                        top: '46%',
                        transform: 'translateX(-50%) rotate(0deg)',
                        borderTop: '1px solid rgba(165, 243, 252, 0.45)', /* Very thin, sharp cyan line */
                        borderRadius: '50%',
                        background: 'radial-gradient(ellipse at top, rgba(22, 126, 148, 0.6) 0%, rgba(8, 145, 178, 0.2) 25%, rgba(2, 6, 23, 1) 45%)',
                    }}
                />
                
                {/* Secondary blurred glow behind the text to match depth */}
                <div className="absolute top-[50%] left-[36%] w-[800px] h-[300px] bg-[#0e7490]/25 rounded-full blur-[130px] pointer-events-none" />

                <div className="max-w-7xl mx-auto w-full px-8 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10 py-24 lg:py-0" style={{ perspective: "1200px" }}>
                    
                    {/* Left Text Content with Scroll Translation */}
                    <motion.div style={{ translateY: translate }} className="flex-1 text-white max-w-2xl relative z-20">
                        <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-bold tracking-tight leading-[1] mb-6 text-white pb-2">
                            Experience the future of building with our automated designer
                        </h2>
                        <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed max-w-[400px] pt-4 mb-10">
                            Simply type what you want and watch our robots build your dream website instantly and for free.
                        </p>
                        
                        <a href="#" className="inline-flex items-center gap-2 text-white font-semibold text-[14px] hover:text-cyan-300 transition-colors">
                            Build Your Site
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </motion.div>

                    {/* Right Hand Review Block with 3D Scroll Rotation */}
                    <motion.div style={{ rotateX, scale }} className="flex-1 flex justify-start lg:justify-end w-full relative z-20 mt-8 lg:mt-6 origin-top">
                        <div className="flex flex-col items-start lg:items-end gap-1 translate-y-[10px] lg:-translate-y-[20px]">
                            {/* Unsplash Avatars */}
                            <div className="flex -space-x-2 pr-2 lg:pr-[70px] mb-2 z-30 relative">
                                <img 
                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" 
                                    alt="User 1" 
                                    className="w-8 h-8 md:w-9 md:h-9 rounded-full border-[2px] border-[#020617] object-cover shrink-0" 
                                />
                                <img 
                                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" 
                                    alt="User 2" 
                                    className="w-8 h-8 md:w-9 md:h-9 rounded-full border-[2px] border-[#020617] object-cover shrink-0" 
                                />
                                <img 
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" 
                                    alt="User 3" 
                                    className="w-8 h-8 md:w-9 md:h-9 rounded-full border-[2px] border-[#020617] object-cover shrink-0" 
                                />
                                <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-[2px] border-[#020617] bg-white text-black flex items-center justify-center font-bold text-base hover:scale-105 transition-transform cursor-pointer shrink-0">
                                    +
                                </div>
                            </div>
                            
                            {/* Star and Rating Text */}
                            <div className="flex items-center lg:items-start gap-3">
                                <div className="w-6 h-6 mt-0.5 flex shrink-0">
                                    <Star className="w-6 h-6 md:w-7 md:h-7 text-[#FFB800] fill-[#FFB800] drop-shadow-[0_0_12px_rgba(255,184,0,0.6)] transform -rotate-[12deg]" />
                                </div>
                                <p className="text-white text-[11px] md:text-[12px] font-medium leading-tight text-left lg:text-right pt-1">
                                    Rated 4.9/5 from over<br/>
                                    <span className="font-semibold text-white">600 reviews</span>
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
