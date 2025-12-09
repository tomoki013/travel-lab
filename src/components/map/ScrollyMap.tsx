'use client';

import React from 'react';
import { ViewState, useMapStore } from '@/lib/store/useMapStore';
import { motion, useInView } from 'framer-motion';

interface StoryStep {
  id: string;
  camera: ViewState;
  content: React.ReactNode;
}

interface ScrollyMapProps {
  steps: StoryStep[];
}

export const ScrollyMap: React.FC<ScrollyMapProps> = ({ steps }) => {
  return (
    <div className="relative w-full">
      {/* Scrollable Content (Overlay) */}
      <div className="relative z-10 w-full max-w-md ml-8 py-[50vh]">
        {steps.map((step) => (
          <StoryStepItem key={step.id} step={step} />
        ))}
      </div>
    </div>
  );
};

const StoryStepItem: React.FC<{ step: StoryStep }> = ({ step }) => {
  const ref = React.useRef(null);
  // Trigger when 50% of the element is in view
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });
  
  React.useEffect(() => {
    if (isInView) {
      console.log(`Step ${step.id} active. Moving camera...`);
       useMapStore.setState({ currentViewState: step.camera }); 
    }
  }, [isInView, step.id, step.camera]);

  return (
    <motion.div
      ref={ref}
      className={`
        mb-[80vh] p-6 
        border border-[var(--lab-grid)] 
        bg-[var(--lab-panel)] 
        backdrop-blur-sm
        transition-opacity duration-500
        ${isInView ? 'opacity-100 border-[var(--lab-cyan)]' : 'opacity-40'}
      `}
    >
      <div className="font-lab-mono text-xs text-[var(--lab-cyan)] mb-2">
        STEP: {step.id}
      </div>
      <div className="text-[var(--lab-text-main)]">
        {step.content}
      </div>
    </motion.div>
  );
};
