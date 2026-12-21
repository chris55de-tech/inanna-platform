<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>INANNA Platform — Multi-Chain Vault Matrix</title>
  <style>
    :root {
      --bg: #0b0e14;
      --card: #131824;
      --border: #232c42;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --green: #22c55e;
      --gold: #f59e0b;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background: var(--bg); color: var(--text); padding: 16px; line-height: 1.45; }
    .wrap { max-width: 960px; margin: 0 auto; }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; background: var(--card); border: 1px solid var(--border); border-radius: 14px; margin-bottom: 16px; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; border: 1px solid var(--gold); }
    .brand h1 { font-size: 1.15rem; font-weight: 700; letter-spacing: 0.4px; }
    .brand span { font-size: 0.78rem; color: var(--muted); display: block; }
    .wallet-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    button { cursor: pointer; border: 1px solid var(--border); background: #1a2234; color: var(--text); padding: 8px 14px; border-radius: 10px; font-weight: 600; font-size: 0.85rem; transition: 0.15s; }
    button:hover { border-color: var(--accent); }
    button.primary { background: linear-gradient(135deg, #0284c7, #2563eb); border: none; color: #fff; }
    button.active-tab { background: var(--accent); color: #06101d; border-color: var(--accent); }
    .telemetry { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-bottom: 16px; }
    .stat { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; }
    .stat small { color: var(--muted); font-size: 0.75rem; display: block; margin-bottom: 4px; }
    .stat strong { font-size: 1rem; color: var(--text); }
    .tabs { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(275px, 1fr)); gap: 12px; }
    .vault-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }
    .vault-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .vault-title { font-size: 1rem; font-weight: 700; }
    .badge { font-size: 0.7rem; padding: 3px 8px; border-radius: 999px; font-weight: 700; text-transform: uppercase; }
    .badge.power { background: rgba(245, 158, 11, 0.18); color: var(--gold); border: 1px solid rgba(245, 158, 11, 0.4); }
    .badge.single { background: rgba(56, 189, 248, 0.15); color: var(--accent); border: 1px solid rgba(56, 189, 248, 0.35); }
    .addr { font-family: monospace; font-size: 0.78rem; color: var(--muted); word-break: break-all; background: #0d121c; padding: 6px 8px; border-radius: 8px; border: 1px solid #1c2436; }
    .meta { font-size: 0.8rem; color: var(--muted); }
    .actions { display: flex; gap: 8px; margin-top: 4px; }
    .actions a { flex: 1; text-align: center; text-decoration: none; padding: 8px 10px; border-radius: 9px; font-size: 0.8rem; font-weight: 600; }
    .btn-mint { background: var(--green); color: #051b0d; }
    .btn-scan { background: #1e293b; color: var(--text); border: 1px solid var(--border); }
    footer { margin-top: 20px; text-align: center; font-size: 0.75rem; color: var(--muted); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <img src="coin 2.png" alt="INANNA Coin" onerror="this.style.display='none'" />
        <div>
          <h1>INANNA Mother Web</h1>
          <span>Share-Piling Rising Floor • $1.00 Direct USDC Entry</span>
        </div>
      </div>
      <div class="wallet-bar">
        <span id="walletStatus" style="font-size:0.8rem;color:#94a3b8;">Not Connected</span>
        <button id="connectBtn" class="primary">Connect Wallet</button>
      </div>
    </header>

    <section class="telemetry">
      <div class="stat">
        <small>Chamber Fee Schedule</small>
        <strong>0.5% Entry • 2% Mgmt • 8% Perf • 2% Exit</strong>
      </div>
      <div class="stat">
        <small>Multi-Hook 5 Sweep Engine</small>
        <strong>60% Core Floor • 20% Cargo • 20% Fuel</strong>
      </div>
      <div class="stat">
        <small>Option A Protected Core</small>
        <strong>WETH + WBTC + tBTC (neverSellCore)</strong>
      </div>
      <div class="stat">
        <small>Botti 5 Trader / Gas Hook</small>
        <strong>0xcd66...f052 (24/7 Eco-Sweeper)</strong>
      </div>
    </section>

    <div class="tabs" id="networkTabs">
      <button class="active-tab" data-net="ALL">All Chains (24)</button>
      <button data-net="OPTIMISM">Optimism (1)</button>
      <button data-net="ARBITRUM">Arbitrum One (12)</button>
      <button data-net="POLYGON">Polygon (11)</button>
    </div>

    <main class="grid" id="vaultGrid"></main>

    <footer>
      INANNA Multi-Chain Vault Matrix • Powered by Chamber &amp; Botti 5 Eco-Sweeper
    </footer>
  </div>
  <script src="script.js"></script>
</body>
</html>
