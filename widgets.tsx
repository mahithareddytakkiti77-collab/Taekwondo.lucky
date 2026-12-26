import {useState} from "react";
import {belts,weights,quiz,timeline} from "../data/content";
import {H,Table} from "../components/ui";

export function Belts(){const [i,set]=useState(0);const b=belts[i];return <>
<p>Colours, order and meanings differ between organisations and schools. This is one common sequence. Stripes or half-belts often mark intermediate steps.</p>
<div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-6">{belts.map((x,n)=><button key={x[0]} aria-pressed={n===i} onClick={()=>set(n)} className={"glass lift "+(n===i?"!border-gold":"")}><span className="block h-6 rounded border border-slate-400" style={{background:x[1]}}/><span className="mt-2 block font-semibold">{x[0]}</span></button>)}</div>
<div className="glass" aria-live="polite"><div className="mb-4 h-10 rounded" style={{background:b[1],borderBottom:"6px solid #c9a24b"}}/><h3 className="text-2xl">{b[0]} belt</h3><p>{b[2]}</p><p>Typical rank: {b[3]}</p></div>
<H>Ranks and grading</H><Table rows={[["Rank","Meaning"],["Geup","Colour-belt grades, usually counting down from 10th to 1st."],["Poom","Junior black belt rank for practitioners under 15 (Kukkiwon)."],["Dan","Black belt degrees. 1st Dan is the first and shows a solid grasp of fundamentals."],["Promotion","Usually covers basics, Poomsae, sparring, breaking or theory, plus minimum training time."]]}/></>}

export function Ages(){const [year,setY]=useState(2027);const [born,setB]=useState(2012);const age=year-born;
const div=age<12?"Below WT Cadet age: recreational or local children’s divisions":age<=14?"Cadet":age<=16?"Junior":age===17?"Junior or Senior":"Senior";
return <><p>Training can start young with age-appropriate supervision. Tournament eligibility is separate. WT competition age is the event year minus birth year (Rules in force 1 June 2026).</p>
<div className="glass my-6 flex flex-wrap items-end gap-4"><label>Competition year<input className="field block" type="number" value={year} onChange={e=>setY(+e.target.value)}/></label><label>Birth year<input className="field block" type="number" value={born} onChange={e=>setB(+e.target.value)}/></label><p aria-live="polite" className="text-xl">Age {age}: <b>{div}</b></p></div>
<Table rows={[["Group","Ages"],["Children","Local rules; not a WT Kyorugi division listed here"],["Cadet","12–14"],["Junior","15–17"],["Senior","17 and over"],["Older adults","Training welcome; masters events have their own rules"]]}/><p className="mt-3">National and local events may use other groups.</p></>}

const label=(l:number[],i:number)=>i===0?`Not exceeding ${l[0]} kg`:i===l.length?`Over ${l[i-1]} kg`:`Over ${l[i-1]} kg, not exceeding ${l[i]} kg`;
export function Weights(){const names=Object.keys(weights);const [d,setD]=useState(names[2]);const [g,setG]=useState<"M"|"F">("F");const [kg,setKg]=useState("");
const l=weights[d][g];const w=Math.round(+kg*10)/10;const found=w>0?(()=>{const i=l.findIndex(x=>w<=x);return label(l,i<0?l.length:i)})():"Enter a weight";
return <><p>Weight categories support fairer, safer matches. Source: WT Competition Rules in force 1 June 2026, Article 5. “Not exceeding 50” includes 50.0 kg; 50.1 kg is over. Olympic Games use 4 categories per gender, WT senior events commonly 8. Always check your event outline. Young athletes should never cut or manipulate weight.</p>
<div role="tablist" className="my-5 flex flex-wrap gap-2">{names.map(n=><button role="tab" aria-selected={n===d} key={n} onClick={()=>setD(n)} className={"btn "+(n===d?"!bg-hong":"")}>{n}</button>)}</div>
<div className="glass mb-5 flex flex-wrap gap-4"><label>Competition division<select className="field block" value={g} onChange={e=>setG(e.target.value as "M"|"F")}><option value="F">Female</option><option value="M">Male</option></select></label><label>Weight (kg)<input className="field block" type="number" min="1" step="0.1" value={kg} onChange={e=>setKg(e.target.value)}/></label><p aria-live="polite" className="self-end text-xl font-bold">{found}</p></div>
<Table rows={[["Men","Women"],...Array.from({length:Math.max(weights[d].M.length,weights[d].F.length)+1},(_,i)=>[i<=weights[d].M.length?label(weights[d].M,i):"",i<=weights[d].F.length?label(weights[d].F,i):""])]}/></>}

export function Timeline(){const [i,set]=useState(0);return <><p>Many people and schools built modern Taekwondo; no single founder is uncontested.</p><ol className="mt-6 border-l-2 border-gold pl-5">{timeline.map(([y,t],n)=><li key={y} className="mb-3"><button aria-expanded={i===n} onClick={()=>set(n)} className="text-xl font-bold text-volt">{y}</button>{i===n&&<p className="glass mt-2">{t}</p>}</li>)}</ol></>}

export const Compare=()=><><H>Kyorugi vs Poomsae</H><Table rows={[["","Kyorugi","Poomsae"],["Activity","Sparring","Forms"],["Opponent contact","Yes","No"],["Judged on","Points and penalties","Accuracy and presentation"],["Grouped by","Age, weight, gender","Age, gender, event type"]]}/></>;

export function Quiz(){const [n,setN]=useState(0);const [s,setS]=useState(0);const [pick,setP]=useState<number|null>(null);
if(n===quiz.length)return <div className="glass"><p className="text-2xl">You scored {s}/{quiz.length}</p><button className="btn mt-3" onClick={()=>{setN(0);setS(0)}}>Try again</button></div>;
const [q,o,a]=quiz[n];return <div className="glass"><p className="text-xl">{q}</p><div className="my-3 flex flex-wrap gap-2">{o.map((x,i)=><button key={x} disabled={pick!==null} onClick={()=>{setP(i);if(i===a)setS(s+1)}} className={"btn "+(pick!==null&&i===a?"!bg-green-700":pick===i?"!bg-hong":"")}>{x}</button>)}</div>{pick!==null&&<><p aria-live="polite">{pick===a?"Correct.":`The answer is ${o[a]}.`}</p><button className="btn mt-3" onClick={()=>{setN(n+1);setP(null)}}>Next</button></>}</div>}
