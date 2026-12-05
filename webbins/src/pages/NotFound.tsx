import {Link} from 'react-router-dom';
export default function NotFound(){return <div className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="font-display text-4xl font-bold">Page not found</h1><p className="mt-3 text-slate">That page does not exist or was moved.</p><Link to="/" className="btn-primary mt-6">Back to home</Link></div>}
