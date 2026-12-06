import {doc,getDoc} from 'firebase/firestore';import {useEffect,useState} from 'react';import {db} from './firebase';
export type Content={heroTitle?:string;heroText?:string;heroImage?:string;aboutIntro?:string;aboutSkills?:string[];contactEmail?:string;facebook?:string;instagram?:string;linkedin?:string;github?:string};
let p:Promise<Content>|null=null; // fetched once per visit and shared by every page
export const useContent=()=>{const [c,setC]=useState<Content>({});useEffect(()=>{if(!p)p=getDoc(doc(db,'siteContent','main')).then(s=>(s.data()||{}) as Content).catch(()=>({}));(p as Promise<Content>).then(setC)},[]);return c};
