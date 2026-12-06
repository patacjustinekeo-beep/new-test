import {ReactNode} from 'react';import {Status} from '../lib/useDocs';
export function PageHeader({title,text}:{title:string;text?:string}){return <div className="logo-bg-r text-white"><div className="mx-auto max-w-6xl px-4 py-12"><h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>{text&&<p className="mt-3 max-w-xl text-white/75">{text}</p>}</div></div>}
export default function Async({s,empty,emptyText,children}:{s:Status;empty:boolean;emptyText:string;children:ReactNode}){
if(s==='loading')return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0,1,2].map(i=><div key={i} className="h-40 rounded-lg bg-forest/10"/>)}</div>;
if(s==='error')return <p className="rounded-lg bg-red-50 p-4 text-red-800">Could not load this content. Check your connection and refresh the page.</p>;
if(empty)return <p className="rounded-lg border border-dashed border-forest/30 p-8 text-center text-slate">{emptyText}</p>;return <>{children}</>}
