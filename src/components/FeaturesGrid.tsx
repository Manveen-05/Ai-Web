import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Bot, Search, Zap, MonitorSmartphone, Link, Rocket, ArrowRight } from "lucide-react";

const features = [
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI Code Generation",
    description: "Describe what you want, and watch our AI instantly write clean, production-ready React code.",
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Automatic SEO",
    description: "Every page is automatically optimized for search engines with perfect lighthouse scores.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Edge Network",
    description: "Your site is cached on a global edge network, ensuring lightning-fast load times anywhere in the world.",
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6" />,
    title: "Perfectly Responsive",
    description: "Layouts automatically adapt to any screen size, looking stunning on mobile, tablet, and desktop.",
  },
  {
    icon: <Link className="w-6 h-6" />,
    title: "Custom Domains",
    description: "Connect your own domain name in seconds with automatic SSL certificates provisioned for you.",
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Instant Deployment",
    description: "Push changes live instantly with a single click. Zero configuration or DevOps required.",
  },
];

export default function FeaturesGrid() {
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
        <section ref={containerRef} className="w-full py-32 px-6 md:px-12 lg:px-24 bg-white flex justify-center overflow-hidden">
            <div className="max-w-6xl w-full flex flex-col items-center" style={{ perspective: "1200px" }}>
                {/* Header Section with Scroll Translation */}
                <motion.div style={{ translateY: translate }} className="text-center max-w-2xl mb-20 space-y-6">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter leading-tight text-black">
                        Everything you need to <span className="font-bold italic">scale</span>.
                    </h2>
                    <p className="text-lg md:text-xl text-zinc-500 font-light leading-relaxed">
                        Supercharge your workflow with built-in tools that make creating, deploying, and managing breathtaking websites completely effortless.
                    </p>
                </motion.div>

                {/* Features Grid with 3D Scroll Rotation */}
                <motion.div style={{ rotateX, scale }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-16 origin-top">
                    {features.map((feature, index) => (
                        <div 
                            key={index} 
                            className="group p-8 rounded-[2rem] bg-zinc-50 border border-zinc-100 hover:border-black/5 hover:bg-zinc-100/50 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 cursor-default"
                        >
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black shadow-sm mb-6 border border-zinc-100 group-hover:scale-110 group-hover:bg-black group-hover:text-white transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-medium tracking-tight mb-3 text-black">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-500 font-light leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </motion.div>

                {/* Call to Action */}
                <div className="flex flex-col items-center justify-center pt-8 border-t border-zinc-100 w-full">
                    <button className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/20">
                        <span className="relative text-[11px] font-bold tracking-[0.2em] uppercase z-10">Start Building Today</span>
                        <ArrowRight className="relative w-4 h-4 z-10 transition-transform group-hover:translate-x-1" />
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </button>
                </div>
            </div>
        </section>
    );
}
