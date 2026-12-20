'use client';

import { useEffect, useState } from 'react';
import { useExperienceStore, type ChapterId } from '../../stores/experience';

export function SceneShell() {
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);
  const setScrollState = useExperienceStore((s) => s.setScrollState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener('change', updateMotion);
    const timer = window.setTimeout(() => setReady(true), 420);
    return () => { media.removeEventListener('change', updateMotion); window.clearTimeout(timer); };
  }, [setReducedMotion]);

  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    let frame = 0;
    const pageProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      return scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focusY = window.innerHeight * .45;
        let selected = chapters[0];
        let selectedRect = selected?.getBoundingClientRect();
        let closestDistance = Number.POSITIVE_INFINITY;

        for (const chapter of chapters) {
          const rect = chapter.getBoundingClientRect();
          const distance = focusY < rect.top ? rect.top - focusY : focusY > rect.bottom ? focusY - rect.bottom : 0;
          if (distance < closestDistance) {
            selected = chapter;
            selectedRect = rect;
            closestDistance = distance;
          }
          if (distance === 0) break;
        }

        if (!selected || !selectedRect) return;
        const chapterProgress = Math.min(1, Math.max(0, (focusY - selectedRect.top) / Math.max(1, selectedRect.height)));
        setScrollState(pageProgress(), chapterProgress, selected.dataset.chapter as ChapterId);
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [setScrollState]);

  return <>
    {!ready && <div className="loader" role="status"><span className="loader-mark"/><p>Preparing the technical drawing.</p><span className="loader-progress">01 / 09</span></div>}
  </>;
}
