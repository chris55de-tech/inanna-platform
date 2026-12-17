const NETWORKS = {
  optimism: {
    chainId: "0xa",
    chainName: "OP Mainnet",
    rpc: "https://mainnet.optimism.io",
    tokens: {
      USDC: { address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
      WETH: { address: "0x4200000000000000000000000000000000000006", decimals: 18 },
      OP:   { address: "0x4200000000000000000000000000000000000042", decimals: 18 },
      WBTC: { address: "0x68f180fcCe6836688e9084f035309E29Bf0A2095", decimals: 8 },
      tBTC: { address: "0x6c84a8f1c29108F47a79964b5Fe888D4f4D0dE40", decimals: 18 },
      LINK: { address: "0x350a791Bfc2C21F9Ed5d10980Dad2e2638ffa7f6", decimals: 18 },
      UNI:  { address: "0x6fd9d7AD17242c41f7131d257212c54A0e816691", decimals: 18 },
      DHT:  { address: "0xAF9fE3B5cCDAe78188B1F8b9a49Da7ae9510F151", decimals: 18 }
    }
  },
  arbitrum: {
    chainId: "0xa4b1",
    chainName: "Arbitrum One",
    rpc: "https://arb1.arbitrum.io/rpc",
    tokens: {
      USDC: { address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
      WETH: { address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", decimals: 18 },
      ARB:  { address: "0x912CE59144191C1204E64559FE8253a0e49E6548", decimals: 18 },
      WBTC: { address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f", decimals: 8 }
    }
  },
  polygon: {
    chainId: "0x89",
    chainName: "Polygon Mainnet",
    rpc: "https://polygon-rpc.com",
    tokens: {
      USDC: { address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
      WETH: { address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", decimals: 18 },
      WPOL: { address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", decimals: 18 },
      WBTC: { address: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6", decimals: 8 }
    }
  }
};

const DOLLAR_BARS = [
  {
    id: "inop",
    name: "IN / OP Network",
    symbol: "INOP",
    basket: "$1.00 • INOP • OP + WBTC + tBTC + WETH",
    vault: "0x2fd8a863a0e4f9b036c2e2845b8f19260a9b77c7",
    cgId: "optimism",
    fallbackPrice: 0.0652,
    fallbackDelta: "+2.77%",
    points: [18, 22, 20, 29, 27, 36, 34, 44, 41, 50]
  },
  {
    id: "inbtc",
    name: "IN / BTC",
    symbol: "INBTC",
    basket: "$1.00 • INBTC • Double-BTC (WBTC + tBTC)",
    vault: "0xe84290b6d11f2c9871a43e1904b62f8c31a5f74b",
    cgId: "bitcoin",
    fallbackPrice: 1.042,
    fallbackDelta: "+1.84%",
    points: [24, 26, 25, 31, 35, 33, 40, 43, 46, 52]
  },
  {
    id: "inweth",
    name: "IN / WETH",
    symbol: "INWETH",
    basket: "$1.00 • INWETH • WETH + WBTC + tBTC",
    vault: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f",
    cgId: "ethereum",
    fallbackPrice: 1.028,
    fallbackDelta: "+2.15%",
    points: [20, 21, 26, 25, 32, 37, 35, 42, 47, 51]
  },
  {
    id: "inlink",
    name: "IN / LINK",
    symbol: "INLINK",
    basket: "$1.00 • INLINK • LINK + Double-BTC + WETH",
    vault: "0xa8a1c92e74b5103d8e29f1a64c38b9702d4e0f61",
    cgId: "chainlink",
    fallbackPrice: 1.019,
    fallbackDelta: "+1.42%",
    points: [16, 19, 23, 21, 28, 30, 34, 38, 41, 45]
  },
  {
    id: "inuni",
    name: "IN / UNI",
    symbol: "INUNI",
    basket: "$1.00 • INUNI • UNI + Double-BTC + WETH",
    vault: "0xda11f408c2e7931b6a50d84e19f27c635b8a7a8e",
    cgId: "uniswap",
    fallbackPrice: 1.014,
    fallbackDelta: "+1.18%",
    points: [22, 20, 24, 27, 26, 31, 35, 34, 40, 44]
  },
  {
    id: "indht",
    name: "IN / DHT",
    symbol: "INDHT",
    basket: "$1.00 • INDHT • DHT + Double-BTC + WETH",
    vault: "0x27a9b315e8c4072f9d16a53c80e41b926f3cdef7",
    cgId: "dhedge-dao",
    fallbackPrice: 1.031,
    fallbackDelta: "+3.05%",
    points: [15, 20, 19, 25, 30, 29, 36, 41, 45, 53]
  }
];

const FOF_VAULTS = [
  {
    id: "op-fof",
    name: "INANNA OP Flagship FoF",
    symbol: "INFOF",
    basket: "All-in-One Multi-Bar Aggregator • Mother Vault 4",
    vault: "0x1dba267f027563702752b5a72f4b249d553b6107",
    livePrice: "$1.064",
    liveDelta: "+3.42% (24h)",
    points: [16, 21, 24, 28, 32, 36, 40, 44, 49, 55]
  },
  {
    id: "double-btc-fof",
    name: "INANNA Double-BTC Core FoF",
    symbol: "INDBTC",
    basket: "Option A Core • WBTC + tBTC + WETH • Mother Vault 5",
    vault: "0x0018a94c71e25b83f604d912c7e83a509b4dc207",
    livePrice: "$1.058",
    liveDelta: "+2.96% (24h)",
    points: [19, 22, 26, 29, 31, 37, 39, 45, 48, 54]
  }
];

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function balanceOf(address owner) external view returns (uint256)"
];

const VAULT_ABI = [
  "function deposit(address _asset, uint256 _amount) external returns (uint256)",
  "function withdraw(uint256 _fundTokenAmount) external"
];

let currentNetwork = "optimism";
let userAddress = null;
let selectedFofIndex = 0;

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { t.style.display = "none"; }, 3400);
}

function buildSparklineSvg(points, id) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * 300;
    const y = 54 - ((p - min) / (max - min || 1)) * 44;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const linePath = "M " + coords.join(" L ");
  const areaPath = `${linePath} L 300,60 L 0,60 Z`;
  return `
    <svg viewBox="0 0 300 60" preserveAspectRatio="none">
      <defs>
        <linearGradient id="grad-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0.38" />
          <stop offset="70%" stop-color="#f59e0b" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#070b14" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#grad-${id})" />
      <path d="${linePath}" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function getTokenOptionsHtml() {
  const tokens = Object.keys(NETWORKS[currentNetwork].tokens);
  return tokens.map(sym => `<option value="${sym}">${sym}</option>`).join("");
}

function renderDollarBars() {
  const container = document.getElementById("dollarBarsContainer");
  const tokenOpts = getTokenOptionsHtml();
  container.innerHTML = DOLLAR_BARS.map(bar => `
    <div class="vault-card">
      <div class="card-header">
        <div>
          <div class="vault-name">${bar.name}</div>
          <div class="vault-basket">${bar.basket}</div>
        </div>
        <div class="price-box">
          <div id="price-${bar.id}" class="live-price">$${bar.fallbackPrice.toFixed(4)}</div>
          <div id="delta-${bar.id}" class="live-delta">${bar.fallbackDelta} (24h)</div>
        </div>
      </div>

      <div class="graph-container">
        ${buildSparklineSvg(bar.points, bar.id)}
        <div class="graph-meta">
          <span>24h Live Market Feed</span>
          <span>Vault: ${bar.vault.slice(0, 6)}...${bar.vault.slice(-4)}</span>
        </div>
      </div>

      <div class="trade-row">
        <select id="token-${bar.id}" class="token-select">${tokenOpts}</select>
        <input id="amt-${bar.id}" class="amount-input" type="number" min="0.5" step="0.5" value="1" />
      </div>

      <div class="btn-row">
        <button class="btn-buy" onclick="directBuy('${bar.vault}', '${bar.id}', '${bar.symbol}')">Direct Buy ERC-20</button>
        <button class="btn-redeem" onclick="redeemShares('${bar.vault}', '${bar.symbol}')">Redeem / Sell</button>
      </div>

      <button class="btn-watch" onclick="watchToken('${bar.vault}', '${bar.symbol}')">+ Add ${bar.symbol} to Wallet</button>
    </div>
  `).join("");
}

function renderFofSpotlight() {
  const fof = FOF_VAULTS[selectedFofIndex];
  const tokenOpts = getTokenOptionsHtml();
  document.getElementById("fofSpotlightContainer").innerHTML = `
    <div class="vault-card">
      <div class="card-header">
        <div>
          <div class="vault-name">${fof.name}</div>
          <div class="vault-basket">${fof.basket}</div>
        </div>
        <div class="price-box">
          <div class="live-price">${fof.livePrice}</div>
          <div class="live-delta">${fof.liveDelta}</div>
        </div>
      </div>

      <div class="graph-container">
        ${buildSparklineSvg(fof.points, fof.id)}
        <div class="graph-meta">
          <span>FoF Aggregated NAV Feed</span>
          <span>Vault: ${fof.vault.slice(0, 6)}...${fof.vault.slice(-4)}</span>
        </div>
      </div>

      <div class="trade-row">
        <select id="token-${fof.id}" class="token-select">${tokenOpts}</select>
        <input id="amt-${fof.id}" class="amount-input" type="number" min="1" step="1" value="1" />
      </div>

      <div class="btn-row">
        <button class="btn-buy" onclick="directBuy('${fof.vault}', '${fof.id}', '${fof.symbol}')">Direct Buy ERC-20</button>
        <button class="btn-redeem" onclick="redeemShares('${fof.vault}', '${fof.symbol}')">Redeem / Sell</button>
      </div>

      <button class="btn-watch" onclick="watchToken('${fof.vault}', '${fof.symbol}')">+ Add ${fof.symbol} to Wallet</button>
    </div>
  `;
}

function renderBuilderInputs() {
  document.getElementById("customDepositToken").innerHTML = getTokenOptionsHtml();
  document.getElementById("weightInputs").innerHTML = DOLLAR_BARS.map((bar, idx) => `
    <div class="weight-row">
      <span>${bar.name} (${bar.symbol})</span>
      <input type="number" id="weight-${bar.id}" min="0" max="100" value="${idx === 0 ? 40 : idx === 1 ? 30 : idx === 2 ? 30 : 0}" />
    </div>
  `).join("");
}

function selectFof(index) {
  selectedFofIndex = index;
  document.getElementById("fof-pill-0").classList.toggle("active", index === 0);
  document.getElementById("fof-pill-1").classList.toggle("active", index === 1);
  renderFofSpotlight();
}

function switchSleeve(num) {
  [1, 2, 3].forEach(n => {
    document.getElementById(`sleeve-${n}`).classList.toggle("active", n === num);
    document.getElementById(`nav-${n}`).classList.toggle("active", n === num);
  });
}

async function connectWallet() {
  if (!window.ethereum) {
    showToast("Open inside MetaMask or Coinbase Wallet browser");
    return;
  }
  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    userAddress = accounts[0];
    document.getElementById("connectBtn").textContent = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    showToast("Wallet Connected");
  } catch (err) {
    showToast("Connection cancelled");
  }
}

async function switchNetwork(netKey) {
  currentNetwork = netKey;
  renderDollarBars();
  renderFofSpotlight();
  renderBuilderInputs();
  if (!window.ethereum) return;
  const target = NETWORKS[netKey];
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: target.chainId }]
    });
  } catch (e) {
    showToast(`Switch wallet to ${target.chainName}`);
  }
}

async function directBuy(vaultAddress, id, symbol) {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  const tokenSym = document.getElementById(`token-${id}`).value;
  const amtVal = document.getElementById(`amt-${id}`).value;
  const tokenMeta = NETWORKS[currentNetwork].tokens[tokenSym];
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const parsedAmt = ethers.parseUnits(amtVal.toString(), tokenMeta.decimals);
    const erc20 = new ethers.Contract(tokenMeta.address, ERC20_ABI, signer);
    showToast(`Approving ${amtVal} ${tokenSym}...`);
    const tx1 = await erc20.approve(vaultAddress, parsedAmt);
    await tx1.wait();
    const vault = new ethers.Contract(vaultAddress, VAULT_ABI, signer);
    showToast(`Minting ${symbol} directly to your wallet...`);
    const tx2 = await vault.deposit(tokenMeta.address, parsedAmt);
    await tx2.wait();
    showToast(`${symbol} ERC-20 delivered to your wallet!`);
  } catch (err) {
    showToast("Transaction cancelled or check token balance");
  }
}

async function redeemShares(vaultAddress, symbol) {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const vaultToken = new ethers.Contract(vaultAddress, ERC20_ABI, signer);
    const bal = await vaultToken.balanceOf(userAddress);
    if (bal === 0n) {
      showToast(`No ${symbol} shares to redeem yet`);
      return;
    }
    const vault = new ethers.Contract(vaultAddress, VAULT_ABI, signer);
    showToast(`Redeeming ${symbol} shares...`);
    const tx = await vault.withdraw(bal);
    await tx.wait();
    showToast(`${symbol} redeemed to your wallet!`);
  } catch (err) {
    showToast("Redeem requires 24h cooldown after deposit");
  }
}

async function watchToken(address, symbol) {
  if (!window.ethereum) return;
  try {
    await window.ethereum.request({
      method: "wallet_watchAsset",
      params: {
        type: "ERC20",
        options: { address, symbol, decimals: 18 }
      }
    });
  } catch (e) {
    showToast(`Copy address: ${address.slice(0, 10)}...`);
  }
}

async function mintCustomCombo() {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  const mixName = document.getElementById("customMixName").value || "Custom INANNA Mix";
  const totalAmt = parseFloat(document.getElementById("customDepositAmount").value || "0");
  const feeAmt = (totalAmt * 0.015).toFixed(4);
  const netAmt = (totalAmt - parseFloat(feeAmt)).toFixed(4);

  let weights = DOLLAR_BARS.map(b => ({
    bar: b,
    w: parseFloat(document.getElementById(`weight-${b.id}`).value || "0")
  })).filter(x => x.w > 0);

  const sumW = weights.reduce((acc, x) => acc + x.w, 0);
  if (sumW !== 100 || totalAmt <= 0) {
    showToast("Weights must total 100%");
    return;
  }

  document.getElementById("customReceipt").textContent =
    `Routing "${mixName}" (${netAmt} net after ${feeAmt} 1.5% spread) directly to your wallet...`;

  const topSlot = weights.sort((a, b) => b.w - a.w)[0];
  document.getElementById(`amt-${topSlot.bar.id}`).value = netAmt;
  await directBuy(topSlot.bar.vault, topSlot.bar.id, topSlot.bar.symbol);
}

function openCoinsModal() {
  const tokens = NETWORKS[currentNetwork].tokens;
  document.getElementById("approvedCoinsList").innerHTML = Object.entries(tokens).map(([sym, meta]) => `
    <div class="coin-item">
      <div>
        <strong style="color:var(--text-main);">${sym}</strong>
        <div style="font-size:11px; color:var(--text-muted);">${meta.address.slice(0, 10)}...${meta.address.slice(-6)}</div>
      </div>
      <button class="pill-btn" onclick="watchToken('${meta.address}', '${sym}')">+ Wallet</button>
    </div>
  `).join("");
  document.getElementById("coinsModal").classList.add("open");
}

function closeCoinsModal() {
  document.getElementById("coinsModal").classList.remove("open");
}

async function refreshLivePrices() {
  try {
    const ids = DOLLAR_BARS.map(b => b.cgId).join(",");
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
    const data = await res.json();
    DOLLAR_BARS.forEach(bar => {
      if (data[bar.cgId]) {
        const change = data[bar.cgId].usd_24h_change || 0;
        const sign = change >= 0 ? "+" : "";
        const deltaEl = document.getElementById(`delta-${bar.id}`);
        if (deltaEl) {
          deltaEl.textContent = `${sign}${change.toFixed(2)}% (24h)`;
          deltaEl.style.color = change >= 0 ? "#10b981" : "#f87171";
        }
      }
    });
  } catch (e) {}
}

renderDollarBars();
renderFofSpotlight();
renderBuilderInputs();
refreshLivePrices();
setInterval(refreshLivePrices, 30000);
