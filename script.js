const OPTIMISM_CHAIN_ID = "0xa";
const PAY_TOKENS = [
  { symbol: "USDC", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
  { symbol: "OP", address: "0x4200000000000000000000000000000000000042", decimals: 18 },
  { symbol: "WETH", address: "0x4200000000000000000000000000000000000006", decimals: 18 },
  { symbol: "WBTC", address: "0x68f180fcCe6836688e9084f035309E29Bf0A2095", decimals: 8 }
];
const VAULTS = [
  { base: "OP Network", name: "Optimism Dollar Bar", address: "0xc37255763d55818e8ce6af9c0563e707b3d6bb88" },
  { base: "OP Network BTC", name: "Wrapped Bitcoin Dollar Bar", address: "0xe842edebe8380ee292180ea19a825b6d77e6f74b" },
  { base: "OP Network WETH", name: "Ethereum Dollar Bar", address: "0x1f1a2de67e78ec1c65fc80d7550aeb9de30d3773" },
  { base: "OP Network LINK", name: "Chainlink Dollar Bar", address: "0xa8a1b449475f9930282114271af749c2e9f80f61" },
  { base: "OP Network UNI", name: "Uniswap Dollar Bar", address: "0xda116f49b1004d8173bd714085255050be597a8e" },
  { base: "OP Network DHT", name: "dHEDGE DAO Dollar Bar", address: "0x27a9e9b7697a02e20ff26dcae81abaadc746def7" }
];
let selectedPayIdx = 0, livePrices = { op: 0, btc: 0, eth: 0 }, userAccount = null;
const quantities = VAULTS.map(() => 1);
const el = (t, c, txt) => { const n = document.createElement(t); if (c) n.className = c; if (txt !== undefined) n.textContent = txt; return n; };
const plainTicker = v => "IN/" + v.base;
const u = (h, p) => "https://" + h + p;

function buildTickerNode(v) {
  const w = el("div", "ticker");
  w.appendChild(el("span", "in-gold", "IN/"));
  v.base.split(/(OP)/g).forEach(p => p === "OP" ? w.appendChild(el("span", "op-red", "OP")) : p && w.appendChild(document.createTextNode(p)));
  return w;
}

function openSleeve(n) {
  closeSleeves();
  document.getElementById("backdrop").classList.add("open");
  document.getElementById("sleeve" + n).classList.add("open");
}

function closeSleeves() {
  document.getElementById("backdrop").classList.remove("open");
  document.getElementById("sleeve1").classList.remove("open");
  document.getElementById("sleeve2").classList.remove("open");
}

function renderSleeves() {
  const s1 = document.getElementById("sleeve1"); s1.innerHTML = "";
  const handle1 = el("div", "sleeve-handle"); handle1.onclick = closeSleeves;
  const head1 = el("div", "sleeve-head"), h3_1 = el("h3"), push1 = el("button", "btn-push", "Push Away \u2193");
  h3_1.append(document.createTextNode("1. Cheap "), el("span", "op-red", "OP"), document.createTextNode(" Network Starter Guide"));
  push1.onclick = closeSleeves; head1.append(h3_1, push1);

  const photo = el("div", "photo-slot");
  const coinPreview = el("img"); coinPreview.src ="coin 2.png" ; coinPreview.style.cssText = "width:74px;height:74px;border-radius:50%;margin:0 auto 6px;display:block;";
  coinPreview.onerror = () => { coinPreview.style.display = "none"; };
  const pCap = el("div");
  pCap.append(document.createTextNode("Low-Fee "), el("span", "op-red", "OP"), document.createTextNode(" Network On-Ramp & $1.00 Index Guide"));
  photo.append(coinPreview, pCap);

  const card1 = el("div", "step-card");
  card1.append(el("strong", "", "Web3 Wallet Reminder (Not a Regular App): "), document.createTextNode("Native "), el("span", "op-red", "OP"), document.createTextNode(" network tokens are hard to find on basic exchange apps. Open this page inside a self-custody Web3 Wallet (MetaMask, Coinbase Wallet, or Rainbow) switched to the Optimism (OP) Network."));

  const cheapBtn = el("a", "btn-cheap", "Get Cheap OP Network Tokens (USDC / OP) \u2197");
  cheapBtn.href = u("app.uniswap.org", "/swap?chain=optimism&outputCurrency=" + PAY_TOKENS[0].address);
  cheapBtn.target = "_blank"; cheapBtn.rel = "noopener";

  const fine = el("div", "fine-print");
  const p1 = el("p"); p1.append(el("strong", "", "What You Receive & Time to Expect: "), document.createTextNode("You receive standardized $1.00 Dollar Bar ERC-20 shares (0.995 shares per $1.00 after the 0.50% entry fee). Instant DEX delivers tokens to your wallet immediately (0 wait). Direct Vault Mint locks in your exact purchase price the second you buy and unlocks transfers after Chamber's standard 24-hour anti-flash-loan security hold."));
  const p2 = el("p"); p2.append(el("strong", "", "Vault vs. Platform: "), document.createTextNode("This Platform is simply your clean storefront window. The Chamber Vault is the non-custodial smart contract on Optimism that holds and balances your underlying crypto."));
  const p3 = el("p"); p3.append(el("strong", "", "Live Index vs. Live Crypto: "), document.createTextNode("Live Crypto is a single standalone coin (like raw OP or WBTC). A Live Index (your $1.00 Dollar Bar) is an active vault share that automatically feeds and rebalances your crypto basket behind the scenes."));
  fine.append(p1, p2, p3);
  s1.append(handle1, head1, photo, card1, cheapBtn, fine);

  const s2 = document.getElementById("sleeve2"); s2.innerHTML = "";
  const handle2 = el("div", "sleeve-handle"); handle2.onclick = closeSleeves;
  const head2 = el("div", "sleeve-head"), h3_2 = el("h3", "", "2. Build Index & BTC Profit-Lock"), push2 = el("button", "btn-push", "Push Away \u2193");
  push2.onclick = closeSleeves; head2.append(h3_2, push2);
  const card2 = el("div", "step-card");
  card2.append(el("strong", "", "Sleeve 2 Ready Next: "), document.createTextNode("Once Sleeve 1 and your live store are verified, we will add your 4-slice custom index builder, leverage guide, and IN/OP Network BTC profit-lock tools right here."));
  s2.append(handle2, head2, card2);
}
  async function fetchLivePrices() {
  try {
  const res = await fetch(u("api." + "coingecko.com", "/api/v3/simple/price?ids=optimism,bitcoin,ethereum&vs_currencies=usd"));

    const d = await res.json();
    livePrices = { op: d.optimism?.usd || 0, btc: d.bitcoin?.usd || 0, eth: d.ethereum?.usd || 0 };
    document.getElementById("opPrice").textContent = livePrices.op ? "$" + livePrices.op.toFixed(2) : "Live";
    document.getElementById("btcPrice").textContent = livePrices.btc ? "$" + livePrices.btc.toLocaleString() : "Live";
    VAULTS.forEach((_, i) => updateCard(i));
  } catch (e) {
    document.getElementById("opPrice").textContent = "Live";
    document.getElementById("btcPrice").textContent = "Live";
  }
}

function renderPayPills() {
  const box = document.getElementById("payPills"); box.innerHTML = "";
  PAY_TOKENS.forEach((t, idx) => {
    const b = el("button", "pay-pill" + (idx === selectedPayIdx ? " active" : ""), t.symbol);
    b.onclick = () => { selectedPayIdx = idx; renderPayPills(); VAULTS.forEach((_, i) => updateCard(i)); };
    box.appendChild(b);
  });
}

function getPayAmountDisplay(d) {
  const t = PAY_TOKENS[selectedPayIdx];
  if (t.symbol === "USDC") return "$" + d + ".00 USDC";
  if (t.symbol === "OP" && livePrices.op > 0) return (d / livePrices.op).toFixed(3) + " OP ($" + d + ")";
  if (t.symbol === "WETH" && livePrices.eth > 0) return (d / livePrices.eth).toFixed(5) + " WETH ($" + d + ")";
  if (t.symbol === "WBTC" && livePrices.btc > 0) return (d / livePrices.btc).toFixed(6) + " WBTC ($" + d + ")";
  return "$" + d + ".00 in " + t.symbol;
}

function renderVaults() {
  const list = document.getElementById("vaultList"); list.innerHTML = "";
  VAULTS.forEach((v, i) => {
    const card = el("div", "card"), top = el("div", "card-top"), left = el("div");
    left.append(buildTickerNode(v), el("div", "asset-name", v.name));
    top.append(left, el("div", "price-tag", "$1.00 Locked"));
    const ctrls = el("div", "controls"), minus = el("button", "step-btn", "\u2212"), plus = el("button", "step-btn", "+"), qDisp = el("div", "qty-display");
    const qNum = el("div", "qty-num", "1 Bar ($1.00 USDC)"); qNum.id = "qty-" + i;
    const qSub = el("div", "qty-sub", "Est. 0.995 " + plainTicker(v) + " shares"); qSub.id = "est-" + i;
    minus.onclick = () => setQty(i, quantities[i] - 1);
    plus.onclick = () => setQty(i, quantities[i] + 1);
    qDisp.append(qNum, qSub); ctrls.append(minus, qDisp, plus);
    const presets = el("div", "presets");
    [1, 5, 10, 25].forEach(val => { const pb = el("button", "preset-btn", "$" + val); pb.onclick = () => setQty(i, val); presets.appendChild(pb); });
    const actions = el("div", "actions"), mBtn = el("button", "btn-mint", "Vault Mint $1"), dLink = el("a", "btn-dex", "Instant DEX"), aBtn = el("button", "btn-add", "+ Wallet");
    mBtn.onclick = () => mintBar(i);
    dLink.href = u("app.uniswap.org", "/swap?chain=optimism&inputCurrency=" + PAY_TOKENS[0].address + "&outputCurrency=" + v.address);
    dLink.target = "_blank"; dLink.rel = "noopener";
    aBtn.onclick = () => addToken(i);
    actions.append(mBtn, dLink, aBtn);
    const msg = el("div", "status-msg"); msg.id = "msg-" + i;
    card.append(top, ctrls, presets, actions, msg);
    list.appendChild(card);
  });
  const dir = document.getElementById("officialDir"); dir.innerHTML = "";
  VAULTS.forEach(v => {
    const row = el("div", "dir-item"), links = el("div");
    const cLink = el("a", "", "Chamber"), sLink = el("a", "", "Scan");
    cLink.href = u("chamberfi.com", "/vault/" + v.address); cLink.target = "_blank"; cLink.rel = "noopener";
    sLink.href = u("optimistic.etherscan.io", "/address/" + v.address); sLink.target = "_blank"; sLink.rel = "noopener";
    links.append(cLink, document.createTextNode(" \u2022 "), sLink);
    row.append(el("div", "", plainTicker(v) + " \u2022 " + v.address.slice(0, 6) + "..." + v.address.slice(-4)), links);
    dir.appendChild(row);
  });
}

function setQty(i, val) { quantities[i] = Math.max(1, Math.floor(val)); updateCard(i); }

function updateCard(i) {
  const q = quantities[i], tok = PAY_TOKENS[selectedPayIdx];
  document.getElementById("qty-" + i).textContent = q + " " + (q === 1 ? "Bar" : "Bars") + " (" + getPayAmountDisplay(q) + ")";
  document.getElementById("est-" + i).textContent = "Est. " + (q * 0.995).toFixed(3) + " " + plainTicker(VAULTS[i]) + " shares";
  const mBtns = document.querySelectorAll(".btn-mint"), dBtns = document.querySelectorAll(".btn-dex");
  if (mBtns[i]) mBtns[i].textContent = "Vault Mint $" + q;
  if (dBtns[i]) dBtns[i].href = u("app.uniswap.org", "/swap?chain=optimism&inputCurrency=" + tok.address + "&outputCurrency=" + VAULTS[i].address);
}

async function connectWallet() {
  if (!window.ethereum) { alert("Open this page inside your Web3 wallet browser to connect."); return; }
  try {
    const accs = await window.ethereum.request({ method: "eth_requestAccounts" });
    userAccount = accs[0];
    await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: OPTIMISM_CHAIN_ID }] });
    const st = document.getElementById("walletStatus");
    st.innerHTML = ""; st.append(el("span", "op-red", "Optimism"), document.createTextNode(": " + userAccount.slice(0, 6) + "..." + userAccount.slice(-4)));
    document.getElementById("connectBtn").textContent = "Connected";
  } catch (e) { alert("Could not connect or switch to Optimism: " + (e.message || e)); }
}

const pad32 = hex => hex.replace(/^0x/, "").padStart(64, "0");

async function mintBar(i) {
  const msgEl = document.getElementById("msg-" + i);
  if (!userAccount) { await connectWallet(); if (!userAccount) return; }
  const vault = VAULTS[i], tok = PAY_TOKENS[selectedPayIdx], dollars = quantities[i];
  let rawUnits;
  if (tok.symbol === "USDC") { rawUnits = BigInt(dollars) * 1000000n; }
  else {
    const price = tok.symbol === "OP" ? livePrices.op : tok.symbol === "WETH" ? livePrices.eth : livePrices.btc;
    if (!price) { msgEl.textContent = "Waiting for live price feed—or use USDC / Instant DEX."; return; }
    rawUnits = BigInt(Math.ceil((dollars / price) * (10 ** tok.decimals)));
  }
  const hexAmt = rawUnits.toString(16);
  try {
    msgEl.textContent = "Step 1/2: Approving " + tok.symbol + "...";
    await window.ethereum.request({ method: "eth_sendTransaction", params: [{ from: userAccount, to: tok.address, data: "0x095ea7b3" + pad32(vault.address) + pad32(hexAmt) }] });
    msgEl.textContent = "Step 2/2: Locking $" + dollars + ".00 into " + plainTicker(vault) + "...";
    await window.ethereum.request({ method: "eth_sendTransaction", params: [{ from: userAccount, to: vault.address, data: "0x6e553f65" + pad32(hexAmt) + pad32(userAccount) }] });
    msgEl.textContent = "Success! $" + dollars + ".00 price locked (24-hr vault security hold applies).";
  } catch (e) { msgEl.textContent = "Transaction canceled or failed: " + (e.message || e); }
}

async function addToken(i) {
  if (!window.ethereum) return;
  const v = VAULTS[i];
  try { await window.ethereum.request({ method: "wallet_watchAsset", params: { type: "ERC20", options: { address: v.address, symbol: "INOP" + i, decimals: 18 } } }); } catch (e) {}
}

renderSleeves();
renderPayPills();
renderVaults();
fetchLivePrices();
