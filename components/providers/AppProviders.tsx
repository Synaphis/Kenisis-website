'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { SceneShell } from '../scene/SceneShell';

export function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | undefined;
    let tick: ((time: number) => void) | undefined;

    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      tick = undefined;
      lenis = undefined;
    };
    const syncMotionPreference = () => {
      stop();
      if (reducedMotion.matches) return;
      lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -82 },
        lerp: 0.14,
        wheelMultiplier: 0.92,
      });
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
    };

    syncMotionPreference();
    reducedMotion.addEventListener('change', syncMotionPreference);
    return () => { reducedMotion.removeEventListener('change', syncMotionPreference); stop(); };
  }, []);
  return <><SceneShell />{children}</>;
}
