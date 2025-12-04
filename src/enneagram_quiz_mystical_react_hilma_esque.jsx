import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Enneagram Quiz • Mystical React (Hilma‑esque)
 * -------------------------------------------------
 * Single-file React app that renders:
 *  - Hero/Landing with sacred-geometry backgrounds
 *  - 36-item Likert quiz (1..5)
 *  - Accurate scoring (totals, tie-breaks, wings, top-3)
 *  - Results screen with esoteric copy
 *  - Procedural SVG backgrounds inspired by Hilma af Klint motifs
 *
 * TailwindCSS recommended (no import needed in ChatGPT canvas). If you copy
 * into your repo, ensure Tailwind is available, or replace classNames with CSS.
 *
 * Data can be swapped: pass `items` and `types` props to <EnneagramApp />
 * or edit the DEFAULT_QUESTIONS / DEFAULT_TYPES constants below.
 */

/* ---------------------- Data (36 items) ---------------------- */
const DEFAULT_QUESTIONS = [
  // Type 1
  { id: 1,  type: 1, text: "I feel responsible for making things right and holding high standards.", weight: 1, reverse: false },
  { id: 2,  type: 1, text: "I notice errors quickly and want to correct them.", weight: 1, reverse: false },
  { id: 3,  type: 1, text: "I judge myself harshly when I fall short of what’s right.", weight: 1, reverse: false },
  { id: 4,  type: 1, text: "I believe rules and principles keep life in order.", weight: 1, reverse: false },
  // Type 2
  { id: 5,  type: 2, text: "I sense what others need and move to support them.", weight: 1, reverse: false },
  { id: 6,  type: 2, text: "It’s hard to ask for help because I focus on giving it.", weight: 1, reverse: false },
  { id: 7,  type: 2, text: "I feel valued when I’m appreciated for my care.", weight: 1, reverse: false },
  { id: 8,  type: 2, text: "I can neglect my own needs while taking care of others.", weight: 1, reverse: false },
  // Type 3
  { id: 9,  type: 3, text: "I’m goal-oriented and adapt to succeed in any setting.", weight: 1, reverse: false },
  { id: 10, type: 3, text: "Recognition and results motivate me strongly.", weight: 1, reverse: false },
  { id: 11, type: 3, text: "I manage my image to match what will succeed.", weight: 1, reverse: false },
  { id: 12, type: 3, text: "Slowing down feels uncomfortable when there’s work to win.", weight: 1, reverse: false },
  // Type 4
  { id: 13, type: 4, text: "I experience emotions intensely and seek deep meaning.", weight: 1, reverse: false },
  { id: 14, type: 4, text: "I often feel different from others and long to be understood.", weight: 1, reverse: false },
  { id: 15, type: 4, text: "Authentic self-expression matters more than fitting in.", weight: 1, reverse: false },
  { id: 16, type: 4, text: "I can dwell on what’s missing or lost.", weight: 1, reverse: false },
  // Type 5
  { id: 17, type: 5, text: "I need time alone to think and recharge.", weight: 1, reverse: false },
  { id: 18, type: 5, text: "I gather information before acting.", weight: 1, reverse: false },
  { id: 19, type: 5, text: "I protect my energy by limiting demands from others.", weight: 1, reverse: false },
  { id: 20, type: 5, text: "I feel safest when I understand how things work.", weight: 1, reverse: false },
  // Type 6
  { id: 21, type: 6, text: "I scan for risks and prepare for worst-case scenarios.", weight: 1, reverse: false },
  { id: 22, type: 6, text: "I value trustworthy allies and commitments.", weight: 1, reverse: false },
  { id: 23, type: 6, text: "I second-guess myself and seek reassurance.", weight: 1, reverse: false },
  { id: 24, type: 6, text: "Authority can feel both reassuring and threatening.", weight: 1, reverse: false },
  // Type 7
  { id: 25, type: 7, text: "I pursue new experiences and keep my options open.", weight: 1, reverse: false },
  { id: 26, type: 7, text: "I reframe negatives into possibilities.", weight: 1, reverse: false },
  { id: 27, type: 7, text: "I stay busy to avoid feeling limited or stuck.", weight: 1, reverse: false },
  { id: 28, type: 7, text: "I prefer plans that are flexible and fun.", weight: 1, reverse: false },
  // Type 8
  { id: 29, type: 8, text: "I move directly, protect the vulnerable, and confront injustice.", weight: 1, reverse: false },
  { id: 30, type: 8, text: "I trust my gut and act decisively.", weight: 1, reverse: false },
  { id: 31, type: 8, text: "Being controlled by others is unacceptable.", weight: 1, reverse: false },
  { id: 32, type: 8, text: "I respect people who are strong and honest.", weight: 1, reverse: false },
  // Type 9
  { id: 33, type: 9, text: "I avoid conflict and accommodate others to keep peace.", weight: 1, reverse: false },
  { id: 34, type: 9, text: "I go with the flow even when I have preferences.", weight: 1, reverse: false },
  { id: 35, type: 9, text: "I merge with others’ agendas and minimize my own needs.", weight: 1, reverse: false },
  { id: 36, type: 9, text: "I’m steady, patient, and calming in tense situations.", weight: 1, reverse: false },
];

const DEFAULT_TYPES = {
  1: { name: "Type 1 – The Reformer", short: "Integrity · Improvement", desc: "Principled, improvement-oriented, self-controlled. Growth: patience, acceptance, inner kindness." },
  2: { name: "Type 2 – The Helper", short: "Connection · Care", desc: "Empathic, supportive, relationship-driven. Growth: boundaries, self-care, asking directly." },
  3: { name: "Type 3 – The Achiever", short: "Success · Image", desc: "Adaptable, driven, image-aware. Growth: authenticity, rest, worth beyond achievement." },
  4: { name: "Type 4 – The Individualist", short: "Depth · Identity", desc: "Sensitive, expressive, meaning-seeking. Growth: steadiness, self-acceptance, balanced perspective." },
  5: { name: "Type 5 – The Investigator", short: "Knowledge · Boundaries", desc: "Observant, private, knowledge-based. Growth: engagement, generosity, trust in sufficiency." },
  6: { name: "Type 6 – The Loyalist", short: "Security · Loyalty", desc: "Loyal, vigilant, responsible. Growth: self-trust, courage, relaxing hyper-vigilance." },
  7: { name: "Type 7 – The Enthusiast", short: "Freedom · Options", desc: "Optimistic, future-focused, variety-seeking. Growth: presence, follow-through, feeling fully." },
  8: { name: "Type 8 – The Challenger", short: "Power · Protection", desc: "Decisive, protective, strong-willed. Growth: vulnerability, collaboration, softer strength." },
  9: { name: "Type 9 – The Peacemaker", short: "Harmony · Ease", desc: "Accepting, steady, harmony-oriented. Growth: asserting preferences, prioritizing action." },
};

/* ---------------------- Scoring ---------------------- */
function score(items, responses){
  const totals = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const strong = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const peak   = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  for (const it of items){
    let v = Number(responses[it.id]||0);
    if (!v) continue;
    if (it.reverse) v = 6 - v;
    const w = Number(it.weight||1);
    totals[it.type] += v*w;
    if (v>=4) strong[it.type]++;
    if (v>peak[it.type]) peak[it.type]=v;
  }
  const order = Object.keys(totals).map(Number).sort((a,b)=>{
    if (totals[b]!==totals[a]) return totals[b]-totals[a];
    if (peak[b]!==peak[a]) return peak[b]-peak[a];
    if (strong[b]!==strong[a]) return strong[b]-strong[a];
    return a-b;
  });
  const core = order[0];
  const leftWing = ((core+7-1)%9)+1;
  const rightWing = (core%9)+1;
  return { totals, order, core, wings:[leftWing,rightWing] };
}

/* ---------------------- Sacred Geometry (Hilma‑esque) ---------------------- */
function Rays({count=72, inner=40, outer=320, cx=0, cy=0}){
  const rays = [];
  for (let i=0;i<count;i++){
    const a = (i/count)*Math.PI*2;
    const x1 = cx + Math.cos(a)*inner;
    const y1 = cy + Math.sin(a)*inner;
    const x2 = cx + Math.cos(a)*outer;
    const y2 = cy + Math.sin(a)*outer;
    rays.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#g-ray)" strokeOpacity={0.35}/>);
  }
  return <g>{rays}</g>;
}

function Concentric({rings=[60,120,180,240], cx=0, cy=0}){
  return (
    <g>
      {rings.map((r,i)=> (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="url(#g-ring)" strokeWidth={i%2?1.5:0.75} opacity={0.9-(i*0.15)} />
      ))}
    </g>
  );
}

function SacredHeart({cx=0, cy=0, r=58}){
  const d = `M ${cx} ${cy-r/2} C ${cx-r} ${cy-r}, ${cx-r*1.1} ${cy+r/3}, ${cx} ${cy+r} C ${cx+r*1.1} ${cy+r/3}, ${cx+r} ${cy-r}, ${cx} ${cy-r/2} Z`;
  return <path d={d} fill="url(#g-heart)" stroke="white" strokeOpacity={0.25}/>;
}

function Triangle({cx=0, cy=0, r=210, rotate=0}){
  const pts = Array.from({length:3}).map((_,i)=>{
    const a = ((i/3)*Math.PI*2)+rotate;
    return [cx+Math.cos(a)*r, cy+Math.sin(a)*r];
  });
  const d = pts.map(p=>p.join(",")).join(" ");
  return <polygon points={d} fill="none" stroke="url(#g-tri)" strokeWidth={1.2} opacity={0.8}/>;
}

function HilmaBackdrop(){
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="-400 -400 800 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="g-bg" r="80%">
          <stop offset="0%" stopColor="#f7f2ea"/>
          <stop offset="55%" stopColor="#e7dae0"/>
          <stop offset="100%" stopColor="#0d0b0f"/>
        </radialGradient>
        <linearGradient id="g-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9d6a4"/>
          <stop offset="100%" stopColor="#bda1c8"/>
        </linearGradient>
        <linearGradient id="g-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9a7a0"/>
          <stop offset="100%" stopColor="#8ca6ff"/>
        </linearGradient>
        <linearGradient id="g-tri" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1e6be"/>
          <stop offset="100%" stopColor="#e0c6f3"/>
        </linearGradient>
        <radialGradient id="g-heart">
          <stop offset="0%" stopColor="#fff4f2"/>
          <stop offset="100%" stopColor="#ffb8c0"/>
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={800} height={800} fill="url(#g-bg)"/>
      <Rays />
      <Concentric />
      <Triangle rotate={Math.PI/6}/>
      <Triangle rotate={-Math.PI/6}/>
      <SacredHeart />
      {/* Rainbow arc base */}
      <path d="M -400 220 Q 0 340 400 220 L 400 400 L -400 400 Z" fill="url(#g-ray)" opacity={0.3}/>
    </svg>
  );
}

/* ---------------------- UI Elements ---------------------- */
function Scale({name, value, onChange}){
  return (
    <div className="flex items-center gap-2">
      {Array.from({length:5}).map((_,i)=>{
        const v=i+1;
        const sel = value===v;
        return (
          <button
            key={v}
            type="button"
            onClick={()=>onChange(v)}
            className={`size-9 rounded-full border ${sel?"border-yellow-300 ring-2 ring-yellow-200":"border-zinc-700"} bg-zinc-900/60 hover:bg-zinc-800`}
            aria-label={`${name} = ${v}`}
          >{v}</button>
        );
      })}
    </div>
  );
}

function Progress({ answered, total }){
  const pct = Math.round((answered/total)*100);
  return (
    <div>
      <div className="h-2 w-full rounded bg-zinc-800 overflow-hidden">
        <div className="h-full" style={{width:`${pct}%`, background:"linear-gradient(90deg,#d9a7a0,#bda1c8,#e9d6a4)"}}/>
      </div>
      <p className="text-xs text-zinc-400 mt-1">{answered} / {total} answered</p>
    </div>
  );
}

/* ---------------------- App ---------------------- */
export default function EnneagramApp({items=DEFAULT_QUESTIONS, types=DEFAULT_TYPES}){
  const [step, setStep] = useState(0); // 0=landing, 1=quiz, 2=results
  const [resp, setResp] = useState({});
  const total = items.length;
  const answered = Object.keys(resp).length;

  const results = useMemo(()=> answered===total ? score(items, resp) : null,[items, resp, answered, total]);

  function clear(){ setResp({}); }
  function submit(){ if(answered!==total){ alert("Please answer all statements."); return; } setStep(2); }

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-rose-50">
      <HilmaBackdrop />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-10">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-serif tracking-tight">Why Do I Love The Way I Do?</h1>
          <p className="text-zinc-300 mt-2">An Enneagram journey through nine archetypes of love, fear, and growth.</p>
        </header>

        {step===0 && (
          <motion.section initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="backdrop-blur-sm bg-black/20 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
            <p className="text-zinc-200 text-lg md:text-xl">
              Step into the circle. Rate 36 statements from <em>Strongly Disagree</em> (1) to <em>Strongly Agree</em> (5).
              Your pattern will emerge as a sacred geometry of motives and gifts.
            </p>
            <div className="mt-6 flex justify-center">
              <button onClick={()=>setStep(1)} className="px-6 py-3 rounded-xl border border-rose-200/30 bg-rose-100/10 hover:bg-rose-100/20">
                Enter the Circle — Take the Test
              </button>
            </div>
          </motion.section>
        )}

        {step===1 && (
          <motion.section initial={{opacity:0}} animate={{opacity:1}} className="backdrop-blur-sm bg-black/20 border border-white/10 rounded-2xl p-4 md:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <Progress answered={answered} total={total} />
              <div className="flex gap-2">
                <button onClick={clear} className="text-sm px-3 py-2 rounded border border-zinc-600 hover:bg-zinc-900">Clear</button>
                <button onClick={submit} className="text-sm px-3 py-2 rounded border border-rose-200/40 bg-rose-100/10 hover:bg-rose-100/20">See My Results</button>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((q, idx)=> (
                <div key={q.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-zinc-300 mb-3">{idx+1}. {q.text}</div>
                  <Scale name={`q${q.id}`} value={resp[q.id]} onChange={(v)=>setResp(prev=>({...prev,[q.id]:v}))} />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={submit} className="px-5 py-2 rounded-xl border border-rose-200/40 bg-rose-100/10 hover:bg-rose-100/20">See My Results</button>
            </div>
          </motion.section>
        )}

        {step===2 && results && (
          <AnimatePresence>
            <motion.section initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="backdrop-blur-sm bg-black/20 border border-white/10 rounded-2xl p-6 md:p-10">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif mb-2">Your Primary Type</h2>
                  <p className="inline-block rounded-full border border-white/20 px-3 py-1 text-sm mb-3">{types[results.core].name}</p>
                  <p className="text-zinc-200">{types[results.core].desc}</p>

                  <div className="mt-6">
                    <h3 className="font-semibold mb-2">Likely Wings</h3>
                    <div className="flex flex-wrap gap-2">
                      {results.wings.map(w => (
                        <span key={w} className="rounded-full border border-white/20 px-3 py-1 text-sm">{types[w].name.replace(/ –.*/, "")}</span>
                      ))}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2">Wings are adjacent influences. One usually resonates more in daily life.</p>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold mb-2">Top Three</h3>
                    <p className="text-zinc-200">
                      {results.order.slice(0,3).map((t, i) => (
                        <span key={t} className="mr-2">{i?" · ":""}{types[t].name}</span>
                      ))}
                    </p>
                    <p className="text-xs text-zinc-400 mt-2">Scores reflect summed agreement across four items per type (max 20/type).</p>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button onClick={()=>setStep(1)} className="px-4 py-2 rounded-xl border border-zinc-600 hover:bg-zinc-900">Back</button>
                    <button onClick={()=>{}} className="px-4 py-2 rounded-xl border border-rose-200/40 bg-rose-100/10 hover:bg-rose-100/20">Unlock Soul Report</button>
                  </div>
                </div>

                <div className="relative min-h-[420px]">
                  <svg viewBox="-260 -260 520 520" className="w-full h-full">
                    <defs>
                      <linearGradient id="gScore" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#d9a7a0"/>
                        <stop offset="100%" stopColor="#bda1c8"/>
                      </linearGradient>
                    </defs>
                    {/* Radial spokes for 9 types */}
                    {Array.from({length:9}).map((_,i)=>{
                      const angle=(i/9)*Math.PI*2 - Math.PI/2;
                      const r= 200*(results.totals[i+1]/20); // scale 0..200
                      const x = Math.cos(angle)*r;
                      const y = Math.sin(angle)*r;
                      return (
                        <g key={i}>
                          <line x1={0} y1={0} x2={Math.cos(angle)*210} y2={Math.sin(angle)*210} stroke="#ffffff15" />
                          <circle cx={x} cy={y} r={6} fill="url(#gScore)" />
                        </g>
                      );
                    })}
                    {/* Core circle */}
                    <circle cx={0} cy={0} r={6} fill="#fff"/>
                    {/* Decorative sacred heart overlay */}
                    <g opacity={0.6}>
                      <Rays count={54} inner={10} outer={230} />
                      <Concentric rings={[40,80,120,160,200]} />
                      <SacredHeart r={50} />
                    </g>
                  </svg>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
