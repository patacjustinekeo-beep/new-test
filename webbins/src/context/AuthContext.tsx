import {createContext,useContext,useEffect,useState,ReactNode} from 'react';import {onAuthStateChanged,User} from 'firebase/auth';import {auth} from '../lib/firebase';
type Role='customer'|'admin';interface Ctx{user:User|null;role:Role|null;loading:boolean}
const C=createContext<Ctx>({user:null,role:null,loading:true});export const useAuth=()=>useContext(C);
export function AuthProvider({children}:{children:ReactNode}){const [s,set]=useState<Ctx>({user:null,role:null,loading:true});
useEffect(()=>onAuthStateChanged(auth,async u=>{if(!u)return set({user:null,role:null,loading:false});
// Role comes ONLY from the server-set custom claim, never from user input or email.
const t=await u.getIdTokenResult(true);set({user:u,role:t.claims.admin===true?'admin':'customer',loading:false})}),[]);
return <C.Provider value={s}>{children}</C.Provider>}
