// Amounts are cents. Each share array follows the order of "who", even after import.
const Tally = (() => {
  'use strict';
  const sum = xs => xs.reduce((a, b) => a + b, 0);
  const money = n => '$' + (n / 100).toFixed(2);
  const valid = n => Number.isSafeInteger(n) && n >= 0 && n <= 99999999;
  function check(ok, message = 'Invalid bill data. Nothing was imported.') {
    if (!ok) throw Error(message);
  }

  function cents(value, optional = false) {
    const s = value.trim().replace(/^\$\s*/, '');
    if (optional && !value.trim()) return 0;
    check(/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?|\.\d{1,2})$/.test(s),
      'Use dollars and cents, like 12.50.');
    const [d, c = ''] = s.replaceAll(',', '').split('.');
    const amount = Number(d) * 100 + Number(c.padEnd(2, '0'));
    check(valid(amount), 'Enter an amount below $1,000,000.');
    return amount;
  }

  // Largest remainders receive leftover pennies. Break ties in favor of
  // smaller running totals so equal meals plus equal tax stay within one cent.
  function allocate(total, weights, prior = []) {
    const denominator = sum(weights);
    check(valid(total) && valid(denominator) && denominator > 0);
    const products = weights.map(w => BigInt(total) * BigInt(w));
    const shares = products.map(p => Number(p / BigInt(denominator)));
    const order = products.map((p, i) => ({i, rest: Number(p % BigInt(denominator))}))
      .sort((a, b) => b.rest - a.rest || (prior[a.i] || 0) - (prior[b.i] || 0));
    for (const {i} of order.slice(0, total - sum(shares))) shares[i]++;
    return shares;
  }

  function split(count, meal, tax, tip) {
    check(count > 0, 'Choose at least one person.');
    const equal = Array(count).fill(1);
    const exact = xs => {
      check(xs.length === count && xs.every(valid) && valid(sum(xs)), 'Check each amount.');
      return xs;
    };
    const food = Array.isArray(meal) ? exact(meal) : allocate(meal, equal);
    check(sum(food) > 0, 'Enter a subtotal above zero.');
    const weights = Array.isArray(meal) ? food : equal;
    const taxes = Array.isArray(tax) ? exact(tax) : allocate(tax.amount, tax.equal ? equal : weights, food);
    const tips = allocate(tip, weights, food.map((v,i) => v + taxes[i]));
    check(valid(sum(food) + sum(taxes) + tip), 'Keep the receipt below $1,000,000.');
    return {food, taxes, tips};
  }

  const share = (e, j) => e.food[j] + e.taxes[j] + e.tips[j];
  const total = e => sum(e.food) + sum(e.taxes) + sum(e.tips);
  function balances({names, bills}) {
    const net = names.map(() => 0);
    let spent = 0;
    for (const e of bills) {
      net[e.payer] += total(e);
      if (!e.payment) spent += total(e);
      e.who.forEach((i, j) => net[i] -= share(e, j));
    }
    const transfers = [];
    while (Math.max(...net) > 0) {
      const from = net.indexOf(Math.min(...net)), to = net.indexOf(Math.max(...net));
      const amount = Math.min(-net[from], net[to]);
      check(amount > 0);
      transfers.push({from, to, amount});
      net[from] += amount;
      net[to] -= amount;
    }
    return {spent, transfers};
  }

  const key = n => n.trim().toLowerCase();
  const unique = a => new Set(a).size === a.length;
  function validate(data) {
    const {names, bills, gone} = data;
    check(Array.isArray(names) && names.length >= 2 && names.length <= 50 &&
      names.every(n => typeof n === 'string' && n.trim() && n.length <= 100) &&
      unique(names.map(key)), 'Use a different name for each person (2–50 people).');
    const person = i => Number.isInteger(i) && i >= 0 && i < names.length;
    check(Array.isArray(bills) && Array.isArray(gone));
    const ids = [...gone, ...bills.map(e => e.id)];
    check(unique(ids) && ids.every(id => typeof id === 'string' && id.length && id.length <= 150));
    for (const e of bills) {
      check(typeof e.d === 'string' && e.d.length <= 500 && person(e.payer) &&
        Array.isArray(e.who) && e.who.length && unique(e.who) && e.who.every(person));
      for (const a of [e.food, e.taxes, e.tips]) {
        check(Array.isArray(a) && a.length === e.who.length && a.every(valid));
      }
      check(valid(total(e)) && sum(e.food) > 0);
      if (e.payment !== undefined) check(e.payment === true && e.who.length === 1 &&
        e.who[0] !== e.payer && !sum(e.taxes) && !sum(e.tips));
    }
    return data;
  }

  function legacy({p, x, g = []}) {
    const gone = [...new Set(g.map(String))];
    const bills = x.filter(row => !gone.includes(String(row[0]))).map(([id,d,a,payer,who]) => ({
      id: String(id), d, payer, who,
      ...split(who.length, Math.round(Number(a)*100), {amount:0}, 0)
    }));
    return validate({names:p, bills, gone});
  }

  function merge(current, other) {
    validate(other);
    const blank = !current.bills.length && !current.gone.length;
    const names = blank ? other.names : current.names;
    const order = names.map(key);
    const map = other.names.map(n => order.indexOf(key(n)));
    check(map.every(i => i >= 0), 'Names differ. Match the group names first, then open the link again.');
    const gone = [...new Set([...current.gone, ...other.gone])];
    const known = new Set([...gone, ...current.bills.map(e => e.id)]);
    const added = other.bills.filter(e => !known.has(e.id)).map(e => ({
      ...e, payer:map[e.payer], who:e.who.map(i => map[i])
    }));
    const kept = current.bills.filter(e => !gone.includes(e.id));
    return {data:validate({names,bills:[...added,...kept],gone}),
      added:added.length, removed:current.bills.length - kept.length};
  }
  return {sum, money, cents, split, share, total, balances, validate, legacy, merge};
})();
if (typeof module !== 'undefined') module.exports = Tally;
