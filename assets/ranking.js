(async function rankTools() {
  const grid = document.querySelector('#tool-grid');
  const cards = Array.from(grid.querySelectorAll('.catalog'));
  await Promise.all(cards.map(async card => {
    const path = new URL(card.href).pathname.replace(/\/$/, '');
    const query = new URLSearchParams({
      url: 'https://hits.sh/api/urns/vincepan-711.github.io' + path,
      query: '$.total',
      label: 'visits'
    });
    try {
      const response = await fetch('https://img.shields.io/badge/dynamic/json.json?' + query, {
        signal: AbortSignal.timeout(8000), referrerPolicy: 'no-referrer'
      });
      if (!response.ok) return;
      const {message} = await response.json();
      if (!/^\d+$/.test(message)) return;
      card.dataset.visits = message;
      card.querySelector('small').textContent = '到訪 ' + Number(message).toLocaleString('zh-TW') + ' 次';
    } catch {
      // Keep the published snapshot when statistics are unavailable.
    }
  }));
  cards.sort((a,b) => Number(b.dataset.visits) - Number(a.dataset.visits));
  cards.forEach(card => grid.append(card));
})();
