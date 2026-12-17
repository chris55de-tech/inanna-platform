const BOTTI_GAS_HOOK = "0xcd668E0f1CA37Ac4A07733b42f12B6428340f052";
const TREASURY_FEE_RECEIVER = "0x301ef53266ca92d8aa2cdad0490878f5f1fa3b91";
const CUSTOM_INDEX_FEE_BPS = 150; // 1.5% ($0.015 per $1.00)

const NETWORKS = {
  optimism: {
    chainIdHex: "0xa",
    chainId: 10,
    name: "Optimism",
    rpc: "https://mainnet.optimism.io",
    explorer: "https://optimistic.etherscan.io",
    tokens: {
      USDC: { symbol: "USDC", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
      WETH: { symbol: "WETH", address: "0x4200000000000000000000000000000000000006", decimals: 18 },
      OP:   { symbol: "OP",   address: "0x4200000000000000000000000000000000000042", decimals: 18 },
      WBTC: { symbol: "WBTC", address: "0x68f180fcCe6836688e9084f035309E29Bf0A2095", decimals: 8 },
      tBTC: { symbol: "tBTC", address: "0x6c84a8f1c29108F47a79964b5Fe888D4f4D0dE40", decimals: 18 },
      LINK: { symbol: "LINK", address: "0x350a791Bfc2C21F9Ed5d10980Dad2e2638ffa7f6", decimals: 18 },
      UNI:  { symbol: "UNI",  address: "0x6fd9d7AD17242c41f7131d257212c54A0e816691", decimals: 18 },
      DHT:  { symbol: "DHT",  address: "0xAF9fE3B5cCDAe78188B1F8b9a49Da7ae9510F151", decimals: 18 }
    },
    flagshipFoF: {
      name: "INANNA OP Fund-of-Funds (Flagship)",
      symbol: "IN-FOF",
      address: "0x1dba267f027563702752b5a72f4b249d553b6107",
      tag: "FLAGSHIP FoF • ALL-IN-ONE $1.00 INDEX",
      desc: "All-in-one Optimism Fund-of-Funds routing deposits into Double-BTC (WBTC + tBTC), WETH, OP, and DHT."
    },
    vaults: [
      { name: "IN/OP Network",      symbol: "IN-OP",   address: "0x2fd893307a81d7a4399798d728e574ecc24677c7", core: ["OP", "WBTC", "tBTC", "WETH"] },
      { name: "IN/OP Network BTC",  symbol: "IN-BTC",  address: "0xe842edebe8380ee292180ea19a825b6d77e6f74b", core: ["WBTC", "tBTC", "WETH"] },
      { name: "IN/OP Network WETH", symbol: "IN-WETH", address: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f", core: ["WETH", "WBTC", "tBTC"] },
      { name: "IN/OP Network LINK", symbol: "IN-LINK", address: "0xa8a1b449475f9930282114271af749c2e9f80f61", core: ["LINK", "WBTC", "tBTC", "WETH"] },
      { name: "IN/OP Network UNI",  symbol: "IN-UNI",  address: "0xda116f49b1004d8173bd714085255050be597a8e", core: ["UNI", "WBTC", "tBTC", "WETH"] },
      { name: "IN/OP Network DHT",  symbol: "IN-DHT",  address: "0x27a9e9b7697a02e20ff26dcae81abaadc746def7", core: ["DHT", "WBTC", "tBTC", "WETH"] }
    ],
    engineVaults: [
      { name: "Mother Vault 4 (V4)", address: "0x1dba267f027563702752b5a72f4b249d553b6107", role: "Primary FoF & OP/BTC Compounder" },
      { name: "Mother Vault 5 (V5)", address: "0x0018a0919df97c1c183be7d9fab693413998c207", role: "Secondary Multi-Asset Sweeper" },
      { name: "KRKRA Feeder",        address: "0x3566948e6d2ebf1744a6e4312366a4c5e303d428", role: "+12% Spike Skim -> WETH/BTC" },
      { name: "A/IC Feeder",         address: "0x858e21213928a800601856bb14354042d8a89d86", role: "+12% Spike Skim -> WETH/BTC" }
    ]
  },
  arbitrum: {
    chainIdHex: "0xa4b1",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: "https://arb1.arbitrum.io/rpc",
    explorer: "https://arbiscan.io",
    tokens: {
      USDC: { symbol: "USDC", address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
      WETH: { symbol: "WETH", address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", decimals: 18 },
      ARB:  { symbol: "ARB",  address: "0x912CE59144191C1204E64559FE8253a0e49E6548", decimals: 18 },
      WBTC: { symbol: "WBTC", address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f", decimals: 8 },
      tBTC: { symbol: "tBTC", address: "0x6c84a8f1c29108F47a79964b5Fe888D4f4D0dE40", decimals: 18 }
    },
    flagshipFoF: {
      name: "INANNA ARB Fund-of-Funds",
      symbol: "IN-ARB-FOF",
      address: "0x0000000000000000000000000000000000000000",
      tag: "ARBITRUM ROLLOUT • READY FOR VAULT ADDRESS",
      desc: "Paste your new Arbitrum FoF vault address in script.js once deployed on Chamber."
    },
    vaults: [],
    engineVaults: []
  },
  polygon: {
    chainIdHex: "0x89",
    chainId: 137,
    name: "Polygon",
    rpc: "https://polygon-rpc.com",
    explorer: "https://polygonscan.com",
    tokens: {
      USDC: { symbol: "USDC", address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
      WETH: { symbol: "WETH", address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", decimals: 18 },
      WPOL: { symbol: "WPOL", address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", decimals: 18 },
      WBTC: { symbol: "WBTC", address: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6", decimals: 8 }
    },
    flagshipFoF: {
      name: "INANNA Polygon (POL) Fund-of-Funds",
      symbol: "IN-POL-FOF",
      address: "0x0000000000000000000000000000000000000000",
      tag: "POLYGON ROLLOUT • READY FOR VAULT ADDRESS",
      desc: "Paste your new Polygon FoF vault address in script.js once deployed on Chamber."
    },
    vaults: [],
    engineVaults: []
  }
};

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
  "function transfer(address to, uint256 amount) external returns (bool)",
  "function decimals() external view returns (uint8)"
];

const CHAMBER_VAULT_ABI = [
  "function deposit(address asset, uint256 amount) external returns (uint256)",
  "function deposit(uint256 assets, address receiver) external returns (uint256)",
  "function redeem(uint256 shares, address receiver, address owner) external returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
  "function symbol() external view returns (string)"
];

let currentNetKey = "optimism";
let userAddress = null;
let provider = null;
let signer = null;

function notify(msg) {
  const el = document.getElementById("statusToast");
  el.style.display = "block";
  el.textContent = msg;
}

function showSleeve(num, btn) {
  document.querySelectorAll(".sleeve").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("sleeve-" + num).classList.add("active");
  if (btn) btn.classList.add("active");
}

async function connectWallet() {
  if (!window.ethereum) {
    notify("Open this page inside your MetaMask or Coinbase Wallet browser to connect.");
    return;
  }
  provider = new ethers.providers.Web3Provider(window.ethereum, "any");
  const accounts = await provider.send("eth_requestAccounts", []);
  signer = provider.getSigner();
  userAddress = accounts[0];
  document.getElementById("connectBtn").textContent = userAddress.slice(0, 6) + "..." + userAddress.slice(-4);
  document.getElementById("walletStatus").textContent =
    "Connected Buyer: " + userAddress + " • Direct ERC-20 Delivery Active";
  await switchSelectedNetwork(currentNetKey);
}

async function switchSelectedNetwork(netKey) {
  currentNetKey = netKey;
  renderAll();
  if (!window.ethereum) return;
  const net = NETWORKS[netKey];
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: net.chainIdHex }]
    });
  } catch (err) {
    notify("Switch wallet network to " + net.name + " to execute transactions.");
  }
}

function buildTokenOptionsHtml(net) {
  return Object.values(net.tokens)
    .map(t => `<option value="${t.symbol}">${t.symbol}</option>`)
    .join("");
}

function renderAll() {
  const net = NETWORKS[currentNetKey];
  const tokenOpts = buildTokenOptionsHtml(net);

  // 1. Flagship FoF Card
  const fof = net.flagshipFoF;
  document.getElementById("flagshipCard").innerHTML = `
    <span class="badge badge-gold">${fof.tag}</span>
    <h2 style="font-size:1.15rem; margin-bottom:4px;">${fof.name} (${fof.symbol})</h2>
    <div class="mono muted" style="margin-bottom:6px;">Vault: ${fof.address}</div>
    <p class="muted">${fof.desc}</p>
    <div class="row-actions">
      <select id="fof-token">${tokenOpts}</select>
      <input id="fof-amt" type="number" min="1" step="0.5" value="1" style="width:88px;" />
      <button class="btn-primary" onclick="mintVault('${fof.address}', '${fof.symbol}', 'fof-token', 'fof-amt', false)">Vault Mint ($1+)</button>
      <button class="btn-sell" onclick="redeemVault('${fof.address}', '${fof.symbol}')">Redeem / Sell</button>
      <button class="btn-secondary" onclick="watchToken('${fof.address}', '${fof.symbol}')">+ Wallet</button>
    </div>
  `;

  // 2. Dollar Bar Grid
  const grid = document.getElementById("vaultGrid");
  if (!net.vaults.length) {
    grid.innerHTML = `<div class="card muted">No ${net.name} Dollar Bars wired yet. Deploy on Chamber with Botti 5 (${BOTTI_GAS_HOOK}) and paste addresses here.</div>`;
  } else {
    grid.innerHTML = net.vaults.map((v, i) => `
      <div class="card">
        <span class="badge">DOLLAR BAR • ${v.core.join(" / ")}</span>
        <h4 style="font-size:1rem;">${v.name} (${v.symbol})</h4>
        <div class="mono muted" style="margin:4px 0 8px;">${v.address.slice(0, 10)}...${v.address.slice(-6)}</div>
        <div class="row-actions">
          <select id="v-tok-${i}">${tokenOpts}</select>
          <input id="v-amt-${i}" type="number" min="1" step="0.5" value="1" style="width:76px;" />
          <button class="btn-primary" onclick="mintVault('${v.address}', '${v.symbol}', 'v-tok-${i}', 'v-amt-${i}', false)">Mint ($1)</button>
          <button class="btn-sell" onclick="redeemVault('${v.address}', '${v.symbol}')">Redeem / Sell</button>
          <button class="btn-secondary" onclick="watchToken('${v.address}', '${v.symbol}')">+ Token</button>
        </div>
      </div>
    `).join("");
  }

  // 3. Sleeve 2 Smart Combo Sliders
  document.getElementById("customDepositToken").innerHTML = tokenOpts;
  const slidersEl = document.getElementById("comboSliders");
  if (!net.vaults.length) {
    slidersEl.innerHTML = `<div class="muted">Switch to Optimism or add ${net.name} vaults to build custom mixes.</div>`;
  } else {
    slidersEl.innerHTML = net.vaults.map((v, i) => `
      <div class="slider-row">
        <div>
          <strong>${v.name}</strong> <span class="muted">(${v.symbol})</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <input type="number" class="combo-weight" data-idx="${i}" min="0" max="100" value="${i === 0 ? 50 : i === 1 ? 50 : 0}" style="width:78px;" oninput="updateComboPreview()" />
          <span class="muted">%</span>
        </div>
      </div>
    `).join("");
    updateComboPreview();
  }

  // 4. Sleeve 3 Engine Vaults
  const engEl = document.getElementById("engineVaultList");
  engEl.innerHTML = net.engineVaults.map(ev => `
    <div class="card">
      <span class="badge">BOTTI 5 HOOKED</span>
      <h4>${ev.name}</h4>
      <div class="mono muted" style="margin:4px 0;">${ev.address}</div>
      <div class="muted">${ev.role}</div>
    </div>
  `).join("") || `<div class="card muted">Engine vaults pending for ${net.name}.</div>`;
}

function updateComboPreview() {
  const net = NETWORKS[currentNetKey];
  const inputs = Array.from(document.querySelectorAll(".combo-weight"));
  let total = 0;
  const active = [];
  inputs.forEach(inp => {
    const w = Number(inp.value || 0);
    total += w;
    if (w > 0) {
      const v = net.vaults[Number(inp.dataset.idx)];
      active.push(`${w}% ${v.symbol}`);
    }
  });
  const sumEl = document.getElementById("comboMatchSummary");
  if (total !== 100) {
    sumEl.innerHTML = `<span style="color:var(--accent);">Total weight is ${total}% (must equal 100%).</span>`;
  } else {
    sumEl.innerHTML = `Matched Live Vault Split: <strong>${active.join(" + ")}</strong> • Zero duplicate vaults created.`;
  }
}

async function mintVault(vaultAddr, vaultSymbol, tokenSelectId, amountInputId, applyCustomFee) {
  if (!signer || !userAddress) {
    await connectWallet();
    if (!signer) return;
  }
  if (vaultAddr === "0x0000000000000000000000000000000000000000") {
    notify("Deploy this vault on Chamber first and paste its 0x... address into script.js.");
    return;
  }
  const net = NETWORKS[currentNetKey];
  const tokSym = document.getElementById(tokenSelectId).value;
  const tok = net.tokens[tokSym];
  const rawAmt = Number(document.getElementById(amountInputId).value || 1);
  if (rawAmt <= 0) return;

  try {
    const erc20 = new ethers.Contract(tok.address, ERC20_ABI, signer);
    const totalUnits = ethers.utils.parseUnits(rawAmt.toString(), tok.decimals);
    let depositUnits = totalUnits;

    if (applyCustomFee) {
      const feeUnits = totalUnits.mul(CUSTOM_INDEX_FEE_BPS).div(10000);
      depositUnits = totalUnits.sub(feeUnits);
      if (feeUnits.gt(0)) {
        notify(`Routing 1.5% ($0.015/$1) custom index spread to treasury...`);
        const feeTx = await erc20.transfer(TREASURY_FEE_RECEIVER, feeUnits);
        await feeTx.wait(1);
      }
    }

    const allowance = await erc20.allowance(userAddress, vaultAddr);
    if (allowance.lt(depositUnits)) {
      notify(`Approving ${tok.symbol} for ${vaultSymbol}...`);
      const appTx = await erc20.approve(vaultAddr, depositUnits);
      await appTx.wait(1);
    }

    const vault = new ethers.Contract(vaultAddr, CHAMBER_VAULT_ABI, signer);
    notify(`Minting ${vaultSymbol} directly to buyer wallet (${userAddress.slice(0, 6)}...)...`);
    let mintTx;
    try {
      mintTx = await vault["deposit(uint256,address)"](depositUnits, userAddress);
    } catch (_) {
      mintTx = await vault["deposit(address,uint256)"](tok.address, depositUnits);
    }
    await mintTx.wait(1);
    notify(`Confirmed! ${vaultSymbol} tokens delivered directly to your wallet.`);
  } catch (err) {
    notify("Transaction canceled or reverted: " + (err.reason || err.message));
  }
}

async function redeemVault(vaultAddr, vaultSymbol) {
  if (!signer || !userAddress) {
    await connectWallet();
    if (!signer) return;
  }
  try {
    const vault = new ethers.Contract(vaultAddr, CHAMBER_VAULT_ABI, signer);
    const shareBal = await vault.balanceOf(userAddress);
    if (shareBal.isZero()) {
      notify(`You hold 0 ${vaultSymbol} shares in this wallet.`);
      return;
    }
    notify(`Redeeming ${vaultSymbol} shares to ${userAddress.slice(0, 6)}... (24h post-mint cooldown applies)...`);
    const tx = await vault.redeem(shareBal, userAddress, userAddress);
    await tx.wait(1);
    notify(`Redeemed! Underlying assets sent directly to your wallet.`);
  } catch (err) {
    notify("Redeem notice (24h lock may still be active on recent mints): " + (err.reason || err.message));
  }
}

async function executeSmartComboMint() {
  const net = NETWORKS[currentNetKey];
  const mixName = (document.getElementById("customMixName").value || "Custom INANNA Mix").trim();
  const tokSym = document.getElementById("customDepositToken").value;
  const totalUsd = Number(document.getElementById("customUsdAmount").value || 0);
  const inputs = Array.from(document.querySelectorAll(".combo-weight"));

  let weightSum = 0;
  const legs = [];
  inputs.forEach(inp => {
    const w = Number(inp.value || 0);
    weightSum += w;
    if (w > 0) {
      legs.push({ weight: w, vault: net.vaults[Number(inp.dataset.idx)] });
    }
  });

  if (weightSum !== 100 || !legs.length || totalUsd < 1) {
    notify("Ensure weights equal 100% and deposit amount is at least $1.00.");
    return;
  }

  for (const leg of legs) {
    const legAmt = ((totalUsd * leg.weight) / 100).toFixed(4);
    const tempInputId = "temp-leg-amt";
    let tempInput = document.getElementById(tempInputId);
    if (!tempInput) {
      tempInput = document.createElement("input");
      tempInput.id = tempInputId;
      tempInput.type = "hidden";
      document.body.appendChild(tempInput);
    }
    tempInput.value = legAmt;
    await mintVault(leg.vault.address, leg.vault.symbol, "customDepositToken", tempInputId, true);
  }

  const receipt = document.getElementById("customReceiptCard");
  receipt.style.display = "block";
  receipt.innerHTML = `
    <span class="badge badge-gold">CUSTOM MIX DELIVERED TO BUYER WALLET</span>
    <h3 style="margin-bottom:6px;">${mixName}</h3>
    <p class="muted" style="margin-bottom:10px;">
      Minted directly to <strong>${userAddress || "Buyer Wallet"}</strong> with 1.5% custom spread &amp; Botti 5 gas hooks active.
    </p>
    <div class="row-actions">
      ${legs.map(l => `<button class="btn-secondary" onclick="watchToken('${l.vault.address}', '${l.vault.symbol}')">+ Add ${l.vault.symbol} (${l.weight}%)</button>`).join("")}
    </div>
  `;
}

async function watchToken(tokenAddress, symbol) {
  if (!window.ethereum) {
    notify("Token Address (" + symbol + "): " + tokenAddress);
    return;
  }
  try {
    await window.ethereum.request({
      method: "wallet_watchAsset",
      params: {
        type: "ERC20",
        options: { address: tokenAddress, symbol: symbol.slice(0, 11), decimals: 18 }
      }
    });
  } catch (_) {
    notify("Copy token address manually: " + tokenAddress);
  }
}

function openApprovedCoinsModal() {
  const net = NETWORKS[currentNetKey];
  document.getElementById("modalNetworkTitle").textContent = net.name + " • Approved Network Coins";
  document.getElementById("approvedCoinsList").innerHTML = Object.values(net.tokens).map(t => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border); gap:8px;">
      <div>
        <strong>${t.symbol}</strong>
        <div class="mono muted">${t.address.slice(0, 10)}...${t.address.slice(-6)}</div>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn-secondary" style="padding:6px 10px;" onclick="navigator.clipboard.writeText('${t.address}'); notify('Copied ${t.symbol} address!')">Copy</button>
        <button class="btn-primary" style="padding:6px 10px;" onclick="watchToken('${t.address}', '${t.symbol}')">+ Wallet</button>
      </div>
    </div>
  `).join("");
  document.getElementById("coinsModal").classList.add("open");
}

function closeApprovedCoinsModal() {
  document.getElementById("coinsModal").classList.remove("open");
}

renderAll();
