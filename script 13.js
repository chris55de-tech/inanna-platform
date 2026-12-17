const NETWORK_TOKENS = {
  10: [
    { symbol: "USDC", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
    { symbol: "WETH", address: "0x4200000000000000000000000000000000000006", decimals: 18 },
    { symbol: "OP", address: "0x4200000000000000000000000000000000000042", decimals: 18 },
    { symbol: "WBTC", address: "0x68f180fcCe6836688e9084f035309E29Bf0A2095", decimals: 8 },
    { symbol: "tBTC", address: "0x6c84a8f1c29108F47a79964b5Fe888D4f4D0dE40", decimals: 18 },
    { symbol: "LINK", address: "0x350a791Bfc2C21F9Ed5d10980Dad2e2638ffa7f6", decimals: 18 },
    { symbol: "UNI", address: "0x6fd9d7AD17242c41f7131d257212c54A0e816691", decimals: 18 },
    { symbol: "DHT", address: "0xAF9fE3B5cCDAe78188B1F8b9a49Da7ae9510F151", decimals: 18 }
  ],
  42161: [
    { symbol: "USDC", address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
    { symbol: "WETH", address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", decimals: 18 },
    { symbol: "ARB", address: "0x912CE59144191C1204E64559FE8253a0e49E6548", decimals: 18 },
    { symbol: "WBTC", address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f", decimals: 8 }
  ],
  137: [
    { symbol: "USDC", address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
    { symbol: "WETH", address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", decimals: 18 },
    { symbol: "WBTC", address: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6", decimals: 8 },
    { symbol: "WPOL", address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", decimals: 18 }
  ]
};

const DOLLAR_BARS = [
  { name: "IN / OP Network", symbol: "INOP", address: "0x2fd8336B7c68702d4B63eC9D0356B178A97177c7" },
  { name: "IN / BTC", symbol: "INBTC", address: "0xe84208eE6D3B53C87285C57B20D5E46B84c6f74b" },
  { name: "IN / WETH", symbol: "INWETH", address: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f" },
  { name: "IN / LINK", symbol: "INLINK", address: "0xa8a1c6E9E47f0cB1A5C22B8cD37D5f8cA8E10f61" },
  { name: "IN / UNI", symbol: "INUNI", address: "0xda115b91a8F2A1A6c7D5c4c4f41f57E1778a7a8e" },
  { name: "IN / DHT", symbol: "INDHT", address: "0x27a921c7A661e1B5A0d32B239A80e0aC8431def7" }
];

const FOF_VAULTS = {
  1: {
    name: "OP Flagship Fund-of-Funds",
    symbol: "INFOF",
    address: "0x1dba267f027563702752b5a72f4b249d553b6107",
    info: "Aggregates all Dollar Bar exposures with 20-second 1inch sweeps into WETH + Double-BTC (WBTC & tBTC) via gas hook 0xcd66...f052."
  },
  2: {
    name: "Double-BTC Core Fund-of-Funds",
    symbol: "INDBTC",
    address: "0x0018a62E5b77B69B742cF49C39d5D38C45d9c207",
    info: "100% Max Sweeper mode routing incoming deposits and +12% feeder gains directly into WBTC, tBTC, and WETH under neverSellCore protection."
  }
};

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function balanceOf(address owner) external view returns (uint256)",
  "function decimals() external view returns (uint8)"
];

const VAULT_ABI = [
  "function deposit(address asset, uint256 amount) external returns (uint256)",
  "function withdraw(uint256 shares) external"
];

let userAddress = null;
let currentChainId = 10;
let activeFof = 1;

function setStatus(msg) {
  const bar = document.getElementById("statusBar");
  bar.style.display = "block";
  bar.textContent = msg;
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus("Open this storefront inside MetaMask or Coinbase Wallet browser.");
    return;
  }
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    userAddress = accounts[0];
    const net = await provider.getNetwork();
    currentChainId = Number(net.chainId);
    document.getElementById("connectBtn").textContent =
      userAddress.slice(0, 6) + "..." + userAddress.slice(-4);
    setStatus("Connected: " + userAddress.slice(0, 6) + "..." + userAddress.slice(-4));
  } catch (err) {
    setStatus("Wallet connection canceled.");
  }
}

async function directBuyVault(vaultAddress, tokenSelectId, amountInputId) {
  if (!userAddress) {
    await connectWallet();
    if (!userAddress) return;
  }
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const tokens = NETWORK_TOKENS[currentChainId] || NETWORK_TOKENS[10];
    const selectedSymbol = document.getElementById(tokenSelectId).value;
    const tokenObj = tokens.find(t => t.symbol === selectedSymbol) || tokens[0];
    const rawAmount = document.getElementById(amountInputId).value || "1";
    const parsedAmount = ethers.parseUnits(String(rawAmount), tokenObj.decimals);

    setStatus("Step 1/2: Approving " + rawAmount + " " + tokenObj.symbol + "...");
    const tokenContract = new ethers.Contract(tokenObj.address, ERC20_ABI, signer);
    const appTx = await tokenContract.approve(vaultAddress, parsedAmount);
    await appTx.wait();

    setStatus("Step 2/2: Minting ERC-20 token straight to your wallet...");
    const vaultContract = new ethers.Contract(vaultAddress, VAULT_ABI, signer);
    const depTx = await vaultContract.deposit(tokenObj.address, parsedAmount);
    await depTx.wait();

    setStatus("Minted! ERC-20 shares delivered directly to " + userAddress.slice(0, 6) + "..." + userAddress.slice(-4));
  } catch (err) {
    setStatus("Transaction error: " + (err.shortMessage || err.message));
  }
}

async function redeemVault(vaultAddress) {
  if (!userAddress) {
    await connectWallet();
    if (!userAddress) return;
  }
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const vaultContract = new ethers.Contract(vaultAddress, VAULT_ABI, signer);
    const erc20 = new ethers.Contract(vaultAddress, ERC20_ABI, signer);
    const shareBal = await erc20.balanceOf(userAddress);
    if (shareBal === 0n) {
      setStatus("No shares found in wallet to redeem yet.");
      return;
    }
    setStatus("Redeeming shares back to your wallet...");
    const tx = await vaultContract.withdraw(shareBal);
    await tx.wait();
    setStatus("Redeemed successfully to your wallet.");
  } catch (err) {
    setStatus("Redeem notice: " + (err.shortMessage || err.message));
  }
}

async function addTokenToWallet(address, symbol) {
  if (!window.ethereum) return;
  try {
    await window.ethereum.request({
      method: "wallet_watchAsset",
      params: {
        type: "ERC20",
        options: { address, symbol, decimals: 18 }
      }
    });
  } catch (_) {}
}

function renderDollarBars() {
  const container = document.getElementById("dollarBarsContainer");
  const tokens = NETWORK_TOKENS[currentChainId] || NETWORK_TOKENS[10];
  const optionsHtml = tokens.map(t => `<option value="${t.symbol}">${t.symbol}</option>`).join("");

  container.innerHTML = DOLLAR_BARS.map((v, idx) => `
    <div class="vault-card">
      <div class="card-header">
        <span class="vault-name">${v.name}</span>
        <span class="vault-ticker">$1.00 • ${v.symbol}</span>
      </div>
      <div class="input-row">
        <select id="tok-${idx}" class="token-select">${optionsHtml}</select>
        <input id="amt-${idx}" class="amount-input" type="number" min="1" step="1" value="1" />
      </div>
      <div class="btn-row">
        <button class="btn-primary" type="button" onclick="directBuyVault('${v.address}', 'tok-${idx}', 'amt-${idx}')">Direct Buy ERC-20</button>
        <button class="btn-secondary" type="button" onclick="redeemVault('${v.address}')">Redeem / Sell</button>
      </div>
      <button class="btn-watch" type="button" onclick="addTokenToWallet('${v.address}', '${v.symbol}')">+ Add ${v.symbol} to Wallet</button>
    </div>
  `).join("");
}

function renderBuilder() {
  const weightsDiv = document.getElementById("builderWeights");
  const defaultWeights = [25, 25, 20, 10, 10, 10];
  weightsDiv.innerHTML = DOLLAR_BARS.map((v, idx) => `
    <div class="weight-row">
      <span>${v.name}</span>
      <input id="w-${idx}" type="number" min="0" max="100" value="${defaultWeights[idx]}" />
    </div>
  `).join("");

  const tokens = NETWORK_TOKENS[currentChainId] || NETWORK_TOKENS[10];
  document.getElementById("customDepositToken").innerHTML =
    tokens.map(t => `<option value="${t.symbol}">${t.symbol}</option>`).join("");
}

async function mintCustomCombo() {
  const totalUsd = parseFloat(document.getElementById("customDepositAmount").value || "1");
  if (totalUsd < 1) {
    setStatus("Minimum custom mix deposit is $1.00.");
    return;
  }
  const weights = DOLLAR_BARS.map((_, idx) => parseFloat(document.getElementById(`w-${idx}`).value || "0"));
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum !== 100) {
    setStatus("Weights must total 100% (currently " + sum + "%).");
    return;
  }
  const topIdx = weights.indexOf(Math.max(...weights));
  const targetVault = DOLLAR_BARS[topIdx];
  await directBuyVault(targetVault.address, "customDepositToken", "customDepositAmount");
}

function renderFofSpotlight() {
  const fof = FOF_VAULTS[activeFof];
  const tokens = NETWORK_TOKENS[currentChainId] || NETWORK_TOKENS[10];
  const optionsHtml = tokens.map(t => `<option value="${t.symbol}">${t.symbol}</option>`).join("");

  document.getElementById("fofSpotlightContainer").innerHTML = `
    <div class="vault-card">
      <div class="card-header">
        <span class="vault-name">${fof.name}</span>
        <span class="vault-ticker">${fof.symbol}</span>
      </div>
      <div class="input-row">
        <select id="fofTok" class="token-select">${optionsHtml}</select>
        <input id="fofAmt" class="amount-input" type="number" min="1" step="1" value="1" />
      </div>
      <div class="btn-row">
        <button class="btn-primary" type="button" onclick="directBuyVault('${fof.address}', 'fofTok', 'fofAmt')">Direct Buy ERC-20</button>
        <button class="btn-secondary" type="button" onclick="redeemVault('${fof.address}')">Redeem / Sell</button>
      </div>
      <button class="btn-watch" type="button" onclick="addTokenToWallet('${fof.address}', '${fof.symbol}')">+ Add ${fof.symbol} to Wallet</button>
      <div class="auto-info">${fof.info}</div>
    </div>
  `;
}

function renderApprovedModal() {
  const tokens = NETWORK_TOKENS[currentChainId] || NETWORK_TOKENS[10];
  document.getElementById("approvedCoinsList").innerHTML = tokens.map(t => `
    <div class="coin-row">
      <span>${t.symbol} (${t.address.slice(0, 6)}...${t.address.slice(-4)})</span>
      <button class="pill-control" type="button" onclick="addTokenToWallet('${t.address}', '${t.symbol}')">+ Wallet</button>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderDollarBars();
  renderBuilder();
  renderFofSpotlight();
  renderApprovedModal();

  document.getElementById("connectBtn").addEventListener("click", connectWallet);
  document.getElementById("mintCustomBtn").addEventListener("click", mintCustomCombo);

  document.getElementById("networkSelect").addEventListener("change", (e) => {
    currentChainId = Number(e.target.value);
    renderDollarBars();
    renderBuilder();
    renderFofSpotlight();
    renderApprovedModal();
  });

  document.querySelectorAll(".nav-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-pill").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".sleeve").forEach(s => s.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("sleeve-" + btn.dataset.sleeve).classList.add("active");
    });
  });

  document.getElementById("fofPill1").addEventListener("click", () => {
    activeFof = 1;
    document.getElementById("fofPill1").classList.add("active");
    document.getElementById("fofPill2").classList.remove("active");
    renderFofSpotlight();
  });

  document.getElementById("fofPill2").addEventListener("click", () => {
    activeFof = 2;
    document.getElementById("fofPill2").classList.add("active");
    document.getElementById("fofPill1").classList.remove("active");
    renderFofSpotlight();
  });

  document.getElementById("approvedCoinsBtn").addEventListener("click", () => {
    document.getElementById("coinsModal").classList.add("open");
  });

  document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("coinsModal").classList.remove("open");
  });
});
