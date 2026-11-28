'use strict';
// Maior score primeiro; empates por ordem de chegada (menor id).
function precede(a,b){ return a.score>b.score || (a.score===b.score && a.id<b.id); }
function conta(id,valor,dias){
  if(!Number.isSafeInteger(id)||id<1||!Number.isFinite(valor)||valor<=0||valor>1e9||!Number.isInteger(dias)||dias<0||dias>36500) throw Error('Dados inválidos');
  return {id,valor,dias,score:Math.min(dias,180)*10+Math.min(Math.round(valor/10),1000)};
}
class Base {
  constructor(){this.a=[];this.comparacoes=0;this.movimentos=0;}
  maior(a,b){this.comparacoes++;return precede(a,b);}
  get tamanho(){return this.a.length;}
  busca(id){return this.a.find(x=>x.id===id);}
  troca(i,j){[this.a[i],this.a[j]]=[this.a[j],this.a[i]];this.movimentos+=2;}
}
class ListaNaoOrdenada extends Base {
  inserir(x){this.a.push(x);this.movimentos++;}
  indice(){let m=0;for(let i=1;i<this.a.length;i++)if(this.maior(this.a[i],this.a[m]))m=i;return m;}
  topo(){return this.tamanho?this.a[this.indice()]:undefined;}
  remover(){if(!this.tamanho)return;let i=this.indice(),x=this.a[i],last=this.a.pop();if(i<this.tamanho){this.a[i]=last;this.movimentos++;}return x;}
}
class ListaOrdenada extends Base {
  // Ordem crescente de prioridade; maior prioridade no fim.
  inserir(x){let l=0,r=this.tamanho;while(l<r){let m=(l+r)>>1;if(this.maior(x,this.a[m]))l=m+1;else r=m;}this.movimentos+=this.tamanho-l+1;this.a.splice(l,0,x);}
  topo(){return this.a.at(-1);}
  remover(){return this.a.pop();}
}
class Heap extends Base {
  inserir(x){this.a.push(x);this.movimentos++;let i=this.tamanho-1;while(i>0){let p=(i-1)>>1;if(!this.maior(this.a[i],this.a[p]))break;this.troca(i,p);i=p;}}
  topo(){return this.a[0];}
  remover(){if(!this.tamanho)return;let x=this.a[0],last=this.a.pop();if(!this.tamanho)return x;this.a[0]=last;this.movimentos++;let i=0;while(true){let m=i,l=2*i+1,r=l+1;if(l<this.tamanho&&this.maior(this.a[l],this.a[m]))m=l;if(r<this.tamanho&&this.maior(this.a[r],this.a[m]))m=r;if(m===i)break;this.troca(i,m);i=m;}return x;}
}
const tipos=[ListaNaoOrdenada,ListaOrdenada,Heap];
function gerar(n,seed=42){let s=seed>>>0;const rand=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s;};return Array.from({length:n},(_,i)=>conta(i+1,50+rand()%20000,rand()%365));}
function benchmark(n){const dados=gerar(n);return tipos.map(T=>{const q=new T();dados.forEach(x=>q.inserir(x));let insercao=q.comparacoes,mi=q.movimentos;const t=performance.now();while(q.tamanho)q.remover();return {nome:T.name,insercao,remocao:q.comparacoes-insercao,movInsercao:mi,movRemocao:q.movimentos-mi,ms:performance.now()-t};});}
if(typeof module!=='undefined')module.exports={precede,conta,tipos,gerar,benchmark};
