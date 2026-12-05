export const SLOTS=['0900','1000','1100','1300','1400','1500','1600'];
export const fmtSlot=(t:string)=>{const h=Number(t.slice(0,2));return `${h>12?h-12:h}:${t.slice(2)} ${h>=12?'PM':'AM'}`};
export const tomorrow=()=>{const d=new Date(Date.now()+864e5);return d.toISOString().slice(0,10)};
