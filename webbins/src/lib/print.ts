export function printCard(btn:HTMLElement){const a=btn.closest('article');if(!a)return window.print();a.classList.add('print-target');document.body.classList.add('printing-one');
const done=()=>{a.classList.remove('print-target');document.body.classList.remove('printing-one');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);window.print()}
