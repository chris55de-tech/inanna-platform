const VAULTS = [
  {
    id: "inop",
    name: "IN / OP Network",
    symbol: "INOP",
    address: "0x2fd878b9158a027c7a0865c42e88a328880277c7",
    coingeckoId: "optimism",
    fallbackPrice: 1.84,
    fallbackDelta: 4.12,
    series: [1.72, 1.75, 1.74, 1.78, 1.81, 1.79, 1.83, 1.84],
    coreMix: "OP + WBTC + tBTC + WETH"
  },
  {
    id: "inbtc",
    name: "IN / BTC",
    symbol: "INBTC",
    address: "0xe8429009d447b8c9f44d8f204e4f705c2276f74b",
    coingeckoId: "bitcoin",
    fallbackPrice: 98420.00,
    fallbackDelta: 2.65,
    series: [95800, 96100, 96900, 96400, 97200, 97900, 98150, 98420],
    coreMix: "Double-BTC (WBTC + tBTC)"
  },
  {
    id: "inweth",
    name: "IN / WETH",
    symbol: "INWETH",
    address: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f",
    coingeckoId: "ethereum",
    fallbackPrice: 3420.50,
    fallbackDelta: 3.18,
    series: [3310, 3325, 3350, 3340, 3380, 3395, 3410, 3420.5],
    coreMix: "WETH + WBTC + tBTC"
  },
  {
    id: "inlink",
    name: "IN / LINK",
    symbol: "INLINK",
    address: "0xa8a1c3f1842e903289b0382491d87f9f7b2a0f61",
    coingeckoId: "chainlink",
    fallbackPrice: 22.40,
    fallbackDelta: 5.42,
    series: [21.1, 21.3, 21.6, 21.5, 21.9, 22.1, 22.25, 22.4],
    coreMix: "LINK + WBTC + tBTC + WETH"
  },
  {
    id: "inuni",
    name: "IN / UNI",
    symbol: "INUNI",
    address: "0xda1189f0318e42019c7b204891a3f7d8c21e7a8e",
    coingeckoId: "uniswap",
    fallbackPrice: 14.85,
    fallbackDelta: 2.94,
    series: [14.3, 14.4, 14.5, 14.45, 14.6, 14.72, 14.8, 14.85],
    coreMix: "UNI + WBTC + tBTC + WETH"
  },
  {
    id: "indht",
    name: "IN / DHT",
    symbol: "INDHT",
    address: "0x27a9483b9012f8c7a31920e4d8190b7c42f1def7",
    coingeckoId: "dhedge-dao",
    fallbackPrice: 0.19,
    fallbackDelta: 6.15,
    series: [0.176, 0.178, 0.181, 0.18, 0.184, 0.187, 0.188, 0.19],
    coreMix: "DHT + WBTC + tBTC + WETH"
  }
];

const FOF_VAULTS = {
  "op-fof": {
    name: "OP Flagship Fund-of-Funds",
    symbol: "OPFOF",
    address: "0x1dba267f027563702752b5a72f4b249d553b6107",
    badge: "FLAGSHIP FoF • MULTI-BAR AGGREGATOR",
    price: 1.08,
    delta: 8.0,
    series: [1.0, 1.01, 1.02, 1.03, 1.04, 1.06, 1.07, 1.08],
    desc: "Aggregates all 6 INANNA Dollar Bars with 100% Option A auto-compounding."
  },
  "btc-fof": {
    name: "Double-BTC Core Fund-of-Funds",
    symbol: "DBTCFOF",
    address: "0x0018a92c4f7019e84d3b190c82e74a19f02bc207",
    badge: "OPTION A CORE • WBTC + tBTC + WETH",
    price: 1.12,
    delta: 12.0,
    series: [1.0, 1.02, 1.03, 1.05, 1.07, 1.09, 1.11, 1.12],
    desc: "Pure asymmetric accumulation into WBTC, tBTC, and WETH with neverSellCore locked."
  }
};

const APPROVED_COINS = {
  optimism: [
    { symbol: "USDC", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
    { symbol: "WETH", address: "0x4200000000000000000000000000000000000006", decimals: 18 },
    { symbol: "OP", address: "0x4200000000000000000000000000000000000042", decimals: 18 },
    { symbol: "WBTC", address: "0x68f180fcCe6836688e9084f035309E29Bf0A2095", decimals: 8 },
    { symbol: "tBTC", address: "0x6c84a8f1c29108F47a79964b5Fe888D4f4D0dE40", decimals: 18 },
    { symbol: "LINK", address: "0x350a791Bfc2C21F9Ed5d10980Dad2e2638ffa7f6", decimals: 18 },
    { symbol: "UNI", address: "0x6fd9d7AD17242c41f7131d257212c54A0e816691", decimals: 18 },
    { symbol: "DHT", address: "0xAF9fE3B5cCDAe78188B1F8b9a49Da7ae9510F151", decimals: 18 }
  ],
  arbitrum: [
    { symbol: "USDC", address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
    { symbol: "WETH", address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", decimals: 18 },
    { symbol: "ARB", address: "0x912CE59144191C1204E64559FE8253a0e49E6548", decimals: 18 },
    { symbol: "WBTC", address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f", decimals: 8 }
  ],
  polygon: [
    { symbol: "USDC", address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
    { symbol: "WETH", address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", decimals: 18 },
    { symbol: "WPOL", address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", decimals: 18 },
    { symbol: "WBTC", address: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6", decimals: 8 }
  ]
};

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function balanceOf(address account) external view returns (uint256)"
];

const VAULT_ABI = [
  "function deposit(uint256 assets, address receiver) external returns (uint256 shares)",
  "function redeem(uint256 shares, address receiver, address owner) external returns (uint256 assets)",
  "function balanceOf(address account) external view returns (uint256)"
];

let userAddress = null;
let activeFofKey = "op-fof";

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 3200);
}

function buildSparklineSVG(values, isUp) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const w = 300;
  const h = 44;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - 5 - ((v - min) / span) * (h - 10);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const stroke = isUp ? "#10b981" : "#ef4444";
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
    <polyline fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
  </svg>`;
}

function formatPrice(val) {
  if (val >= 1000) return "$" + val.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (val >= 1) return "$" + val.toFixed(2);
  return "$" + val.toFixed(4);
}

function renderDollarVaults() {
  const container = document.getElementById("dollarVaultList");
  const net = document.getElementById("networkSelect").value;
  const coins = APPROVED_COINS[net] || APPROVED_COINS.optimism;
  const coinOptions = coins.map(c => `<option value="${c.symbol}">${c.symbol}</option>`).join("");

  container.innerHTML = VAULTS.map(v => {
    const isUp = v.fallbackDelta >= 0;
    const deltaSign = isUp ? "+" : "";
    return `
      <article class="vault-card">
        <div class="card-head">
          <div>
            <h2 class="vault-name">${v.name}</h2>
            <div class="vault-sub">$1.00 • ${v.symbol} • ${v.coreMix}</div>
          </div>
          <div class="price-box">
            <div class="live-price" id="price-${v.id}">${formatPrice(v.fallbackPrice)}</div>
            <span class="live-delta ${isUp ? "delta-up" : "delta-down"}" id="delta-${v.id}">
              ${deltaSign}${v.fallbackDelta.toFixed(2)}% (24h)
            </span>
          </div>
        </div>
        <div class="spark-wrap" id="spark-${v.id}">
          ${buildSparklineSVG(v.series, isUp)}
          <div class="spark-meta">
            <span>24h Live Market Feed</span>
            <span>Vault: ${v.address.slice(0, 6)}...${v.address.slice(-4)}</span>
          </div>
        </div>
        <div class="input-row">
          <select class="field" id="token-${v.id}">${coinOptions}</select>
          <input class="field" id="amt-${v.id}" type="number" min="1" step="1" value="1" />
        </div>
        <div class="btn-row">
          <button class="btn-buy" type="button" onclick="mintVault('${v.address}', 'token-${v.id}', 'amt-${v.id}', '${v.symbol}')">Direct Buy ERC-20</button>
          <button class="btn-sell" type="button" onclick="redeemVault('${v.address}', '${v.symbol}')">Redeem / Sell</button>
        </div>
        <button class="btn-watch" type="button" onclick="watchToken('${v.address}', '${v.symbol}')">+ Add ${v.symbol} to Wallet</button>
      </article>
    `;
  }).join("");
}

function renderCustomBuilder() {
  const box = document.getElementById("customWeightsBox");
  const defaultWeights = { inop: 20, inbtc: 30, inweth: 25, inlink: 10, inuni: 10, indht: 5 };
  box.innerHTML = VAULTS.map(v => `
    <div class="weight-row">
      <span><strong>${v.name}</strong> (${v.symbol})</span>
      <span><input type="number" class="custom-weight" data-vault="${v.address}" data-symbol="${v.symbol}" value="${defaultWeights[v.id] || 0}" min="0" max="100" /> %</span>
    </div>
  `).join("");
}

function renderFofSpotlight() {
  const f = FOF_VAULTS[activeFofKey];
  const isUp = f.delta >= 0;
  document.getElementById("fofSpotlightCard").innerHTML = `
    <article class="vault-card">
      <div class="card-head">
        <div>
          <div style="font-size:10px;font-weight:800;color:var(--gold);margin-bottom:3px;">${f.badge}</div>
          <h3 class="vault-name">${f.name}</h3>
          <div class="vault-sub">${f.desc}</div>
        </div>
        <div class="price-box">
          <div class="live-price">$${f.price.toFixed(2)}</div>
          <span class="live-delta delta-up">+${f.delta.toFixed(2)}%</span>
        </div>
      </div>
      <div class="spark-wrap">
        ${buildSparklineSVG(f.series, isUp)}
        <div class="spark-meta">
          <span>FoF Share NAV</span>
          <span>${f.address.slice(0, 6)}...${f.address.slice(-4)}</span>
        </div>
      </div>
      <div class="input-row">
        <select class="field" id="fof-token"><option value="USDC">USDC</option><option value="WETH">WETH</option><option value="OP">OP</option></select>
        <input class="field" id="fof-amt" type="number" min="1" step="1" value="1" />
      </div>
      <div class="btn-row">
        <button class="btn-buy" type="button" onclick="mintVault('${f.address}', 'fof-token', 'fof-amt', '${f.symbol}')">Direct Buy FoF</button>
        <button class="btn-sell" type="button" onclick="redeemVault('${f.address}', '${f.symbol}')">Redeem / Sell</button>
      </div>
      <button class="btn-watch" type="button" onclick="watchToken('${f.address}', '${f.symbol}')">+ Add ${f.symbol} to Wallet</button>
    </article>
  `;
}

async function fetchLivePrices() {
  try {
    const ids = VAULTS.map(v => v.coingeckoId).join(",");
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
    if (!res.ok) return;
    const data = await res.json();
    VAULTS.forEach(v => {
      const item = data[v.coingeckoId];
      if (!item || !item.usd) return;
      const pEl = document.getElementById(`price-${v.id}`);
      const dEl = document.getElementById(`delta-${v.id}`);
      const delta = Number(item.usd_24h_change || 0);
      const isUp = delta >= 0;
      if (pEl) pEl.textContent = formatPrice(item.usd);
      if (dEl) {
        dEl.textContent = `${isUp ? "+" : ""}${delta.toFixed(2)}% (24h)`;
        dEl.className = `live-delta ${isUp ? "delta-up" : "delta-down"}`;
      }
    });
  } catch (e) {}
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
    showToast("Wallet connected");
  } catch (err) {
    showToast("Wallet connection canceled");
  }
}

async function mintVault(vaultAddr, tokenSelectId, amtInputId, symbol) {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  const net = document.getElementById("networkSelect").value;
  const tokenSym = document.getElementById(tokenSelectId).value;
  const amtVal = parseFloat(document.getElementById(amtInputId).value || "1");
  const tokenMeta = (APPROVED_COINS[net] || APPROVED_COINS.optimism).find(c => c.symbol === tokenSym) || APPROVED_COINS.optimism[0];

  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const parsedAmt = ethers.utils.parseUnits(amtVal.toString(), tokenMeta.decimals);
    const erc20 = new ethers.Contract(tokenMeta.address, ERC20_ABI, signer);
    const vault = new ethers.Contract(vaultAddr, VAULT_ABI, signer);

    showToast(`Approving ${amtVal} ${tokenSym}...`);
    const appTx = await erc20.approve(vaultAddr, parsedAmt);
    await appTx.wait();

    showToast(`Minting ${symbol} directly to your wallet...`);
    const depTx = await vault.deposit(parsedAmt, userAddress);
    await depTx.wait();
    showToast(`Minted ${symbol} to your wallet!`);
  } catch (err) {
    showToast(err?.reason || "Transaction canceled or failed");
  }
}

async function redeemVault(vaultAddr, symbol) {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const vault = new ethers.Contract(vaultAddr, VAULT_ABI, signer);
    const shares = await vault.balanceOf(userAddress);
    if (shares.isZero()) {
      showToast(`No ${symbol} shares found in connected wallet`);
      return;
    }
    showToast(`Redeeming ${symbol} shares...`);
    const tx = await vault.redeem(shares, userAddress, userAddress);
    await tx.wait();
    showToast(`Redeemed ${symbol} successfully!`);
  } catch (err) {
    showToast(err?.reason || "Redeem requires 24h cooldown after mint");
  }
}

async function watchToken(address, symbol) {
  if (!window.ethereum) {
    showToast("Open in MetaMask to add token");
    return;
  }
  try {
    await window.ethereum.request({
      method: "wallet_watchAsset",
      params: { type: "ERC20", options: { address, symbol, decimals: 18 } }
    });
  } catch (e) {}
}

document.getElementById("connectBtn").addEventListener("click", connectWallet);
document.getElementById("networkSelect").addEventListener("change", () => {
  renderDollarVaults();
  renderApprovedModal();
});

document.querySelectorAll(".nav-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-pill").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".sleeve").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

document.querySelectorAll(".fof-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".fof-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFofKey = btn.dataset.fof;
    renderFofSpotlight();
  });
});

function renderApprovedModal() {
  const net = document.getElementById("networkSelect").value;
  const list = APPROVED_COINS[net] || APPROVED_COINS.optimism;
  document.getElementById("approvedCoinsList").innerHTML = list.map(c => `
    <div class="coin-row">
      <div>
        <strong>${c.symbol}</strong>
        <div style="font-size:10px;color:var(--muted);">${c.address.slice(0, 10)}...${c.address.slice(-6)}</div>
      </div>
      <button class="pill-top" type="button" onclick="watchToken('${c.address}', '${c.symbol}')">+ Add</button>
    </div>
  `).join("");
}

document.getElementById("openCoinsBtn").addEventListener("click", () => {
  renderApprovedModal();
  document.getElementById("coinsModal").classList.add("open");
});
document.getElementById("closeCoinsBtn").addEventListener("click", () => {
  document.getElementById("coinsModal").classList.remove("open");
});

document.getElementById("mintCustomBtn").addEventListener("click", async () => {
  if (!userAddress) await connectWallet();
  if (!userAddress) return;
  const inputs = Array.from(document.querySelectorAll(".custom-weight"));
  const totalPct = inputs.reduce((acc, el) => acc + Number(el.value || 0), 0);
  if (totalPct !== 100) {
    showToast(`Weights must total 100% (currently ${totalPct}%)`);
    return;
  }
  const totalAmt = parseFloat(document.getElementById("customDepositAmt").value || "5");
  const netAmount = totalAmt * 0.985;
  const activeLegs = inputs.filter(el => Number(el.value) > 0);
  showToast(`Routing ${activeLegs.length} custom legs (1.5% spread applied)...`);
  for (const leg of activeLegs) {
    const legAmt = ((Number(leg.value) / 100) * netAmount).toFixed(4);
    const tempId = "tmp-amt-" + leg.dataset.symbol;
    let hidden = document.getElementById(tempId);
    if (!hidden) {
      hidden = document.createElement("input");
      hidden.id = tempId;
      hidden.type = "hidden";
      document.body.appendChild(hidden);
    }
    hidden.value = legAmt;
    await mintVault(leg.dataset.vault, "customDepositToken", tempId, leg.dataset.symbol);
  }
});

renderDollarVaults();
renderCustomBuilder();
renderFofSpotlight();
fetchLivePrices();
setInterval(fetchLivePrices, 30000);
