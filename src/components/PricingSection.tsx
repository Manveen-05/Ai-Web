import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "$0",
        period: "forever",
        description: "Perfect for testing the waters and building personal projects.",
        features: [
            "3 AI Generations per month",
            "Basic semantic HTML/CSS",
            "RoboSite subdomain",
            "Community Support"
        ],
        buttonText: "Start Building Free",
        highlighted: false
    },
    {
        name: "Pro",
        price: "$29",
        period: "per month",
        description: "Everything you need to build production-ready professional sites.",
        features: [
            "Unlimited AI Generations",
            "Export to React/Next.js",
            "Custom Domain Support",
            "Priority Pipeline Access",
            "Figma Sync Plugin"
        ],
        buttonText: "Upgrade to Pro",
        highlighted: true
    },
    {
        name: "Agency",
        price: "$99",
        period: "per month",
        description: "Maximum power and white-labeling for teams and agencies.",
        features: [
            "Everything in Pro",
            "White-label exports",
            "Team Collaboration (up to 5)",
            "Dedicated Account Manager",
            "Custom Enterprise Integrations"
        ],
        buttonText: "Contact Sales",
        highlighted: false
    }
];

export default function PricingSection() {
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
        <section id="pricing" ref={containerRef} className="w-full py-24 lg:py-32 bg-[#020617] flex justify-center overflow-hidden">
            <div className="w-full max-w-[1400px] px-6 lg:px-12" style={{ perspective: "1200px" }}>
                
                <motion.div style={{ translateY: translate }} className="text-center max-w-2xl mx-auto mb-20 relative">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-cyan-500/20 rounded-full blur-[50px] pointer-events-none" />
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 relative z-10">
                        Simple, transparent pricing
                    </h2>
                    <p className="text-lg text-zinc-400 font-light leading-relaxed">
                        Start for free. Upgrade when you need more power and custom exports.
                    </p>
                </motion.div>

                <motion.div style={{ rotateX, scale }} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto origin-top">
                    {plans.map((plan, idx) => (
                        <div 
                            key={idx}
                            className={`relative rounded-3xl p-8 flex flex-col h-full ${
                                plan.highlighted 
                                ? "bg-[#0a0a0a] border-none shadow-2xl md:-translate-y-4" 
                                : "bg-transparent border border-white/10"
                            }`}
                        >
                            {/* Glowing animated border for highlighted plan */}
                            {plan.highlighted && (
                                <div className="absolute -inset-[1.5px] rounded-[1.5rem] bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent -z-10" />
                            )}
                            {plan.highlighted && (
                                <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-400 to-blue-500 text-black text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl rounded-tr-3xl">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-5xl font-bold text-white">{plan.price}</span>
                                <span className="text-zinc-500 font-medium">/{plan.period}</span>
                            </div>
                            <p className="text-zinc-400 text-sm leading-relaxed mb-8 h-10">
                                {plan.description}
                            </p>

                            <button 
                                className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 mb-8 ${
                                    plan.highlighted 
                                    ? "bg-white text-black hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.3)]" 
                                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                                }`}
                            >
                                {plan.buttonText}
                            </button>

                            <div className="space-y-4 flex-1">
                                {plan.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-start gap-3">
                                        <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-cyan-400" : "text-white/30"}`} />
                                        <span className={`text-sm ${plan.highlighted ? "text-zinc-200" : "text-zinc-400"}`}>
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
