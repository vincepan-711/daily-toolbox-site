const fields = Array.from(document.querySelectorAll('input'));
const money = new Intl.NumberFormat('zh-TW');
function readHundredths(field) {
  const value = field.value.trim().normalize('NFKC');
  if (!/^\d+(?:\.\d{1,2})?$/.test(value) || value.length > 20) return null;
  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
}
function render() {
  const amounts = fields.map(readHundredths);
  const invalid = fields.filter((field, i) => {
    const bad = amounts[i] === null || (field.id === 'rate' && amounts[i] >= 10000n);
    field.setAttribute('aria-invalid', String(bad));
    return bad;
  });
  const [cost, extra, rate, profit] = amounts;
  const message = invalid.map(field => field.parentElement.firstChild.textContent).join('、');
  document.querySelector('#notice').textContent = message
    ? '請檢查' + message + '。請填非負數，最多兩位小數，抽成須小於 100%。' : '';
  function price(includeProfit) {
    if (invalid.length) return '—';
    const denominator = 10000n - rate;
    const numerator = (cost + extra + (includeProfit ? profit : 0n)) * 100n;
    return 'NT$' + money.format((numerator + denominator - 1n) / denominator);
  }
  document.querySelector('#even').textContent = price(false);
  document.querySelector('#target').textContent = price(true);
}
fields.forEach(field => field.addEventListener('input', render));
render();
