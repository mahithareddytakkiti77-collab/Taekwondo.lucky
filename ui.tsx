import {useState,ReactNode} from "react";
import {ShieldCheck} from "lucide-react";
import {Card} from "../data/content";
export const Cards=({items}:{items:Card[]})=><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([t,d])=><article key={t} className="glass lift"><ShieldCheck className="mb-2 text-gold" aria-hidden/><h3 className="text-xl">{t}</h3><p className="mt-2 opacity-80">{d}</p></article>)}</div>;
export function Img({src,label}:{src:string;label:string}){const [bad,setBad]=useState(false);
return bad?<div className="glass grid aspect-[4/5] place-items-center text-center opacity-70">{label}<br/>Add public/{src}</div>:<img src={src} alt={label} loading="lazy" onError={()=>setBad(true)} className="aspect-[4/5] w-full rounded-2xl object-cover"/>}
export const Accordion=({items}:{items:Card[]})=><div className="space-y-3">{items.map(([q,a])=><details key={q} className="glass"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}</div>;
export const H=({children}:{children:ReactNode})=><h2 className="mb-5 mt-12 text-3xl">{children}</h2>;
export const Table=({rows}:{rows:string[][]})=><div className="glass overflow-x-auto"><table className="w-full text-left"><tbody>{rows.map((r,i)=><tr key={i} className={"border-b border-volt/20 "+(i?"":"font-bold text-gold")}>{r.map((c,j)=><td key={j} className="p-2">{c}</td>)}</tr>)}</tbody></table></div>;
