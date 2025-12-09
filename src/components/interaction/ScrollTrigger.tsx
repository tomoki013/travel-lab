'use client';

import React, { useEffect } from 'react';
import { useInView } from 'framer-motion';
import { useMapStore, ViewState } from '@/lib/store/useMapStore';

interface ScrollTriggerProps {
  camera: ViewState;
  id?: string;
  children?: React.ReactNode;
  onEnter?: () => void;
}

export const ScrollTrigger: React.FC<ScrollTriggerProps> = ({ camera, id, children, onEnter }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (isInView) {
      console.log(`Trigger active: ${id}`);
       useMapStore.setState({ currentViewState: camera });
       if (onEnter) onEnter();
    }
  }, [isInView, camera, id, onEnter]);

  return (
    <div 
      ref={ref} 
      id={id}
      className={`transition-opacity duration-500 ${isInView ? 'opacity-100' : 'opacity-30'}`}
    >
      {children || <div className="h-4 w-4 bg-[var(--lab-cyan)] rounded-full animate-pulse" />}
    </div>
  );
};
