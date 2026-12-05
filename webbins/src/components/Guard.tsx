import {Navigate} from 'react-router-dom';import {useAuth} from '../context/AuthContext';import {ReactNode} from 'react';
export default function Guard({need,children}:{need:'customer'|'admin';children:ReactNode}){const {user,role,loading}=useAuth();
if(loading)return <p className="p-10 text-slate">Loading…</p>;if(!user)return <Navigate to="/login" replace/>;
if(need==='admin'&&role!=='admin')return <Navigate to="/dashboard" replace/>;if(need==='customer'&&role==='admin')return <Navigate to="/admin" replace/>;return <>{children}</>}
