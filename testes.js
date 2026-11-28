const assert=require('node:assert/strict');
const {precede,conta,tipos,gerar,benchmark}=require('./estruturas');
let total=0;
for(const T of tipos){
 for(const n of [0,1,2,10,100,1000]){
  const q=new T(),d=gerar(n),expected=[...d].sort((a,b)=>precede(a,b)?-1:precede(b,a)?1:0);
  d.forEach(x=>q.inserir(x));if(n)assert.equal(q.busca(d[0].id),d[0]);
  expected.forEach(x=>{assert.equal(q.topo(),x);assert.equal(q.remover(),x);});assert.equal(q.remover(),undefined);total++;
 }
 const q=new T(),a=conta(1,100,30),b=conta(2,100,30),c=conta(3,100,90);q.inserir(b);q.inserir(a);assert.equal(q.remover(),a);q.inserir(c);assert.equal(q.remover(),c);assert.equal(q.remover(),b);total++;
}
assert.throws(()=>conta(1,-1,30));assert.throws(()=>conta(1,100,-1));total+=2;
console.log(`${total} cenários aprovados.`);console.table(benchmark(1000));
