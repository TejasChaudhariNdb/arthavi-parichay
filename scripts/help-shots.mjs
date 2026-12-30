// Screenshot list for the help center. Each shot is captured at desktop (1440x900) and mobile (390x844)
// from the read-only demo. `before` runs in the page (async) with helpers: __h.click(text), __h.scrollTo(text), __h.sleep(ms).
// Article steps reference a shot by id (frontmatter `shot:`). Re-capture one: node scripts/help-screenshots.mjs <id>
// The profile switcher is the header button whose text ends with the chevron area; pick it by its "Switch" menu role.
const openSwitcher = `const b = [...document.querySelectorAll('header button, button')].find(b => b.offsetParent && /(All Family|SELF|Self)/.test(b.innerText) && b.querySelector('svg')); b.click(); await __h.sleep(900);`;

export const SHOTS = [
  // Import mutual funds (CAS)
  { id: 'import-cas-start', path: '/holdings/mutual-funds' },
  { id: 'import-cas-guide', path: '/holdings/mutual-funds', before: `await __h.click('Import CAS', 'button');` },
  { id: 'import-cas-upload', path: '/holdings/mutual-funds', before: `await __h.click('Import CAS', 'button'); await __h.scrollTo('Upload Detailed CAS PDF');` },
  // Import stocks
  { id: 'import-stocks-start', path: '/holdings/stocks' },
  { id: 'import-stocks-holdings', path: '/holdings/stocks', before: `await __h.click('Import Portfolio', 'button');` },
  { id: 'import-stocks-tradebook', path: '/holdings/stocks', before: `await __h.click('Import Portfolio', 'button'); await __h.click('Tradebook Orders', 'button');` },
  // Family profiles
  // account: 'user' = needs several family profiles, so it runs in a window the owner signs in to.
  { id: 'family-settings', path: '/profile', account: 'user', before: `await __h.scrollTo('Add Profile');` },
  { id: 'family-add', path: '/profile', before: `await __h.click('Add Profile', 'button'); await __h.click('Spouse', 'button');` },
  { id: 'family-switch', path: '/', account: 'user', before: openSwitcher },
  // Move or reset holdings
  { id: 'move-holdings-settings', path: '/profile', before: `await __h.scrollTo('Move holdings');` },
  { id: 'reset-danger-zone', path: '/profile', before: `await __h.scrollTo('Reset portfolio');` },
  { id: 'reset-dialog', path: '/profile', before: `await __h.click('Reset portfolio', 'button');` },
  // Corporate actions and dividends
  { id: 'corporate-action-bonus', path: '/holdings/stocks', before: `await __h.click('Bonus, Split & more', 'button');` },
  { id: 'corporate-action-payout', path: '/holdings/stocks', before: `await __h.click('Bonus, Split & more', 'button'); await __h.click('Payout', 'button');` },
  // SIPs
  { id: 'sips-page', path: '/sips' },
  { id: 'sips-add', path: '/sips', before: `await __h.click('Add SIP', 'button');` },
  // Deposits, insurance, property, gold
  { id: 'deposits-page', path: '/holdings/deposits' },
  { id: 'deposits-add', path: '/holdings/deposits', before: `await __h.click('Add Deposit', 'button');` },
  { id: 'insurance-page', path: '/insurance' },
  { id: 'insurance-add', path: '/insurance', before: `await __h.click('Add Policy');` },
  { id: 'real-estate-page', path: '/holdings/real-estate' },
  { id: 'real-estate-add', path: '/holdings/real-estate', before: `await __h.click('Add Property', 'button');` },
  { id: 'gold-page', path: '/holdings/gold' },
  { id: 'gold-add', path: '/holdings/gold', before: `await __h.click('Add Gold', 'button');` },
  // Analytics on Home
  { id: 'benchmark-home', path: '/', before: `await __h.scrollTo('Performance vs Market Benchmarks');` },
  { id: 'market-cap-home', path: '/', before: `await __h.scrollTo('Market Cap Allocation');` },
  // Phase 2 (first captured from the test account through the Brave extension)
  { id: 'home-refresh', path: '/' },
  { id: 'holdings-overview', path: '/holdings' },
  { id: 'export-settings', path: '/profile', before: `await __h.scrollTo('Download portfolio');` },
  { id: 'export-dialog', path: '/profile', before: `await __h.click('Download portfolio', 'button');` },
  { id: 'nps-page', path: '/holdings/nps' },
  { id: 'nps-add', path: '/holdings/nps', before: `await __h.click('Add NPS Account', 'button');` },
  { id: 'pms-aif-page', path: '/holdings/pms-aif' },
  { id: 'pms-aif-add', path: '/holdings/pms-aif', before: `await __h.click('Add PMS / AIF', 'button');` },
  { id: 'loans-page', path: '/holdings/liabilities' },
  { id: 'loans-add', path: '/holdings/liabilities', before: `await __h.click('Add loan', 'button');` },
  { id: 'transactions-page', path: '/activity' },
  { id: 'goals-page', path: '/goals' },
  { id: 'goals-add', path: '/goals', before: `await __h.click('New goal', 'button');` },
  // reports-page, tax-pack, gold-page and gold-add: the demo has no sales, silver or gold ETFs, so these were taken
  // from a local app with a made-up family (2026-12-30). Taken from the demo they would be nearly empty.
  { id: 'reports-page', path: '/reports', before: `await __h.click('FY 2026-27', 'button'); await __h.click('FY 2025-26', '[role=option]');` },
  { id: 'tax-pack', path: '/reports', before: `await __h.click('FY 2026-27', 'button'); await __h.click('FY 2025-26', '[role=option]'); await __h.sleep(2500); await __h.click('Tax pack', 'button'); await __h.sleep(2000); await __h.click('Self', '[role=dialog] button, button[aria-pressed]');` },
  { id: 'suggestions-page', path: '/suggestions' },
  { id: 'settings-top', path: '/profile' },
];
