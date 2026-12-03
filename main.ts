import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output';
const[V,D,U,R,A,G,M]=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#CIRC!','#NAME?'].map(c=>({e:c}));
const er=v=>v&&v.e,fl=Math.floor;
let m;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([^\W\d][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const X=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:er(v)?v:typeof v=='boolean'?v?1:0:(m=X.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const S=v=>typeof v=='string'?v:v===null?'':er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:er(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(v,t)=>v===null?typeof t=='number'?0:typeof t=='string'?'':false:v;
const od=(a,b)=>{a=df(a,b);b=df(b,a);const x=rk(a),y=rk(b);if(x!==y)return Math.sign(x-y);if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const fin=x=>isFinite(x)?x:U;
const W=v=>er(v)?v:Math.trunc(v);
const EP=-25569;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){
const ts=[...src.matchAll(T)],g=[];
let i=0;
const op=v=>ts[i]?.[5]===v;
const LV=['=|<>|<|>|<=|>=','&','+-','*/','^',''];
const ex=d=>{let a=d>4?pc():ex(d+1);while(LV[d].includes(ts[i]?.[5])){const o=ts[i++][5];a=['b',o,a,ex(d+1)]}return a};
const pr=()=>{
const t=ts[i++];
if(t[1]!==undefined||t[2]!==undefined)return['l',t[1]!==undefined?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){
const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);
return['g',g[g.push([Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])])-1],p===q];
}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(op('(')){
i++;const a=[];
while(!op(')')){a.push(ex(0));if(op(','))i++}
i++;return['f',w,a];
}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
return['m',w];
}
if(t[5]==='('){const e=ex(0);i++;return e}
throw 0;
};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
return[ex(0),g];
}
function wb(text){
const cells={},Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));Fs.push(x)}
else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells[r*32+c]=x;
}
for(const f of Fs){const o=new Set();for(const q of f.a[1])for(const y of Fs)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])o.add(y);f.dp=[...o]}
const circ=new Set();
for(const f of Fs){const s=new Set(),q=[f];while(q.length&&!circ.has(f)){const x=q.pop();for(const y of x.dp)if(y===f)circ.add(f);else if(!s.has(y)){s.add(y);q.push(y)}}}
const get=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.f?x.v:circ.has(x)?G:x.v===undefined?x.v=ev(x.a[0])??0:x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(er(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(er(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||er(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
const ag=(a,f)=>{const x=nums(a);return er(x)?x:f(x)};
const sm=x=>x.reduce((s,v)=>s+v,0);
const Z=a=>W(N(ev(a)));
const vr=a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;return[v,q]};
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const m of a){const q=rc(m);if(q){for(const v of all(q))if(typeof v=='number')n++}else{const v=ev(m);if(v===+v||typeof v=='boolean'||(typeof v=='string'&&!er(N(v))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{
if(a.length<3||a.length>4)return V;
const w=vr(a);if(er(w))return w;const[v,q]=w;
const col=Z(a[2]);if(er(col))return col;
const ap=a.length===4?B(ev(a[3])):true;if(er(ap))return ap;
if(col<1||col>q[2]-q[0]+1)return col<1?V:R;
const k=lk(v,all([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return A;
return get(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
if(a.length<2||a.length>3)return V;
const q=rc(a[0]);if(!q)return V;
let row=Z(a[1]);if(er(row))return row;
let col=1;
if(a.length===3){col=Z(a[2]);if(er(col))return col}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}
if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)return row<1||col<1?V:R;
return get(q[0]+col-1,q[1]+row-1);
},
MATCH:a=>{
if(a.length<2||a.length>3)return V;
const w=vr(a);if(er(w))return w;const[v,q]=w;
let t=1;
if(a.length===3){t=Z(a[2]);if(er(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const k=lk(v,all(q),t);
return k<0?A:k+1;
},
CONCAT:a=>{let s='';for(const m of a){const q=rc(m);for(const v of q?all(q):[ev(m)]){const t=S(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=S(ev(a[0]));return er(t)?t:t.length},
DATE:a=>{
if(a.length!==3)return V;
const p=a.map(Z),e=p.find(er);if(e)return e;
const[y,mo,d]=p;
if(y<1900||y>9999)return U;
const t=y*12+(mo-1),yy=fl(t/12),s=Date.UTC(yy,t-yy*12,1)/864e5+(d-1)-EP;
return s<61||s>2958465?U:s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function sd(a,l){
if(a.length<1||a.length>2)return V;
const t=S(ev(a[0]));if(er(t))return t;
const n=a.length===2?Z(a[1]):1;if(er(n))return n;
if(n<0)return V;
return l?t.slice(0,n):t.slice(-n||t.length);
}
function pt(a,k){
if(a.length!==1)return V;
let n=N(ev(a[0]));if(er(n))return n;
n=fl(n);
if(n<61||n>2958465)return U;
return new Date((n+EP)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];
}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1][0],n[1][1]):V;
if(k==='m')return M;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return er(x)?x:x===0?0:-x}
if(k==='p'){const x=N(ev(n[1]));return er(x)?x:x/100}
if(k==='f')return n[1]in F?F[n[1]](n[2]):M;
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=S(a);if(er(s))return s;const t=S(b);return er(t)?t:s+t}
if('<>=<=>='.includes(op)){
if(er(a))return a;if(er(b))return b;
const o=od(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
}
const x=N(a);if(er(x))return x;const y=N(b);if(er(y))return y;
if(op==='/')return y===0?D:fin(x/y);
if(op==='^'){if(x===0)return y===0?U:y<0?D:0;const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
return fin({'+':x+y,'-':x-y,'*':x*y}[op]);
}
const fm=v=>er(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
return Fs.map(x=>x.ref+'\t'+fm(get(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I)){
const o=O+'/'+id;
mkdirSync(o,{recursive:true});
writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
