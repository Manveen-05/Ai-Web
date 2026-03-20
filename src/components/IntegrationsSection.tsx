import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Database, Layout, Code, Server, Zap, Globe } from "lucide-react";

export default function IntegrationsSection() {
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
        <section ref={containerRef} className="w-full py-24 lg:py-32 bg-zinc-50 flex justify-center overflow-hidden">
            <div className="w-full max-w-[1400px] px-6 lg:px-12" style={{ perspective: "1200px" }}>
                
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    
                    {/* Left Orbit Graphic */}
                    <motion.div style={{ rotateX, scale }} className="flex-1 w-full relative h-[400px] md:h-[500px] flex items-center justify-center origin-top">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-[100px] rounded-full" />
                        
                        {/* Center Orb */}
                        <div className="w-24 h-24 rounded-full bg-black shadow-[0_0_50px_rgba(0,0,0,0.3)] flex items-center justify-center relative z-20 border border-zinc-800">
                            <Zap className="w-10 h-10 text-white fill-white" />
                        </div>

                        {/* Orbit Ring */}
                        <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-zinc-200 rounded-full animate-[spin_40s_linear_infinite]" />
                        
                        {/* Orbit Nodes */}
                        <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] animate-[spin_40s_linear_infinite]">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-2xl shadow-xl border border-zinc-100 flex items-center justify-center text-blue-500 animate-[spin_40s_linear_infinite_reverse]">
                                <Layout className="w-8 h-8" />
                            </div>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-16 bg-white rounded-2xl shadow-xl border border-zinc-100 flex items-center justify-center text-emerald-500 animate-[spin_40s_linear_infinite_reverse]">
                                <Database className="w-8 h-8" />
                            </div>
                            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-2xl shadow-xl border border-zinc-100 flex items-center justify-center text-purple-500 animate-[spin_40s_linear_infinite_reverse]">
                                <Code className="w-8 h-8" />
                            </div>
                            <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-2xl shadow-xl border border-zinc-100 flex items-center justify-center text-orange-500 animate-[spin_40s_linear_infinite_reverse]">
                                <Server className="w-8 h-8" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Text */}
                    <motion.div style={{ translateY: translate }} className="flex-1 flex flex-col items-start lg:pl-12">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
                            Export to the modern web stack.
                        </h2>
                        <p className="text-lg text-zinc-600 font-light leading-relaxed mb-10">
                            We don't lock you into a proprietary walled garden. When you're ready, export clean, production-ready code that drops right into your existing engineering workflow.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-y-6 gap-x-8 w-full max-w-md">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                                <span className="font-medium text-black">React & Next.js</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="font-medium text-black">Tailwind CSS</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-orange-500" />
                                <span className="font-medium text-black">HTML/JS/CSS</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-black/80" />
                                <span className="font-medium text-black">Figma Connect</span>
                            </div>
                        </div>
                        
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
