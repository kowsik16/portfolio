import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import {
  Terminal,
  Database,
  Activity,
  Code,
  X,
  Image as ImageIcon,
  Video,
  FileText,
} from "lucide-react";

const weeksData = [
  {
    id: 0,
    title: "Introduction & Problem Exploration",
    status: "COMPLETE",
    desc: "Initial brainstorming and problem domain identification.",
    content: "(Content will be added)",
  },

  {
    id: 1,
    title: "Prototyping",
    status: "IN PROGRESS",
    desc: "Building the first functional proof-of-concept.",
    content: "(Content will be added)",
  },
  {
    id: 2,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 3,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 4,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 5,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 6,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 7,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 8,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 9,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 10,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 11,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 12,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 13,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 14,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 15,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 16,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 17,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 18,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 19,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
  {
    id: 20,
    title: "[Content to be added]",
    status: "UPCOMING",
    desc: "—",
    content: "—",
  },
];

export default function ProtoSem() {
  const [selectedWeek, setSelectedWeek] = useState<any>(null);

  return (
    <Layout>
      {/* Background override for this page */}
      <div className="fixed inset-0 z-[-1] bg-[#07070a] bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="container mx-auto px-6 md:px-12 pb-24">
        {/* Header Section */}
        <div className="mb-12 border-b border-white/10 pb-12">
          <div className="flex items-center gap-3 text-accent font-mono text-sm mb-6">
            <Terminal size={16} />
            <span>DEV_LOG // 1.18</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-mono font-bold tracking-tighter text-white mb-6 uppercase">
            PROTOSEM
          </h1>
          <h2 className="text-xl md:text-2xl text-white/80 font-display mb-4">
            My Product Development Journey
          </h2>
          <p className="text-muted-foreground max-w-3xl leading-relaxed">
            This section documents the weekly journey — experiments, learnings,
            iterations, failures, milestones, and progress through ProtoSem. A
            transparent, honest record of building something from scratch.
          </p>
        </div>

        {/* Dashboard Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="bg-black/50 border border-white/10 p-5 backdrop-blur-sm">
            <div className="text-white/50 text-xs font-mono mb-2 flex items-center justify-between">
              CURRENT WEEK <Activity size={14} className="text-accent" />
            </div>
            <div className="text-lg text-white font-mono">
              [ Week tracking — to be updated ]
            </div>
          </div>

          <div className="bg-black/50 border border-white/10 p-5 backdrop-blur-sm">
            <div className="text-white/50 text-xs font-mono mb-2 flex items-center justify-between">
              OVERALL PROGRESS <Database size={14} />
            </div>
            <div className="text-lg text-white font-mono flex items-center">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>{" "}
              IN PROGRESS
            </div>
          </div>

          <div className="bg-black/50 border border-white/10 p-5 backdrop-blur-sm">
            <div className="text-white/50 text-xs font-mono mb-2 flex items-center justify-between">
              MILESTONES <Code size={14} />
            </div>
            <div className="text-lg text-white/50 font-mono italic">[ ]</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-16">
          <div className="flex justify-between font-mono text-xs mb-2">
            <span className="text-white/70">Semester Progress</span>
            <span className="text-accent">~10%</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "10%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-accent"
            />
          </div>
        </div>

        {/* Weekly Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeksData.map((week, i) => (
            <motion.div
              key={week.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() =>
                week.status !== "UPCOMING" && setSelectedWeek(week)
              }
              className={`border p-6 relative group transition-all duration-300 ${
                week.status === "UPCOMING"
                  ? "border-white/5 bg-transparent opacity-50 cursor-not-allowed"
                  : "border-white/10 bg-white/[0.02] cursor-none hover:border-accent/50 hover:bg-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 text-4xl font-display font-bold text-white/[0.05] pointer-events-none transition-transform group-hover:scale-110 group-hover:text-white/[0.1]">
                {week.id.toString().padStart(2, "0")}
              </div>

              <div className="mb-4">
                <span
                  className={`text-[10px] font-mono px-2 py-1 ${
                    week.status === "COMPLETE"
                      ? "bg-green-500/10 text-green-500 border border-green-500/20"
                      : week.status === "IN PROGRESS"
                        ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                        : "bg-white/5 text-white/40 border border-white/10"
                  }`}
                >
                  {week.status}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 pr-8">
                {week.title}
              </h3>
              <p className="text-sm text-muted-foreground font-mono">
                {week.desc}
              </p>

              {week.status !== "UPCOMING" && (
                <div className="mt-6 flex items-center text-xs font-mono text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  OPEN LOG <span className="ml-2">→</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center text-xs font-mono text-white/30">
          This log is updated weekly. All content is editable — reach out or
          check GitHub for latest updates.
        </div>
      </div>

      {/* Week Detail Modal */}
      <AnimatePresence>
        {selectedWeek && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
          >
            <div
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
              onClick={() => setSelectedWeek(null)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a0a0f] border border-white/20 flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/50">
                <div className="font-mono text-sm text-accent flex items-center">
                  <Terminal size={14} className="mr-2" />
                  LOG_ENTRY_W{selectedWeek.id.toString().padStart(2, "0")}
                </div>
                <button
                  onClick={() => setSelectedWeek(null)}
                  className="p-1 hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10">
                <div className="mb-10">
                  <div className="text-6xl font-display font-bold text-white/10 mb-2">
                    WEEK {selectedWeek.id.toString().padStart(2, "0")}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                    {selectedWeek.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {[
                    { title: "OBJECTIVE", content: selectedWeek.content },
                    { title: "ACTIVITIES", content: selectedWeek.content },
                    { title: "WHAT I LEARNED", content: selectedWeek.content },
                    {
                      title: "PROBLEMS ENCOUNTERED",
                      content: selectedWeek.content,
                    },
                    { title: "SOLUTIONS", content: selectedWeek.content },
                    {
                      title: "NEXT WEEK'S PLAN",
                      content: selectedWeek.content,
                    },
                  ].map((section) => (
                    <div key={section.title} className="space-y-3">
                      <h4 className="font-mono text-accent text-sm border-b border-white/10 pb-2">
                        {section.title}
                      </h4>
                      <p className="text-muted-foreground font-mono text-sm">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Media Section */}
                <div className="mt-16 border-t border-white/10 pt-10">
                  <h4 className="font-mono text-white text-sm mb-6 flex items-center">
                    <span className="w-2 h-2 bg-white/50 mr-2"></span> ATTACHED
                    MEDIA
                  </h4>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="aspect-video bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white/30 hover:bg-white/10 transition-colors cursor-pointer">
                      <ImageIcon size={24} className="mb-2" />
                      <span className="font-mono text-[10px]">
                        image_placeholder.jpg
                      </span>
                    </div>
                    <div className="aspect-video bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white/30 hover:bg-white/10 transition-colors cursor-pointer">
                      <Video size={24} className="mb-2" />
                      <span className="font-mono text-[10px]">
                        test_run.mp4
                      </span>
                    </div>
                    <div className="aspect-video bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white/30 hover:bg-white/10 transition-colors cursor-pointer">
                      <FileText size={24} className="mb-2" />
                      <span className="font-mono text-[10px]">
                        schematic.pdf
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
