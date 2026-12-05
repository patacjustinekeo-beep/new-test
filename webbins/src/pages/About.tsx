import {useContent} from '../lib/useContent';import {Link} from 'react-router-dom';import {PageHeader} from '../components/Async';
// Edit these arrays to match what you can verify. Owner dashboard editing comes in a later phase.
const skills=['HTML','CSS','JavaScript','TypeScript','React','Firebase','Responsive web design','UI/UX design','Website optimization','AI-assisted development'];
export default function About(){const c=useContent();return <><PageHeader title="About Justine Keo Patac" text="Website Developer and Digital Solutions Creator"/><div className="mx-auto max-w-3xl px-4 py-12">
<p className="text-lg">{c.aboutIntro||'I build websites and web apps for businesses and individuals. My goal is clear communication, fast pages, and a site you can manage yourself.'}</p>
<h2 className="mt-10 font-display text-2xl font-bold">Skills and tools</h2><ul className="mt-4 flex flex-wrap gap-2">{(c.aboutSkills?.length?c.aboutSkills:skills).map(s=><li key={s} className="rounded-full bg-forest/10 px-3 py-1 text-sm">{s}</li>)}</ul>
<p className="mt-10 text-slate">Experience and education will be added here once you enter them.</p><Link to="/contact" className="btn-primary mt-6">Contact me</Link></div></>}
