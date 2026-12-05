// Shrinks a photo in the browser so it can be stored inside Firestore (no paid Storage plan needed).
export async function shrink(file:File,max=900,q=0.7):Promise<string>{const url=URL.createObjectURL(file);try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});
const r=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d')!.drawImage(im,0,0,c.width,c.height);
let out=c.toDataURL('image/jpeg',q);if(out.length>380000)out=c.toDataURL('image/jpeg',0.45);if(out.length>380000)throw new Error('too big');return out}finally{URL.revokeObjectURL(url)}}
