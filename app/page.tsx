'use client';

import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useExperienceStore } from '../stores/experience';
import { ChapterArtwork } from '../components/scene/TechnicalIllustrations';
import { BrandMark } from '../components/BrandMark';

const chapterNames = ['The physical world','The void','Human activity becomes data','The learning loop','The humanoid learns','Evaluate and deploy','The loop closes','The vision','Early access'];
const sources = [
  ['Teleoperation','A human drives the robot. The robot remembers every decision.','CONTROL / ACTION TRACE'],
  ['Egocentric video','The world through human eyes, mapped onto robot bodies.','VISION / CONTEXT / TASK'],
  ['Motion capture','The physics of a body, down to the joint.','POSE / VELOCITY / CONTACT'],
  ['Simulation','A million rehearsals before the first real attempt.','SYNTHETIC / PHYSICS / VARIATION'],
];
const loopNodes = [
  ['Collect','Capture reality at scale, from every source.','IN: VIDEO · MOTION · ROBOT LOGS','OUT: RAW EPISODES'],
  ['Curate','Sync, clean, label, and segment until raw footage becomes skills.','IN: RAW EPISODES','OUT: VERSIONED DATASETS'],
  ['Train','Vision-language-action models, diffusion policies, world models, and reinforcement learning.','IN: DATASETS · REWARDS','OUT: POLICIES · MODELS'],
  ['Evaluate','Prove it in simulation and in the real world before anything ships.','IN: POLICIES · TASKS','OUT: RELIABILITY SIGNALS'],
  ['Deploy','Roll out safely through shadow, canary, and fleet stages.','IN: VALIDATED POLICIES','OUT: FIELD EXPERIENCE'],
  ['Fleet data','Every success, failure, and human takeover flows back in.','IN: TELEMETRY · OVERRIDES','OUT: NEW EXPERIENCE'],
];
const models = ['VLA','Diffusion policy','World model','RL'];
const rolloutStages = ['Shadow','Canary','Fleet'];
const chapterIds = ['hero','void','data','loop','learn','deploy','feedback','vision','final'] as const;

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .5, ease: [.2, .7, .2, 1] }}>{children}</motion.div>;
}

export default function Home() {
  const reducedMotion = useReducedMotion();
  const [source, setSource] = useState(0);
  const [node, setNode] = useState(0);
  const [model, setModel] = useState(0);
  const [rollout, setRollout] = useState(0);
  const progress = useExperienceStore((s) => s.scrollProgress);
  const current = useExperienceStore((s) => s.currentChapter);
  const setSelectedDataSource = useExperienceStore((s) => s.setSelectedDataSource);
  const setSelectedLoopNode = useExperienceStore((s) => s.setSelectedLoopNode);
  const setSelectedModel = useExperienceStore((s) => s.setSelectedModel);
  const setRolloutStage = useExperienceStore((s) => s.setRolloutStage);
  const index = chapterIds.indexOf(current);
  const currentIndex = Math.max(index, 0);
  const selectSource = (value: number) => { setSource(value); setSelectedDataSource(value); };
  const selectNode = (value: number) => { setNode(value); setSelectedLoopNode(value); };
  const selectModel = (value: number) => { setModel(value); setSelectedModel(value); };
  const selectRollout = (value: number) => { setRollout(value); setRolloutStage(value); };

  return <main className="story-shell">
    <div className="story-progress" style={{ transform: `scaleX(${progress})` }}/>
    <header className="story-nav">
      <a className="brand" href="#chapter-1" aria-label="Kinesis, return to chapter one"><BrandMark className="brand-glyph"/>kinesis</a>
      <div className="chapter-indicator" aria-live="polite"><span>{String(currentIndex + 1).padStart(2, '0')}</span><span className="chapter-rule"/><span>09</span><small>{chapterNames[currentIndex].toUpperCase()}</small></div>
      <a className="access-pill" href="#chapter-9">EARLY ACCESS</a>
    </header>
    <nav className="chapter-rail" aria-label="Story chapters">{chapterNames.map((name, i) => <a key={name} className={i === currentIndex ? 'active' : ''} href={`#chapter-${i + 1}`} aria-label={`Chapter ${i + 1}: ${name}`} aria-current={i === currentIndex ? 'step' : undefined}><span>{String(i + 1).padStart(2, '0')}</span></a>)}</nav>

    <section id="chapter-1" data-chapter="hero" className="story-chapter hero-chapter">
      <div className="chapter-panel hero-panel">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}><i/> KINESIS / PHYSICAL AI</motion.div>
          <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .08, ease: [.2, .7, .2, 1] }}>Robots don’t learn<br/>from text.<br/><em>They learn from<br/>the world.</em></motion.h1>
          <motion.p className="hero-subhead" initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .22 }}>Kinesis is building the training infrastructure that turns real-world activity into humanoid intelligence.</motion.p>
          <div className="hero-status"><span className="status-light"/> ROBOT MOTION, MADE TEACHABLE</div>
          <a className="text-link" href="#chapter-2">See the story <ArrowDown size={14}/></a>
        </div>
        <ChapterArtwork chapter="hero"/>
        <div className="hero-annotation annotation-top"><span>FIG. 01</span> ARTICULATED ROBOT / DATA PATH</div>
        <div className="hero-annotation annotation-side">6 AXIS<br/>MOTION + FORCE</div>
        <div className="hero-footer"><span>HARDWARE + DATA + LEARNING</span><span>REAL-WORLD MOTION → ROBOT SKILL</span></div>
      </div>
    </section>

    <section id="chapter-2" data-chapter="void" className="story-chapter chapter-void">
      <div className="chapter-panel chapter-split">
        <div className="story-copy void-copy">
          <div className="chapter-kicker">02 / THE VOID</div>
          <p className="story-beat">Language had the internet.<br/>Images had the internet.<br/>Video had the internet.</p>
          <h2 className="story-beat void-punch">Robots have <em>nothing.</em></h2>
          <div className="void-facts"><p className="story-beat">No shared archive of a hand turning a key, folding a shirt, or catching a glass.</p><p className="story-beat">Robot logs are raw, unsynced, unlabeled, and often isolated.</p><p className="story-beat">A lab policy can fail when the light, object, or room changes.</p></div>
          <p className="story-beat void-close">That is the bottleneck.<br/><em>Not the hardware. The data.</em></p>
        </div>
        <ChapterArtwork chapter="void"/>
      </div>
    </section>

    <section id="chapter-3" data-chapter="data" className="story-chapter chapter-data">
      <div className="chapter-panel chapter-split">
        <Reveal className="story-copy data-copy">
          <div className="chapter-kicker">03 / HUMAN ACTIVITY BECOMES DATA</div>
          <h2>People do exactly what robots need to learn.</h2>
          <p>We capture it, structure it, and make it teachable.</p>
          <div className="source-selector" role="group" aria-label="Human and robot data sources">{sources.map(([title], i) => <button key={title} className={source === i ? 'active' : ''} aria-pressed={source === i} onClick={() => selectSource(i)}><span>0{i + 1}</span>{title}<ArrowRight size={14}/></button>)}</div>
          <AnimatePresence mode="wait"><motion.div key={source} className="source-detail" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .2 }}><span>{sources[source][2]}</span><p>{sources[source][1]}</p></motion.div></AnimatePresence>
          <p className="chapter-closer">Four sources.<br/><em>One format. Ready to train on.</em></p>
        </Reveal>
        <ChapterArtwork chapter="data"/>
      </div>
    </section>

    <section id="chapter-4" data-chapter="loop" className="story-chapter chapter-loop">
      <div className="chapter-panel chapter-split">
        <Reveal className="story-copy loop-copy">
          <div className="chapter-kicker">04 / THE LOOP</div>
          <h2>Intelligence for the physical world is not a model.<br/><em>It is a loop.</em></h2>
          <p>Experience becomes capability, then returns as better training data.</p>
          <div className="loop-nodes" role="group" aria-label="Learning loop steps">{loopNodes.map(([title], i) => <button key={title} className={node === i ? 'active' : ''} aria-pressed={node === i} onClick={() => selectNode(i)}><span>{String(i + 1).padStart(2, '0')}</span>{title}<ArrowRight size={14}/></button>)}</div>
          <AnimatePresence mode="wait"><motion.article key={node} className="loop-detail" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: .2 }}><h3>{loopNodes[node][0]}</h3><p>{loopNodes[node][1]}</p><div className="loop-io"><span>{loopNodes[node][2]}</span><ArrowRight size={13}/><span>{loopNodes[node][3]}</span></div></motion.article></AnimatePresence>
          <p className="chapter-closer">The loop is the product.</p>
        </Reveal>
        <ChapterArtwork chapter="loop"/>
      </div>
    </section>

    <section id="chapter-5" data-chapter="learn" className="story-chapter chapter-learn">
      <div className="chapter-panel chapter-split">
        <Reveal className="story-copy learn-copy">
          <div className="chapter-kicker">05 / THE HUMANOID LEARNS</div>
          <h2>Attempt 1: it drops the cup.<br/>Attempt 100: it hesitates.<br/>Attempt 10,000: it simply does it.</h2>
          <p>Policies learn from repeated contact with the real world.</p>
          <div className="model-selector" role="group" aria-label="Illustrative learning model">{models.map((item, i) => <button key={item} className={model === i ? 'active' : ''} aria-pressed={model === i} onClick={() => selectModel(i)}>{item}</button>)}</div>
          <span className="illustrative-note">ILLUSTRATIVE TRAINING CURVE</span>
          <p className="chapter-closer">Invisible. Inevitable.</p>
        </Reveal>
        <ChapterArtwork chapter="learn"/>
      </div>
    </section>

    <section id="chapter-6" data-chapter="deploy" className="story-chapter chapter-deploy">
      <div className="chapter-panel chapter-split">
        <Reveal className="story-copy deploy-copy">
          <div className="chapter-kicker">06 / EVALUATE AND DEPLOY</div>
          <h2>A robot that works once is a demo.<br/>A fleet that works every day is a business.</h2>
          <div className="deploy-beats"><p>Regression suites catch failures before customers do.</p><p>Staged rollouts include a kill switch.</p><p>Safety layers never depend on a learned policy.</p></div>
          <div className="rollout-selector" role="group" aria-label="Deployment rollout stage">{rolloutStages.map((item, i) => <button key={item} className={rollout === i ? 'active' : ''} aria-pressed={rollout === i} onClick={() => selectRollout(i)}>{item}</button>)}</div>
          <span className="illustrative-note">CONCEPT / STAGED DEPLOYMENT</span>
          <p className="chapter-closer">Trust is architecture.</p>
        </Reveal>
        <ChapterArtwork chapter="deploy"/>
      </div>
    </section>

    <section id="chapter-7" data-chapter="feedback" className="story-chapter chapter-feedback">
      <div className="chapter-panel chapter-center">
        <Reveal className="story-copy feedback-copy">
          <div className="chapter-kicker">07 / THE LOOP CLOSES</div>
          <h2>Every deployment makes the next robot better.</h2>
          <p>Successes, failures, and human takeovers flow back into training.</p>
          <p className="chapter-closer">Compounding intelligence,<br/><em>running all day.</em></p>
        </Reveal>
        <ChapterArtwork chapter="feedback"/>
      </div>
    </section>

    <section id="chapter-8" data-chapter="vision" className="story-chapter chapter-vision">
      <div className="chapter-panel chapter-split">
        <Reveal className="story-copy vision-copy">
          <div className="chapter-kicker">08 / THE VISION</div>
          <h2>Robots can do the work people shouldn’t have to.</h2>
          <p>The dangerous, repetitive, physically exhausting work.</p>
          <p>The path runs through data and training infrastructure, not another demo video.</p>
          <p className="chapter-closer">We’re building that path.</p>
        </Reveal>
        <ChapterArtwork chapter="vision"/>
      </div>
    </section>

    <section id="chapter-9" data-chapter="final" className="story-chapter chapter-final">
      <div className="chapter-panel chapter-center">
        <Reveal className="story-copy final-copy">
          <div className="chapter-kicker">09 / KINESIS</div>
          <h2>Be first to train<br/>on the real world.</h2>
          <p>Kinesis is building the training infrastructure for humanoid robots.</p>
          <div className="final-state"><span className="status-light"/> EARLY ACCESS IS IN DEVELOPMENT</div>
          <a className="final-link" href="#chapter-1">Return to the beginning <ArrowRight size={15}/></a>
        </Reveal>
        <ChapterArtwork chapter="final"/>
      </div>
    </section>
  </main>;
}
