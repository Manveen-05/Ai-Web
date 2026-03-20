import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { ArrowRight, Layout, Bell } from "lucide-react";
// @ts-ignore
import demoVideo from "./ui/Untitled design (1).mp4";

export default function FeaturesSection() {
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
        <section id="features" ref={containerRef} className="w-full py-24 px-6 md:px-12 lg:px-24 bg-zinc-50 flex justify-center overflow-hidden">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16" style={{ perspective: "1200px" }}>
                {/* Text Content with Scroll Translation */}
                <motion.div style={{ translateY: translate }} className="flex flex-col space-y-10 text-black pl-0 lg:pl-8 lg:order-2">
                    <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-light tracking-tighter leading-[1] max-w-2xl">
                        Crafting digital <span className="font-bold italic">magic</span> at the speed of thought.
                    </h2>

                    <p className="text-zinc-500 text-lg md:text-xl font-light tracking-tight leading-relaxed max-w-lg">
                        Forget the old way of building websites. Our AI brainpower transforms your ideas into pixel-perfect reality in seconds—no templates, no compromises.
                    </p>

                    <div className="space-y-4 max-w-lg">
                        <button className="flex items-center text-[11px] font-bold uppercase tracking-[0.2em] hover:opacity-70 transition-opacity gap-2 group">
                            EXPERIENCE REAL-TIME GENERATION
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <p className="text-zinc-500 text-base font-light tracking-tight leading-relaxed pt-2">
                            Witness your brand story unfold live. From intelligent layouts to compelling, SEO-optimized copy, every detail is engineered for maximum impact.
                        </p>
                    </div>

                    <div className="h-px w-full bg-zinc-200 my-2" />

                    <div className="flex flex-col sm:flex-row gap-8 pt-2">
                        <div className="flex items-center gap-5 flex-1 group cursor-pointer">
                            <div className="bg-black text-white p-4 rounded-2xl shrink-0 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-xl">
                                <Layout className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
                            </div>
                            <p className="font-medium text-lg leading-[1.2] tracking-tight">
                                Live Rendering<br /><span className="text-zinc-500 font-light text-sm group-hover:text-black transition-colors">Watch the pixels align</span>
                            </p>
                        </div>

                        <div className="flex items-center gap-5 flex-1 group cursor-pointer">
                            <div className="bg-black text-white p-4 rounded-2xl shrink-0 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-xl">
                                <Bell className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
                            </div>
                            <p className="font-medium text-lg leading-[1.2] tracking-tight">
                                Instant Delivery<br /><span className="text-zinc-500 font-light text-sm group-hover:text-black transition-colors">Ping! Your site is live</span>
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content with 3D Scroll Rotation */}
                <motion.div 
                    style={{ rotateX, scale }}
                    className="hidden lg:flex items-center justify-center relative w-full h-full min-h-[500px] lg:order-1 origin-top"
                >
                    {/* Decorative background accent */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-zinc-200/60 to-white/20 rounded-[3rem] -rotate-2 scale-[0.95]" />

                    {/* Dashboard Video Container */}
                    <div className="relative w-full rounded-2xl md:rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 bg-white ring-1 ring-black/5 transform transition-transform duration-500">
                        {/* MacOS style window controls */}
                        <div className="bg-zinc-100/80 backdrop-blur border-b border-zinc-200/50 px-4 py-3 flex items-center gap-2 group cursor-pointer hover:bg-zinc-200/50 transition-colors">
                            <div className="w-3 h-3 rounded-full bg-[#ff5f56] group-hover:scale-125 transition-transform duration-200" />
                            <div className="w-3 h-3 rounded-full bg-[#ffbd2e] group-hover:scale-125 transition-transform duration-200" />
                            <div className="w-3 h-3 rounded-full bg-[#27c93f] group-hover:scale-125 transition-transform duration-200" />
                        </div>
                        <video
                            src={demoVideo}
                            className="w-full object-cover"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
