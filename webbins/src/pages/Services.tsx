import {where} from 'firebase/firestore';import {Link} from 'react-router-dom';import {useDocs} from '../lib/useDocs';import Async,{PageHeader} from '../components/Async';
type S={title:string;description:string;features?:string[];technologies?:string[];startingPrice?:number;timeline?:string};
export default function Services(){const {d,s}=useDocs<S>('services',where('active','==',true));
return <><PageHeader title="Services" text="Pick a service to request, or ask for something custom."/><div className="mx-auto max-w-6xl px-4 py-12"><Async s={s} empty={!d.length} emptyText="Services will appear here once they are published.">
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{d.map(x=><article key={x.id} className="flex flex-col rounded-xl border border-forest/10 bg-white p-6"><h2 className="font-display text-xl font-semibold">{x.title}</h2><p className="mt-2 text-slate">{x.description}</p>
{x.features&&<ul className="mt-3 list-disc pl-5 text-sm">{x.features.map(f=><li key={f}>{f}</li>)}</ul>}
<p className="mt-4 text-sm text-slate">{x.startingPrice!=null&&<>From ₱{x.startingPrice.toLocaleString()}</>}{x.timeline&&<> · {x.timeline}</>}</p><Link to={`/register?service=${x.id}`} className="btn-primary mt-auto self-start !mt-5">Request service</Link></article>)}</div></Async></div></>}
