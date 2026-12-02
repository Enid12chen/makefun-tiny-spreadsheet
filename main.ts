import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],X=i=>({e:EC[i]}),IE=v=>v!==null&&typeof v==='object'&&typeof v.e==='string',FIN=x=>isFinite(x)?x:X(5),NT=/^\s*([+-]?(?:\d+\.?\d*)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v==='number'?v:v===null?0:IE(v)?v:typeof v==='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:X(1))(NT.exec(v));
const TT=v=>typeof v==='string'?v:v===null?'':IE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const TB=v=>typeof v==='boolean'?v:IE(v)?v:v===null?!1:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:X(1);
const RK=v=>v===+v?0:typeof v==='string'?1:2;
const ORD=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const ra=RK(a),rb=RK(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}const x=+a,y=+b;return x<y?-1:x>y?1:0;};
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const t=[];let m;RX.lastIndex=0;while((m=RX.exec(s))!==null)t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3]]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);return t;};
const parse=s=>{const T=tok(s);let i=0;const is=v=>T[i]&&T[i][0]===4&&T[i][1]===v,rc=s=>[s.charCodeAt(0)&31,+s.slice(1)],LV=['<><=>=','&','+-','*/','^',''],ex=p=>{let a=p===5?un():ex(p+1);while(T[i]&&T[i][0]===4&&LV[p].includes(T[i][1])){const o=T[i++][1];a=['B',o,a,ex(p+1)];}return a;},prim=()=>{const t=T[i++];if(t[0]===0||t[0]===1)return['L',t[1]];if(t[0]===2){const p=t[1].replaceAll('$','').split(':'),a=rc(p[0]),b=rc(p[1]||p[0]);return['G',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),p[1]===undefined];}if(t[0]===3){if(is('(')){i++;const a=[];if(!is(')')){a.push(ex(0));while(is(',')){i++;a.push(ex(0));}}i++;return['F',t[1],a];}return['L',t[1]==='TRUE'?!0:t[1]==='FALSE'?!1:X(3)];}const e=ex(0);i++;return e;},un=()=>{let a=is('-')||is('+')?['U',T[i++][1],un()]:prim();while(is('%')){i++;a=['U','%',a];}return a;};return ex(0);};
const CN=/^-?\d+(\.\d+)?$/,FV=v=>IE(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
const wb=text=>{
const M=new Map(),Os=[];
for(const l of text.split('\n')){if(!l)continue;const p=l.split('\t'),ref=p[0],s=p[1],x={ref,c:ref.charCodeAt(0)&31,r:+ref.slice(1)};if(s[0]==='='){x.a=parse(s.slice(1));Os.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:CN.test(s)?+s:s;M.set(x.r*32+x.c,x);}
const get=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.b)return X(6);if(x.v===undefined){x.b=1;x.v=ev(x.a)??0;x.b=0;}return x.v;};
const RC=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(get(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){if(n[0]==='G'){for(const v of RC(n)){if(IE(v))return v;if(v===+v)o.push(v);}}else{const v=TN(ev(n));if(IE(v))return v;o.push(v);}}return o;};
const LOOK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||IE(x)||IE(v)||RK(x)!==RK(v))continue;const o=ORD(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const C=(a,l,h)=>a.length<l||a.length>h;
const WN=a=>(v=>IE(v)?v:Math.trunc(v))(TN(ev(a)));
const AG=(a,f)=>{const x=nums(a);return IE(x)?x:f(x);};
const SIDE=(a,L)=>{if(C(a,1,2))return X(1);const t=TT(ev(a[0]));if(IE(t))return t;const n=a.length===2?WN(a[1]):1;if(IE(n))return n;if(n<0)return X(1);return L?t.slice(0,n):n===0?'':t.slice(-n);};
const PART=(a,k)=>{if(a.length!==1)return X(1);let n=TN(ev(a[0]));if(IE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return X(5);const d=new Date(Date.UTC(1899,11,30+n));return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const BN=(op,a,b)=>{if(op==='&')return(s=>IE(s)?s:(t=>IE(t)?t:s+t)(TT(b)))(TT(a));if(op[0]==='<'||op[0]==='>'||op==='='){if(IE(a))return a;if(IE(b))return b;const o=ORD(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=TN(a);if(IE(x))return x;const y=TN(b);if(IE(y))return y;return{'+':FIN(x+y),'-':FIN(x-y),'*':FIN(x*y),'/':y===0?X(0):FIN(x/y)}[op]??(x===0?(y===0?X(5):y<0?X(0):0):(p=>Number.isNaN(p)?X(5):FIN(p))(Math.pow(x,y)));};
const ev=n=>n[0]==='L'?n[1]:n[0]==='G'?(n[5]?get(n[1],n[2]):X(1)):n[0]==='U'?(v=>n[1]==='+'?v:(x=>IE(x)?x:n[1]==='%'?x/100:x===0?0:-x)(TN(v)))(ev(n[2])):n[0]==='F'?(FN[n[1]]?FN[n[1]](n[2]):X(3)):BN(n[1],ev(n[2]),ev(n[3]));
const FN={
SUM:a=>AG(a,x=>FIN(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>AG(a,x=>x.length?FIN(x.reduce((s,v)=>s+v,0)/x.length):X(0)),
MIN:a=>AG(a,x=>x.length?Math.min(...x):0),
MAX:a=>AG(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='G'){for(const v of RC(x))if(v===+v)n++;}else{const v=ev(x);if(v===+v||typeof v==='boolean')n++;else if(typeof v==='string'&&!IE(TN(v)))n++;}}return n;},
IF:a=>C(a,2,3)?X(1):(c=>IE(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):!1)(TB(ev(a[0]))),
VLOOKUP:a=>{if(C(a,3,4))return X(1);const v=ev(a[0]);if(IE(v))return v;if(v===null)return X(4);const q=a[1];if(q[0]!=='G')return X(1);const col=WN(a[2]);if(IE(col))return col;const ap=a.length===4?TB(ev(a[3])):!0;if(IE(ap))return ap;if(col<1)return X(1);if(col>q[3]-q[1]+1)return X(2);const k=LOOK(v,RC([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?X(4):get(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(C(a,2,3))return X(1);const q=a[0];if(q[0]!=='G')return X(1);let row=WN(a[1]);if(IE(row))return row;let col=a.length===3?WN(a[2]):1;if(IE(col))return col;if(a.length!==3&&q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return X(1);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return X(2);return get(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(C(a,2,3))return X(1);const v=ev(a[0]);if(IE(v))return v;if(v===null)return X(4);const q=a[1];if(q[0]!=='G')return X(1);let t=a.length===3?WN(a[2]):1;if(IE(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return X(4);const k=LOOK(v,RC(q),t);return k<0?X(4):k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]==='G'?RC(x):[ev(x)]){const t=TT(v);if(IE(t))return t;s+=t;}return s;},
LEFT:a=>SIDE(a,!0),
RIGHT:a=>SIDE(a,!1),
LEN:a=>a.length!==1?X(1):(t=>IE(t)?t:t.length)(TT(ev(a[0]))),
DATE:a=>{if(a.length!==3)return X(1);const p=a.map(x=>WN(x));for(const v of p)if(IE(v))return v;if(p[0]<1900||p[0]>9999)return X(5);const s=(Date.UTC(p[0],p[1]-1,p[2])+22091616e5)/864e5;return s>=61&&s<=2958465?s:X(5);},
YEAR:a=>PART(a,0),
MONTH:a=>PART(a,1),
DAY:a=>PART(a,2)
};
let out='';
for(const x of Os)out+=x.ref+'\t'+FV(get(x.c,x.r))+'\n';
return out;
};
for(const id of readdirSync(I)){const t=readFileSync(I+'/'+id+'/workbook.txt','utf8');mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(t));}
