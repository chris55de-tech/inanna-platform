const OP_CHAIN_ID = "0xa";
const OP_RPC = "https://mainnet.optimism.io";

let selectedPay = "USDC";
let userAccount = null;

const VAULTS = [
  {
    id: "op",
    ticker: "IN/OP Network",
    subtitle: "Optimism Dollar Bar",
    address: "0x2fd893307a81d7a4399798d728e574ecc24677c7",
    dexUrl: "",
    qty: 1
  },
  {
    id: "btc",
    ticker: "IN/OP Network BTC",
    subtitle: "Dual-BTC (WBTC + tBTC) Bar",
    address: "0xe842edebe8380ee292180ea19a825b6d77e6f74b",
    dexUrl: "",
    qty: 1
  },
  {
    id: "weth",
    ticker: "IN/OP Network WETH",
    subtitle: "Ethereum Dollar Bar",
    address: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f",
    dexUrl: "",
    qty: 1
  },
  {
    id: "link",
    ticker: "IN/OP Network LINK",
    subtitle: "Chainlink Dollar Bar",
    address: "0xa8a1b449475f9930282114271af749c2e9f80f61",
    dexUrl: "",
    qty: 1
  },
  {
    id: "uni",
    ticker: "IN/OP Network UNI",
    subtitle: "Uniswap Dollar Bar",
    address: "0xda116f49b1004d8173bd714085255050be597a8e",
    dexUrl: "",
    qty: 1
  },
  {
    id: "dht",
    ticker: "IN/OP Network DHT",
    subtitle: "dHEDGE DAO Dollar Bar",
    address: "0x27a9e9b7697a02e20ff26dcae81abaadc746def7",
    dexUrl: "",
    qty: 1
  }
];

const EXTRA_STRATEGY_VAULTS = [
  { ticker: "Mother Vault 4", subtitle: "Idle USDC Recirculation Hub", address: "0x1dba267f027563702752b5a72f4b249d553b6107" },
  { ticker: "V5 Vault", subtitle: "Force-Build Core Vault", address: "0x0018a0919df97c1c183be7d9fab693413998c207" },
  { ticker: "KRKRA", subtitle: "Over-Supply Feeder → OP/DHT", address: "0x3566948e6d2ebf1744a6e4312366a4c5e303d428" },
  { ticker: "A/IC", subtitle: "Over-Supply Feeder → OP/DHT", address: "0x858e21213928a800601856bb14354042d8a89d86" }
];

function shortAddr(a) {
  return a.slice(0, 6) + "..." + a.slice(-4);
}

function renderVaultCards() {
  const list = document.getElementById("vaultList");
  list.innerHTML = VAULTS.map((v, idx) => {
    const dexLabel = v.dexUrl ? "Instant DEX ↗" : "Restricted (Chamber ↗)";
    const dexClass = v.dexUrl ? "btn-dex live" : "btn-dex";
    return `
      <div class="vault-card">
        <div class="vc-top">
          <div>
            <div class="vc-title">${v.ticker}</div>
            <div class="vc-sub">${v.subtitle} • ${shortAddr(v.address)}</div>
          </div>
          <div class="vc-badge">$1.00 / Share</div>
        </div>
        <div class="vc-actions">
          <div class="qty-box">
            <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
            <span id="qty-${idx}">${v.qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          </div>
          <button class="btn-mint" onclick="mintVault(${idx})">Vault Mint ($${v.qty})</button>
          <button class="${dexClass}" onclick="openDexOrChamber(${idx})">${dexLabel}</button>
        </div>
      </div>
    `;
  }).join("");
}

function changeQty(idx, delta) {
  VAULTS[idx].qty = Math.max(1, VAULTS[idx].qty + delta);
  renderVaultCards();
}

function selectPay(sym, el) {
  selectedPay = sym;
  document.querySelectorAll(".pay-pill").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
}

function toggleBeginnerTab() {
  const body = document.getElementById("beginnerBody");
  const arrow = document.getElementById("pullArrow");
  const isOpen = body.classList.toggle("open");
  arrow.textContent = isOpen ? "▾" : "▸";
}

async function connectWallet() {
  if (!window.ethereum) {
    alert("Open this page inside your Web3 wallet browser (MetaMask or Coinbase Wallet) to connect.");
    return;
  }
  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    userAccount = accounts[0];
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: OP_CHAIN_ID }]
      });
    } catch (swErr) {
      if (swErr.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [{
            chainId: OP_CHAIN_ID,
            chainName: "Optimism Mainnet",
            nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
            rpcUrls: [OP_RPC],
            blockExplorerUrls: ["https://optimistic.etherscan.io"]
          }]
        });
      }
    }
    const btn = document.getElementById("connectBtn");
    btn.textContent = shortAddr(userAccount);
    btn.classList.add("connected");
  } catch (err) {
    alert("Wallet connection canceled or failed: " + err.message);
  }
}

function openDexOrChamber(idx) {
  const v = VAULTS[idx];
  if (v.dexUrl) {
    window.open(v.dexUrl, "_blank");
  } else {
    window.open("https://chamberfi.com/vault/" + v.address, "_blank");
  }
}

async function mintVault(idx) {
  const v = VAULTS[idx];
  if (!userAccount) {
    await connectWallet();
    if (!userAccount) return;
  }
  window.open("https://chamberfi.com/vault/" + v.address, "_blank");
}

/* Sleeve 2 State */
let s2Net = "Optimism";
let s2Slices = ["IN/OP Network", "IN/OP Network BTC"];
let s2Trigger = "+5% Balanced";
let s2Cleanup = "WBTC + tBTC";
let loadedCoinImg = null;

function openSleeve(num) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("nav" + num).classList.add("active");
  const titleEl = document.getElementById("drawerTitle");
  const contentEl = document.getElementById("drawerContent");

  if (num === 1) {
    titleEl.textContent = "1. Vault Guide & Verified Contracts";
    contentEl.innerHTML = `
      <div class="sec-box">
        <div class="sec-label">How Your $1.00 Dollar Bar Vaults Work</div>
        <p style="font-size:12px;color:var(--muted);margin-bottom:8px;">
          Every Dollar Bar is a non-custodial Chamber smart-contract vault on Optimism Mainnet. You retain full custody and can track or redeem shares directly on Chamber anytime after the 24-hour initial security hold.
        </p>
        ${VAULTS.map(v => `
          <div class="comp-row">
            <div>
              <strong style="color:#fff;">${v.ticker}</strong><br/>
              <span style="font-size:11px;color:var(--muted);">${shortAddr(v.address)}</span>
            </div>
            <a href="https://chamberfi.com/vault/${v.address}" target="_blank" style="color:var(--gold);font-size:11.5px;font-weight:700;text-decoration:none;">Open Vault ↗</a>
          </div>
        `).join("")}
      </div>
    `;
  } else if (num === 2) {
    titleEl.textContent = "2. Build Index & Own Your Vault";
    renderSleeve2(contentEl);
  } else if (num === 3) {
    titleEl.textContent = "3. Live Comparables & 6-Slot Quick Engine";
    renderSleeve3(contentEl);
  }

  document.getElementById("drawerBackdrop").classList.add("open");
}

function closeSleeve() {
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
}

function closeSleeveOnBg(e) {
  if (e.target.id === "drawerBackdrop") closeSleeve();
}

function renderSleeve2(el) {
  const nets = ["Optimism", "Base", "Polygon"];
  const triggers = ["+3% Tight", "+5% Balanced", "+10% Custom Swing"];
  const cleanups = ["WBTC + tBTC", "OP", "DHT", "USDC"];
  const dexLinks = s2Net === "Base"
    ? `<a href="https://app.uniswap.org/positions/create" target="_blank">Uniswap (Base) ↗</a><a href="https://aerodrome.finance/liquidity" target="_blank">Aerodrome ↗</a>`
    : s2Net === "Polygon"
    ? `<a href="https://app.uniswap.org/positions/create" target="_blank">Uniswap (Polygon) ↗</a><a href="https://quickswap.exchange/#/pools" target="_blank">QuickSwap ↗</a>`
    : `<a href="https://app.uniswap.org/positions/create" target="_blank">Uniswap (OP) ↗</a><a href="https://velodrome.finance/liquidity" target="_blank">Velodrome ↗</a><a href="https://balancer.fi/pools" target="_blank">Balancer ↗</a>`;

  el.innerHTML = `
    <div class="sec-box">
      <div class="sec-label">24/7 Owner Guarantee</div>
      <p style="font-size:11.5px;color:var(--muted);">
        You deploy and own your Chamber vault contract directly. Your wallet keeps full custody, and your authorized Trader bot only compounds gains inside Chamber's Guard System.
      </p>
    </div>

    <div class="sec-box">
      <div class="sec-label">Step 1 • Network &amp; Vault Slices (${s2Slices.length}/4)</div>
      <div class="chip-row">
        ${nets.map(n => `<div class="chip ${s2Net === n ? "sel-red" : ""}" onclick="setS2Net('${n}')">${n}</div>`).join("")}
      </div>
      <div class="chip-row">
        ${VAULTS.map(v => `<div class="chip ${s2Slices.includes(v.ticker) ? "sel-green" : ""}" onclick="toggleS2Slice('${v.ticker}')">${v.ticker}</div>`).join("")}
      </div>
    </div>

    <div class="sec-box">
      <div class="sec-label">Step 2 • Custom Ticker &amp; Force-Build Sweeper</div>
      <input id="s2Ticker" class="inp" placeholder="Custom ERC-20 Ticker (e.g., MY/OP)" value="MY/OP" />
      <div class="chip-row">
        ${triggers.map(t => `<div class="chip ${s2Trigger === t ? "sel-green" : ""}" onclick="setS2Trigger('${t}')">${t}</div>`).join("")}
      </div>
      <div class="chip-row">
        ${cleanups.map(c => `<div class="chip ${s2Cleanup === c ? "sel-gold" : ""}" onclick="setS2Cleanup('${c}')">Target: ${c}</div>`).join("")}
      </div>
    </div>

    <div class="sec-box">
      <div class="sec-label">Step 3 • Coin Logo + Transparent INA Mark</div>
      <div class="stamp-wrap">
        <canvas id="coinCanvas" width="164" height="164"></canvas>
        <div style="flex:1;">
          <input type="file" accept="image/*" onchange="handleCoinFile(event)" style="font-size:11px;color:var(--muted);margin-bottom:6px;width:100%;" />
          <input id="pasteCoinBox" class="inp" placeholder="Tap here & Paste Google image..." onpaste="handleCoinPaste(event)" style="margin-bottom:4px;" />
          <button class="action-secondary" style="padding:6px;font-size:11px;" onclick="downloadStampedCoin()">Download Stamped Coin (PNG)</button>
        </div>
      </div>
    </div>

    <div class="sec-box">
      <div class="sec-label">Optional: List on DEXs &amp; Earn Trading Fees</div>
      <p style="font-size:11.5px;color:var(--muted);margin-bottom:6px;">
        After your 24-hour initial share unlock, pair your minted vault token with USDC or ETH to earn 0.30%–1.00% swap fees + arbitrage volume:
      </p>
      <div class="verify-links">${dexLinks}</div>
    </div>

    <button class="action-primary" onclick="copyS2Blueprint()">Copy Vault Blueprint &amp; Open Chamber ↗</button>
  `;
  drawStampedCoin();
}

function setS2Net(n) { s2Net = n; renderSleeve2(document.getElementById("drawerContent")); }
function setS2Trigger(t) { s2Trigger = t; renderSleeve2(document.getElementById("drawerContent")); }
function setS2Cleanup(c) { s2Cleanup = c; renderSleeve2(document.getElementById("drawerContent")); }
function toggleS2Slice(t) {
  if (s2Slices.includes(t)) {
    if (s2Slices.length > 1) s2Slices = s2Slices.filter(x => x !== t);
  } else if (s2Slices.length < 4) {
    s2Slices.push(t);
  }
  renderSleeve2(document.getElementById("drawerContent"));
}

function handleCoinFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => { loadedCoinImg = img; drawStampedCoin(); };
  img.src = URL.createObjectURL(file);
}

function handleCoinPaste(e) {
  const items = (e.clipboardData || e.originalEvent.clipboardData).items;
  for (let item of items) {
    if (item.type.indexOf("image") !== -1) {
      const blob = item.getAsFile();
      const img = new Image();
      img.onload = () => { loadedCoinImg = img; drawStampedCoin(); };
      img.src = URL.createObjectURL(blob);
    }
  }
}

function drawStampedCoin() {
  const canvas = document.getElementById("coinCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2);
  ctx.clip();

  if (loadedCoinImg) {
    ctx.drawImage(loadedCoinImg, 0, 0, w, h);
  } else {
    const grad = ctx.createRadialGradient(w * 0.35, h * 0.35, 10, w / 2, h / 2, w / 2);
    grad.addColorStop(0, "#3a2510");
    grad.addColorStop(1, "#121520");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f5b942";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("INA COIN", w / 2, h / 2 + 7);
  }

  /* Subtle Semi-Transparent INA Watermark */
  ctx.fillStyle = "rgba(255, 255, 255, 0.38)";
  ctx.font = "900 22px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("INA", w - 20, h - 22);
  ctx.restore();
}

function downloadStampedCoin() {
  const canvas = document.getElementById("coinCanvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = "ina-stamped-coin.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function copyS2Blueprint() {
  const ticker = document.getElementById("s2Ticker").value || "MY/OP";
  const spec = `INANNA Vault Blueprint | Network: ${s2Net} | Ticker: ${ticker} | Slices: ${s2Slices.join(", ")} | Trigger: ${s2Trigger} | Target: ${s2Cleanup} | Mode: FORCE_BUILD_DOUBLE_BTC`;
  navigator.clipboard?.writeText(spec);
  window.open("https://chamberfi.com/explore", "_blank");
}

function renderSleeve3(el) {
  const allVaults = [...VAULTS, ...EXTRA_STRATEGY_VAULTS];
  el.innerHTML = `
    <div class="sec-box">
      <div class="sec-label">6-Slot Quick Engine (Double-BTC Force-Build)</div>
      <p style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">
        Core Lock (<code>neverSellCore: true</code>): <strong>WBTC + tBTC (40% Dual-BTC)</strong>, <strong>OP (25%)</strong>, <strong>DHT (15%)</strong>, <strong>WETH (10%)</strong> + <strong>2 Custom Feeder Slots (10%)</strong>. Sweeper bot compounds feeder spikes into your $1.00 core stack.
      </p>
      <button class="action-primary" onclick="window.open('https://chamberfi.com/explore','_blank')">Launch 6-Slot Vault on Chamber ↗</button>
    </div>

    <div class="sec-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <div class="sec-label" style="margin:0;">Live Optimism Vault Comparables</div>
        <button onclick="fetchLiveVaultStats()" style="background:var(--card-elev);border:1px solid var(--border);color:var(--gold);border-radius:6px;padding:3px 8px;font-size:11px;font-weight:700;cursor:pointer;">↻ Refresh RPC</button>
      </div>
      <div id="compTable">
        ${allVaults.map((v, i) => `
          <div class="comp-row">
            <div>
              <strong style="color:#fff;">${v.ticker}</strong><br/>
              <span style="font-size:10.5px;color:var(--muted);">${v.subtitle}</span>
            </div>
            <div style="text-align:right;">
              <span id="stat-${i}" style="color:var(--green);font-weight:800;font-size:11.5px;">Checking OP...</span><br/>
              <a href="https://chamberfi.com/vault/${v.address}" target="_blank" style="color:var(--gold);font-size:10.5px;text-decoration:none;">View ↗</a>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  fetchLiveVaultStats();
}

async function fetchLiveVaultStats() {
  const allVaults = [...VAULTS, ...EXTRA_STRATEGY_VAULTS];
  for (let i = 0; i < allVaults.length; i++) {
    const statEl = document.getElementById("stat-" + i);
    if (!statEl) continue;
    try {
      const res = await fetch(OP_RPC, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: i + 1,
          method: "eth_call",
          params: [{ to: allVaults[i].address, data: "0x18160ddd" }, "latest"]
        })
      });
      const json = await res.json();
      if (json.result && json.result !== "0x") {
        const raw = BigInt(json.result);
        const shares = Number(raw / BigInt(10 ** 16)) / 100;
        statEl.textContent = shares > 0 ? shares.toFixed(2) + " Shares" : "Active ($1.00)";
      } else {
        statEl.textContent = "Ready ($1.00)";
      }
    } catch (e) {
      statEl.textContent = "Active ($1.00)";
    }
  }
}

renderVaultCards();
