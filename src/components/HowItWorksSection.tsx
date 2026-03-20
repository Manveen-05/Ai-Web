import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Sparkles, Code2, Rocket } from "lucide-react";

const steps = [
    {
        num: "01",
        title: "Describe your vision",
        description: "Type a simple prompt describing your dream website. Be as vague or specific as you want.",
        icon: <Sparkles className="w-6 h-6 text-purple-400" />
    },
    {
        num: "02",
        title: "AI generates the code",
        description: "Our proprietary AI engine instantly architects your site, writes semantic code, and applies premium styling.",
        icon: <Code2 className="w-6 h-6 text-cyan-400" />
    },
    {
        num: "03",
        title: "Publish to the world",
        description: "Review your pixel-perfect site. One click deploys it globally on our edge network.",
        icon: <Rocket className="w-6 h-6 text-emerald-400" />
    }
];

export default function HowItWorksSection() {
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
                
                <motion.div style={{ translateY: translate }} className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black mb-6">
                        From thought to deployed in seconds.
                    </h2>
                    <p className="text-lg text-zinc-600 font-light leading-relaxed">
                        No manual dragging, no writing CSS, no deployment headaches. Just pure creation at the speed of thought.
                    </p>
                </motion.div>

                <motion.div style={{ rotateX, scale }} className="grid grid-cols-1 md:grid-cols-3 gap-8 relative origin-top">
                    {/* Connecting Line (Desktop only) */}
                    <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-purple-500/0 via-cyan-500/20 to-emerald-500/0 z-0" />
                    
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                            <div className="w-24 h-24 rounded-full bg-white border border-zinc-200 shadow-xl flex items-center justify-center mb-8 relative group-hover:-translate-y-2 transition-transform duration-500">
                                {/* Subtle glow behind the circle */}
                                <div className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${
                                    idx === 0 ? 'bg-purple-500' : idx === 1 ? 'bg-cyan-500' : 'bg-emerald-500'
                                }`} />
                                
                                <span className="absolute -top-3 -right-3 text-[10px] font-bold text-black bg-zinc-100 border border-zinc-200 px-2 py-1 rounded-full">
                                    STEP {step.num}
                                </span>
                                {step.icon}
                            </div>
                            
                            <h3 className="text-xl font-bold text-black mb-4">{step.title}</h3>
                            <p className="text-zinc-500 leading-relaxed font-light max-w-[280px]">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
