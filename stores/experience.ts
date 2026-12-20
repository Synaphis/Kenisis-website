import { create } from 'zustand';

export type QualityTier = 'high' | 'medium' | 'low';
export type ChapterId = 'hero' | 'void' | 'data' | 'loop' | 'learn' | 'deploy' | 'feedback' | 'vision' | 'final';

type ExperienceState = {
  scrollProgress: number;
  chapterProgress: number;
  currentChapter: ChapterId;
  selectedDataSource: number;
  selectedLoopNode: number;
  selectedModel: number;
  rolloutStage: number;
  quality: QualityTier;
  reducedMotion: boolean;
  setScrollState: (scrollProgress: number, chapterProgress: number, currentChapter: ChapterId) => void;
  setSelectedDataSource: (selectedDataSource: number) => void;
  setSelectedLoopNode: (selectedLoopNode: number) => void;
  setSelectedModel: (selectedModel: number) => void;
  setRolloutStage: (rolloutStage: number) => void;
  setQuality: (quality: QualityTier) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
};

export const useExperienceStore = create<ExperienceState>((set) => ({
  scrollProgress: 0,
  chapterProgress: 0,
  currentChapter: 'hero',
  selectedDataSource: 0,
  selectedLoopNode: 0,
  selectedModel: 0,
  rolloutStage: 0,
  quality: 'medium',
  reducedMotion: false,
  setScrollState: (scrollProgress, chapterProgress, currentChapter) => set({ scrollProgress, chapterProgress, currentChapter }),
  setSelectedDataSource: (selectedDataSource) => set({ selectedDataSource }),
  setSelectedLoopNode: (selectedLoopNode) => set({ selectedLoopNode }),
  setSelectedModel: (selectedModel) => set({ selectedModel }),
  setRolloutStage: (rolloutStage) => set({ rolloutStage }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));
