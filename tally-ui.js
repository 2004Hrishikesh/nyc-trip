(() => {
  'use strict';
  const {sum, money, cents, split, share, total, balances, validate, legacy, merge} = Tally;
  const $ = id => document.getElementById(id);
  const esc = x => String(x).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const key = 'nyc-tally-v2';
  const defaults = ['Friend 1', 'Friend 2', 'Friend 3'];
  const uid = () => crypto.randomUUID();
  let data, saved;
  const status = (msg, error = false) => {
    $('status').classList.toggle('error', error);
    $('status').textContent = msg;
  };

  // Copy real bills on first use. Leave the original itinerary and sample rows alone.
  function load() {
    saved = localStorage.getItem(key);
    if (saved !== null) return validate(JSON.parse(saved));
    const first = JSON.parse(localStorage.getItem('nyc3-trip-v1'));
    const recent = JSON.parse(localStorage.getItem('nyc-next-v1')) || {};
    const source = first?.v === 1 ? first : recent;
    const rows = (source.exp || []).filter(e => !e.sm);
    return legacy({p:source.people || recent.people || defaults,
      x:rows.map(e => [e.id,e.d,e.a,e.p,e.s]), g:Object.keys(recent.gone || {})});
  }
  function save(next) {
    validate(next);
    if (localStorage.getItem(key) !== saved) throw Error('Tally changed in another tab. Reload before saving.');
    const json = JSON.stringify(next);
    try { localStorage.setItem(key, json); }
    catch { throw Error('Could not save. Check your browser storage and try again.'); }
    saved = json;
    data = next;
  }
  function showGroup() {
    const payer = $('payer').value;
    $('payer').innerHTML = data.names.map((n,i) => `<option value="${i}">${esc(n)}</option>`).join('');
    if (data.names[payer]) $('payer').value = payer;
    $('participants').innerHTML = data.names.map((n,i) =>
      `<label><input type="checkbox" value="${i}" checked><span>${esc(n)}</span></label>`).join('');
    for (const [id,kind] of [['meals','Meal'],['taxes','Tax']]) {
      $(id).innerHTML = data.names.map((n,i) =>
        `<label class="person"><span>${esc(n)} ($)</span><input inputmode="decimal" id="${id}${i}"
          aria-label="${kind} for ${esc(n)}" placeholder="0.00"></label>`).join('');
    }
    preview();
  }

  function receipt(e) {
    const tip = sum(e.tips) > 0;
    return `<div class="table"><table>
      <thead><tr><th>Person</th><th>Food</th><th>Tax</th>${tip?'<th>Tip</th>':''}<th>Total</th></tr></thead>
      <tbody>${e.who.map((i,j) => `<tr><td>${esc(data.names[i])}</td><td>${money(e.food[j])}</td>
        <td>${money(e.taxes[j])}</td>${tip?`<td>${money(e.tips[j])}</td>`:''}<td>${money(share(e,j))}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Bill</td><td>${money(sum(e.food))}</td><td>${money(sum(e.taxes))}</td>
        ${tip?`<td>${money(sum(e.tips))}</td>`:''}<td>${money(total(e))}</td></tr></tfoot>
    </table></div>`;
  }

  function render() {
    const {spent, transfers} = balances(data);
    $('spent').textContent = money(spent);
    $('owed').innerHTML = transfers.map(({from,to,amount},i) =>
      `<div class="due"><span>${esc(data.names[from])} owes ${esc(data.names[to])} <b>${money(amount)}</b></span>
       <button data-settle="${i}">Settle up</button></div>`).join('') ||
       (data.bills.length ? '<p>All square. Nobody owes anything.</p>' : '<p>Add your first bill to see who owes whom.</p>');
    $('history').innerHTML = data.bills.map((e,i) => {
      const paid = esc(data.names[e.payer]) + ' paid';
      const title = e.payment ? paid + ' ' + esc(data.names[e.who[0]]) : esc(e.d);
      return `<details><summary><span><b>${title}</b><small>${e.payment ? 'Payment' : paid + ' · ' + e.who.length + ' sharing'}</small></span>
        <b>${money(total(e))}</b></summary>
        ${e.payment ? '' : '<div class="receipt">' + receipt(e) + '</div>'}
        <button class="link warning" data-remove="${i}">Remove ${e.payment?'payment':'expense'}</button></details>`;
    }).join('') || '<p class="muted">Your expenses and payments will appear here.</p>';
  }

  const mode = id => $(id).querySelector('[aria-pressed=true]').dataset.mode;
  const selected = () => [...$('participants').querySelectorAll(':checked')].map(el => +el.value);
  function draft() {
    const who = selected();
    const byPerson = id => who.map(i => cents($(id+i).value, true));
    const meal = mode('mealMode') === 'exact' ? byPerson('meals') : cents($('subtotal').value, true);
    const tax = mode('taxMode') === 'exact' ? byPerson('taxes') :
      {amount:cents($('tax').value, true), equal:mode('taxMode') === 'equal'};
    return {d:$('description').value.trim() || 'Expense', payer:+$('payer').value, who,
      ...split(who.length, meal, tax, cents($('tip').value, true))};
  }
  function preview() {
    const meal = mode('mealMode'), tax = mode('taxMode');
    $('subtotalRow').hidden = meal === 'exact';
    $('meals').hidden = meal !== 'exact';
    $('taxRow').hidden = tax === 'exact';
    $('taxes').hidden = tax !== 'exact';
    $('taxNote').textContent = tax === 'weighted' ? 'Tax follows each person’s share of the meal.' :
      tax === 'exact' ? 'Enter the tax paid by each person. Blanks count as zero.' : 'Everyone shares the same amount of tax.';
    const who = selected();
    data.names.forEach((_,i) => {
      for (const id of ['meals','taxes']) $(id+i).parentNode.hidden = !who.includes(i);
    });
    $('error').textContent = '';
    try { $('preview').innerHTML = receipt(draft()); }
    catch (err) { $('preview').textContent = err.message; }
  }

  $('expense').oninput = preview;
  $('expense').onclick = event => {
    const button = event.target.closest('[data-mode]');
    if (!button) return;
    for (const b of button.parentNode.children) b.setAttribute('aria-pressed', b === button);
    preview();
  };
  $('expense').onsubmit = event => {
    event.preventDefault();
    try {
      const bill = {...draft(), id:uid()};
      save({...data, bills:[bill,...data.bills]});
      for (const el of $('expense').querySelectorAll('input:not([type=checkbox])')) el.value = '';
      render();
      preview();
      status(bill.d + ' saved · ' + money(total(bill)));
      window.scrollTo(0,0);
    } catch (err) { $('error').textContent = err.message; }
  };

  for (const el of document.querySelectorAll('[data-close]')) el.onclick = () => el.closest('dialog').close();
  function confirmAction(title, message, accept, action) {
    $('heading').textContent = title;
    $('message').textContent = message;
    $('accept').textContent = accept;
    $('accept').onclick = () => {
      $('confirmBox').close();
      try { action(); render(); }
      catch (err) { status(err.message, true); }
      window.scrollTo(0,0);
    };
    $('confirmBox').showModal();
  }
  $('owed').onclick = event => {
    const i = event.target.dataset.settle;
    if (i == null) return;
    const {from,to,amount} = balances(data).transfers[i];
    confirmAction('Record a payment?', `Confirm ${data.names[from]} already paid ${data.names[to]} ${money(amount)}. Tally only records the payment.`,
      'Record', () => {
        const bill = {id:uid(), d:'Payment', payer:from, who:[to], payment:true, food:[amount], taxes:[0], tips:[0]};
        save({...data,bills:[bill,...data.bills]});
        status('Payment recorded.');
      });
  };
  $('history').onclick = event => {
    const bill = data.bills[event.target.dataset.remove];
    if (!bill) return;
    confirmAction('Remove this entry?', `${bill.d} · ${money(total(bill))}. The next shared link will include this removal.`,
      'Remove', () => {
        save({...data,bills:data.bills.filter(e => e !== bill), gone:[...data.gone,bill.id]});
        status('Entry removed.');
        const undo = document.createElement('button');
        undo.textContent = 'Undo';
        undo.onclick = () => {
          try {
            save({...data,bills:[{...bill,id:uid()},...data.bills], gone:data.gone});
            status('Entry restored.'); render();
          } catch (err) { status(err.message,true); }
        };
        $('status').append(undo);
      });
  };

  function addName(value = '', index = -1) {
    const row = document.createElement('label');
    row.dataset.index = index;
    row.innerHTML = '<input required maxlength="100" placeholder="Name" aria-label="Group member">';
    row.firstChild.value = value;
    // Removing even an unused index would shift the participants of existing bills.
    if (!data.bills.length || index < 0) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.onclick = () => row.remove();
      row.append(remove);
    }
    $('names').append(row);
  }
  $('group').onclick = () => {
    $('groupError').textContent = '';
    $('names').replaceChildren();
    data.names.forEach(addName);
    $('editor').showModal();
  };
  $('add').onclick = () => { addName(); $('names').lastChild.firstChild.focus(); };
  $('groupForm').onsubmit = event => {
    event.preventDefault();
    const rows = [...$('names').children];
    const names = rows.map(row => row.firstChild.value.trim());
    const payer = rows.findIndex(r => r.dataset.index === $('payer').value);
    const previous = rows.map(r => {
      const i = r.dataset.index;
      return i === '-1' ? null : [$('meals'+i).value, $('taxes'+i).value, selected().includes(+i)];
    });
    try {
      save({...data,names});
      $('editor').close();
      showGroup();
      $('payer').value = Math.max(payer,0);
      previous.forEach((values,i) => {
        if (!values) return;
        $('meals'+i).value = values[0];
        $('taxes'+i).value = values[1];
        $('participants').querySelectorAll('input')[i].checked = values[2];
      });
      preview(); render(); status('Group saved.');
    } catch (err) { $('groupError').textContent = err.message; }
  };

  // The URL fragment stays on the device. Share IDs and amounts, never trip settings.
  function link() {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const payload = btoa(Array.from(bytes, c => String.fromCharCode(c)).join(''))
      .replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
    return location.origin + location.pathname + '#tally=' + payload;
  }
  $('share').onclick = () => {
    const url = link();
    $('send').hidden = !navigator.share;
    $('manual').hidden = true;
    $('shareNote').textContent = url.length > 8000 ? 'Long link. Check that your group chat sends it in full.' : '';
    const manual = () => {
      $('manual').hidden = false;
      $('manual').value = url;
      $('manual').select();
      $('shareNote').textContent = 'Copy the full link above.';
    };
    $('send').onclick = async () => {
      try { await navigator.share({title:'Tally', url}); }
      catch (err) { if (err.name !== 'AbortError') manual(); }
    };
    $('copy').onclick = async () => {
      try { await navigator.clipboard.writeText(url); $('shareNote').textContent = 'Link copied.'; }
      catch { manual(); }
    };
    $('sharing').showModal();
  };
  function receive() {
    const match = location.hash.match(/^#(tally|bills)=(.*)$/);
    if (!match) return;
    history.replaceState(null,'',location.pathname);
    try {
      const raw = atob(match[2].replaceAll('-','+').replaceAll('_','/'));
      const obj = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0))));
      const result = merge(data,match[1] === 'bills' ? legacy(obj) : obj);
      const {added,removed} = result;
      if (JSON.stringify(result.data) === JSON.stringify(data)) return status('Already up to date.');
      confirmAction('Merge shared bills?', `${result.data.names.join(', ')}. Add ${added} and remove ${removed} entries. Group spending will be ${money(balances(result.data).spent)}.`,
        'Merge', () => {
          save(result.data); showGroup(); status('Shared list merged.');
        });
    } catch (err) {
      status(err.message.startsWith('Names differ') ? err.message : 'Invalid link. Nothing changed. Ask for a fresh link.', true);
    }
  }
  try {
    data = load();
    if (saved === null && data.bills.length) status('Loaded previous trip bills. Your originals are unchanged.');
    showGroup(); render(); receive();
    addEventListener('hashchange', receive);
    addEventListener('storage', e => {
      if (e.key === key && e.newValue !== saved) status('Another tab changed this list. Reload before editing.', true);
    });
  } catch {
    status('Could not open saved bills. Check browser storage. Existing data has not been changed.',true);
    document.querySelector('main').hidden = true;
    $('group').hidden = true;
  }
  if ('serviceWorker' in navigator && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
