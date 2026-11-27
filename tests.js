const assert=require('node:assert/strict');const {simplex,vertices,minCostFlow}=require('./solver');
const row=(a,b,op='≤')=>({a,b,op});
let r=simplex([3,2],[row([1,1],4),row([1,0],2),row([0,1],3)]);assert.equal(r.z,10);assert.deepEqual(r.x,[2,2]);
assert.equal(simplex([1,1],[row([1,1],3,'≥')],'min').z,3);
assert.equal(simplex([1,1],[row([1,1],3,'≥')]).status,'unbounded');
assert.equal(simplex([1,1],[row([1,1],3,'≥'),row([1,1],2)]).status,'infeasible');
assert.equal(vertices([1,1],[row([1,1],4)]).filter(p=>p.z===4).length,2);
assert.equal(minCostFlow([10,0,-10],[{u:0,v:1,cap:10,cost:2},{u:1,v:2,cap:10,cost:3},{u:0,v:2,cap:10,cost:8}]).cost,50);
function matrixCost(matrix,s,d){return minCostFlow([...s,...d.map(v=>-v)],matrix.flatMap((r,i)=>r.map((cost,j)=>({u:i,v:s.length+j,cap:Math.min(s[i],d[j]),cost})))).cost;}
assert.equal(matrixCost([[2,3,1],[5,4,8]],[20,30],[10,25,15]),150);assert.equal(matrixCost([[9,2,7],[6,4,3],[5,8,1]],[1,1,1],[1,1,1]),9);console.log('Pruebas correctas');
