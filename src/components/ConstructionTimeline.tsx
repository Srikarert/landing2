import React, { useState } from 'react';
import { CheckCircle2, Circle, HardHat, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimelineStage {
  id: number;
  label: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  description: string;
  image: string;
  tasks: string[];
}

export const ConstructionTimeline: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(3); // Set 'Interior' as active by default

  const stages: TimelineStage[] = [
    {
      id: 1,
      label: 'Foundation',
      progress: 100,
      status: 'Completed',
      description: 'Excavation, steel reinforcement grid binding, and high-strength concrete footing casting are completed across all blocks. Solid core testing verified.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80',
      tasks: [
        'Excavation & soil compaction',
        'Anti-termite chemical barrier injection',
        'Footing steel mesh reinforcement',
        'Grade-A concrete casting & curing'
      ]
    },
    {
      id: 2,
      label: 'Structure',
      progress: 100,
      status: 'Completed',
      description: 'The RCC (Reinforced Cement Concrete) framed structure, column grids, floor slabs, and partition brickwork masonry are fully completed.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      tasks: [
        'RCC frame columns & beams',
        'Floor slabs shuttering & casting',
        'Outer/inner brickwork masonry',
        'Concrete strength certification'
      ]
    },
    {
      id: 3,
      label: 'Interior',
      progress: 85,
      status: 'In Progress',
      description: 'Internal wall cement plastering, plumbing conduit pipelines, electrical wiring lines, and fire-fighting piping are in their final stages of fitting.',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
      tasks: [
        'Internal wall plastering (95% done)',
        'Concealed electrical conduits (90% done)',
        'Plumbing pipe channels (85% done)',
        'Toilet waterproofing coating (80% done)'
      ]
    },
    {
      id: 4,
      label: 'Finishing',
      progress: 40,
      status: 'In Progress',
      description: 'Sourcing vitrified tiles, wall putty coating, bathroom sanitaryware fitting, UPVC window frames installation, and base primer painting works.',
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
      tasks: [
        'Flooring vitrified tile laying (50% done)',
        'Double-coat wall putty work (60% done)',
        'UPVC window sliding tracks installation',
        'Premium main door frames fabrication'
      ]
    },
    {
      id: 5,
      label: 'Possession',
      progress: 0,
      status: 'Upcoming',
      description: 'Scheduled final checks, Occupancy Certificate (OC) filings with local authorities, electric sub-station connections, and keys handovers.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
      tasks: [
        'TUDA Occupancy Certificate application',
        'Substation power transformer grid link',
        'Individual flat water/power metering',
        'Deep cleaning & final handovers'
      ]
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-inter text-xs font-bold text-brand-gold-600 uppercase tracking-widest">
            On Site Updates
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-brand-emerald-950 mt-2">
            Construction Progress
          </h2>
          <p className="font-inter text-sm sm:text-base text-brand-charcoal-600 mt-4 leading-relaxed">
            We maintain transparency throughout the development cycle. Track the construction timeline and milestones of our projects in real time.
          </p>
          <div className="h-1 w-20 bg-brand-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Interactive Timeline Bar */}
        <div className="relative w-full max-w-5xl mx-auto py-8">
          {/* Horizontal Line for Desktop */}
          <div className="absolute top-[52px] left-0 w-full h-1 bg-brand-emerald-50 hidden md:block z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
            {stages.map((stage) => {
              const isCompleted = stage.status === 'Completed';
              const isInProgress = stage.status === 'In Progress';
              const isActive = activeStage === stage.id;

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage.id)}
                  className="flex md:flex-col items-center md:text-center text-left gap-4 md:gap-3 group focus:outline-none w-full"
                >
                  {/* Stage Circle Indicator */}
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-emerald-950 border-brand-gold-500 shadow-premium'
                        : isCompleted
                        ? 'bg-brand-emerald-50 border-brand-emerald-750 text-brand-emerald-950'
                        : 'bg-white border-brand-emerald-100 text-brand-charcoal-400 group-hover:border-brand-emerald-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={20} className="text-brand-emerald-950" />
                    ) : isInProgress ? (
                      <HardHat
                        size={20}
                        className={isActive ? 'text-brand-gold-500 animate-bounce' : 'text-brand-emerald-950'}
                      />
                    ) : (
                      <Circle size={16} />
                    )}
                  </div>

                  {/* Stage Label Block */}
                  <div>
                    <span
                      className={`block font-poppins text-sm font-bold tracking-wide transition-colors ${
                        isActive
                          ? 'text-brand-emerald-950 text-base md:text-sm'
                          : 'text-brand-charcoal-500 group-hover:text-brand-emerald-950'
                      }`}
                    >
                      {stage.label}
                    </span>
                    <span
                      className={`block font-inter text-[10px] uppercase tracking-wider mt-0.5 font-bold ${
                        isCompleted
                          ? 'text-brand-emerald-950'
                          : isInProgress
                          ? 'text-brand-gold-600'
                          : 'text-brand-charcoal-400'
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail Card */}
        <div className="max-w-5xl mx-auto mt-12 bg-brand-cream-50 border border-brand-emerald-50 rounded-2xl p-6 sm:p-8 shadow-premium overflow-hidden">
          <AnimatePresence mode="wait">
            {stages.map((stage) => {
              if (stage.id !== activeStage) return null;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Details Copy */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-4">
                      <span className="font-poppins text-2xl font-extrabold text-brand-emerald-950">
                        {stage.label} Stage
                      </span>
                      <span className="px-3 py-1 bg-brand-emerald-950/5 border border-brand-emerald-950/20 text-brand-emerald-950 rounded-full font-inter text-xs font-semibold">
                        Progress: {stage.progress}%
                      </span>
                    </div>

                    <p className="font-inter text-sm sm:text-base text-brand-charcoal-700 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="pt-2">
                      <span className="block font-poppins text-xs font-extrabold text-brand-emerald-950 uppercase tracking-widest mb-3">
                        Sub-milestones Checklist
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {stage.tasks.map((task, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 font-inter text-sm text-brand-charcoal-700">
                            {stage.progress >= (idx + 1) * 25 ? (
                              <ShieldCheck size={18} className="text-brand-emerald-700 shrink-0 mt-0.5" />
                            ) : (
                              <Circle size={16} className="text-brand-charcoal-400 shrink-0 mt-0.5" />
                            )}
                            <span>{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Stage Image */}
                  <div className="lg:col-span-5 relative">
                    <div className="absolute -inset-3 border border-brand-gold-500/20 rounded-xl pointer-events-none" />
                    <div className="relative rounded-xl overflow-hidden h-[250px] shadow-lg border-2 border-white">
                      <img
                        src={stage.image}
                        alt={`${stage.label} progress image`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
