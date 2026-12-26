import {useEffect,useState} from "react";
import {motion} from "framer-motion";
import {Menu,X,Sun,Moon,ArrowUp,Search} from "lucide-react";
import {pages,founder,faqs,sources} from "./data/content";
import {Cards,Img,Accordion,H} from "./components/ui";
import {Belts,Ages,Weights,Timeline,Compare,Quiz} from "./pages/widgets";

const nav:[string,string][]=[["home","Home"],["about","About Taekwondo"],["history","History & Origins"],["benefits","Benefits"],["safety","Limitations & Safety"],["belts","Belt Rankings"],["categories","Age & Weight Categories"],["kyorugi","Kyorugi"],["poomsae","Poomsae"],["referees","Referees & Rules"],["guide","Beginner’s Guide"],["founder","About the Founder"]];
const extra:Record<string,string>={history:"choi kwan kukkiwon olympic timeline origin",belts:"geup poom dan black grading",categories:"age weight cadet junior senior olympic kg",founder:"mahitha university certificates",guide:"faq children adults equipment quiz"};
const route=()=>{const h=location.hash.slice(1);return nav.some(n=>n[0]===h)?h:"home"};

export default function App(){
const [page,setPage]=useState(route);const [open,setOpen]=useState(false);const [dark,setDark]=useState(true);const [q,setQ]=useState("");const [loading,setL]=useState(true);
useEffect(()=>{const f=()=>{setPage(route());setOpen(false);setQ("");scrollTo(0,0)};addEventListener("hashchange",f);const t=setTimeout(()=>setL(false),600);return()=>{removeEventListener("hashchange",f);clearTimeout(t)}},[]);
useEffect(()=>{document.documentElement.classList.toggle("dark",dark)},[dark]);
const title=nav.find(n=>n[0]===page)![1];
useEffect(()=>{document.title=`${title} | Taekwondo Universe`;document.querySelector('meta[name="description"]')?.setAttribute("content",pages[page]?.intro??`${title}: learn about Taekwondo.`)},[page,title]);
const hits=q.trim()?nav.filter(([k,t])=>(t+" "+(extra[k]??"")+" "+JSON.stringify(pages[k]??"")).toLowerCase().includes(q.toLowerCase().trim())):[];
const p=pages[page];
if(loading)return <div className="grid h-screen place-items-center bg-night text-4xl text-gold">태권도</div>;
return <>
<header className="sticky top-0 z-20 border-b border-volt/30 bg-night/95 text-white">
<div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 p-3"><a href="#home" className="mr-auto font-serif text-lg font-bold text-gold">TAEKWONDO UNIVERSE</a>
<div className="relative order-last w-full sm:order-none sm:w-56"><Search size={16} className="absolute left-2 top-3 text-slate-500"/><input aria-label="Search the site" placeholder="Search" className="field w-full pl-8" value={q} onChange={e=>setQ(e.target.value)}/>
{q&&<div className="absolute z-30 mt-1 w-full rounded-lg bg-navy p-2">{hits.length?hits.map(([k,t])=><a key={k} href={"#"+k} onClick={()=>setQ("")} className="block p-2 hover:text-gold">{t}</a>):<p className="p-2">No match. Try “belt”.</p>}</div>}</div>
<button aria-label="Switch theme" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button>
<button className="xl:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
<nav className={(open?"grid":"hidden")+" max-h-[60vh] overflow-auto px-3 pb-3 xl:mx-auto xl:flex xl:max-w-7xl xl:flex-wrap xl:justify-center"}>{nav.map(([k,t])=><a key={k} href={"#"+k} aria-current={k===page?"page":undefined} className={"px-2 py-1 text-sm hover:text-gold "+(k===page?"text-gold underline":"")}>{t}</a>)}</nav></header>

{page==="home"&&<section className="relative grid min-h-[85vh] place-items-center overflow-hidden bg-night px-4 text-center text-white">
<div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage:"url(images/hero.jpg),linear-gradient(135deg,#0d1b3d,#05070f)"}}/>
<div className="ring-kr absolute"/><span aria-hidden className="absolute bottom-2 font-serif text-[22vw] leading-none text-white/5">태권도</span>
<motion.div className="relative" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}><h1 className="text-5xl font-bold tracking-wide md:text-8xl">TAEKWONDO UNIVERSE</h1><p className="mt-4 text-2xl text-gold">Discipline. Strength. Respect.</p><p className="mx-auto mt-3 max-w-xl">Discover the art, history, discipline and competitive spirit of Taekwondo.</p>
<div className="mt-8 flex flex-wrap justify-center gap-3"><a className="btn" href="#about">Explore Taekwondo</a><a className="btn" href="#belts">Discover Belt Rankings</a><a className="btn" href="#kyorugi">Explore Competitions</a></div></motion.div></section>}

<motion.main key={page} initial={{opacity:0}} animate={{opacity:1}} className="mx-auto min-h-[60vh] max-w-6xl px-4 py-10">
{page==="home"?<>
<div className="grid gap-4 md:grid-cols-4">{[["history","History","From Korean kwans to the Olympics."],["benefits","Benefits","What practice can build."],["belts","Belts","From white to black."],["kyorugi","Competitions","Sparring and forms."]].map(([k,t,d])=><a key={k} href={"#"+k} className="glass lift"><h3 className="text-2xl">{t}</h3><p>{d}</p></a>)}</div>
<H>The way of foot and fist</H><p className="max-w-2xl text-lg">Taekwondo is a Korean martial art that joins dynamic kicking with courtesy and self-control, practised for fitness, self-development and sport.</p>
<H>All topics</H><div className="flex flex-wrap gap-2">{nav.slice(1).map(([k,t])=><a key={k} href={"#"+k} className="glass lift !py-2">{t}</a>)}</div>
<H>Test your knowledge</H><Quiz/></>:<>
<h1 className="mb-3 text-4xl md:text-5xl">{title}</h1>
{p&&<><p className="mb-6 max-w-3xl text-lg">{p.intro}</p><Cards items={p.cards}/></>}
{page==="about"&&<><div className="glass mt-6 text-center">Taekwondo → <b>Kyorugi</b> (sparring) + <b>Poomsae</b> (forms) + basics, breaking and self-defence</div><Compare/></>}
{page==="history"&&<Timeline/>}{page==="belts"&&<Belts/>}
{page==="categories"&&<><H>Age explorer</H><Ages/><H>Weight lookup</H><Weights/></>}
{page==="kyorugi"&&<div className="glass mt-6 text-center">Round 1 → 1 min rest → Round 2 → 1 min rest → Round 3</div>}
{page==="poomsae"&&<Compare/>}
{page==="referees"&&<div className="mt-8 text-center"><H>Three-judge layout</H><div className="glass mx-auto grid max-w-md grid-cols-3 gap-8"><b>Judge 1</b><span/><span/><span/><b className="text-hong">Center referee</b><b>Judge 2</b><b>Judge 3</b><span/><span/></div><p className="mt-2 text-sm">Schematic, not to scale.</p></div>}
{page==="guide"&&<><H>Questions</H><Accordion items={faqs}/><H>Quiz</H><Quiz/></>}
{page==="founder"&&<><div className="grid gap-6 md:grid-cols-3"><Img src={founder.photo} label={founder.name}/><div className="glass md:col-span-2"><h2 className="text-3xl">{founder.name}</h2><p>{founder.department}<br/>{founder.university}</p><div className="my-4 flex flex-wrap gap-2">{founder.badges.map(b=><span key={b} className="rounded-full border border-gold px-3 py-1">{b}</span>)}</div><p className="text-lg">{founder.bio}</p></div></div><H>Certificates and competition photos</H><div className="grid gap-4 sm:grid-cols-3">{founder.gallery.map((s,i)=><Img key={s} src={s} label={`Photo ${i+1}`}/>)}</div></>}
{p?.source&&<p className="mt-8">Source: <a className="text-volt underline" href={sources[p.source][1]} target="_blank" rel="noreferrer">{sources[p.source][0]}</a></p>}
</>}
</motion.main>

<footer className="border-t border-gold/40 bg-night p-8 text-center text-sm text-slate-300"><p className="font-serif text-xl text-gold">TAEKWONDO UNIVERSE</p><p>Discipline. Strength. Respect.</p><p className="mt-3">Created by {founder.name}<br/>ECE Department<br/>{founder.university}</p>
<p className="mt-3 flex flex-wrap justify-center gap-4">{["about","belts","guide","founder"].map(k=><a key={k} href={"#"+k} className="underline">{nav.find(n=>n[0]===k)![1]}</a>)}</p>
<p className="mt-3 flex flex-wrap justify-center gap-4">{Object.values(sources).map(([t,u])=><a key={u} href={u} target="_blank" rel="noreferrer" className="underline">{t}</a>)}</p>
<p className="mx-auto mt-3 max-w-xl">Educational student project, not an official federation website. Check current official rules and follow qualified instructors.</p><p>© {new Date().getFullYear()} {founder.name}</p></footer>
<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="btn fixed bottom-4 right-4 !p-3"><ArrowUp/></button></>}
