import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Building2, Rocket, Palette, ArrowUpRight } from "lucide-react";

const useCases = [
    {
        title: "Digital Agencies",
        description: "Instantly prototype high-fidelity concepts for client pitches. Reduce development time from weeks to hours and drastically improve your margin.",
        icon: <Building2 className="w-8 h-8 text-blue-400" />,
        gradient: "from-blue-500/20 to-purple-500/20",
        border: "group-hover:border-blue-500/30"
    },
    {
        title: "Startups & SaaS",
        description: "Need a landing page yesterday? Bypass the design backlog. Generate converting, SEO-optimized pages that scale instantly.",
        icon: <Rocket className="w-8 h-8 text-rose-400" />,
        gradient: "from-rose-500/20 to-orange-500/20",
        border: "group-hover:border-rose-500/30"
    },
    {
        title: "Freelance Creators",
        description: "Launch your portfolio, sell your digital products, or start a newsletter with stunning pre-built UI components.",
        icon: <Palette className="w-8 h-8 text-emerald-400" />,
        gradient: "from-emerald-500/20 to-teal-500/20",
        border: "group-hover:border-emerald-500/30"
    }
];

export default function UseCasesSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        function handleResize() { setIsMobile(window.innerWidth <= 768); }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Animation values matching the requested scroll animation
    const scaleRange = isMobile ? [0.8, 1] : [1.05, 1];
    const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], scaleRange);
    const translate = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

    return (
        <section id="work" ref={containerRef} className="w-full py-24 bg-black flex justify-center overflow-hidden">
            <div className="w-full max-w-[1400px] px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center" style={{ perspective: "1200px" }}>
                
                {/* Left Text with Scroll Translation */}
                <motion.div 
                    style={{ translateY: translate }}
                    className="lg:w-1/3 flex flex-col items-start text-left"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        Who is this for?
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                        Designed for speed. <br/>Built to scale.
                    </h2>
                    <p className="text-zinc-400 text-lg font-light leading-relaxed mb-8">
                        Whether you're moving fast alone or building complex client projects, our AI adapts to your workflow.
                    </p>
                    <button className="flex items-center gap-2 text-white font-medium hover:text-indigo-400 transition-colors group">
                        See all capabilities
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </motion.div>

                {/* Right Bento Grid with 3D Scroll Rotation */}
                <motion.div 
                    style={{ rotateX, scale }}
                    className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4 w-full origin-top"
                >
                    {useCases.map((useCase, idx) => (
                        <div 
                            key={idx} 
                            className={`group relative p-8 rounded-[2rem] bg-[#0a0a0a] border border-white/5 transition-all duration-500 hover:bg-[#111] overflow-hidden ${
                                idx === 2 ? "md:col-span-2 md:w-1/2 md:justify-self-center lg:w-full lg:col-span-1" : ""
                            } ${useCase.border}`}
                        >
                            {/* Glow gradient effect */}
                            <div className={`absolute -inset-px bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 pointer-events-none`} />
                            
                            <div className="relative z-10 flex flex-col items-start">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-500">
                                    {useCase.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">{useCase.title}</h3>
                                <p className="text-zinc-400 font-light leading-relaxed">
                                    {useCase.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
