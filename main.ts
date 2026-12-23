import{readFileSync}from'fs'
let r=readFileSync(0,'utf8').split('\n');if(!r.at(-1))r.pop()
let k=(s='')=>s.split(/(\d+)/).map(x=>/\d/.test(x)?x.padStart(20,'0'):x).join('\0')
console.log(r.map(x=>[k(x.split('\t')[1]),x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(x=>x[1]).join('\n'))
