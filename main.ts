import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const E=v=>v&&v.e,TH=c=>{throw{e:c}},fin=x=>{if(!isFinite(x))TH(NU);return x};
const R=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[4]?100:1):TH(VL))(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??TH(VL);
const K=v=>({number:0,string:1})[typeof v]??2;
const Z=(v,w)=>v===null?({number:0,string:''}[typeof w]??false):v;
const Q=(a,b)=>{a=Z(a,b);b=Z(b,a);let x=K(a),y=K(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const WH=Math.trunc;
const W=q=>q[1]%32-q[0]%32+1,H=q=>(q[1]/32|0)-(q[0]/32|0)+1,CK=(q,r,c)=>(((q/32)|0)+r)*32+q%32+c;
let s='',i=0,M;
const sp=()=>{while(s[i]<=' ')i++};
const RR=/\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?(?![A-Za-z0-9_.(])/y;
const ref=()=>{RR.lastIndex=i;let m=RR.exec(s);if(!m)return null;i=RR.lastIndex;let a=m[1].charCodeAt(0)-64,b=+m[2];if(m[3]===undefined)return['r',b*32+a];let c=m[3].charCodeAt(0)-64,d=+m[4];return['g',Math.min(b,d)*32+Math.min(a,c),Math.max(b,d)*32+Math.max(a,c)]};
const prim=()=>{let c=s[i];if(c>='0'&&c<='9'){let m=/^\d+\.?\d*/.exec(s.slice(i));i+=m[0].length;return['l',+m[0]]}if(c==='"'){let o='';i++;while(s[i]){c=s[i++];if(c==='"'){if(s[i]==='"'){o+='"';i++}else break}else o+=c}return['l',o]}if(c==='('){i++;let a=cmp();sp();i++;return a}if(/[\$A-Z]/.test(c)){let r=ref();if(r)return r}if(/[A-Za-z_]/.test(c||'')){let j=i;while(/[A-Za-z0-9_.]/.test(s[i]||''))i++;let w=s.slice(j,i).toUpperCase();sp();if(s[i]==='('){i++;let a=[];sp();while(s[i]!==')'){a.push(cmp());sp();if(s[i]===',')i++}i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w]}throw 0};
const un=()=>{sp();let c=s[i];if(/[-+]/.test(c)){i++;return['u',c,un()]}let a=prim();for(;;){sp();if(s[i]==='%'){i++;a=['u','%',a]}else break}return a};
const bin=(nx,ops)=>()=>{let a=nx();for(;;){sp();let o=s[i]+s[i+1];if(ops.includes(o))i+=2;else if(ops.includes(o=s[i]))i++;else break;a=['b',o,a,nx()]}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),['+','-']),'&'),'<><=>==<>');
const P=t=>{s=t;i=0;let a=cmp();sp();if(i<s.length)throw 0;return a};
const val=k=>{let x=M.get(k);if(!x)return null;if(!x.f)return x.v;if(x.v==null){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v};
const RC=([k,a,b])=>k==='g'?[a,b]:k==='r'?[a,a]:null;
const RI=(a,b,f)=>{for(let r=a/32|0;r<=b/32|0;r++)for(let c=a%32;c<=b%32;c++)f(r*32+c)};
const CO=(a,b)=>{let o=[];RI(a,b,k=>o.push(val(k)));return o};
const numS=a=>{let o=[];for(let x of a){let q=RC(x);if(q)o.push(...CO(q[0],q[1]).filter(v=>{if(E(v))throw v;return v===+v}));else o.push(N(ev(x)))}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||E(x)||E(v)||K(x)!==K(v))continue;let o=Q(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
const SD=(a,l)=>{let t=T(ev(a[0])),n=a[1]?WH(N(ev(a[1]))):1;return l?t.slice(0,n):t.slice(-n)};
const PT=(a,k)=>{let n=N(ev(a[0]))|0;if(n<61||n>2958465)TH(NU);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:a=>fin(numS(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{let x=numS(a);if(!x.length)TH(DV);return fin(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>{let x=numS(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=numS(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let q=RC(x);if(q){for(let v of CO(q[0],q[1]))if(v===+v)n++}else{try{let v=ev(x);if(v!==null){N(v);n++}}catch(e){if(E(e))continue;throw e}}}return n},
IF:a=>{let c=B(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{let v=ev(a[0]);if(v===null)TH(NA);let q=RC(a[1]),c=WH(N(ev(a[2]))),p=a[3]?B(ev(a[3])):true,w=W(q);if(c<1)TH(VL);if(c>w)TH(RF);let k=LK(v,CO(q[0],q[1]-w+1),p?1:0);if(k<0)TH(NA);return val(CK(q[0],k,c-1))},
INDEX:a=>{let q=RC(a[0]),r=WH(N(ev(a[1]))),c=1,h=H(q),w=W(q);if(a[2])c=WH(N(ev(a[2])));else if(h===1&&w>1){c=r;r=1}if(r<1||c<1)TH(VL);if(r>h||c>w)TH(RF);return val(CK(q[0],r-1,c-1))},
MATCH:a=>{let v=ev(a[0]);if(v===null)TH(NA);let q=RC(a[1]),t=1;if(a[2])t=Math.sign(WH(N(ev(a[2]))));let k=LK(v,CO(q[0],q[1]),t);if(k<0)TH(NA);return k+1},
CONCAT:a=>{let s='';for(let x of a){let q=RC(x);for(let v of q?CO(q[0],q[1]):[ev(x)]){if(E(v))throw v;s+=T(v)}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>T(ev(a[0])).length,
DATE:a=>{let p=a.map(x=>WH(N(ev(x))));if(p[0]<1900||p[0]>9999)TH(NU);let mo=p[0]*12+p[1]-1,yy=mo/12|0,s2=Date.UTC(yy+400,mo%12,1)/864e5+p[2]-120529;if(!(s2>=61&&s2<=2958465))TH(NU);return s2},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const bi=(op,a,b)=>{if(op==='&')return T(a)+T(b);if('<>=<><=>='.includes(op)){let o=Q(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}let x=N(a),y=N(b);if(op==='/'){if(y===0)TH(DV);return fin(x/y)}if(op==='^'){if(x===0&&y===0)TH(NU);if(x===0&&y<0)TH(DV);let p=x**y;if(p!==p)TH(NU);return fin(p)}return fin(op==='+'?x+y:op==='-'?x-y:x*y)};
const ev=([k,a,b,c])=>{if(k==='l')return a;if(k==='r'){let v=val(a);if(E(v))throw v;return v}if(k==='g')TH(VL);if(k==='m')TH(NM);if(k==='u'){let v=ev(b);return a==='%'?N(v)/100:a==='+'?v:(v=N(v))===0?0:-v}if(k==='f'){let f=FN[a];return f?f(b):TH(NM)}return bi(a,ev(b),ev(c))};
const NS=a=>{let o=[];const w=([k,a,b,c])=>{if(k==='r'){let x=M.get(a);if(x&&x.f)o.push(a)}else if(k==='g'){RI(a,b,j=>{let x=M.get(j);if(x&&x.f)o.push(j)})}else for(let x of k==='b'?[b,c]:k==='u'?[b]:k==='f'?b:[])w(x)};w(a);return o};
const con=ct=>ct[0]==="'"?ct.slice(1):({TRUE:true,FALSE:false})[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);
const FV=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v??0);
for(let id of readdirSync(I)){try{
let t=readFileSync(I+'/'+id+'/workbook.txt','utf8');
M=new Map();
for(let l of t.split('\n')){if(!l)continue;let[rf,ct]=l.split('\t'),k=rf.slice(1)*32+rf.charCodeAt(0)-64;M.set(k,ct[0]==='='?{f:1,a:P(ct.slice(1)),r:rf}:{f:0,v:con(ct)})}
for(let [k,x] of M){if(!x.f)continue;let seen=new Set(),st=NS(x.a);for(let w2;w2=st.pop();){if(w2===k){x.v={e:CI};break}if(seen.has(w2))continue;seen.add(w2);st.push(...NS(M.get(w2).a))}}
let out='';
for(let [k,x] of M)if(x.f)out+=x.r+'\t'+FV(val(k))+'\n';
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',out);
}catch(e){}}
