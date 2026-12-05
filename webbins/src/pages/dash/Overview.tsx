import {where} from 'firebase/firestore';import {Link} from 'react-router-dom';import {useAuth} from '../../context/AuthContext';import {useDocs} from '../../lib/useDocs';import Async from '../../components/Async';
type P={status:string};
export default function Overview(){const {user}=useAuth();const uid=user!.uid;const pr=useDocs<P>('projects',where('customerId','==',uid));const rq=useDocs<P>('projectRequests',where('customerId','==',uid));
const stats=[['Active projects',pr.d.filter(p=>!['Completed','Cancelled'].includes(p.status)).length],['Completed projects',pr.d.filter(p=>p.status==='Completed').length],['Pending requests',rq.d.filter(r=>['New','Under Review','Needs More Information','Quotation Sent'].includes(r.status)).length]] as const;
const s=pr.s==='error'||rq.s==='error'?'error':pr.s==='loading'||rq.s==='loading'?'loading':'ok';
return <div className="mx-auto max-w-4xl"><h1 className="font-display text-2xl font-bold">Welcome, {user?.displayName||'there'}</h1><div className="mt-6"><Async s={s} empty={false} emptyText="">
<div className="grid gap-4 sm:grid-cols-3">{stats.map(([l,n])=><div key={l} className="rounded-xl border border-forest/10 bg-white p-5"><p className="text-3xl font-bold text-forest">{n}</p><p className="text-sm text-slate">{l}</p></div>)}</div>
{!pr.d.length&&!rq.d.length&&<p className="mt-6">You have no projects yet. <Link to="/dashboard/request" className="font-medium text-emerald underline">Request your first website</Link>.</p>}</Async></div></div>}
