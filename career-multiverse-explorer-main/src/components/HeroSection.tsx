import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import { MultiversePortal } from "@/components/MultiversePortal";
import { GitBranch, Zap, Skull, Eye } from "lucide-react";

interface HeroSectionProps {
  onExplore: () => void;
}

export const HeroSection = ({ onExplore }: HeroSectionProps) => {
  const features = [
    { icon: GitBranch, text: "Fork Career Paths" },
    { icon: Zap, text: "Explore What-Ifs" },
    { icon: Skull, text: "Survive the Unknown" },
    { icon: Eye, text: "See All Realities" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Portal Background - The Gate */}
      <MultiversePortal />

      {/* Vine-like grid overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm mb-8"
        >
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary tracking-wider uppercase font-display">The Gate Is Open</span>
        </motion.div>

        {/* Main title - Stranger Things style */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-[0.12em]"
        >
          <span className="text-foreground">Career</span>
          <br />
          <motion.span 
            className="text-glow text-primary"
            animate={{ 
              opacity: [1, 0.6, 1, 0.8, 1],
              textShadow: [
                "0 0 10px hsl(0 85% 45% / 0.9), 0 0 30px hsl(0 85% 45% / 0.5), 0 0 60px hsl(0 85% 45% / 0.3)",
                "0 0 5px hsl(0 85% 45% / 0.4), 0 0 15px hsl(0 85% 45% / 0.2)",
                "0 0 10px hsl(0 85% 45% / 0.9), 0 0 30px hsl(0 85% 45% / 0.5), 0 0 60px hsl(0 85% 45% / 0.3)",
              ]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            Upside Down
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-retro"
        >
          Every career decision opens a gate to another reality. Explore the unknown paths 
          without fear — friends don't let friends choose blindly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <NeonButton variant="primary" size="lg" onClick={onExplore}>
            Enter The Upside Down
          </NeonButton>
          <NeonButton 
            variant="ghost" 
            size="lg"
            onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
          >
            Watch Demo
          </NeonButton>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.text}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-red-900/30 backdrop-blur-sm"
            >
              <feature.icon className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
