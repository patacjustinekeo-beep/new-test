import {useEffect,useState} from 'react';import {collection,getDocs,query,QueryConstraint} from 'firebase/firestore';import {db} from './firebase';
export type Status='loading'|'ok'|'error';
// One-time fetch (no live listener) keeps public pages cheap on weak devices.
export function useDocs<T>(col:string,...c:QueryConstraint[]){const [d,setD]=useState<(T&{id:string})[]>([]);const [s,setS]=useState<Status>('loading');
useEffect(()=>{getDocs(query(collection(db,col),...c)).then(r=>{setD(r.docs.map(x=>({id:x.id,...x.data()}) as T&{id:string}));setS('ok')}).catch(()=>setS('error'))},[col]);return{d,s}}
