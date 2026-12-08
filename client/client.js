/* zero-db-tool 客户端产物：由 scripts/build-client.mjs 生成，勿手改。 */
window.__ModuleLoader__.load({
	id: "zero-db-tool",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		"use strict";var an=Object.create;var ge=Object.defineProperty;var on=Object.getOwnPropertyDescriptor;var rn=Object.getOwnPropertyNames;var sn=Object.getPrototypeOf,dn=Object.prototype.hasOwnProperty;var ln=(n,a)=>{for(var s in a)ge(n,s,{get:a[s],enumerable:!0})},it=(n,a,s,i)=>{if(a&&typeof a=="object"||typeof a=="function")for(let p of rn(a))!dn.call(n,p)&&p!==s&&ge(n,p,{get:()=>a[p],enumerable:!(i=on(a,p))||i.enumerable});return n};var dt=(n,a,s)=>(s=n!=null?an(sn(n)):{},it(a||!n||!n.__esModule?ge(s,"default",{value:n,enumerable:!0}):s,n)),cn=n=>it(ge({},"__esModule",{value:!0}),n);var Qn={};ln(Qn,{apply:()=>Jn,inject:()=>$n});module.exports=cn(Qn);var B=dt(require("react"),1);var r=dt(require("react"),1);var bn="/zero-db-tool/api";async function z(n,a){let s=await fetch(bn+n,{credentials:"same-origin",...a,headers:{...a?.body?{"Content-Type":"application/json"}:{},...a?.headers??{}}}),i=null;try{i=await s.json()}catch{i=null}let p=i;if(!s.ok||p?.ok===!1)throw new Error(p?.error?.message??`HTTP ${s.status}`);return i}var T={version:()=>z("/version"),list:()=>z("/connections"),add:n=>z("/connections",{method:"POST",body:JSON.stringify(n)}),update:(n,a)=>z(`/connections/${encodeURIComponent(n)}`,{method:"PATCH",body:JSON.stringify(a)}),remove:n=>z(`/connections/${encodeURIComponent(n)}`,{method:"DELETE"}),test:n=>z(`/connections/${encodeURIComponent(n)}/test`,{method:"POST",body:"{}"}),catalog:(n,a)=>z(`/connections/${encodeURIComponent(n)}/browse${a?`?database=${encodeURIComponent(a)}`:""}`),browse:(n,a,s,i,p)=>z(`/connections/${encodeURIComponent(n)}/browse?table=${encodeURIComponent(a)}&page=${s}&pageSize=${i}${p?`&database=${encodeURIComponent(p)}`:""}`),query:(n,a,s)=>z(`/connections/${encodeURIComponent(n)}/query`,{method:"POST",body:JSON.stringify({sql:a,maxRows:500,...s?{database:s}:{}})}),indexes:(n,a,s)=>z(`/connections/${encodeURIComponent(n)}/indexes?table=${encodeURIComponent(a)}${s?`&database=${encodeURIComponent(s)}`:""}`),execute:(n,a,s)=>z(`/connections/${encodeURIComponent(n)}/execute`,{method:"POST",body:JSON.stringify({sql:a,...s?.database?{database:s.database}:{},...s?.confirmationId?{confirmationId:s.confirmationId}:{}})}),health:()=>z("/health"),exportAll:()=>z("/export"),importAll:(n,a)=>z("/import",{method:"POST",body:JSON.stringify({document:n,conflict:a})})};function A(n,a){try{let s=document.createElement("div");s.style.color=`var(${n})`,s.style.display="none",document.body.appendChild(s);let i=getComputedStyle(s).color;return s.remove(),i&&i!=="rgba(0, 0, 0, 0)"?i:a}catch{return a}}function he(n){let a=/^rgba?\(([^)]+)\)$/i.exec(n.trim());if(!a)return null;let s=a[1].split(/[,\s/]+/).filter(Boolean).map(Number);return s.length<3||s.some(i=>Number.isNaN(i))?null:[s[0],s[1],s[2],s.length>3?s[3]:1]}function Ae(n,a){let s=he(n),i=he(a)??[255,255,255,1];if(!s)return a;let p=Math.min(Math.max(s[3],0),1),l=(k,m)=>Math.round(k*p+m*(1-p));return`rgb(${l(s[0],i[0])}, ${l(s[1],i[1])}, ${l(s[2],i[2])})`}function pn(){try{let n=getComputedStyle(document.documentElement).colorScheme;return n.includes("dark")?!0:n.includes("light")?!1:window.matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}}function un(n){let a=he(n);if(!a)return"#ffffff";let[s,i,p]=a;return(.299*s+.587*i+.114*p)/255>.62?"#1a1a1a":"#ffffff"}var mn={base:"#f5f6f7",layer:"#ffffff"},wn={base:"#161616",layer:"#1f1f1f"};function bt(){let n=pn(),a=n?wn:mn,s=Ae(A("--dsw-alias-bg-base",a.base),a.base),i=Ae(A("--dsw-alias-bg-layer-1",a.layer),s),p=A("--dsw-alias-button-primary-fill",n?"#f5f5f5":"#1f1f1f"),l=he(p)?.[3]===0?n?"#f5f5f5":"#1f1f1f":Ae(p,n?"#f5f5f5":"#1f1f1f");return{dark:n,vars:{"--dbw-base":s,"--dbw-layer":i,"--dbw-layer-2":n?"#262626":"#f0f1f3","--dbw-text":A("--dsw-alias-label-primary",n?"#f2f3f5":"#1a1a1a"),"--dbw-muted":A("--dsw-alias-label-secondary",n?"#9aa3ad":"#6b7280"),"--dbw-border":A("--dsw-alias-border-l3",n?"#3a3a3a":"#e2e3e6"),"--dbw-border-soft":A("--dsw-alias-border-l1",n?"#2a2a2a":"#ececee"),"--dbw-accent":l,"--dbw-accent-fg":un(l),"--dbw-ok":A("--dsw-alias-state-success-primary","#2e9d4f"),"--dbw-bad":A("--dsw-alias-state-error-primary","#d92d20"),"--dbw-sel":n?"#2d2d2d":"#eceef1","--dbw-head":n?"#232323":"#fafafa","--dbw-zebra":n?"#1b1b1b":"#fcfcfd","--dbw-shadow":n?"0 10px 28px rgba(0, 0, 0, 0.55)":"0 10px 28px rgba(15, 23, 42, 0.12)"}}}var fe=null,lt=!1,We=!1,Fe=new Set;function ct(){if(We)return;We=!0;let n=()=>{We=!1,fe=bt();for(let a of Fe)a()};typeof requestAnimationFrame=="function"?requestAnimationFrame(n):setTimeout(n,16)}function pt(){if(!(lt||typeof window>"u")){lt=!0;try{let n=new MutationObserver(ct);n.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme","data-dsw-theme","color-scheme"]}),document.body&&n.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]})}catch{}try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ct)}catch{}}}function G(){return pt(),fe||(fe=bt()),fe}function ve(n){return pt(),Fe.add(n),()=>{Fe.delete(n)}}var e=require("react/jsx-runtime"),ut="zero-db-tool.sql-history",mt="zero-db-tool.tree-width",Se=168,Re=44,xe=28,He=26,oe={sqlite:{label:"SQLite"},postgres:{label:"PostgreSQL"},mysql:{label:"MySQL"}},wt=[],gt=[],ye=[];function J(n){if(n==null)return"NULL";if(typeof n=="string")return n;if(typeof n=="number"||typeof n=="boolean"||typeof n=="bigint")return String(n);if(n instanceof Date)return n.toISOString();try{return JSON.stringify(n)??String(n)}catch{return String(n)}}function ft(n){let a=0;for(let s of n)a+=/[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(s)?12.5:6.8;return a}function ht(n,a,s=24){let i=ft(n)+26,p=Math.min(a.length,s);for(let l=0;l<p;l+=1){let k=ft(J(a[l]?.[n]));k>i&&(i=k)}return Math.max(88,Math.min(320,Math.round(i+22)))}function vt(n){if(n.engine==="sqlite")return n.path??"";if(n.mode==="url-env")return"env:"+(n.urlEnv??"");let a=n.port?":"+n.port:"";return(n.host??"")+a+(n.database?"/"+n.database:"")}function xt(n,a){let s=i=>/[",\n]/.test(i)?'"'+i.replace(/"/g,'""')+'"':i;return[n.map(s).join(","),...a.map(i=>n.map(p=>s(J(i[p]))).join(","))].join(`
		`)+`
		`}function Ke(n,a,s="text/csv;charset=utf-8"){let i=URL.createObjectURL(new Blob([a],{type:s})),p=document.createElement("a");p.href=i,p.download=n,p.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function yt(n,a){try{let s=localStorage.getItem(n);return s?JSON.parse(s):a}catch{return a}}function R({children:n,size:a=13}){return(0,e.jsx)("svg",{width:a,height:a,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n})}var Te=()=>(0,e.jsxs)(R,{size:14,children:[(0,e.jsx)("ellipse",{cx:"8",cy:"3.6",rx:"5",ry:"2"}),(0,e.jsx)("path",{d:"M3 3.6v8.8c0 1.1 2.24 2 5 2s5-.9 5-2V3.6"}),(0,e.jsx)("path",{d:"M3 8c0 1.1 2.24 2 5 2s5-.9 5-2"})]}),je=()=>(0,e.jsxs)(R,{size:12,children:[(0,e.jsx)("rect",{x:"2.5",y:"3",width:"11",height:"10",rx:"1.6"}),(0,e.jsx)("path",{d:"M2.5 6.4h11M6.6 6.4V13"})]}),gn=()=>(0,e.jsxs)(R,{size:12,children:[(0,e.jsx)("path",{d:"M1.6 8S4 4.2 8 4.2 14.4 8 14.4 8 12 11.8 8 11.8 1.6 8 1.6 8Z"}),(0,e.jsx)("circle",{cx:"8",cy:"8",r:"1.7"})]}),fn=()=>(0,e.jsxs)(R,{size:11,children:[(0,e.jsx)("circle",{cx:"7",cy:"7",r:"3.9"}),(0,e.jsx)("path",{d:"M10 10l3 3"})]}),kt=({spinning:n})=>(0,e.jsxs)("svg",{className:n?"dbw-spin":void 0,width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,e.jsx)("path",{d:"M13.2 8a5.2 5.2 0 1 1-1.6-3.75"}),(0,e.jsx)("path",{d:"M13.4 2.6v3.1h-3.1"})]}),hn=()=>(0,e.jsxs)(R,{size:14,children:[(0,e.jsx)("circle",{cx:"3.4",cy:"8",r:"0.9",fill:"currentColor",stroke:"none"}),(0,e.jsx)("circle",{cx:"8",cy:"8",r:"0.9",fill:"currentColor",stroke:"none"}),(0,e.jsx)("circle",{cx:"12.6",cy:"8",r:"0.9",fill:"currentColor",stroke:"none"})]}),Nt=()=>(0,e.jsx)(R,{size:12,children:(0,e.jsx)("path",{d:"M8 3.2v9.6M3.2 8h9.6"})}),vn=()=>(0,e.jsx)(R,{size:11,children:(0,e.jsx)("path",{d:"M6.2 3.6 10.6 8l-4.4 4.4"})}),xn=()=>(0,e.jsx)(R,{size:11,children:(0,e.jsx)("path",{d:"M3.6 6.2 8 10.6l4.4-4.4"})}),ke=()=>(0,e.jsxs)(R,{size:13,children:[(0,e.jsx)("path",{d:"M8 2.6v7.2"}),(0,e.jsx)("path",{d:"M5.2 7.2 8 10l2.8-2.8"}),(0,e.jsx)("path",{d:"M3 12.6h10"})]}),yn=()=>(0,e.jsx)("svg",{width:"11",height:"11",viewBox:"0 0 16 16",fill:"currentColor","aria-hidden":"true",children:(0,e.jsx)("path",{d:"M4.6 2.9 12.4 8l-7.8 5.1z"})}),kn=()=>(0,e.jsxs)(R,{size:12,children:[(0,e.jsx)("rect",{x:"5.4",y:"5.4",width:"8",height:"8",rx:"1.6"}),(0,e.jsx)("path",{d:"M10.4 5.4V4A1.6 1.6 0 0 0 8.8 2.4H4A1.6 1.6 0 0 0 2.4 4v4.8A1.6 1.6 0 0 0 4 10.4h1.4"})]}),Nn=()=>(0,e.jsxs)(R,{size:13,children:[(0,e.jsx)("path",{d:"M3 4.4h10"}),(0,e.jsx)("path",{d:"M6.2 4.4V3.1h3.6v1.3"}),(0,e.jsx)("path",{d:"M4.4 4.4l.6 8.2c0 .5.4.9.9.9h4.2c.5 0 .9-.4.9-.9l.6-8.2"})]}),Cn=()=>(0,e.jsx)(R,{size:13,children:(0,e.jsx)("path",{d:"M11 2.6 13.4 5 6.4 12H4v-2.4z"})}),Sn=()=>(0,e.jsx)(R,{size:13,children:(0,e.jsx)("path",{d:"M9.2 1.6 4 9.2h3.4L6.8 14.4 12 6.8H8.6z"})}),Mt=()=>(0,e.jsx)(R,{size:13,children:(0,e.jsx)("path",{d:"M4 4l8 8M12 4l-8 8"})}),Rn=()=>(0,e.jsxs)(R,{size:12,children:[(0,e.jsx)("rect",{x:"2.5",y:"3",width:"11",height:"10",rx:"1.6"}),(0,e.jsx)("path",{d:"M8 3v10M2.5 6.4h11"})]}),Tn=()=>(0,e.jsx)(R,{size:12,children:(0,e.jsx)("path",{d:"M6 4.4 2.4 8 6 11.6M10 4.4 13.6 8 10 11.6"})}),Ct=()=>(0,e.jsx)(R,{size:11,children:(0,e.jsx)("path",{d:"M10.4 3.6 6 8l4.4 4.4"})}),St=()=>(0,e.jsx)(R,{size:11,children:(0,e.jsx)("path",{d:"M5.6 3.6 10 8l-4.4 4.4"})}),Mn=()=>(0,e.jsxs)(R,{size:13,children:[(0,e.jsx)("path",{d:"M8 2.2 2.4 5.2 8 8.2l5.6-3z"}),(0,e.jsx)("path",{d:"M2.4 8.2 8 11.2l5.6-3"}),(0,e.jsx)("path",{d:"M2.4 11.2 8 14.2l5.6-3"})]});var En=0,Q=[],$e=new Set;function Rt(){for(let n of $e)n(Q)}function Ue(n,a){let s={id:++En,tone:n,text:a};Q=[...Q,s].slice(-3),Rt(),setTimeout(()=>{Q=Q.filter(i=>i.id!==s.id),Rt()},2600)}var h={success:n=>Ue("ok",n),error:n=>Ue("bad",n),info:n=>Ue("info",n)};function zn(){let n=(0,r.useSyncExternalStore)(a=>($e.add(a),()=>{$e.delete(a)}),()=>Q,()=>Q);return n.length===0?null:(0,e.jsx)("div",{className:"dbw-toasts",role:"status","aria-live":"polite",children:n.map(a=>(0,e.jsx)("div",{className:"dbw-toast","data-tone":a.tone,children:a.text},a.id))})}var In=0,H=null,Je=new Set;function Et(){for(let n of Je)n()}function Tt(n){return new Promise(a=>{H&&H.resolve(!1),H={request:{...n,id:++In},resolve:a},Et()})}function Ne(n){let a=H;H=null,Et(),a?.resolve(n)}function Ln(){(0,r.useSyncExternalStore)(a=>(Je.add(a),()=>{Je.delete(a)}),()=>H?.request.id??0,()=>H?.request.id??0);let n=H;return(0,r.useEffect)(()=>{if(!n)return;let a=s=>{s.key==="Escape"&&Ne(!1)};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[n]),n?(0,e.jsx)("div",{className:"dbw-mask",onMouseDown:a=>{a.target===a.currentTarget&&Ne(!1)},children:(0,e.jsxs)("div",{className:"dbw-dialog",role:"dialog","aria-modal":"true",style:{width:"min(520px, 100%)"},children:[(0,e.jsxs)("div",{className:"dbw-dialog-head",children:[n.request.title,(0,e.jsx)("span",{className:"dbw-grow"})]}),(0,e.jsx)("div",{className:"dbw-dialog-body",children:n.request.body}),(0,e.jsxs)("div",{className:"dbw-dialog-foot",children:[(0,e.jsx)("button",{type:"button",className:"dbw-btn",onClick:()=>Ne(!1),children:"\u53D6\u6D88"}),(0,e.jsx)("button",{type:"button",className:"dbw-btn","data-tone":"primary",onClick:()=>Ne(!0),children:n.request.okText})]})]})}):null}function zt(n,a,s,i=6){let[p,l]=(0,r.useState)({start:0,end:Math.min(n,40)}),k=(0,r.useCallback)(()=>{let m=s.current;if(!m)return;let w=Math.max(0,Math.floor(m.scrollTop/a)-i),c=Math.ceil(m.clientHeight/a)+i*2,C=Math.min(n,w+c);l(P=>P.start===w&&P.end===C?P:{start:w,end:C})},[n,i,a,s]);return(0,r.useEffect)(()=>{let m=s.current;if(!m)return;k(),m.addEventListener("scroll",k,{passive:!0});let w=new ResizeObserver(k);return w.observe(m),()=>{m.removeEventListener("scroll",k),w.disconnect()}},[k,s]),p}function Ce(n){let{columns:a,rows:s,rowNumber:i=!0,selectedIndex:p,onRowClick:l,empty:k,loading:m,resetKey:w}=n,c=(0,r.useRef)(null),{start:C,end:P}=zt(s.length,xe,c,4),K=(0,r.useMemo)(()=>{let g=[0];for(let b of a)g.push((g[g.length-1]??0)+(b.width??Se));return g},[a]),[v,V]=(0,r.useState)({start:0,end:Math.min(a.length,8)}),y=(0,r.useCallback)(()=>{let g=c.current;if(!g)return;let b=g.scrollLeft-(i?Re:0),N=b+g.clientWidth,x=0;for(;x<a.length-1&&(K[x+1]??0)<=b;)x+=1;let D=x;for(;D<a.length&&(K[D]??0)<N;)D+=1;let S={start:Math.max(0,x-1),end:Math.min(a.length,D+1)};V(U=>U.start===S.start&&U.end===S.end?U:S)},[a.length,K,i,c]);(0,r.useEffect)(()=>{let g=c.current;if(!g)return;let b=0,N=0,x=()=>{b||(b=requestAnimationFrame(()=>{b=0,y()}))},D=()=>{N&&clearTimeout(N),N=window.setTimeout(y,140)};y(),g.addEventListener("scroll",x,{passive:!0});let S=new ResizeObserver(D);return S.observe(g),()=>{g.removeEventListener("scroll",x),S.disconnect(),b&&cancelAnimationFrame(b),N&&clearTimeout(N)}},[y,c]),(0,r.useLayoutEffect)(()=>{c.current&&(c.current.scrollTop=0)},[w]);let _=(0,r.useMemo)(()=>{let g=a.map(b=>(b.width??Se)+"px");return(i?Re+"px ":"")+g.join(" ")},[a,i]),q=(0,r.useMemo)(()=>(i?Re:0)+a.reduce((g,b)=>g+(b.width??Se),0),[a,i]);return(0,e.jsx)("div",{className:"dbw-grid-wrap",children:(0,e.jsxs)("div",{className:"dbw-grid",ref:c,children:[(0,e.jsxs)("div",{className:"dbw-grid-inner",style:{width:q},children:[(0,e.jsxs)("div",{className:"dbw-grid-head",style:{gridTemplateColumns:_},role:"row",children:[i?(0,e.jsx)("div",{className:"dbw-gh","data-align":"right",style:{gridColumnStart:1},children:"#"}):null,a.slice(v.start,v.end).map((g,b)=>(0,e.jsx)("div",{className:"dbw-gh","data-align":g.align==="right"?"right":void 0,title:typeof g.label=="string"?g.label:void 0,style:{gridColumnStart:(i?1:0)+v.start+b+1},children:g.head??g.label},g.key))]}),(0,e.jsx)("div",{className:"dbw-grid-body",style:{height:s.length*xe},children:s.slice(C,P).map((g,b)=>{let N=C+b;return(0,e.jsxs)("div",{className:"dbw-row","data-parity":N%2,"data-active":p===N?"true":void 0,style:{height:xe,top:N*xe,gridTemplateColumns:_},onClick:l?()=>l(g,N):void 0,children:[i?(0,e.jsx)("div",{className:"dbw-cell dbw-rownum",style:{gridColumnStart:1},children:N+1}):null,a.slice(v.start,v.end).map((x,D)=>(0,e.jsx)("div",{className:"dbw-cell",style:{gridColumnStart:(i?1:0)+v.start+D+1},"data-align":x.align==="right"?"right":void 0,title:x.title?x.title(g):void 0,onDoubleClick:x.copy?()=>x.copy?.(g):void 0,children:x.render(g,N)},x.key))]},N)})})]}),s.length===0&&!m?(0,e.jsx)("div",{className:"dbw-empty",children:(0,e.jsx)("div",{className:"dbw-empty-inner",children:k??"\u6CA1\u6709\u6570\u636E"})}):null,m?(0,e.jsx)("div",{className:"dbw-progress"}):null]})})}function qn(n){let{rows:a,selectedKey:s,onToggle:i,onPick:p}=n,l=(0,r.useRef)(null),{start:k,end:m}=zt(a.length,He,l,8);return(0,e.jsxs)("div",{className:"dbw-tree",ref:l,role:"tree",children:[(0,e.jsx)("div",{className:"dbw-tree-body",style:{height:a.length*He},children:a.slice(k,m).map((w,c)=>{let C=k+c;return(0,e.jsxs)("div",{className:"dbw-node",role:"treeitem","aria-selected":w.key===s,"aria-expanded":w.kind==="db"?!!w.open:void 0,"data-active":w.key===s?"true":void 0,style:{top:C*He,paddingLeft:6+w.depth*14},onClick:()=>w.kind==="db"?i(w.database):p(w),children:[(0,e.jsx)("span",{className:"dbw-caret","data-open":w.open?"true":void 0,"data-leaf":w.kind==="table"?"true":void 0,children:(0,e.jsx)(vn,{})}),(0,e.jsx)("span",{className:"dbw-node-icon",children:w.kind==="db"?(0,e.jsx)(Te,{}):w.view?(0,e.jsx)(gn,{}):(0,e.jsx)(je,{})}),(0,e.jsx)("span",{className:"dbw-node-label",children:w.label}),w.loading?(0,e.jsx)("span",{className:"dbw-node-badge",children:"\u2026"}):w.count!==void 0&&w.count>0?(0,e.jsx)("span",{className:"dbw-node-badge",children:w.count}):null]},w.key)})}),a.length===0?(0,e.jsx)("div",{className:"dbw-empty",children:(0,e.jsx)("div",{className:"dbw-empty-inner",children:"\u6CA1\u6709\u5339\u914D\u7684\u8868"})}):null]})}var Dn={name:"",engine:"sqlite",path:"",mode:"parameters",urlEnv:"",host:"127.0.0.1",port:"",database:"",username:"",password:"",passwordMode:"encrypted",passwordEnv:"",ssl:!1};function Pn(n){return{name:n.name,engine:n.engine,path:n.path??"",mode:n.mode??"parameters",urlEnv:n.urlEnv??"",host:n.host??"127.0.0.1",port:n.port?String(n.port):"",database:n.database??"",username:n.username??"",password:"",passwordMode:n.passwordMode??"runtime",passwordEnv:n.passwordEnv??"",ssl:n.ssl===!0}}function On(n){let{editing:a,saving:s,onClose:i,onSave:p}=n,[l,k]=(0,r.useState)(()=>a?Pn(a):Dn),m=(c,C)=>k(P=>({...P,[c]:C}));(0,r.useEffect)(()=>{let c=C=>{C.key==="Escape"&&i()};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[i]);let w=()=>{if(l.name.trim()===""){h.error("\u8BF7\u586B\u5199\u8FDE\u63A5\u540D\u79F0");return}if(l.engine==="sqlite"&&l.path.trim()===""){h.error("\u8BF7\u586B\u5199\u6570\u636E\u5E93\u6587\u4EF6\u8DEF\u5F84");return}if(l.engine!=="sqlite"&&l.mode==="url-env"&&l.urlEnv.trim()===""){h.error("\u8BF7\u586B\u5199 DSN \u73AF\u5883\u53D8\u91CF\u540D");return}if(l.engine!=="sqlite"&&l.mode==="parameters"){if(l.host.trim()===""||l.username.trim()===""){h.error("\u8BF7\u586B\u5199\u4E3B\u673A\u5730\u5740\u548C\u7528\u6237\u540D");return}if(l.passwordMode==="environment"&&l.passwordEnv.trim()===""){h.error("\u8BF7\u586B\u5199\u5BC6\u7801\u73AF\u5883\u53D8\u91CF\u540D");return}if(!a&&l.passwordMode!=="environment"&&l.password===""){h.error("\u8BF7\u586B\u5199\u5BC6\u7801");return}}p(l)};return(0,e.jsx)("div",{className:"dbw-mask",onMouseDown:c=>{c.target===c.currentTarget&&i()},children:(0,e.jsxs)("div",{className:"dbw-dialog",role:"dialog","aria-modal":"true","aria-label":a?"\u7F16\u8F91\u8FDE\u63A5":"\u65B0\u589E\u8FDE\u63A5",children:[(0,e.jsxs)("div",{className:"dbw-dialog-head",children:[a?"\u7F16\u8F91 "+a.name:"\u65B0\u589E\u8FDE\u63A5",(0,e.jsx)("span",{className:"dbw-grow"}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn","aria-label":"\u5173\u95ED",onClick:i,children:(0,e.jsx)(Mt,{})})]}),(0,e.jsxs)("div",{className:"dbw-dialog-body",children:[(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-name",children:"\u8FDE\u63A5\u540D\u79F0"}),(0,e.jsx)("input",{id:"dbw-name",value:l.name,autoFocus:!0,placeholder:"\u4F8B\u5982\uFF1A\u8BA2\u5355\u751F\u4EA7\u5E93",onChange:c=>m("name",c.target.value)})]}),(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{children:"\u6570\u636E\u5E93\u7C7B\u578B"}),(0,e.jsx)("div",{className:"dbw-seg",children:["sqlite","postgres","mysql"].map(c=>(0,e.jsx)("button",{type:"button","data-active":l.engine===c?"true":void 0,onClick:()=>m("engine",c),children:oe[c].label},c))})]}),l.engine==="sqlite"?(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-path",children:"\u6570\u636E\u5E93\u6587\u4EF6\u7EDD\u5BF9\u8DEF\u5F84"}),(0,e.jsx)("input",{id:"dbw-path",value:l.path,placeholder:"D:\\data\\app.db",onChange:c=>m("path",c.target.value)})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{children:"\u8FDE\u63A5\u65B9\u5F0F"}),(0,e.jsxs)("div",{className:"dbw-seg",children:[(0,e.jsx)("button",{type:"button","data-active":l.mode==="parameters"?"true":void 0,onClick:()=>m("mode","parameters"),children:"\u5730\u5740\u548C\u8D26\u53F7"}),(0,e.jsx)("button",{type:"button","data-active":l.mode==="url-env"?"true":void 0,onClick:()=>m("mode","url-env"),children:"DSN \u73AF\u5883\u53D8\u91CF"})]})]}),l.mode==="url-env"?(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-url-env",children:"\u5B8C\u6574 DSN \u73AF\u5883\u53D8\u91CF\u540D"}),(0,e.jsx)("input",{id:"dbw-url-env",value:l.urlEnv,placeholder:"DATABASE_URL",onChange:c=>m("urlEnv",c.target.value)})]}):(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("div",{className:"dbw-field-row",children:[(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-host",children:"\u4E3B\u673A\u5730\u5740"}),(0,e.jsx)("input",{id:"dbw-host",value:l.host,placeholder:"127.0.0.1",onChange:c=>m("host",c.target.value)})]}),(0,e.jsxs)("div",{className:"dbw-field","data-slim":"true",children:[(0,e.jsx)("label",{htmlFor:"dbw-port",children:"\u7AEF\u53E3"}),(0,e.jsx)("input",{id:"dbw-port",value:l.port,inputMode:"numeric",placeholder:l.engine==="postgres"?"5432":"3306",onChange:c=>m("port",c.target.value.replace(/[^\d]/g,""))})]})]}),(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-db",children:"\u6570\u636E\u5E93\u540D"}),(0,e.jsx)("input",{id:"dbw-db",value:l.database,placeholder:"\u7559\u7A7A\u4F7F\u7528\u9ED8\u8BA4\u5E93",onChange:c=>m("database",c.target.value)})]}),(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-user",children:"\u7528\u6237\u540D"}),(0,e.jsx)("input",{id:"dbw-user",value:l.username,onChange:c=>m("username",c.target.value)})]}),(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{children:"\u5BC6\u7801\u4FDD\u5B58\u65B9\u5F0F"}),(0,e.jsx)("div",{className:"dbw-radios",children:[["encrypted","\u672C\u5730\u52A0\u5BC6"],["runtime","\u672C\u6B21\u8FD0\u884C"],["environment","\u73AF\u5883\u53D8\u91CF"]].map(([c,C])=>(0,e.jsxs)("label",{children:[(0,e.jsx)("input",{type:"radio",name:"dbw-pw",checked:l.passwordMode===c,onChange:()=>m("passwordMode",c)}),C]},c))})]}),l.passwordMode==="environment"?(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-pw-env",children:"\u5BC6\u7801\u73AF\u5883\u53D8\u91CF\u540D"}),(0,e.jsx)("input",{id:"dbw-pw-env",value:l.passwordEnv,placeholder:"DB_PASSWORD",onChange:c=>m("passwordEnv",c.target.value)})]}):(0,e.jsxs)("div",{className:"dbw-field",children:[(0,e.jsx)("label",{htmlFor:"dbw-pw",children:a?"\u5BC6\u7801\uFF08\u7559\u7A7A\u4E0D\u4FEE\u6539\uFF09":"\u5BC6\u7801"}),(0,e.jsx)("input",{id:"dbw-pw",type:"password",value:l.password,placeholder:l.passwordMode==="runtime"?"\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u8FDB\u7A0B\u5185\u5B58":"AES-256-GCM \u52A0\u5BC6\u4FDD\u5B58",onChange:c=>m("password",c.target.value)})]}),(0,e.jsxs)("label",{className:"dbw-check",children:[(0,e.jsx)("input",{type:"checkbox",checked:l.ssl,onChange:c=>m("ssl",c.target.checked)}),"\u542F\u7528 SSL/TLS"]})]})]})]}),(0,e.jsxs)("div",{className:"dbw-dialog-foot",children:[(0,e.jsx)("button",{type:"button",className:"dbw-btn",onClick:i,children:"\u53D6\u6D88"}),(0,e.jsx)("button",{type:"button",className:"dbw-btn","data-tone":"primary",disabled:s,onClick:w,children:s?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"})]})]})})}function An(){let n=(0,r.useSyncExternalStore)(ve,G,G),[a,s]=(0,r.useState)([]),[i,p]=(0,r.useState)(""),[l,k]=(0,r.useState)({}),[m,w]=(0,r.useState)([]),[c,C]=(0,r.useState)({}),[P,K]=(0,r.useState)({}),[v,V]=(0,r.useState)(""),[y,_]=(0,r.useState)(""),[q,g]=(0,r.useState)(50),[b,N]=(0,r.useState)(null),[x,D]=(0,r.useState)("data"),[S,U]=(0,r.useState)(""),[E,se]=(0,r.useState)(null),[Z,Ee]=(0,r.useState)(1),[Dt,ee]=(0,r.useState)([]),[j,W]=(0,r.useState)(""),[Qe,Be]=(0,r.useState)(""),[ie,de]=(0,r.useState)([]),[Ve,Pt]=(0,r.useState)(()=>yt(ut,[])),[_e,Xe]=(0,r.useState)(""),[X,Ot]=(0,r.useState)(!1),[le,At]=(0,r.useState)(!0),[Wt,ze]=(0,r.useState)(!1),[Ye,Ge]=(0,r.useState)(()=>yt(mt,0)),[te,Ie]=(0,r.useState)(!1),[ne,ce]=(0,r.useState)(!1),[Y,ae]=(0,r.useState)(null),[Ft,Ze]=(0,r.useState)(!1),Le=(0,r.useRef)(null),et=(0,r.useRef)(null),u=(0,r.useMemo)(()=>a.find(t=>t.name===i),[a,i]);(0,r.useEffect)(()=>{T.version().then(t=>Xe(t.version)).catch(()=>Xe(""))},[]),(0,r.useEffect)(()=>{let t=Le.current;if(!t||typeof ResizeObserver>"u")return;let o=new ResizeObserver(d=>Ot((d[0]?.contentRect.width??t.clientWidth)<560));return o.observe(t),()=>o.disconnect()},[]);let tt=(0,r.useCallback)(async()=>{try{let t=await T.health(),o={};for(let d of t.connections??[])o[d.name]={ok:d.ok,ms:d.elapsedMs,message:d.message};k(o)}catch{}},[]),O=(0,r.useCallback)(async()=>{W("connections");try{let t=await T.list();s(t.connections??[]),tt()}catch(t){h.error(t instanceof Error?t.message:String(t))}finally{W("")}},[tt]);(0,r.useEffect)(()=>{O()},[O]);let F=(0,r.useCallback)(async(t,o,d,f=1,I=q)=>{W("rows");try{let L=await T.browse(t,d,f,I,o||void 0);N(L.result),_(d),V(o),ee([])}catch(L){h.error(L instanceof Error?L.message:String(L))}finally{W("")}},[q]);(0,r.useEffect)(()=>{if(x!=="schema"||!u||!y)return;let t=!0;return T.indexes(u.name,y,v||void 0).then(o=>{t&&ee(o.indexes??[])}).catch(()=>{t&&ee([])}),()=>{t=!1}},[x,u,y,v]);let Ht=(0,r.useCallback)(async t=>{let o=a.find(d=>d.name===t);if(o){Ie(!1),p(t),N(null),se(null),C({}),K({}),V(""),_(""),Be(""),ee([]),de([]),W("catalog");try{let d=await T.catalog(t,o.database??void 0),f=d.databases??[],I=(o.database??"").trim(),L=(o.engine==="mysql"||o.engine==="postgres")&&I==="",M=I!==""?I:f.length===1?f[0]??"":"";if(w(f.length>0?f:[""]),V(M),L)C({});else{de((f.length>0?f:[""]).map(Oe=>Oe)),C({[M]:d.tables??[]});let we=(d.tables??[])[0];we&&await F(t,M,we.name,1,q)}}catch(d){h.error(d instanceof Error?d.message:String(d))}finally{W("")}}},[a,F,q]),be=(0,r.useCallback)(async t=>{if(!(!u||c[t]!==void 0)){K(o=>({...o,[t]:!0}));try{let o=await T.catalog(u.name,t||void 0);C(d=>({...d,[t]:o.tables??[]}))}catch(o){h.error(o instanceof Error?o.message:String(o))}finally{K(o=>({...o,[t]:!1}))}}},[u,c]),Kt=(0,r.useCallback)(t=>{de(o=>o.includes(t)?o.filter(d=>d!==t):[...o,t]),ie.includes(t)||be(t)},[be,ie]),Ut=(0,r.useCallback)(async t=>{u&&(V(t),_(""),N(null),ee([]),await be(t))},[u,be]),nt=(0,r.useCallback)((t,o)=>{D("data"),X&&ze(!1),F(i,t,o,1,q)},[i,F,X,q]),qe=(0,r.useCallback)(t=>{let o=t.trim();o&&Pt(d=>{let f=[o,...d.filter(I=>I!==o)].slice(0,8);try{localStorage.setItem(ut,JSON.stringify(f))}catch{}return f})},[]),at=(0,r.useCallback)(async()=>{if(!u||S.trim()==="")return;let t=/^\s*(select|pragma|explain|show|describe|desc|with)\b/i.test(S);W("sql"),se(null),Ee(1);try{if(t){let d=await T.query(u.name,S,v||void 0);se(d.result),qe(S);return}let o=await T.execute(u.name,S,{database:v||void 0});if(o.needsConfirmation&&o.challengeId){if(!await Tt({title:"\u786E\u8BA4\u6267\u884C UPDATE\uFF1F",okText:"\u6267\u884C",body:(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"dbw-hint",style:{paddingBottom:6},children:"\u8FD9\u6761\u8BED\u53E5\u4F1A\u4FEE\u6539\u6570\u636E\uFF0C\u786E\u8BA4\u540E\u624D\u6267\u884C\uFF1A"}),(0,e.jsx)("pre",{children:S.trim()})]})}))return;let f=await T.execute(u.name,S,{database:v||void 0,confirmationId:o.challengeId});f.result&&h.success("\u6267\u884C\u6210\u529F\uFF1A\u5F71\u54CD "+f.result.affectedRows+" \u884C")}else o.result&&h.success("\u6267\u884C\u6210\u529F\uFF1A\u5F71\u54CD "+o.result.affectedRows+" \u884C");qe(S)}catch(o){h.error(o instanceof Error?o.message:String(o))}finally{W("")}},[u,v,qe,S]),jt=(0,r.useCallback)(async t=>{let o=t.engine==="sqlite"?{name:t.name,engine:"sqlite",path:t.path}:t.mode==="url-env"?{name:t.name,engine:t.engine,mode:"url-env",urlEnv:t.urlEnv}:{name:t.name,engine:t.engine,mode:"parameters",host:t.host,port:t.port?Number(t.port):void 0,database:t.database,username:t.username,passwordMode:t.passwordMode,ssl:t.ssl,...t.passwordMode==="environment"?{passwordEnv:t.passwordEnv}:t.password?{password:t.password}:{}};Ze(!0);try{Y?.editing?await T.update(Y.editing.name,o):await T.add(o),h.success(Y?.editing?"\u8FDE\u63A5\u5DF2\u66F4\u65B0":"\u8FDE\u63A5\u5DF2\u4FDD\u5B58"),ae(null),await O()}catch(d){h.error(d instanceof Error?d.message:String(d))}finally{Ze(!1)}},[Y,O]),$t=(0,r.useCallback)(async t=>{if(await Tt({title:"\u5220\u9664\u8FDE\u63A5 "+t.name+"\uFF1F",okText:"\u5220\u9664",body:(0,e.jsx)("div",{className:"dbw-hint",children:"\u53EA\u5220\u9664\u672C\u673A\u4FDD\u5B58\u7684\u8FDE\u63A5\u914D\u7F6E\uFF0C\u4E0D\u4F1A\u52A8\u6570\u636E\u5E93\u91CC\u7684\u6570\u636E\u3002"})}))try{await T.remove(t.name),h.success("\u5DF2\u5220\u9664 "+t.name),i===t.name&&(p(""),N(null),w([]),C({}),de([])),await O()}catch(d){h.error(d instanceof Error?d.message:String(d))}},[i,O]),Jt=(0,r.useCallback)(async t=>{try{let o=await T.test(t.name);k(d=>({...d,[t.name]:{ok:!0,ms:o.result?.elapsedMs}})),h.success(t.name+" \u53EF\u7528"+(o.result?.elapsedMs!==void 0?"\uFF1A"+o.result.elapsedMs+"ms":""))}catch(o){let d=o instanceof Error?o.message:String(o);k(f=>({...f,[t.name]:{ok:!1,message:d}})),h.error(d)}},[]),Qt=(0,r.useCallback)(async()=>{ce(!1);try{let t=await T.exportAll();Ke("zero-db-tool-connections-"+new Date().toISOString().slice(0,10)+".json",JSON.stringify(t.document,null,2)+`
		`,"application/json"),h.success("\u5DF2\u5BFC\u51FA\uFF08\u4E0D\u542B\u5BC6\u7801\uFF09")}catch(t){h.error(t instanceof Error?t.message:String(t))}},[]),Bt=(0,r.useCallback)(async t=>{try{let o=JSON.parse(await t.text()),d=await T.importAll(o,"skip");h.success("\u5BFC\u5165\u5B8C\u6210\uFF1A\u65B0\u589E "+d.result.imported+"\uFF0C\u8DF3\u8FC7 "+d.result.skipped),await O()}catch(o){h.error(o instanceof Error?o.message:String(o))}},[O]),pe=(0,r.useCallback)(t=>{let o=J(t);o===""||o==="NULL"||navigator.clipboard?.writeText(o).then(()=>h.success("\u5DF2\u590D\u5236"))},[]),Vt=(0,r.useCallback)(t=>{t.preventDefault();let o=Le.current;if(!o)return;let d=t.currentTarget;d.setAttribute("data-dragging","true");let f=o.getBoundingClientRect(),I=M=>{let we=Math.round(M.clientX-f.left-12),Oe=Math.round(f.width*.58);Ge(Math.max(168,Math.min(Oe,we)))},L=()=>{d.removeAttribute("data-dragging"),window.removeEventListener("pointermove",I),window.removeEventListener("pointerup",L),Ge(M=>{try{localStorage.setItem(mt,JSON.stringify(M))}catch{}return M})};window.addEventListener("pointermove",I),window.addEventListener("pointerup",L)},[]);(0,r.useEffect)(()=>{if(!te&&!ne)return;let t=o=>{o.target?.closest?.(".dbw-menu, .dbw-connwrap, .dbw-actions")||(Ie(!1),ce(!1))};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[te,ne]);let ot=(0,r.useDeferredValue)(Qe),_t=(0,r.useMemo)(()=>{let t=ot.trim().toLowerCase(),o=[];for(let d of m){let f=c[d]??wt,I=t===""?f:f.filter(M=>M.name.toLowerCase().includes(t));if(t!==""&&I.length===0)continue;let L=t!==""?!0:ie.includes(d);if(o.push({key:"db:"+d,kind:"db",label:d===""?"(\u9ED8\u8BA4\u5E93)":d,depth:0,database:d,open:t===""?L:void 0,count:f.length,loading:P[d]===!0}),L)for(let M of I)o.push({key:"tb:"+d+":"+M.name,kind:"table",label:M.name,depth:1,database:d,table:M.name,view:M.type==="view"})}return o},[m,c,ot,ie,P]),Xt=(0,r.useMemo)(()=>(b?.columns??gt).map(o=>({key:o.name,label:o.name,width:ht(o.name,b?.rows??ye),head:(0,e.jsxs)("span",{style:{display:"inline-flex",alignItems:"center",gap:4,minWidth:0},children:[(0,e.jsx)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},children:o.name}),o.primaryKey?(0,e.jsx)("span",{className:"dbw-node-badge",style:{marginLeft:0},children:"PK"}):null]}),title:d=>J(d[o.name]),copy:d=>pe(d[o.name]),render:d=>{let f=d[o.name];return f==null?(0,e.jsx)("span",{className:"dbw-null",children:"NULL"}):J(f)}})),[b,pe]),rt=(0,r.useMemo)(()=>(E?.columns??[]).map(o=>({key:o,label:o,width:ht(o,E?.rows??ye),title:d=>J(d[o]),copy:d=>pe(d[o]),render:d=>J(d[o])})),[E,pe]),Yt=(0,r.useMemo)(()=>[{key:"name",label:"\u5B57\u6BB5",width:148,render:t=>(0,e.jsxs)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},children:[t.name,t.primaryKey?(0,e.jsx)("span",{className:"dbw-node-badge",style:{marginLeft:4},children:"PK"}):null]})},{key:"type",label:"\u7C7B\u578B",width:116,render:t=>t.type||"-"},{key:"nullable",label:"\u7EA6\u675F",width:92,render:t=>t.nullable?"\u53EF\u7A7A":"\u975E\u7A7A"}],[]),Gt=(0,r.useMemo)(()=>[{key:"name",label:"\u540D\u79F0",width:172,render:t=>(0,e.jsx)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},title:t.name,children:t.name})},{key:"columns",label:"\u5217",width:172,render:t=>(0,e.jsx)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},title:t.columns.join(", "),children:t.columns.join(", ")})},{key:"unique",label:"\u552F\u4E00",width:76,render:t=>t.unique?"\u662F":"-"},{key:"type",label:"\u7C7B\u578B",width:96,render:t=>t.type||(t.definition?"\u7D22\u5F15":"-")}],[]),Zt=c[v]??wt,en=y?"tb:"+v+":"+y:"",$=u?l[u.name]:void 0,De=E?.rows??ye,ue=50,me=Math.max(1,Math.ceil(De.length/ue)),tn=De.slice((Z-1)*ue,Z*ue),Bn=Re+rt.length*Se,st=(0,e.jsxs)("div",{className:"dbw-pane",children:[(0,e.jsxs)("div",{className:"dbw-pane-head",children:[(0,e.jsx)("span",{className:"dbw-pane-title",children:"\u5BF9\u8C61"}),(0,e.jsxs)("div",{className:"dbw-search",children:[(0,e.jsx)(fn,{}),(0,e.jsx)("input",{value:Qe,placeholder:"\u641C\u7D22\u8868",onChange:t=>Be(t.target.value),"aria-label":"\u641C\u7D22\u8868"})]})]}),(0,e.jsx)(qn,{rows:_t,selectedKey:en,onToggle:Kt,onPick:t=>t.table&&nt(t.database,t.table)})]}),Pe=(0,e.jsxs)("div",{className:"dbw-main",children:[(0,e.jsxs)("div",{className:"dbw-main-head",children:[(0,e.jsxs)("div",{className:"dbw-main-title",children:[(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn","aria-label":X?"\u5BF9\u8C61":le?"\u9690\u85CF\u5BF9\u8C61\u6811":"\u663E\u793A\u5BF9\u8C61\u6811",title:X?"\u5BF9\u8C61\u6811":le?"\u9690\u85CF\u5BF9\u8C61\u6811":"\u663E\u793A\u5BF9\u8C61\u6811",onClick:()=>X?ze(!0):At(!le),children:(0,e.jsx)(Mn,{})}),(0,e.jsx)("span",{style:{color:"var(--dbw-muted)",display:"grid",placeItems:"center"},children:(0,e.jsx)(je,{})}),(0,e.jsxs)("div",{className:"dbw-main-text",children:[(0,e.jsx)("span",{className:"dbw-table-name",children:y||"\u9009\u62E9\u8868\u6216\u89C6\u56FE"}),(0,e.jsx)("span",{className:"dbw-table-path",children:y?(v?v+" / ":"")+y:"\u4ECE\u5BF9\u8C61\u6811\u9009\u62E9"})]})]}),(0,e.jsxs)("div",{className:"dbw-main-actions",children:[(0,e.jsx)("select",{className:"dbw-select",value:q,"aria-label":"\u6BCF\u9875\u6761\u6570",onChange:t=>{let o=Number(t.target.value);g(o),y&&F(i,v,y,1,o)},children:[20,50,100].map(t=>(0,e.jsxs)("option",{value:t,children:[t,"/\u9875"]},t))}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0",disabled:!y,onClick:()=>{F(i,v,y,b?.page??1,q)},children:(0,e.jsx)(kt,{spinning:j==="rows"})}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u5BFC\u51FA CSV","aria-label":"\u5BFC\u51FA CSV",disabled:!b||b.rows.length===0,onClick:()=>{b&&Ke(i+"-"+b.table+".csv",xt(b.columns.map(t=>t.name),b.rows))},children:(0,e.jsx)(ke,{})})]})]}),(0,e.jsx)("div",{className:"dbw-tabs",role:"tablist",children:[["data","\u6570\u636E",(0,e.jsx)(je,{},"i")],["schema","\u7ED3\u6784",(0,e.jsx)(Rn,{},"i")],["sql","SQL",(0,e.jsx)(Tn,{},"i")]].map(([t,o,d])=>(0,e.jsxs)("button",{type:"button",role:"tab","aria-selected":x===t,className:"dbw-tab","data-active":x===t?"true":void 0,onClick:()=>D(t),children:[d,o]},t))}),x==="data"?(0,e.jsxs)("div",{className:"dbw-panel",children:[(0,e.jsxs)("div",{className:"dbw-toolbar",children:[(0,e.jsx)("select",{className:"dbw-select-wide","aria-label":"\u6570\u636E\u5E93",value:v,onChange:t=>{Ut(t.target.value)},children:m.map(t=>(0,e.jsx)("option",{value:t,children:t===""?"(\u9ED8\u8BA4\u5E93)":t},t))}),(0,e.jsxs)("select",{className:"dbw-select-wide","aria-label":"\u8868",value:y,onChange:t=>{t.target.value&&nt(v,t.target.value)},children:[(0,e.jsx)("option",{value:"",children:"\u9009\u62E9\u8868\u6216\u89C6\u56FE"}),Zt.map(t=>(0,e.jsx)("option",{value:t.name,children:t.name},t.name))]})]}),(0,e.jsx)(Ce,{columns:Xt,rows:b?.rows??ye,loading:j==="rows",resetKey:i+"|"+v+"|"+y+"|"+(b?.page??1),empty:y?"\u6CA1\u6709\u6570\u636E":"\u4ECE\u5DE6\u4FA7\u9009\u62E9\u8868\u6216\u89C6\u56FE"}),(0,e.jsxs)("div",{className:"dbw-pager",children:[(0,e.jsx)("span",{children:b?"\u7B2C "+b.page+" \u9875 \xB7 \u672C\u9875 "+b.rows.length+" \u884C":""}),(0,e.jsx)("span",{className:"dbw-grow"}),(0,e.jsxs)("button",{type:"button",className:"dbw-btn",disabled:!b||b.page<=1||j==="rows",onClick:()=>{F(i,v,y,(b?.page??1)-1,q)},children:[(0,e.jsx)(Ct,{}),"\u4E0A\u4E00\u9875"]}),(0,e.jsxs)("button",{type:"button",className:"dbw-btn",disabled:!b?.hasNext||j==="rows",onClick:()=>{F(i,v,y,(b?.page??1)+1,q)},children:["\u4E0B\u4E00\u9875",(0,e.jsx)(St,{})]})]})]}):null,x==="schema"?(0,e.jsx)("div",{className:"dbw-panel",children:(0,e.jsxs)("div",{className:"dbw-schema",children:[(0,e.jsxs)("div",{className:"dbw-schema-block","data-grow":"true",children:[(0,e.jsx)("div",{className:"dbw-schema-title",children:"\u5B57\u6BB5"}),(0,e.jsx)(Ce,{columns:Yt,rows:b?.columns??gt,empty:"\u9009\u62E9\u8868\u540E\u663E\u793A\u5B57\u6BB5"})]}),(0,e.jsxs)("div",{className:"dbw-schema-block","data-grow":"true",children:[(0,e.jsx)("div",{className:"dbw-schema-title",children:"\u7D22\u5F15"}),(0,e.jsx)(Ce,{columns:Gt,rows:Dt,empty:"\u6CA1\u6709\u7D22\u5F15"})]})]})}):null,x==="sql"?(0,e.jsx)("div",{className:"dbw-panel",children:(0,e.jsxs)("div",{className:"dbw-sql",children:[(0,e.jsx)("textarea",{className:"dbw-sql-editor",value:S,spellCheck:!1,placeholder:"SELECT * FROM ...",onChange:t=>U(t.target.value),onKeyDown:t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"&&(t.preventDefault(),at())},"aria-label":"SQL \u7F16\u8F91\u5668"}),(0,e.jsxs)("div",{className:"dbw-sql-actions",children:[(0,e.jsxs)("button",{type:"button",className:"dbw-btn","data-tone":"primary",disabled:!u||S.trim()===""||j==="sql",onClick:()=>{at()},children:[(0,e.jsx)(yn,{}),"\u6267\u884C"]}),(0,e.jsxs)("span",{className:"dbw-hint",children:["SELECT \u53EA\u8BFB \xB7 ",(0,e.jsx)("b",{children:"INSERT"})," \u76F4\u901A \xB7 ",(0,e.jsx)("b",{children:"UPDATE"})," \u9010\u6B21\u786E\u8BA4 \xB7 DELETE/DDL \u62D2\u7EDD"]}),(0,e.jsx)("span",{className:"dbw-grow",style:{flex:1}}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u590D\u5236 SQL","aria-label":"\u590D\u5236 SQL",onClick:()=>{navigator.clipboard?.writeText(S),h.success("\u5DF2\u590D\u5236 SQL")},children:(0,e.jsx)(kn,{})}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u6E05\u7A7A","aria-label":"\u6E05\u7A7A",onClick:()=>{U(""),se(null)},children:(0,e.jsx)(Mt,{})})]}),Ve.length>0?(0,e.jsxs)("div",{className:"dbw-chips",children:[(0,e.jsx)("span",{className:"dbw-chips-label",children:"\u5386\u53F2"}),Ve.map(t=>(0,e.jsx)("button",{type:"button",className:"dbw-chip",title:t,onClick:()=>U(t),children:t.replace(/\s+/g," ").slice(0,40)},t))]}):null,(0,e.jsxs)("div",{className:"dbw-sql-meta",children:[E?(0,e.jsxs)("span",{children:[E.rows.length+" \u884C",E.truncated?" \xB7 \u5DF2\u622A\u65AD":""]}):(0,e.jsx)("span",{children:"\u7ED3\u679C"}),(0,e.jsx)("span",{className:"dbw-grow"}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u5BFC\u51FA CSV","aria-label":"\u5BFC\u51FA\u7ED3\u679C CSV",disabled:!E||E.rows.length===0,onClick:()=>{E&&Ke(i+"-result.csv",xt(E.columns,E.rows))},children:(0,e.jsx)(ke,{})})]}),(0,e.jsx)("div",{className:"dbw-sql-result",children:(0,e.jsx)(Ce,{columns:rt,rows:tn,loading:j==="sql",resetKey:E,empty:"\u6267\u884C SQL \u540E\u663E\u793A\u7ED3\u679C"})}),E&&me>1?(0,e.jsxs)("div",{className:"dbw-pager",children:[(0,e.jsxs)("span",{children:["\u5171 ",De.length," \u884C \xB7 \u6BCF\u9875 ",ue]}),(0,e.jsx)("span",{className:"dbw-grow"}),(0,e.jsxs)("button",{type:"button",className:"dbw-btn",disabled:Z<=1,onClick:()=>Ee(t=>Math.max(1,t-1)),children:[(0,e.jsx)(Ct,{}),"\u4E0A\u4E00\u9875"]}),(0,e.jsxs)("span",{children:[Z," / ",me]}),(0,e.jsxs)("button",{type:"button",className:"dbw-btn",disabled:Z>=me,onClick:()=>Ee(t=>Math.min(me,t+1)),children:["\u4E0B\u4E00\u9875",(0,e.jsx)(St,{})]})]}):null]})}):null]}),nn=u?(0,e.jsxs)(e.Fragment,{children:[oe[u.engine].label," \xB7 ",vt(u),$?.ok&&$.ms!==void 0?(0,e.jsxs)("span",{className:"dbw-ok",children:[" \xB7 ",$.ms,"ms"]}):null,$&&!$.ok?(0,e.jsx)("span",{className:"dbw-bad",children:" \xB7 \u4E0D\u53EF\u7528"}):null]}):(0,e.jsxs)(e.Fragment,{children:[a.length," \u4E2A\u8FDE\u63A5 \xB7 \u53EA\u8BFB\u4F18\u5148"]});return(0,e.jsxs)("div",{className:"dbw-app",ref:Le,style:n.vars,"data-theme":n.dark?"dark":"light",children:[(0,e.jsxs)("div",{className:"dbw-topbar",children:[(0,e.jsxs)("div",{className:"dbw-brand",children:[(0,e.jsx)("span",{className:"dbw-logo",children:(0,e.jsx)(Te,{})}),(0,e.jsxs)("div",{className:"dbw-brand-text",children:[(0,e.jsx)("span",{className:"dbw-title",children:"\u6570\u636E\u5E93\u5DE5\u4F5C\u53F0"}),(0,e.jsx)("span",{className:"dbw-subtitle",title:u?vt(u):void 0,children:nn})]})]}),(0,e.jsxs)("div",{className:"dbw-actions",children:[(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u5237\u65B0\u8FDE\u63A5","aria-label":"\u5237\u65B0\u8FDE\u63A5",onClick:()=>{O()},children:(0,e.jsx)(kt,{spinning:j==="connections"})}),(0,e.jsxs)("div",{style:{position:"relative"},children:[(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u66F4\u591A","aria-label":"\u66F4\u591A","aria-expanded":ne,onClick:()=>ce(!ne),children:(0,e.jsx)(hn,{})}),ne?(0,e.jsxs)("div",{className:"dbw-menu","data-align":"end",children:[(0,e.jsxs)("button",{type:"button",className:"dbw-menu-item",disabled:!0,children:["\u63D2\u4EF6 ",_e?"v"+_e:"\u7248\u672C\u672A\u77E5"]}),(0,e.jsx)("div",{className:"dbw-menu-sep"}),(0,e.jsxs)("button",{type:"button",className:"dbw-menu-item",onClick:()=>{ce(!1),et.current?.click()},children:[(0,e.jsx)(ke,{}),"\u5BFC\u5165\u8FDE\u63A5"]}),(0,e.jsxs)("button",{type:"button",className:"dbw-menu-item",onClick:()=>{Qt()},children:[(0,e.jsx)(ke,{}),"\u5BFC\u51FA\u8FDE\u63A5"]})]}):null]}),(0,e.jsxs)("button",{type:"button",className:"dbw-primary",onClick:()=>ae({editing:null}),children:[(0,e.jsx)(Nt,{}),"\u65B0\u5EFA"]})]})]}),(0,e.jsxs)("div",{className:"dbw-connbar",children:[(0,e.jsxs)("div",{className:"dbw-connwrap",children:[(0,e.jsxs)("button",{type:"button",className:"dbw-connbtn","aria-expanded":te,onClick:()=>Ie(!te),children:[(0,e.jsx)(Te,{}),u?(0,e.jsx)("span",{className:"dbw-dot","data-state":$?$.ok?"ok":"bad":"unknown"}):null,(0,e.jsx)("span",{className:"dbw-conn-name",children:u?u.name:"\u9009\u62E9\u8FDE\u63A5"}),(0,e.jsx)("span",{className:"dbw-conn-meta",children:u?oe[u.engine].label:a.length+" \u4E2A\u8FDE\u63A5"}),(0,e.jsx)("span",{className:"dbw-conn-arrow",children:(0,e.jsx)(xn,{})})]}),te?(0,e.jsxs)("div",{className:"dbw-menu",children:[a.length===0?(0,e.jsx)("button",{type:"button",className:"dbw-menu-item",disabled:!0,children:"\u8FD8\u6CA1\u6709\u8FDE\u63A5\uFF0C\u70B9\u300C\u65B0\u5EFA\u300D\u6DFB\u52A0"}):null,a.map(t=>{let o=l[t.name];return(0,e.jsxs)("button",{type:"button",className:"dbw-menu-item","data-active":t.name===i?"true":void 0,onClick:()=>{Ht(t.name)},children:[(0,e.jsx)("span",{className:"dbw-dot","data-state":o?o.ok?"ok":"bad":"unknown"}),(0,e.jsxs)("span",{className:"dbw-menu-text",children:[(0,e.jsx)("span",{className:"dbw-menu-name",children:t.name}),(0,e.jsxs)("span",{className:"dbw-menu-meta",children:[oe[t.engine].label,o?.ok?o.ms!==void 0?" \xB7 "+o.ms+"ms":" \xB7 \u53EF\u7528":o&&!o.ok?" \xB7 \u4E0D\u53EF\u7528":" \xB7 \u672A\u68C0\u6D4B"]})]})]},t.name)})]}):null]}),u?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u6D4B\u8BD5\u8FDE\u63A5","aria-label":"\u6D4B\u8BD5\u8FDE\u63A5",onClick:()=>{Jt(u)},children:(0,e.jsx)(Sn,{})}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn",title:"\u7F16\u8F91\u8FDE\u63A5","aria-label":"\u7F16\u8F91\u8FDE\u63A5",onClick:()=>ae({editing:u}),children:(0,e.jsx)(Cn,{})}),(0,e.jsx)("button",{type:"button",className:"dbw-iconbtn","data-tone":"danger",title:"\u5220\u9664\u8FDE\u63A5","aria-label":"\u5220\u9664\u8FDE\u63A5",onClick:()=>{$t(u)},children:(0,e.jsx)(Nn,{})})]}):null]}),(0,e.jsx)("input",{ref:et,type:"file",accept:"application/json,.json",hidden:!0,onChange:t=>{let o=t.target.files?.[0];o&&Bt(o),t.target.value=""}}),u?X?(0,e.jsxs)("div",{className:"dbw-workarea",style:{position:"relative"},children:[Pe,Wt?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("div",{className:"dbw-scrim",onClick:()=>ze(!1)}),(0,e.jsx)("div",{className:"dbw-drawer",role:"dialog","aria-label":"\u5BF9\u8C61",children:st})]}):null]}):le?(0,e.jsxs)("div",{className:"dbw-workarea",children:[(0,e.jsx)("div",{style:{flex:"0 0 auto",width:Ye>0?Ye+"px":"32%",display:"flex",minWidth:0},children:st}),(0,e.jsx)("div",{className:"dbw-divider",role:"separator","aria-orientation":"vertical",onPointerDown:Vt}),(0,e.jsx)("div",{style:{flex:1,minWidth:0,display:"flex"},children:Pe})]}):(0,e.jsx)("div",{className:"dbw-workarea",children:Pe}):(0,e.jsx)("div",{className:"dbw-workarea",children:(0,e.jsx)("div",{className:"dbw-blank",children:(0,e.jsxs)("div",{className:"dbw-blank-card",children:[(0,e.jsx)(Te,{}),(0,e.jsx)("strong",{children:"\u9009\u62E9\u6216\u65B0\u5EFA\u4E00\u4E2A\u8FDE\u63A5"}),(0,e.jsx)("span",{children:"SQLite / PostgreSQL / MySQL\uFF0C\u53EA\u8BFB\u4F18\u5148"}),(0,e.jsxs)("button",{type:"button",className:"dbw-primary",style:{marginTop:4},onClick:()=>ae({editing:null}),children:[(0,e.jsx)(Nt,{}),"\u65B0\u5EFA\u8FDE\u63A5"]})]})})}),(0,e.jsxs)("div",{className:"dbw-footer",children:[(0,e.jsx)("span",{children:u?oe[u.engine].label:"\u672A\u8FDE\u63A5"}),(0,e.jsx)("span",{children:u?u.name:""}),(0,e.jsx)("span",{className:"dbw-grow"}),(0,e.jsx)("span",{children:b?b.rows.length+" \u884C / \u9875":""}),(0,e.jsx)("span",{children:"\u53EA\u8BFB"})]}),Y?(0,e.jsx)(On,{editing:Y.editing,saving:Ft,onClose:()=>ae(null),onSave:t=>{jt(t)}}):null,(0,e.jsx)(Ln,{}),(0,e.jsx)(zn,{})]})}var It=r.default.memo(An,()=>!0);var Lt=`/* \u6570\u636E\u5E93\u5DE5\u4F5C\u53F0\u6837\u5F0F\uFF1A\u4E0D\u4F9D\u8D56\u7EC4\u4EF6\u5E93\uFF0C\u5168\u90E8\u7528 .dbw-* \u81EA\u5DF1\u7684\u7C7B\uFF0C\u989C\u8272\u53D6\u81EA theme.ts \u5199\u5165\u7684\u53D8\u91CF\u3002 */
		
		/* \u5BBF\u4E3B\u628A\u63D2\u69FD\u5185\u5BB9\u585E\u8FDB flex \u7684 tab body \u91CC\uFF1A\u8FD9\u5C42\u5FC5\u987B\u81EA\u5DF1\u6491\u6EE1\u5E76\u5141\u8BB8\u5B50\u5143\u7D20\u6536\u7F29\uFF0C
		   \u5426\u5219\u9AD8\u5EA6\u56DE\u843D\u5230\u5185\u5BB9\u9AD8\u5EA6\uFF0C\u865A\u62DF\u6EDA\u52A8\u4F1A\u4E00\u6B21\u6027\u6302\u51FA\u5168\u90E8\u884C\u3002 */
		.dbw-host {
			flex: 1 1 auto;
			align-self: stretch;
			min-width: 0;
			min-height: 0;
			height: 100%;
			display: flex;
			flex-direction: column;
		}
		
		.dbw-app {
			flex: 1 1 auto;
			height: 100%;
			min-height: 0;
			display: flex;
			flex-direction: column;
			background: var(--dbw-base);
			color: var(--dbw-text);
			font-size: 12px;
			line-height: 1.45;
			position: relative;
			overflow: hidden;
		}
		
		.dbw-app *,
		.dbw-app *::before,
		.dbw-app *::after { box-sizing: border-box; }
		
		/* ---------- \u9876\u680F ---------- */
		
		.dbw-topbar {
			display: flex;
			align-items: flex-start;
			justify-content: space-between;
			gap: 8px;
			padding: 10px 12px 8px;
		}
		
		.dbw-brand { display: flex; gap: 8px; min-width: 0; }
		
		.dbw-logo {
			width: 22px;
			height: 22px;
			display: grid;
			place-items: center;
			color: var(--dbw-text);
			flex: none;
			margin-top: 1px;
		}
		
		.dbw-brand-text { min-width: 0; }
		
		.dbw-title {
			display: block;
			font-size: 13px;
			font-weight: 600;
			letter-spacing: 0.01em;
		}
		
		.dbw-subtitle {
			display: flex;
			align-items: center;
			gap: 4px;
			font-size: 11px;
			color: var(--dbw-muted);
			margin-top: 2px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		
		.dbw-subtitle .dbw-ok { color: var(--dbw-ok); }
		.dbw-subtitle .dbw-bad { color: var(--dbw-bad); }
		
		.dbw-actions { display: flex; align-items: center; gap: 2px; flex: none; }
		
		.dbw-iconbtn {
			width: 26px;
			height: 26px;
			display: inline-grid;
			place-items: center;
			border: 0;
			border-radius: 6px;
			background: transparent;
			color: var(--dbw-muted);
			cursor: pointer;
			padding: 0;
		}
		
		.dbw-iconbtn:hover:not(:disabled) { background: var(--dbw-sel); color: var(--dbw-text); }
		.dbw-iconbtn:disabled { opacity: 0.45; cursor: default; }
		.dbw-iconbtn[data-tone="danger"]:hover { color: var(--dbw-bad); }
		
		.dbw-primary {
			height: 26px;
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 0 10px;
			border: 0;
			border-radius: 6px;
			background: var(--dbw-accent);
			color: var(--dbw-accent-fg);
			font-size: 12px;
			font-weight: 500;
			cursor: pointer;
		}
		
		.dbw-primary:hover { filter: brightness(1.08); }
		.dbw-primary:disabled { opacity: 0.6; cursor: default; }
		
		.dbw-spin { animation: dbw-spin 0.9s linear infinite; }
		@keyframes dbw-spin { to { transform: rotate(360deg); } }
		
		/* ---------- \u8FDE\u63A5\u6761 ---------- */
		
		.dbw-connbar {
			display: flex;
			align-items: center;
			gap: 4px;
			padding: 0 12px 8px;
		}
		
		.dbw-connwrap { position: relative; flex: 1; min-width: 0; }
		
		.dbw-connbtn {
			width: 100%;
			height: 30px;
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 0 8px;
			border: 1px solid var(--dbw-border);
			border-radius: 8px;
			background: var(--dbw-layer);
			color: var(--dbw-text);
			font: inherit;
			font-size: 12px;
			cursor: pointer;
			text-align: left;
		}
		
		.dbw-connbtn:hover { border-color: var(--dbw-muted); }
		.dbw-connbtn[aria-expanded="true"] { border-color: var(--dbw-text); }
		
		.dbw-conn-name {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			max-width: 45%;
		}
		
		.dbw-conn-meta { color: var(--dbw-muted); font-size: 11px; white-space: nowrap; }
		
		.dbw-conn-arrow { margin-left: auto; color: var(--dbw-muted); display: grid; place-items: center; }
		
		.dbw-dot {
			width: 6px;
			height: 6px;
			border-radius: 50%;
			flex: none;
			background: #b9bec6;
		}
		
		.dbw-dot[data-state="ok"] { background: var(--dbw-ok); }
		.dbw-dot[data-state="bad"] { background: var(--dbw-bad); }
		
		/* ---------- \u6D6E\u5C42 / \u83DC\u5355 ---------- */
		
		.dbw-menu {
			position: absolute;
			top: calc(100% + 4px);
			left: 0;
			right: 0;
			z-index: 40;
			background: var(--dbw-layer);
			border: 1px solid var(--dbw-border);
			border-radius: 8px;
			box-shadow: var(--dbw-shadow);
			padding: 4px;
			max-height: 340px;
			overflow: auto;
		}
		
		.dbw-menu[data-align="end"] { left: auto; right: 0; width: 190px; }
		.dbw-menu[data-plain="true"] { padding: 0; }
		
		.dbw-menu-item {
			width: 100%;
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 6px 8px;
			border: 0;
			border-radius: 6px;
			background: transparent;
			color: var(--dbw-text);
			font: inherit;
			cursor: pointer;
			text-align: left;
		}
		
		.dbw-menu-item:hover { background: var(--dbw-sel); }
		.dbw-menu-item[data-active="true"] { background: var(--dbw-sel); }
		.dbw-menu-item:disabled { color: var(--dbw-muted); cursor: default; }
		.dbw-menu-item:disabled:hover { background: transparent; }
		.dbw-menu-text { display: flex; flex-direction: column; min-width: 0; }
		.dbw-menu-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
		.dbw-menu-meta { font-size: 11px; color: var(--dbw-muted); }
		.dbw-menu-sep { height: 1px; margin: 4px 2px; background: var(--dbw-border-soft); }
		
		/* ---------- \u5DE5\u4F5C\u533A ---------- */
		
		.dbw-workarea {
			flex: 1;
			min-height: 0;
			display: flex;
			gap: 0;
			padding: 0 12px 8px;
		}
		
		.dbw-pane {
			background: var(--dbw-layer);
			border: 1px solid var(--dbw-border);
			border-radius: 10px;
			/* \u5217\u5BBD\u662F\u5916\u5C42\u7ED9\u5B9A\u50CF\u7D20\u503C\uFF1B\u4E0D\u5199 flex/width \u65F6\u5361\u7247\u53EA\u5360\u5185\u5BB9\u5BBD\u5EA6\uFF0C
			   \u62D6\u5BBD\u5206\u680F\u5C31\u4F1A\u548C\u53F3\u4FA7\u6570\u636E\u9762\u677F\u4E4B\u95F4\u9732\u51FA\u4E00\u6761\u8D8A\u6765\u8D8A\u5927\u7684\u7A7A\u9699\u3002 */
			flex: 1 1 auto;
			width: 100%;
			contain: layout paint;
			display: flex;
			flex-direction: column;
			min-width: 0;
			min-height: 0;
			overflow: hidden;
		}
		
		.dbw-pane-head {
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 7px 8px;
			border-bottom: 1px solid var(--dbw-border-soft);
			flex: none;
		}
		
		.dbw-pane-title { font-weight: 600; flex: none; }
		
		.dbw-search { position: relative; flex: 1; min-width: 0; }
		
		.dbw-search input {
			width: 100%;
			height: 24px;
			border: 1px solid var(--dbw-border);
			border-radius: 6px;
			background: var(--dbw-base);
			color: var(--dbw-text);
			font: inherit;
			font-size: 11px;
			padding: 0 6px 0 22px;
			outline: none;
		}
		
		.dbw-search input:focus { border-color: var(--dbw-text); background: var(--dbw-layer); }
		.dbw-search input::placeholder { color: var(--dbw-muted); }
		
		.dbw-search svg {
			position: absolute;
			left: 6px;
			top: 50%;
			transform: translateY(-50%);
			color: var(--dbw-muted);
			pointer-events: none;
		}
		
		.dbw-tree {
			flex: 1;
			min-height: 0;
			overflow: auto;
			position: relative;
			padding: 4px;
			contain: paint;
		}
		
		.dbw-tree-body { position: relative; }
		
		.dbw-node {
			position: absolute;
			left: 0;
			right: 0;
			height: 26px;
			display: flex;
			align-items: center;
			gap: 4px;
			padding: 0 6px;
			border-radius: 6px;
			cursor: pointer;
			white-space: nowrap;
			overflow: hidden;
			user-select: none;
		}
		
		.dbw-node:hover { background: var(--dbw-sel); }
		.dbw-node[data-active="true"] { background: var(--dbw-sel); font-weight: 500; }
		
		.dbw-caret {
			width: 14px;
			height: 14px;
			flex: none;
			display: grid;
			place-items: center;
			color: var(--dbw-muted);
			transition: transform 0.12s ease;
		}
		
		.dbw-caret[data-open="true"] { transform: rotate(90deg); }
		.dbw-caret[data-leaf="true"] { visibility: hidden; }
		
		.dbw-node-icon { display: grid; place-items: center; color: var(--dbw-muted); flex: none; }
		.dbw-node[data-active="true"] .dbw-node-icon { color: var(--dbw-text); }
		.dbw-node-label { overflow: hidden; text-overflow: ellipsis; }
		.dbw-node-badge { margin-left: auto; font-size: 10px; color: var(--dbw-muted); flex: none; }
		
		.dbw-divider {
			flex: 0 0 5px;
			cursor: col-resize;
			position: relative;
		}
		
		.dbw-divider::after {
			content: "";
			position: absolute;
			inset: 8px 2px;
			border-radius: 2px;
			background: transparent;
			transition: background 0.12s ease;
		}
		
		.dbw-divider:hover::after,
		.dbw-divider[data-dragging="true"]::after { background: var(--dbw-border); }
		
		/* ---------- \u4E3B\u9762\u677F ---------- */
		
		.dbw-main {
			flex: 1;
			contain: layout;
			min-width: 0;
			min-height: 0;
			display: flex;
			flex-direction: column;
			background: var(--dbw-layer);
			border: 1px solid var(--dbw-border);
			border-radius: 10px;
			overflow: hidden;
		}
		
		.dbw-main-head {
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 7px 8px;
			flex: none;
		}
		
		.dbw-main-title { display: flex; align-items: center; gap: 8px; min-width: 0; }
		
		.dbw-main-title svg { color: var(--dbw-muted); flex: none; }
		
		.dbw-main-text { min-width: 0; }
		
		.dbw-table-name {
			display: block;
			font-size: 13px;
			font-weight: 600;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			max-width: 220px;
		}
		
		.dbw-table-path {
			display: block;
			font-size: 11px;
			color: var(--dbw-muted);
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			max-width: 220px;
		}
		
		.dbw-main-actions { margin-left: auto; display: flex; align-items: center; gap: 2px; flex: none; }
		
		.dbw-select {
			height: 24px;
			border: 1px solid transparent;
			border-radius: 6px;
			background: transparent;
			color: var(--dbw-text);
			font: inherit;
			font-size: 11px;
			padding: 0 2px;
			cursor: pointer;
			outline: none;
		}
		
		.dbw-select:hover { border-color: var(--dbw-border); }
		.dbw-select option { background: var(--dbw-layer); color: var(--dbw-text); }
		
		.dbw-tabs {
			display: flex;
			gap: 2px;
			padding: 0 8px;
			border-bottom: 1px solid var(--dbw-border-soft);
			flex: none;
		}
		
		.dbw-tab {
			display: inline-flex;
			align-items: center;
			gap: 5px;
			height: 30px;
			padding: 0 8px;
			border: 0;
			border-bottom: 2px solid transparent;
			margin-bottom: -1px;
			background: transparent;
			color: var(--dbw-muted);
			font: inherit;
			font-size: 12px;
			cursor: pointer;
		}
		
		.dbw-tab:hover { color: var(--dbw-text); }
		.dbw-tab[data-active="true"] { color: var(--dbw-text); border-bottom-color: var(--dbw-text); font-weight: 600; }
		
		.dbw-panel { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 8px; container-type: inline-size; }
		
		.dbw-toolbar { display: flex; align-items: center; gap: 6px; padding-bottom: 6px; flex: none; }
		
		.dbw-toolbar .dbw-select-wide {
			flex: 1;
			min-width: 0;
			height: 26px;
			border: 1px solid var(--dbw-border);
			border-radius: 6px;
			background: var(--dbw-layer);
			color: var(--dbw-text);
			font: inherit;
			font-size: 12px;
			padding: 0 6px;
			outline: none;
		}
		
		/* ---------- \u6570\u636E\u7F51\u683C ---------- */
		
		.dbw-grid-wrap { flex: 1; min-height: 0; position: relative; display: flex; }
		
		.dbw-grid {
			flex: 1;
			min-width: 0;
			overflow: auto;
			position: relative;
			border: 1px solid var(--dbw-border-soft);
			border-radius: 8px;
			overscroll-behavior: contain;
			/* \u5BBF\u4E3B\u62D6\u52A8\u5206\u680F\u65F6\u4F1A\u5F3A\u5236\u5237\u65B0\u6837\u5F0F\uFF1B\u9694\u79BB\u540E\u91CD\u7B97\u4E0E\u91CD\u7ED8\u4E0D\u5FC5\u6269\u6563\u5230\u6574\u68F5\u7F51\u683C\u3002 */
			contain: layout paint;
		}
		
		.dbw-grid-inner { position: relative; min-width: 100%; }
		
		.dbw-grid-head {
			position: sticky;
			top: 0;
			z-index: 3;
			display: grid;
			background: var(--dbw-head);
			border-bottom: 1px solid var(--dbw-border);
		}
		
		.dbw-gh {
			height: 28px;
			display: flex;
			align-items: center;
			gap: 4px;
			padding: 0 8px;
			font-size: 11px;
			font-weight: 600;
			color: var(--dbw-muted);
			border-right: 1px solid var(--dbw-border-soft);
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
		
		.dbw-gh[data-align="right"] { justify-content: flex-end; }
		.dbw-gh:last-child { border-right: 0; }
		
		.dbw-grid-body { position: relative; }
		
		.dbw-row {
			position: absolute;
			left: 0;
			right: 0;
			display: grid;
			align-items: stretch;
			border-bottom: 1px solid var(--dbw-border-soft);
			font-size: 12px;
		}
		
		.dbw-row[data-parity="1"] { background: var(--dbw-zebra); }
		.dbw-row[data-active="true"] { background: var(--dbw-sel); }
		
		.dbw-cell {
			display: block;
			line-height: 27px;
			padding: 0 8px;
			border-right: 1px solid var(--dbw-border-soft);
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			cursor: default;
		}
		
		.dbw-cell:last-child { border-right: 0; }
		.dbw-cell[data-align="right"] { text-align: right; }
		
		.dbw-rownum {
			text-align: right;
			color: var(--dbw-muted);
			font-size: 11px;
			background: transparent;
		}
		
		.dbw-null { color: var(--dbw-muted); font-style: italic; }
		
		.dbw-empty {
			position: absolute;
			inset: 0;
			display: grid;
			place-items: center;
			color: var(--dbw-muted);
			font-size: 12px;
			pointer-events: none;
		}
		
		.dbw-empty-inner { display: grid; justify-items: center; gap: 6px; }
		
		.dbw-progress {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 2px;
			overflow: hidden;
			z-index: 6;
			background: transparent;
		}
		
		.dbw-progress::after {
			content: "";
			position: absolute;
			inset: 0;
			width: 40%;
			background: var(--dbw-accent);
			animation: dbw-slide 1s ease-in-out infinite;
		}
		
		@keyframes dbw-slide {
			0% { transform: translateX(-100%); }
			100% { transform: translateX(320%); }
		}
		
		/* ---------- \u5206\u9875 / \u6309\u94AE ---------- */
		
		.dbw-btn {
			height: 24px;
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 0 8px;
			border: 1px solid var(--dbw-border);
			border-radius: 6px;
			background: var(--dbw-layer);
			color: var(--dbw-text);
			font: inherit;
			font-size: 11px;
			cursor: pointer;
		}
		
		.dbw-btn:hover:not(:disabled) { background: var(--dbw-layer-2); }
		.dbw-btn:disabled { opacity: 0.45; cursor: default; }
		.dbw-btn[data-tone="primary"] { background: var(--dbw-accent); border-color: var(--dbw-accent); color: var(--dbw-accent-fg); }
		
		.dbw-pager {
			display: flex;
			align-items: center;
			gap: 6px;
			padding: 6px 2px 0;
			font-size: 11px;
			color: var(--dbw-muted);
			flex: none;
		}
		
		.dbw-pager .dbw-grow { flex: 1; }
		
		/* ---------- \u7ED3\u6784 ---------- */
		
		.dbw-schema { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; }
		
		.dbw-schema-title {
			display: flex;
			align-items: center;
			gap: 6px;
			font-size: 11px;
			font-weight: 600;
			color: var(--dbw-muted);
			text-transform: uppercase;
			letter-spacing: 0.04em;
		}
		
		.dbw-schema-block { display: flex; flex-direction: column; min-height: 0; }
		.dbw-schema-block[data-grow="true"] { flex: 1; }
		
		/* ---------- SQL ---------- */
		
		.dbw-sql { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 6px; }
		
		.dbw-sql-editor {
			height: 118px;
			flex: none;
			resize: vertical;
			min-height: 80px;
			border: 1px solid var(--dbw-border);
			border-radius: 8px;
			background: var(--dbw-layer);
			color: var(--dbw-text);
			font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Menlo, Consolas, monospace;
			font-size: 12px;
			line-height: 1.6;
			padding: 8px;
			outline: none;
		}
		
		.dbw-sql-editor:focus { border-color: var(--dbw-muted); }
		
		/* \u7A84\u9762\u677F\u4E0B\u8FD9\u4E00\u884C\u66FE\u7ECF\u88AB\u6324\u6210\u4E24\u884C\uFF1A\u6309\u94AE\u6587\u5B57\u7AD6\u6392\u3001\u63D0\u793A\u8BED\u6298\u884C\u3002
		   \u6309\u94AE\u4E0D\u6536\u7F29\u3001\u4E0D\u6362\u884C\uFF0C\u63D0\u793A\u8BED\u72EC\u5360\u5269\u4F59\u5BBD\u5EA6\u5E76\u5355\u884C\u7701\u7565\uFF0C\u518D\u7A84\u5C31\u76F4\u63A5\u9690\u85CF\u63D0\u793A\u3002 */
		.dbw-sql-actions { display: flex; align-items: center; gap: 6px; flex: none; min-width: 0; flex-wrap: nowrap; }
		.dbw-sql-actions .dbw-btn { flex: 0 0 auto; white-space: nowrap; }
		.dbw-sql-actions .dbw-iconbtn { flex: 0 0 auto; }
		.dbw-sql-actions .dbw-grow { flex: 1 1 0; min-width: 0; }
		.dbw-hint {
			flex: 0 1 auto;
			min-width: 0;
			font-size: 11px;
			color: var(--dbw-muted);
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
		.dbw-hint b { color: var(--dbw-text); font-weight: 500; }
		
		.dbw-chips { display: flex; align-items: center; gap: 4px; overflow: hidden; flex: none; }
		.dbw-chips-label { font-size: 11px; color: var(--dbw-muted); flex: none; }
		
		.dbw-chip {
			max-width: 190px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			padding: 2px 6px;
			border: 1px solid var(--dbw-border-soft);
			border-radius: 4px;
			background: var(--dbw-layer-2);
			color: var(--dbw-muted);
			font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
			font-size: 10px;
			cursor: pointer;
			flex: none;
		}
		
		.dbw-chip:hover { color: var(--dbw-text); border-color: var(--dbw-border); }
		
		.dbw-sql-meta { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--dbw-muted); flex: none; }
		.dbw-sql-meta .dbw-grow { flex: 1; }
		
		.dbw-sql-result { flex: 1; min-height: 0; display: flex; }
		
		/* ---------- \u5E95\u90E8\u72B6\u6001\u6761 ---------- */
		
		.dbw-footer {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 5px 14px 6px;
			font-size: 11px;
			color: var(--dbw-muted);
			flex: none;
		}
		
		.dbw-footer .dbw-grow { flex: 1; }
		
		/* ---------- \u7A7A\u72B6\u6001 ---------- */
		
		.dbw-blank { flex: 1; display: grid; place-items: center; padding: 12px; }
		
		.dbw-blank-card {
			display: grid;
			justify-items: center;
			gap: 6px;
			padding: 18px 24px;
			border: 1px dashed var(--dbw-border);
			border-radius: 10px;
			background: var(--dbw-layer);
			color: var(--dbw-muted);
			text-align: center;
		}
		
		.dbw-blank-card strong { color: var(--dbw-text); font-weight: 600; font-size: 12px; }
		
		/* ---------- \u5F39\u5C42\uFF1A\u62BD\u5C49 / \u6A21\u6001 / \u63D0\u793A ---------- */
		
		.dbw-scrim {
			position: absolute;
			inset: 0;
			background: rgba(15, 23, 42, 0.28);
			z-index: 50;
		}
		
		.dbw-drawer {
			position: absolute;
			top: 0;
			bottom: 0;
			left: 0;
			width: 280px;
			max-width: 86%;
			z-index: 51;
			display: flex;
			flex-direction: column;
			background: var(--dbw-layer);
			border-right: 1px solid var(--dbw-border);
			box-shadow: var(--dbw-shadow);
		}
		
		.dbw-mask {
			position: fixed;
			inset: 0;
			z-index: 2000;
			display: grid;
			place-items: center;
			padding: 14px;
			background: rgba(15, 23, 42, 0.34);
		}
		
		.dbw-dialog {
			width: min(540px, 100%);
			max-height: calc(100vh - 48px);
			display: flex;
			flex-direction: column;
			background: var(--dbw-layer);
			border: 1px solid var(--dbw-border);
			border-radius: 12px;
			box-shadow: var(--dbw-shadow);
			overflow: hidden;
		}
		
		.dbw-dialog-head {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 12px 14px;
			font-size: 13px;
			font-weight: 600;
			flex: none;
		}
		
		.dbw-dialog-head .dbw-grow { flex: 1; }
		
		.dbw-dialog-body { padding: 0 14px 4px; overflow: auto; }
		.dbw-dialog-foot { display: flex; justify-content: flex-end; gap: 8px; padding: 10px 14px 14px; flex: none; }
		
		.dbw-dialog-body pre {
			margin: 0;
			padding: 8px;
			border-radius: 6px;
			background: var(--dbw-layer-2);
			font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
			font-size: 11px;
			white-space: pre-wrap;
			word-break: break-word;
			max-height: 220px;
			overflow: auto;
		}
		
		.dbw-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
		.dbw-field > label { font-size: 11px; color: var(--dbw-muted); }
		.dbw-field-row { display: flex; gap: 8px; }
		.dbw-field-row > .dbw-field { flex: 1; }
		.dbw-field-row > .dbw-field[data-slim="true"] { flex: 0 0 104px; }
		
		.dbw-field input,
		.dbw-field select {
			height: 30px;
			border: 1px solid var(--dbw-border);
			border-radius: 6px;
			background: var(--dbw-layer);
			color: var(--dbw-text);
			font: inherit;
			font-size: 12px;
			padding: 0 8px;
			outline: none;
			min-width: 0;
		}
		
		.dbw-field input:focus,
		.dbw-field select:focus { border-color: var(--dbw-muted); }
		.dbw-field input::placeholder { color: var(--dbw-muted); }
		
		.dbw-seg { display: inline-flex; border: 1px solid var(--dbw-border); border-radius: 6px; overflow: hidden; width: fit-content; }
		
		.dbw-seg button {
			height: 26px;
			padding: 0 10px;
			border: 0;
			border-right: 1px solid var(--dbw-border);
			background: transparent;
			color: var(--dbw-muted);
			font: inherit;
			font-size: 12px;
			cursor: pointer;
		}
		
		.dbw-seg button:last-child { border-right: 0; }
		.dbw-seg button[data-active="true"] { background: var(--dbw-accent); color: var(--dbw-accent-fg); }
		
		.dbw-radios { display: flex; flex-wrap: wrap; gap: 6px 14px; }
		.dbw-radios label { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; color: var(--dbw-text); cursor: pointer; }
		.dbw-radios input { accent-color: var(--dbw-text); }
		
		.dbw-check { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; }
		.dbw-check input { accent-color: var(--dbw-text); }
		
		.dbw-toasts {
			position: fixed;
			top: 14px;
			left: 50%;
			transform: translateX(-50%);
			display: flex;
			flex-direction: column;
			gap: 6px;
			z-index: 3000;
			pointer-events: none;
		}
		
		.dbw-toast {
			display: inline-flex;
			align-items: center;
			gap: 6px;
			padding: 6px 12px;
			border-radius: 8px;
			background: var(--dbw-text);
			color: var(--dbw-layer);
			font-size: 12px;
			box-shadow: var(--dbw-shadow);
		}
		
		.dbw-toast[data-tone="bad"] { background: var(--dbw-bad); color: #fff; }
		
		/* ---------- \u6EDA\u52A8\u6761 ---------- */
		
		.dbw-grid::-webkit-scrollbar,
		.dbw-tree::-webkit-scrollbar,
		.dbw-menu::-webkit-scrollbar,
		.dbw-dialog-body::-webkit-scrollbar { width: 9px; height: 9px; }
		
		.dbw-grid::-webkit-scrollbar-thumb,
		.dbw-tree::-webkit-scrollbar-thumb,
		.dbw-menu::-webkit-scrollbar-thumb,
		.dbw-dialog-body::-webkit-scrollbar-thumb {
			background: color-mix(in srgb, var(--dbw-muted) 38%, transparent);
			border-radius: 6px;
			border: 2px solid transparent;
			background-clip: padding-box;
		}
		
		.dbw-grid::-webkit-scrollbar-thumb:hover { background: color-mix(in srgb, var(--dbw-muted) 60%, transparent); background-clip: padding-box; }
		.dbw-grid::-webkit-scrollbar-track,
		.dbw-tree::-webkit-scrollbar-track { background: transparent; }
		/* ---------- \u7A84\u9762\u677F\u9002\u914D ---------- */
		
		@container (max-width: 380px) {
			.dbw-hint { display: none; }
			.dbw-sql-actions { gap: 4px; }
		}
		
		@container (max-width: 320px) {
			.dbw-sql-actions .dbw-btn { padding-left: 8px; padding-right: 8px; }
			.dbw-sql-actions .dbw-btn svg { display: none; }
		}`;var Me=require("react/jsx-runtime"),re="zero-db-tool",qt=!1;function Fn(){if(qt||typeof document>"u")return;let n=document.createElement("style");n.setAttribute("data-zero-db-tool","1"),n.textContent=Lt,document.head.appendChild(n),qt=!0}function Hn(){(0,B.useEffect)(()=>{Fn()},[]);let n=(0,B.useSyncExternalStore)(ve,G,G);return(0,Me.jsx)("div",{className:"dbw-host",style:n.vars,"data-theme":n.dark?"dark":"light",children:(0,Me.jsx)(It,{})})}function Kn(){return(0,Me.jsx)("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:"\u6570\u636E\u5E93"})}var Un=B.default.memo(Hn,()=>!0),jn=B.default.memo(Kn,()=>!0),$n=["slots","sidebarRightTabs"];function Jn(n){n.effect(()=>n.sidebarRightTabs.register({id:re,kind:re,keepMounted:!0,priority:"extension",title:()=>"\u6570\u636E\u5E93",guide:[{id:re,order:46,title:()=>"\u6570\u636E\u5E93\u5DE5\u4F5C\u53F0",description:()=>"\u8FDE\u63A5\u7BA1\u7406\u3001\u8868\u6D4F\u89C8\u4E0E\u53EA\u8BFB SQL"}]}),"zero-db-tool: register tab type"),n.effect(()=>n.slots.inject("sidebar.right.pane.tab",()=>n.slots.register({name:"sidebar.right.pane.tab",key:re},Un)),"zero-db-tool: register tab body"),n.effect(()=>n.slots.inject("sidebar.right.pane.tab.title",()=>n.slots.register({name:"sidebar.right.pane.tab.title",key:re},jn)),"zero-db-tool: register tab title")}
		
		return module.exports;
	},
});
