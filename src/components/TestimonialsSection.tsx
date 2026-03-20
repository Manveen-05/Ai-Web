import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    {
        name: "Sarah Jenkins",
        role: "Founder @ StudioX",
        content: "We've completely replaced our prototyping phase. What used to take two weeks of Figma back-and-forth now happens in a live browser session in 10 minutes. The code quality is insane.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
        name: "Marcus Chen",
        role: "Lead Engineer",
        content: "I was highly skeptical of AI-generated code. Most builders spit out completely unmaintainable spaghetti. This actually writes clean, semantic React and Tailwind that I don't feel bad about shipping.",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop"
    },
    {
        name: "Elena Rodriguez",
        role: "Freelance Designer",
        content: "I'm a designer, not a developer. This tool bridged the gap instantly. I can just describe my vision or upload a sketch, and it builds a perfectly responsive website. Absolutely game-changing.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
    }
];

export default function TestimonialsSection() {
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
        <section ref={containerRef} className="w-full py-24 lg:py-32 bg-[#020617] flex justify-center overflow-hidden relative">
            
            {/* Background ambient glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-[1400px] px-6 lg:px-12 relative z-10" style={{ perspective: "1200px" }}>
                
                <motion.div style={{ translateY: translate }} className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Loved by thousands of creators
                    </h2>
                    <div className="flex items-center justify-center gap-2 mb-6 text-[#FFB800]">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(255,184,0,0.5)]" />
                        ))}
                    </div>
                    <p className="text-lg text-zinc-400 font-light leading-relaxed">
                        Join over 10,000 agencies, developers, and founders who are building the future of the web.
                    </p>
                </motion.div>

                <motion.div style={{ rotateX, scale }} className="grid grid-cols-1 md:grid-cols-3 gap-6 origin-top">
                    {reviews.map((review, idx) => (
                        <div 
                            key={idx} 
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors group relative overflow-hidden flex flex-col justify-between"
                        >
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-purple-500/10 transition-colors duration-500" />
                            
                            <p className="text-zinc-300 text-lg font-light leading-relaxed mb-8 relative z-10">
                                "{review.content}"
                            </p>
                            
                            <div className="flex items-center gap-4 mt-auto">
                                <img 
                                    src={review.avatar} 
                                    alt={review.name}
                                    className="w-12 h-12 rounded-full border border-white/10 object-cover"
                                />
                                <div>
                                    <h4 className="text-white font-medium">{review.name}</h4>
                                    <p className="text-zinc-500 text-sm">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
