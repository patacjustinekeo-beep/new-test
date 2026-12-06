import {FormEvent,useState} from 'react';import {Link,Navigate,useNavigate} from 'react-router-dom';
import {createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,signInWithEmailAndPassword,updateProfile,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
import {doc,getDoc,serverTimestamp,setDoc} from 'firebase/firestore';import {auth,db} from '../lib/firebase';import Field from '../components/Field';import Logo from '../components/Logo';import {useAuth} from '../context/AuthContext';
const msg=(c:string)=>c==='auth/email-already-in-use'?'That email already has an account. Log in instead.':c==='auth/weak-password'?'Use a password of at least 8 characters.':c==='auth/too-many-requests'?'Too many attempts. Try again later.':'Email or password is incorrect.';
function Shell({title,children}:{title:string;children:React.ReactNode}){return <div className="mx-auto max-w-sm px-4 py-14"><div className="rounded-2xl border border-white/60 bg-white p-6"><Logo/><h1 className="mt-6 font-display text-2xl font-bold">{title}</h1><div className="mt-6">{children}</div></div></div>}
type Mode='login'|'register'|'forgot';
export default function Auth({mode}:{mode:Mode}){const a=useAuth();const nav=useNavigate();const [busy,setBusy]=useState(false);const [err,setErr]=useState('');const [info,setInfo]=useState('');
async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;const f=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;setErr('');
if(!/^\S+@\S+\.\S+$/.test(f.email))return setErr('Enter a valid email address.');
if(mode==='register'&&(f.name.trim().length<2||f.password.length<8))return setErr('Enter your name and a password of at least 8 characters.');
setBusy(true);try{
if(mode==='forgot'){await sendPasswordResetEmail(auth,f.email);setInfo('If an account exists for that email, a reset link was sent.')}
else if(mode==='register'){const c=await createUserWithEmailAndPassword(auth,f.email,f.password);await updateProfile(c.user,{displayName:f.name.trim()});
await setDoc(doc(db,'users',c.user.uid),{uid:c.user.uid,fullName:f.name.trim(),email:f.email,role:'customer',accountStatus:'active',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
await sendEmailVerification(c.user);nav('/dashboard')}
else{const c=await signInWithEmailAndPassword(auth,f.email,f.password);const t=await c.user.getIdTokenResult(true);nav(t.claims.admin===true?'/admin':'/dashboard')}
}catch(x:any){setErr(msg(x?.code||''))}finally{setBusy(false)}}
if(!a.loading&&a.user&&!busy)return <Navigate to={a.role==='admin'?'/admin':'/dashboard'} replace/>;
async function google(){if(busy)return;setErr('');setBusy(true);try{const c=await signInWithPopup(auth,new GoogleAuthProvider());const r=doc(db,'users',c.user.uid);if(!(await getDoc(r)).exists())await setDoc(r,{uid:c.user.uid,fullName:c.user.displayName||'Customer',email:c.user.email,role:'customer',accountStatus:'active',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});const t=await c.user.getIdTokenResult(true);nav(t.claims.admin===true?'/admin':'/dashboard')}catch{setErr('Google sign-in was cancelled or failed.')}finally{setBusy(false)}}
const T={login:'Log in',register:'Create your account',forgot:'Reset your password'}[mode];
return <Shell title={T}><form onSubmit={submit} noValidate className="space-y-4">{mode==='register'&&<Field name="name" label="Full name" autoComplete="name"/>}<Field name="email" type="email" label="Email" autoComplete="email"/>
{mode!=='forgot'&&<Field name="password" type="password" label="Password" autoComplete={mode==='login'?'current-password':'new-password'}/>}
{err&&<p role="alert" className="text-sm text-red-700">{err}</p>}{info&&<p role="status" className="text-sm text-emerald">{info}</p>}
<button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy?'Please wait…':mode==='forgot'?'Send reset link':T}</button></form>
{mode!=='forgot'&&<button type="button" onClick={google} disabled={busy} className="btn-ghost mt-3 w-full">Continue with Google</button>}<p className="mt-4 space-x-3 text-sm">{mode==='login'&&<><Link className="text-emerald underline" to="/register">Create account</Link><Link className="text-emerald underline" to="/forgot-password">Forgot password?</Link></>}{mode!=='login'&&<Link className="text-emerald underline" to="/login">Back to log in</Link>}</p></Shell>}
