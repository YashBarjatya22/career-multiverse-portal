import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  GitBranch, Target, BookOpen, Trophy, 
  TrendingUp, Calendar, Code, Brain,
  Briefcase, Users, Star, ChevronRight
} from "lucide-react";

const skillCategories = [
  {
    name: "Technical Skills",
    icon: Code,
    progress: 72,
    color: "primary" as const,
    skills: ["React/TypeScript", "Node.js", "SQL", "Git"],
  },
  {
    name: "Soft Skills",
    icon: Brain,
    progress: 85,
    color: "secondary" as const,
    skills: ["Communication", "Leadership", "Problem Solving"],
  },
  {
    name: "Domain Knowledge",
    icon: Briefcase,
    progress: 45,
    color: "accent" as const,
    skills: ["System Design", "Cloud Architecture"],
  },
];

const activeTimelines = [
  { name: "Software Developer", progress: 68, color: "secondary" },
  { name: "Data Analyst", progress: 32, color: "success" },
  { name: "Product Manager", progress: 15, color: "warning" },
];

const upcomingMilestones = [
  { title: "Complete React Advanced Course", date: "Feb 15", type: "learning" },
  { title: "Mock System Design Interview", date: "Feb 20", type: "practice" },
  { title: "AWS Certification Exam", date: "Mar 1", type: "certification" },
];

export const Dashboard = () => {
  return (
    <section className="py-20 px-6" id="dashboard">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Hawkins </span>
            <span className="text-glow bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Lab
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your command center for monitoring all career dimensions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Overall Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6 h-full" glow glowColor="primary">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold">Overall Readiness</h3>
              </div>

              <div className="flex justify-center mb-6">
                <ProgressRing progress={64} size={160} strokeWidth={12} color="primary" label="Career Ready" />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Skills Mastered</span>
                  <span className="text-foreground font-medium">24/38</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Timelines</span>
                  <span className="text-foreground font-medium">3</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Learning Streak</span>
                  <span className="text-success font-medium">14 days 🔥</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Active Timelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6 h-full" glow glowColor="secondary">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <GitBranch className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="font-display text-xl font-bold">Active Realities</h3>
                </div>
                <NeonButton variant="ghost" size="sm">
                  + Fork
                </NeonButton>
              </div>

              <div className="space-y-4">
                {activeTimelines.map((timeline, index) => (
                  <motion.div
                    key={timeline.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="p-4 rounded-lg bg-muted/30 border border-red-900/20 hover:border-red-800/30 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{timeline.name}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: timeline.color === "secondary" 
                            ? "hsl(var(--secondary))" 
                            : timeline.color === "success" 
                            ? "hsl(var(--success))" 
                            : "hsl(var(--warning))",
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${timeline.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      {timeline.progress}% complete
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Upcoming Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6 h-full" glow glowColor="accent">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-accent/20">
                  <Calendar className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold">Next Milestones</h3>
              </div>

              <div className="space-y-4">
                {upcomingMilestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/20 border border-red-900/15"
                  >
                    <div className="p-2 rounded-lg bg-primary/10 mt-0.5">
                      {milestone.type === "learning" && <BookOpen className="w-4 h-4 text-primary" />}
                      {milestone.type === "practice" && <Users className="w-4 h-4 text-secondary" />}
                      {milestone.type === "certification" && <Trophy className="w-4 h-4 text-warning" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{milestone.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{milestone.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <NeonButton variant="outline" size="sm" className="w-full mt-4">
                View Full Calendar
              </NeonButton>
            </GlassCard>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/20">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <h3 className="font-display text-xl font-bold">Skill Inventory</h3>
              </div>
              <NeonButton variant="ghost" size="sm">
                Manage Skills
              </NeonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-4 rounded-xl bg-muted/20 border border-red-900/15"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <category.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium text-foreground">{category.name}</span>
                    </div>
                    <ProgressRing 
                      progress={category.progress} 
                      size={48} 
                      strokeWidth={4} 
                      color={category.color}
                      showPercentage={false}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 text-xs rounded-full bg-background/50 text-muted-foreground border border-red-900/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
