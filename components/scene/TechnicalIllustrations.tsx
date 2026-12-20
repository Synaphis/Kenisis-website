'use client';

import { useExperienceStore, type ChapterId } from '../../stores/experience';

const ink = '#272620';
const muted = '#807b70';
const paper = '#f0ede5';
const accent = '#bd542e';

function Sheet({ children, label, className = '' }: { children: React.ReactNode; label: string; className?: string }) {
  return <svg className={`technical-drawing ${className}`} viewBox="0 0 1000 720" role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id={`micro-grid-${className}`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke={ink} strokeOpacity=".08" strokeWidth=".7"/></pattern>
      <marker id={`arrow-ink-${className}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke={muted} strokeWidth="1"/></marker>
    </defs>
    {children}
  </svg>;
}

function Callout({ x, y, line, title, detail, side = 'left' }: { x: number; y: number; line: string; title: string; detail: string; side?: 'left' | 'right' }) {
  const anchor = side === 'left' ? 'end' : 'start';
  const textX = side === 'left' ? 300 : 930;
  return <g className="drawing-callout">
    <circle cx={x} cy={y} r="3.3" fill={paper} stroke={accent} strokeWidth="1.6"/>
    <path d={line} fill="none" stroke={muted} strokeWidth="1"/>
    <text x={textX} y={y - 9} textAnchor={anchor} className="drawing-label">{title}</text>
    <text x={textX} y={y + 8} textAnchor={anchor} className="drawing-detail">{detail}</text>
  </g>;
}

export function HeroHardwareDrawing() {
  const progress = useExperienceStore((s) => s.currentChapter === 'hero' ? s.chapterProgress : 1);
  const settle = Math.max(0, Math.min(1, (progress - .08) / .8));
  const offset = (amount: number) => (1 - settle) * amount;
  return <Sheet label="Exploded technical drawing of an articulated robot arm, its sensor points, and data traces" className="hero-hardware">
    <path className="drawing-datum" d="M60 640H940M100 88V620"/>
    <g className="dimension-line"><path d="M350 560V635M350 623H760M760 560V635"/><text x="555" y="652">6 AXIS ARTICULATION</text></g>
    <g className="robot-base">
      <path d="M620 578h170v26H620zM640 604h132v12H640z" fill={paper} stroke={ink} strokeWidth="2"/>
      <ellipse cx="705" cy="578" rx="85" ry="18" fill={paper} stroke={ink} strokeWidth="2"/>
      <ellipse cx="705" cy="576" rx="54" ry="10" fill="none" stroke={muted} strokeWidth="1.3"/>
      <path d="M656 555v-45q0-24 24-34l28-12 28 12q24 10 24 34v45z" fill={paper} stroke={ink} strokeWidth="2.2"/>
      <path d="M674 538v-42l33-16 34 16v42M688 548v-43h40v43" fill="none" stroke={muted} strokeWidth="1.2"/>
      <path d="M668 526h14m42-1h18m-62 13h14m40 0h14" stroke={accent} strokeWidth="3"/>
      <circle cx="706" cy="472" r="32" fill={paper} stroke={ink} strokeWidth="2.2"/><circle cx="706" cy="472" r="22" fill="none" stroke={muted}/><circle cx="706" cy="472" r="5" fill={accent}/>
    </g>
    <g transform={`translate(${-offset(70)} ${offset(34)})`} className="robot-link">
      <path d="M684 449L595 322l-43 28 91 131z" fill={paper} stroke={ink} strokeWidth="2.4"/>
      <path d="M672 431l-76-104m-18 22 75 104m-47-116-13 8m65 85-13 8" fill="none" stroke={muted} strokeWidth="1.3"/>
      <path d="M610 355l36 52" stroke={accent} strokeWidth="3" strokeDasharray="7 7"/>
    </g>
    <g transform={`translate(${offset(20)} ${-offset(58)})`} className="robot-joint">
      <path d="M554 350q-32-18-31-52t32-42q31-8 54 17l15 24-16 39q-27 29-54 14z" fill={paper} stroke={ink} strokeWidth="2.4"/>
      <circle cx="565" cy="306" r="32" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="565" cy="306" r="23" fill="none" stroke={muted}/><circle cx="565" cy="306" r="8" fill="none" stroke={accent} strokeWidth="2"/>
      <path d="M538 273l-10-10m58 5 11-10m-66 97-10 9m72-8 10 10" stroke={muted}/>
      <circle cx="565" cy="274" r="2.5" fill={accent}/><circle cx="596" cy="306" r="2.5" fill={accent}/><circle cx="565" cy="338" r="2.5" fill={accent}/>
    </g>
    <g transform={`translate(${offset(78)} ${offset(42)})`} className="robot-forearm">
      <path d="M530 283L390 181l-35 40 151 103z" fill={paper} stroke={ink} strokeWidth="2.5"/>
      <path d="M510 275l-127-86m115 106-133-88m63-4-14 20m62 29-14 20" fill="none" stroke={muted} strokeWidth="1.3"/>
      <path d="M474 243l-42-28" stroke={accent} strokeWidth="3" strokeDasharray="7 7"/>
      <path d="M394 197l-17 23m35-44-16 22" stroke={ink} strokeWidth="1.2"/>
    </g>
    <g transform={`translate(${offset(95)} ${offset(70)})`} className="robot-wrist">
      <path d="M340 216q-20-20-11-45l14-24q17-21 41-6l20 16 3 39-27 26q-22 12-40-6z" fill={paper} stroke={ink} strokeWidth="2.3"/>
      <circle cx="358" cy="181" r="27" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="358" cy="181" r="16" fill="none" stroke={muted}/><circle cx="358" cy="181" r="4" fill={accent}/>
      <path d="M386 181h-14" stroke={accent} strokeWidth="3"/>
    </g>
    <g transform={`translate(${offset(130)} ${offset(92)})`} className="robot-gripper">
      <path d="M330 178h-33l-21-16-9 10 16 25-16 22 9 10 21-17h33" fill={paper} stroke={ink} strokeWidth="2.3" strokeLinejoin="round"/>
      <path d="M300 178l-7 17 7 17m-32-40 13-9m-13 52 13 9" fill="none" stroke={muted} strokeWidth="1.3"/>
      <path d="M278 192h-18m18 12h-18" stroke={accent} strokeWidth="2"/>
    </g>
    <g className="sensor-stream">
      <path d="M705 472C815 400 835 260 716 206S488 143 358 181" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 8"/>
      <path d="M705 472C815 400 835 260 716 206S488 143 358 181" fill="none" stroke={accent} strokeOpacity=".32" strokeWidth="7" strokeDasharray="1 18"/>
      <circle cx="705" cy="472" r="4" fill={accent}/><circle cx="565" cy="306" r="4" fill={accent}/><circle cx="358" cy="181" r="4" fill={accent}/>
      <path d="M712 454l9-8m-5 17 13-10m-74 12 9-9m-2 18 12-12" stroke={accent} strokeWidth="1.5"/>
    </g>
    <Callout x={565} y={306} line="M565 306L453 255H306" title="JOINT ENCODERS" detail="ANGLE · VELOCITY"/>
    <Callout x={358} y={181} line="M358 181L266 125H306" title="END EFFECTOR" detail="CONTACT · FORCE"/>
    <Callout x={706} y={472} line="M706 472L807 535H928" title="ROBOT STATE" detail="POSE → EPISODE" side="right"/>
    <g className="drawing-stamp"><path d="M80 574h165v54H80z"/><text x="94" y="594">KINESIS / UNIT 01</text><text x="94" y="614">ILLUSTRATIVE HARDWARE</text></g>
  </Sheet>;
}

function HumanFigure({ source }: { source: number }) {
  const lift = source === 2 ? -10 : source === 3 ? 5 : 0;
  return <g className="human-figure" transform={`translate(0 ${lift})`} fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="505" cy="146" r="35" fill={paper}/><path d="M485 143q17-20 38-3m-12 41v104m-44-81q43-23 88 0l-14 104h-61z" fill={paper}/>
    <path d="M467 207l-63 86 34 45 70-64m65-67 60 68-29 45-71-67"/>
    <path d="M472 371l-18 103-58 105m139-208 23 102 55 101" strokeWidth="13"/>
    <path d="M472 371l-18 103-58 105m139-208 23 102 55 101" stroke={paper} strokeWidth="8"/>
    <path d="M458 476h102M467 348h75M477 236h57" stroke={muted} strokeWidth="1" strokeDasharray="4 5"/>
    {[['505','245'],['434','337'],['563','337'],['454','474'],['616','474'],['396','578'],['671','574']].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="6" fill={i===source+1?accent:paper} stroke={accent} strokeWidth="1.8"/>)}
  </g>;
}

export function HumanDataDrawing({ source }: { source: number }) {
  const names = ['TELEOPERATION','EGOCENTRIC VIDEO','MOTION CAPTURE','SIMULATION'];
  return <Sheet label={`Technical human motion capture drawing with ${names[source].toLowerCase()} data highlighted`} className="human-data-drawing">
    <path d="M505 65V610M315 340H705" stroke={muted} strokeOpacity=".38" strokeDasharray="4 7"/>
    <HumanFigure source={source}/>
    <path d="M398 285C315 240 260 228 174 226M613 274C700 230 760 215 844 206M615 445C707 465 765 503 847 542" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 8" className="data-ray"/>
    <g className="sensor-head"><path d="M110 177h80v58h-80z" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="150" cy="206" r="17" fill="none" stroke={accent} strokeWidth="2"/><path d="M126 245h48m-24-10v10" stroke={muted}/><text x="110" y="270" className="drawing-detail">{names[source]}</text></g>
    <g className="sensor-hand"><path d="M810 170l64 30-24 50-64-30z" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="831" cy="208" r="10" fill="none" stroke={accent} strokeWidth="2"/><path d="M835 258v35m-25 0h50" stroke={muted}/><text x="804" y="316" className="drawing-detail">POSE / CONTACT</text></g>
    <g className="sensor-episode"><path d="M786 514h102v61H786z" fill={paper} stroke={ink} strokeWidth="2"/><path d="M797 553l14-13 10 8 18-20 10 15 17-7 14 17" fill="none" stroke={accent} strokeWidth="2"/><text x="787" y="597" className="drawing-detail">SYNCHRONIZED EPISODE</text></g>
    <text x="421" y="663" className="drawing-label">HUMAN MOTION → STRUCTURED ROBOT DATA</text>
  </Sheet>;
}

export function VoidDrawing() {
  return <Sheet label="Fragmented robot arm drawing with missing links between sensor data points" className="void-drawing">
    <path d="M118 592H904M175 122V603" stroke={muted} strokeOpacity=".4" strokeDasharray="3 8"/>
    <path d="M308 492l80-101 78 56" fill="none" stroke={ink} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90 38 45"/>
    <path d="M308 492l80-101 78 56" fill="none" stroke={paper} strokeWidth="15" strokeLinecap="round" strokeDasharray="90 38 45"/>
    <circle cx="308" cy="492" r="37" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="388" cy="391" r="30" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="466" cy="447" r="24" fill={paper} stroke={muted} strokeDasharray="4 5"/>
    <g fill="none" stroke={accent}><path d="M470 448c38-58 59-58 84 0m16 0c31-29 47-16 63 13" strokeWidth="2" strokeDasharray="2 7"/><circle cx="490" cy="405" r="4" fill={accent}/><circle cx="620" cy="465" r="4" fill={accent}/></g>
    <path d="M555 228h128v85H555z" fill={paper} stroke={ink} strokeWidth="1.5"/><path d="M572 281h18l10-27 14 42 14-31 13 18h23" fill="none" stroke={accent} strokeWidth="2"/><path d="M574 243h92" stroke={muted} strokeDasharray="2 4"/>
    <path d="M541 343h160" stroke={muted} strokeDasharray="5 7" markerEnd="url(#arrow-ink-void-drawing)"/><text x="553" y="330" className="drawing-label">NO SHARED EXPERIENCE LAYER</text>
    <text x="255" y="566" className="drawing-detail">RAW / UNSYNCED / ISOLATED</text>
  </Sheet>;
}

export function LoopDrawing({ active }: { active: number }) {
  const nodes = ['COLLECT','CURATE','TRAIN','EVALUATE','DEPLOY','FLEET DATA'];
  return <Sheet label={`Six-stage robot learning loop, with ${nodes[active]} highlighted`} className="loop-drawing">
    <path d="M500 106a250 250 0 1 1-2 0" fill="none" stroke={muted} strokeWidth="1.3" strokeDasharray="5 8" markerEnd="url(#arrow-ink-loop-drawing)" className="loop-track"/>
    <circle cx="500" cy="356" r="160" fill="none" stroke={ink} strokeOpacity=".3" strokeWidth="1"/>
    <circle cx="500" cy="356" r="99" fill="none" stroke={muted} strokeOpacity=".55" strokeDasharray="3 6"/>
    <path d="M434 356h132m-66-66v132" stroke={muted} strokeWidth="1"/>
    <path d="M462 335l22-18 20 21 35-35m-74 74 38 19 33-29" fill="none" stroke={accent} strokeWidth="2"/>
    {nodes.map((name,i)=>{const angle=(i/6)*Math.PI*2-Math.PI/2;const x=500+Math.cos(angle)*235;const y=356+Math.sin(angle)*235;return <g key={name} className={active===i?'loop-node selected':'loop-node'}><circle cx={x} cy={y} r="34" fill={paper} stroke={active===i?accent:ink} strokeWidth={active===i?2.6:1.5}/><circle cx={x} cy={y} r="24" fill="none" stroke={muted} strokeOpacity=".55"/><circle cx={x} cy={y} r={active===i?7:4} fill={active===i?accent:muted}/><text x={x} y={y+53} textAnchor="middle" className="drawing-label">{name}</text><text x={x} y={y+68} textAnchor="middle" className="drawing-detail">0{i+1}</text></g>;})}
    <circle className="loop-packet" cx="500" cy="121" r="5" fill={accent}/>
    <text x="500" y="356" textAnchor="middle" className="loop-center-label">EXPERIENCE</text>
  </Sheet>;
}

function HumanoidOutline({ training = false, stage = 1 }: { training?: boolean; stage?: number }) {
  const stroke = training ? accent : ink;
  const smooth = training ? Math.max(.2, 1 - stage * .18) : .2;
  return <g className="humanoid-outline" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="515" cy="112" r="48" fill={paper}/><path d="M485 161h60v33h-60z" fill={paper}/><path d="M455 198q60-28 120 0l26 172-36 32h-99l-36-32z" fill={paper}/>
    <path d="M456 218l-67 69-10 95m184-164 69 69 10 95" strokeWidth="18"/><path d="M456 218l-67 69-10 95m184-164 69 69 10 95" stroke={paper} strokeWidth="12"/>
    <path d="M477 403l-20 94-7 97m96-191 20 94 7 97" strokeWidth="21"/><path d="M477 403l-20 94-7 97m96-191 20 94 7 97" stroke={paper} strokeWidth="14"/>
    <path d="M435 600h42l-11 24h-49zm112 0h42l18 24h-48z" fill={paper}/>
    <path d="M485 185v195m60-195v195m-93-164 123 0m-134 145h144m-102-178v184" stroke={muted} strokeWidth="1.1" strokeDasharray="4 6"/>
    <path d="M455 271q-105-30-181 48m187 15q-70 33-129 84" stroke={accent} strokeWidth="1.5" strokeDasharray={`2 ${Math.round(12*smooth)}`}/>
    {[['485','204'],['545','204'],['455','283'],['575','283'],['485','380'],['545','380'],['457','497'],['577','497']].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill={i<stage+2?accent:paper} stroke={accent} strokeWidth="1.6"/>)}
  </g>;
}

export function LearningHumanoidDrawing({ model, progress }: { model: number; progress: number }) {
  const mode = ['VLA','DIFFUSION','WORLD MODEL','RL'][model];
  return <Sheet label={`Illustrative humanoid training drawing, ${mode} model and learning trajectory`} className="learning-drawing">
    <path d="M98 598H902M122 98V616" stroke={muted} strokeOpacity=".4"/>
    <HumanoidOutline training stage={Math.round(progress*4)}/>
    <path d="M122 555c48-8 69-8 98-16s29-20 57-23 31 20 57 19 32-31 61-23 29 33 57 24 27-58 58-48 32 64 61 36 30-71 59-62 36 54 65 35 31-13 56-22" fill="none" stroke={accent} strokeWidth="2" className="loss-curve"/>
    <path d="M120 521H890M120 576H890M120 544H890" stroke={muted} strokeOpacity=".22" strokeDasharray="2 7"/>
    <text x="126" y="503" className="drawing-label">LOSS / ILLUSTRATIVE</text><text x="126" y="614" className="drawing-detail">EPOCH {String(Math.round(progress*10000)).padStart(5,'0')}</text>
    <text x="760" y="120" className="drawing-label">POLICY / {mode}</text>
    <path d="M700 166h180m-180 14h132m-132 14h150" stroke={muted} strokeOpacity=".48" strokeWidth="2"/>
    <circle cx="793" cy="298" r="51" fill="none" stroke={ink}/><path d="M793 248v100m-50-50h100" stroke={muted}/><circle cx="793" cy="298" r="6" fill={accent}/>
  </Sheet>;
}

export function FleetDrawing({ stage }: { stage: number }) {
  return <Sheet label="Concept drawing of a robot fleet in a staged rollout, with the selected rollout wave highlighted" className="fleet-drawing">
    <path d="M95 610H910M95 114V620" stroke={muted} strokeOpacity=".4"/>
    <path d="M170 586H842M170 350H842M170 130H842" stroke={muted} strokeOpacity=".35" strokeDasharray="5 7"/>
    {[0,1,2].map(row=>[0,1,2,3,4].map(col=>{const x=218+col*133;const y=197+row*191;const active=stage===2||row<stage;return <g key={`${row}-${col}`} className={active?'fleet-unit active':'fleet-unit'} transform={`translate(${x} ${y})`} stroke={active?accent:ink} fill="none" strokeWidth="1.7"><circle cx="0" cy="-38" r="19" fill={paper}/><path d="M-25-12h50l13 60h-76zm-20-1-21 28-3 34m94-62 21 28 3 34m-57-27-7 55m27-55 7 55" strokeLinecap="round" strokeLinejoin="round"/><circle cx="-18" cy="-16" r="2" fill={accent}/><circle cx="18" cy="-16" r="2" fill={accent}/><path d="M-14 10h28m-27 15h26" stroke={muted}/></g>}))}
    <path d="M199 623H851" stroke={accent} strokeWidth="2" strokeDasharray="3 7"/>
    <text x="176" y="106" className="drawing-label">CONCEPT / STAGED DEPLOYMENT</text>
    <text x="180" y="646" className="drawing-detail">SHADOW</text><text x="470" y="646" className="drawing-detail">CANARY</text><text x="760" y="646" className="drawing-detail">FLEET</text>
    <path d="M204 607v30m288-30v30m288-30v30" stroke={accent} strokeWidth="1"/>
  </Sheet>;
}

export function FeedbackDrawing() {
  return <Sheet label="Robot fleet telemetry paths returning to a shared data origin" className="feedback-drawing">
    <path d="M165 213h185v160H165zM651 213h185v160H651z" fill={paper} stroke={ink} strokeWidth="1.5"/>
    <path d="M190 330l22-22 17 13 25-46 17 31 22-13 19 22" fill="none" stroke={accent} strokeWidth="2"/>
    <text x="184" y="196" className="drawing-label">FLEET EXPERIENCE</text><text x="672" y="196" className="drawing-label">NEXT TRAINING RUN</text>
    <path d="M350 255C464 122 538 122 651 255M651 330C538 462 464 462 350 330" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="4 8" markerEnd="url(#arrow-ink-feedback-drawing)"/>
    <path d="M362 256c94-88 184-88 276 0" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="2 7" className="return-stream"/>
    {[0,1,2,3,4,5].map(i=><circle key={i} className="return-packet" cx={366+i*53} cy={252-(i%2)*16} r="4" fill={accent}/>)}
    <g className="feedback-robot" transform="translate(500 293)">
      <circle cx="0" cy="-25" r="22" fill={paper} stroke={ink} strokeWidth="1.8"/>
      <path d="M-31 4q31-15 62 0l12 72h-87zM-30 15l-35 29-5 42m100-71 35 29 5 42m-49-15-8 49m-26-49 8 49" fill={paper} stroke={ink} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M-17 6v67m34-67v67m-52-46h70" stroke={muted} strokeDasharray="3 4"/>
      <circle cx="-17" cy="28" r="3" fill={accent}/><circle cx="17" cy="28" r="3" fill={accent}/>
    </g>
    <text x="500" y="581" textAnchor="middle" className="drawing-label">EVERY DEPLOYMENT ADDS EXPERIENCE</text>
    <text x="500" y="607" textAnchor="middle" className="drawing-detail">SUCCESS · FAILURE · HUMAN TAKEOVER</text>
  </Sheet>;
}

export function VisionDrawing() {
  return <Sheet label="A complete humanoid robot standing in a calm technical drawing pose" className="vision-drawing">
    <path d="M130 615H875M500 74V626" stroke={muted} strokeOpacity=".35" strokeDasharray="4 7"/>
    <ellipse cx="500" cy="616" rx="153" ry="17" fill="none" stroke={muted}/>
    <g transform="translate(0 18) scale(1.08 .96) translate(-38 24)"><HumanoidOutline/></g>
    <path d="M198 311h150m-150 8h78M655 294h146m-66 8h66" stroke={muted} strokeWidth="1"/>
    <circle cx="349" cy="319" r="3" fill={accent}/><circle cx="654" cy="294" r="3" fill={accent}/>
    <text x="186" y="298" className="drawing-detail">PERCEPTION</text><text x="810" y="280" className="drawing-detail">ACTION</text>
    <text x="500" y="683" textAnchor="middle" className="drawing-label">A GENERAL-PURPOSE BODY / MANY LEARNED SKILLS</text>
  </Sheet>;
}

export function FinalDrawing() {
  return <Sheet label="Minimal line drawing of a robotic gripper connected by data paths to a learning loop" className="final-drawing">
    <path d="M157 570H851" stroke={muted} strokeOpacity=".4"/>
    <path d="M318 393l123-127 77 51m-77-51 60-101" fill="none" stroke={ink} strokeWidth="31" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M318 393l123-127 77 51m-77-51 60-101" fill="none" stroke={paper} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="318" cy="393" r="39" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="441" cy="266" r="32" fill={paper} stroke={ink} strokeWidth="2"/><circle cx="518" cy="317" r="24" fill={paper} stroke={ink} strokeWidth="2"/>
    <path d="M501 156h62l30-18 12 12-20 25 18 28-12 12-30-20h-60" fill={paper} stroke={ink} strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M323 390C480 478 632 420 735 320s20-157-38-148" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="3 9" className="final-stream"/>
    {[0,1,2,3,4].map(i=><circle key={i} cx={370+i*72} cy={417-i*16} r="4" fill={accent}/>)}
    <text x="124" y="615" className="drawing-label">KINESIS / TRAINING INFRASTRUCTURE</text>
    <text x="124" y="637" className="drawing-detail">HUMAN EXPERIENCE IN · ROBOT CAPABILITY OUT</text>
  </Sheet>;
}

export function ChapterArtwork({ chapter }: { chapter: ChapterId }) {
  const currentChapter = useExperienceStore((s) => s.currentChapter);
  const source = useExperienceStore((s) => s.selectedDataSource);
  const node = useExperienceStore((s) => s.selectedLoopNode);
  const model = useExperienceStore((s) => s.selectedModel);
  const rollout = useExperienceStore((s) => s.rolloutStage);
  const progress = useExperienceStore((s) => s.chapterProgress);
  return <div className={`artwork-stage artwork-${chapter}${currentChapter === chapter ? ' is-current' : ''}`} aria-hidden="true">
    {chapter === 'hero' && <HeroHardwareDrawing/>}
    {chapter === 'void' && <VoidDrawing/>}
    {chapter === 'data' && <HumanDataDrawing source={source}/>}
    {chapter === 'loop' && <LoopDrawing active={node}/>}
    {chapter === 'learn' && <LearningHumanoidDrawing model={model} progress={progress}/>}
    {chapter === 'deploy' && <FleetDrawing stage={rollout}/>}
    {chapter === 'feedback' && <FeedbackDrawing/>}
    {chapter === 'vision' && <VisionDrawing/>}
    {chapter === 'final' && <FinalDrawing/>}
  </div>;
}
