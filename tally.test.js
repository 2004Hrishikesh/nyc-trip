// Run with node --test tally.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const {cents, split, share, total, sum, balances, merge, legacy, validate} = require('./tally.js');
const names = ['Ada', 'Beth', 'Cam'];
const bill = {id: 'pizza', d: 'Pizza', payer: 0, who: [0,1,2],
  ...split(3,[1000,2000,3000],{amount:503},600)};
const group = {names,bills:[bill],gone:[]};

test('parse whole cents only', () => {
  for (const bad of ['','12abc','0.002','12,34','-2','Infinity','1e6','1000000']) {
    assert.throws(() => cents(bad));
  }
  assert.equal(cents('$1,240.5'),124050);
  assert.equal(cents('.03'),3);
  assert.equal(cents('',true),0);
});
test('independent meal, tax and tip splits conserve cents', () => {
  assert.deepEqual(bill.taxes,[84,168,251]);
  assert.deepEqual(bill.tips,[100,200,300]);
  assert.equal(total(bill),7103);
  assert.deepEqual(split(3,1000,[0,0,75],0).food,[334,333,333]);
  assert.deepEqual(split(3,[2000,500,0],{amount:151,equal:true},0).taxes,[50,50,51]);
  const even = split(3,1000,{amount:100,equal:true},100);
  assert.deepEqual(even.food.map((_,i) => share(even,i)),[400,400,400]);
  assert.throws(() => split(0,100,{amount:10},0));
  assert.throws(() => split(2,[0,0],{amount:10},0));
  for (let n=1;n<=50;n++) {
    const amounts = Array.from({length:n},(_,i) => (i*1993+1)%839);
    for (const tax of [0,1,23,999,11117]) {
      const e = split(n,amounts,{amount:tax},147);
      assert.equal(sum(e.taxes),tax);
      assert.equal(total(e),sum(amounts)+tax+147);
      assert.equal(sum(amounts.map((_,i)=>share(e,i))),total(e));
    }
  }
});
test('one cent is owed until paid, payments do not inflate spending', () => {
  const g = legacy({p:names,x:[['a','tiny',0.02,0,[0,1,2]]]});
  assert.deepEqual(balances(g).transfers,[{from:1,to:0,amount:1}]);
  g.bills.push({id:'p',payment:true,d:'Paid',payer:1,who:[0],food:[1],taxes:[0],tips:[0]});
  assert.deepEqual(balances(validate(g)),{spent:2,transfers:[]});
});
test('payer outside the split, name reordering, duplicate links and removals', () => {
  const local = legacy({p:['Cam','Ada','Beth'],x:[['b','Cab',6,0,[1,2]]]});
  assert.equal(balances(local).transfers.length,2);
  const result = merge(local,group);
  assert.deepEqual(result.data.bills[0].who,[1,2,0]);
  assert.equal(result.data.bills[0].payer,1);
  assert.equal(merge(result.data, group).added,0);
  const removed = merge(result.data,{names,bills:[],gone:['pizza']});
  assert.equal(removed.removed,1);
  assert.equal(merge(removed.data,group).added,0);
  assert.throws(() => merge(local,{...group,names:['A','B','C']}));
});
test('reject inconsistent imports, including duplicate participants', () => {
  for (const bad of [{food:[100]}, {who:[1,1,2]}, {taxes:[0,1,-1]}, {payer:3}, {payment:true}]) {
    assert.throws(() => merge(group, {...group,bills:[{...bill,...bad}]}));
  }
});
