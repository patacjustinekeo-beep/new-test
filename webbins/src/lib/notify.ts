import {addDoc,collection,serverTimestamp} from 'firebase/firestore';import {db} from './firebase';
// Owner-side helper: writes an in-app notification for a customer. Never blocks the main action.
export const notify=(userId:string|undefined,text:string,link:string)=>{if(!userId)return;addDoc(collection(db,'notifications'),{userId,text,link,read:false,createdAt:serverTimestamp()}).catch(()=>{})};
