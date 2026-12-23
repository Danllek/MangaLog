// Cada formato novo ganha uma função aqui. Nunca altere as já publicadas.
const MIGRACOES={2:d=>{d.log||=[]},3:d=>{d.conq||={};d.listas||={}}};
function atualizar(d){for(let v=(d.v||1)+1;v<=FORMATO;v++){MIGRACOES[v]?.(d);d.v=v}return d}
