import {printCard} from '../lib/print';import {php} from '../lib/money';import {Badge} from './Status';
export type Inv={id:string;number:string;title:string;customerName?:string;customerId:string;amount:number;paidAmount:number;dueDate?:string;status:string;notes?:string};
export type Pay={id:string;invoiceId:string;amount:number;method:string;paidOn?:string};
export const invStatus=(i:Inv)=>i.status==='Cancelled'?'Cancelled':i.paidAmount>=i.amount?'Paid':i.dueDate&&new Date(i.dueDate+'T23:59:59')<new Date()?'Overdue':i.paidAmount>0?'Partially Paid':'Unpaid';
export default function InvoiceCard({i,pays,children}:{i:Inv;pays:Pay[];children?:React.ReactNode}){const mine=pays.filter(p=>p.invoiceId===i.id);
return <article className="rounded-xl border border-forest/10 bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">{i.number} · {i.title}</h2><Badge s={invStatus(i)}/></div>{i.customerName&&<p className="text-sm text-slate">For {i.customerName}</p>}
<p className="mt-2 text-sm">Amount {php(i.amount)} · Paid {php(i.paidAmount)} · <b>Balance {php(Math.max(0,i.amount-i.paidAmount))}</b>{i.dueDate&&` · Due ${i.dueDate}`}</p>{i.notes&&<p className="mt-1 text-sm text-slate">{i.notes}</p>}
{mine.length>0&&<ul className="mt-3 text-sm text-slate">{mine.map(p=><li key={p.id}>{php(p.amount)} via {p.method}{p.paidOn&&` on ${p.paidOn}`}</li>)}</ul>}{children}<button onClick={e=>printCard(e.currentTarget)} className="no-print mt-3 block text-sm text-slate underline">Print or save as PDF</button></article>}
