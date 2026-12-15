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
const SLICE_OPTIONS = ["IN/OP Network", "IN/OP Network BTC", "IN/OP Network WETH", "IN/OP Network LINK", "IN/OP Network UNI", "USDC"];
const NETWORK_DEX_MAP = {
  "Optimism": [
    { name: "Uniswap (OP)", url: "https://app.uniswap.org/positions/create" },
    { name: "Velodrome (VELO Rewards)", url: "https://velodrome.finance/liquidity" },
    { name: "Balancer (OP Index Pools)", url: "https://balancer.fi/pools" }
  ],
  "Base": [
    { name: "Uniswap (Base)", url: "https://app.uniswap.org/positions/create" },
    { name: "Aerodrome (AERO Rewards)", url: "https://aerodrome.finance/liquidity" }
  ],
  "Polygon": [
    { name: "Uniswap (Polygon)", url: "https://app.uniswap.org/positions/create" },
    { name: "QuickSwap (Polygon)", url: "https://quickswap.exchange/#/pools" },
    { name: "Balancer (Polygon)", url: "https://balancer.fi/pools" }
  ]
};

let selectedPayIdx = 0;
let livePrices = { op: 0, btc: 0, eth: 0 };
let userAccount = null;
let pickedSlices = ["IN/OP Network", "IN/OP Network BTC"];
let feeTier = "0.5% Entry / 10% Perf";
let selectedNetwork = "Optimism";
let sweeperTrigger = "+5% Balanced";
let cleanupTarget = "WBTC";
let customTickerVal = "";
let dexGuideOpen = false;
let stampedCoinDataUrl = null;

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

function toggleBeginnerBubble(forceOpen) {
  const tab = document.getElementById("beginnerPullTab");
  const box = document.getElementById("beginnerInfoBubble");
  if (!tab || !box) return;
  const nextState = typeof forceOpen === "boolean" ? forceOpen : !box.classList.contains("open");
  tab.classList.toggle("open", nextState);
  box.classList.toggle("open", nextState);
}

function openBeginnerGuideFromSleeve() {
  closeSleeves();
  toggleBeginnerBubble(true);
  const wrap = document.getElementById("beginnerGuideWrap");
  if (wrap) wrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openSleeve(n) {
  closeSleeves();
  const bd = document.getElementById("backdrop");
  const sl = document.getElementById("sleeve" + n);
  if (bd) bd.classList.add("open");
  if (sl) sl.classList.add("open");
}

function closeSleeves() {
  const bd = document.getElementById("backdrop");
  const s1 = document.getElementById("sleeve1");
  const s2 = document.getElementById("sleeve2");
  if (bd) bd.classList.remove("open");
  if (s1) s1.classList.remove("open");
  if (s2) s2.classList.remove("open");
}

function toggleSlice(sym) {
  if (pickedSlices.includes(sym)) {
    if (pickedSlices.length > 1) pickedSlices = pickedSlices.filter(s => s !== sym);
  } else if (pickedSlices.length < 4) {
    pickedSlices.push(sym);
  }
  renderSleeves();
}

function stampCoinImage(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max(size / img.width, size / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);

      // Subtle dark gradient at bottom-right for transparent INA mark legibility
      const grad = ctx.createRadialGradient(size * 0.72, size * 0.78, 8, size * 0.72, size * 0.78, 95);
      grad.addColorStop(0, "rgba(13, 15, 20, 0.55)");
      grad.addColorStop(1, "rgba(13, 15, 20, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Transparent INA Watermark Stamp
      ctx.font = "800 28px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = "rgba(255, 209, 102, 0.46)";
      ctx.strokeStyle = "rgba(13, 15, 20, 0.42)";
      ctx.lineWidth = 3;
      ctx.strokeText("INA", size - 24, size - 20);
      ctx.fillText("INA", size - 24, size - 20);
      ctx.restore();

      // Gold coin rim
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 176, 32, 0.75)";
      ctx.lineWidth = 4;
      ctx.stroke();

      stampedCoinDataUrl = canvas.toDataURL("image/png");
      renderSleeves();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function downloadStampedCoin() {
  if (!stampedCoinDataUrl) return;
  const raw = (customTickerVal || "INA-COIN").trim().replace(/[^a-zA-Z0-9_-]/g, "_");
  const a = document.createElement("a");
  a.href = stampedCoinDataUrl;
  a.download = raw + "-INA-coin.png";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function buildLaunchTicket() {
  const inp = document.getElementById("customTickerInput");
  if (inp) customTickerVal = inp.value;
  const raw = (customTickerVal || "MY/OP").trim().toUpperCase();
  const pct = Math.floor(100 / pickedSlices.length);
  const ticket =
    "INANNA VAULT BLUEPRINT | Network: " + selectedNetwork +
    " | Ticker: " + raw +
    " | Slices (" + pct + "% each): " + pickedSlices.join(" + ") +
    " | Sweeper: " + sweeperTrigger + " -> Cleanup: " + cleanupTarget +
    " | Fees: " + feeTier +
    " | Owner: " + (userAccount || "Connect Wallet");
  const out = document.getElementById("launchMsg");
  if (out) out.textContent = ticket + " (Copied! Open Chamber below to deploy & own your contract.)";
  if (navigator.clipboard) navigator.clipboard.writeText(ticket).catch(() => {});
}

function renderSleeves() {
  // SLEEVE 1
  const s1 = document.getElementById("sleeve1");
  if (s1) {
    s1.innerHTML = "";
    const handle1 = el("div", "sleeve-handle"); handle1.onclick = closeSleeves;
    const head1 = el("div", "sleeve-head"), h3_1 = el("h3"), push1 = el("button", "btn-push", "Push Away \u2193");
    h3_1.append(document.createTextNode("1. Cheap "), el("span", "op-red", "OP"), document.createTextNode(" Network Starter Guide"));
    push1.onclick = closeSleeves; head1.append(h3_1, push1);

    const photo = el("div", "photo-slot");
    const coinPreview = el("img"); coinPreview.src = "coin 2.png"; coinPreview.style.cssText = "width:70px;height:70px;border-radius:50%;margin:0 auto 6px;display:block;";
    const pCap = el("div"); pCap.append(document.createTextNode("Low-Fee "), el("span", "op-red", "OP"), document.createTextNode(" Network On-Ramp & $1.00 Index Guide"));
    photo.append(coinPreview, pCap);

    const card1 = el("div", "step-card");
    card1.append(el("strong", "", "Web3 Wallet Reminder (Not a Regular App): "), document.createTextNode("Native "), el("span", "op-red", "OP"), document.createTextNode(" network tokens are hard to find on basic exchange apps. Open this page inside a self-custody Web3 Wallet (Coinbase Wallet / Base, MetaMask, or desktop extension) switched to Optimism (OP)."));

    const infoBtn = el("button", "btn-cheap", "\u24d8 Open Beginner Token Slot & Wallet Guide");
    infoBtn.onclick = openBeginnerGuideFromSleeve;

    const fine = el("div", "fine-print");
    const p1 = el("p"); p1.append(el("strong", "", "What You Receive & Time to Expect: "), document.createTextNode("Receive $1.00 Dollar Bar ERC-20 shares (0.995 shares/$1). Direct Vault Mint locks your price the exact second you buy with Chamber's standard 24-hour anti-flash-loan security hold."));
    const p2 = el("p"); p2.append(el("strong", "", "Vault vs. Platform: "), document.createTextNode("This Platform is your storefront; the Chamber Vault is the non-custodial smart contract on Optimism holding the assets."));
    const p3 = el("p"); p3.append(el("strong", "", "Live Index vs. Live Crypto: "), document.createTextNode("Live Crypto is a single coin; a Live Index ($1.00 Bar) automatically feeds and rebalances your basket behind the scenes."));
    fine.append(p1, p2, p3);
    s1.append(handle1, head1, photo, card1, infoBtn, fine);
  }

  // SLEEVE 2 — Mint Your Own Index Token, Own Vault, All-Crypto Sweeper & INA Coin Stamp
  const s2 = document.getElementById("sleeve2");
  if (s2) {
    s2.innerHTML = "";
    const handle2 = el("div", "sleeve-handle"); handle2.onclick = closeSleeves;
    const head2 = el("div", "sleeve-head"), h3_2 = el("h3"), push2 = el("button", "btn-push", "Push Away \u2193");
    h3_2.append(document.createTextNode("2. Mint Your Own Index & Own Vault"));
    push2.onclick = closeSleeves; head2.append(h3_2, push2);

    // 24/7 Owner Guarantee Card
    const ownerCard = el("div", "step-card");
    ownerCard.append(
      el("strong", "", "You Own & Control the Vault 24/7: "),
      document.createTextNode("Select slices from our Dollar Bars, deploy your own non-custodial Chamber contract, and get your own permanent on-chain ERC-20 ticker. Never a locked or dead vault—manage swaps anytime on chamberfi.com or connect an automated Manager bot key.")
    );

    // Step 1: Network & Slices
    const step1 = el("div", "step-card");
    step1.append(el("strong", "", "Step 1: Pick Network & Up to 4 Vault Slices"));
    const netRow = el("div"); netRow.style.cssText = "display:flex;gap:5px;margin:6px 0 8px;";
    Object.keys(NETWORK_DEX_MAP).forEach(net => {
      const nb = el("button", "", net);
      nb.style.cssText = "flex:1;padding:5px 4px;font-size:0.65rem;border:1px solid " + (selectedNetwork === net ? "#FF0421;background:#FF0421;color:#fff;" : "#2d3545;background:#1e2430;color:#cbd2df;");
      nb.onclick = () => { selectedNetwork = net; renderSleeves(); };
      netRow.appendChild(nb);
    });
    step1.appendChild(netRow);

    const pct = Math.floor(100 / pickedSlices.length);
    const sliceSub = el("div", "", "Selected Slices (" + pickedSlices.length + "/4 \u2014 " + pct + "% target each):");
    sliceSub.style.cssText = "font-size:0.68rem;color:#9aa3b2;margin-bottom:4px;";
    step1.appendChild(sliceSub);

    const grid = el("div"); grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:5px;";
    SLICE_OPTIONS.forEach(sym => {
      const active = pickedSlices.includes(sym);
      const b = el("button", "", (active ? "\u2713 " : "+ ") + sym);
      b.style.cssText = "padding:6px;font-size:0.67rem;text-align:left;border:1px solid " + (active ? "#4ade80;background:#13251e;color:#86efac;" : "#2d3545;background:#1e2430;color:#cbd2df;");
      b.onclick = () => toggleSlice(sym);
      grid.appendChild(b);
    });
    step1.appendChild(grid);

    // Step 2: All-Crypto Sweeper & Cleanup Rules
    const step2 = el("div", "step-card");
    step2.append(el("strong", "", "Step 2: All-Crypto Sweeper & Cleanup Preset"));
    const sweepDesc = el("div", "", "Auto-skim excess profits whenever any slice pumps above preset limit and sweep cleanup into your anchor token:");
    sweepDesc.style.cssText = "font-size:0.68rem;color:#9aa3b2;margin:3px 0 6px;";
    step2.appendChild(sweepDesc);

    const trigRow = el("div"); trigRow.style.cssText = "display:flex;gap:5px;margin-bottom:6px;";
    ["+3% Tight", "+5% Balanced", "+10% Custom Swing"].forEach(tr => {
      const tb = el("button", "", tr);
      tb.style.cssText = "flex:1;padding:5px 3px;font-size:0.62rem;border:1px solid " + (sweeperTrigger === tr ? "#4ade80;background:#13251e;color:#86efac;" : "#2d3545;background:#1e2430;color:#cbd2df;");
      tb.onclick = () => { sweeperTrigger = tr; renderSleeves(); };
      trigRow.appendChild(tb);
    });
    step2.appendChild(trigRow);

    const cleanRow = el("div"); cleanRow.style.cssText = "display:flex;align-items:center;gap:5px;";
    const cLbl = el("span", "", "Cleanup Target:"); cLbl.style.cssText = "font-size:0.66rem;color:#cbd2df;white-space:nowrap;";
    cleanRow.appendChild(cLbl);
    ["WBTC", "OP", "USDC"].forEach(ct => {
      const cb = el("button", "", ct);
      cb.style.cssText = "flex:1;padding:4px;font-size:0.64rem;border:1px solid " + (cleanupTarget === ct ? "#ffb020;background:#2b2110;color:#ffd166;" : "#2d3545;background:#1e2430;color:#cbd2df;");
      cb.onclick = () => { cleanupTarget = ct; renderSleeves(); };
      cleanRow.appendChild(cb);
    });
    step2.appendChild(cleanRow);

    // Step 3: Paste / Upload Google Logo + Transparent INA Stamp
    const step3 = el("div", "step-card");
    step3.append(el("strong", "", "Step 3: Coin Logo + Transparent INA Mark"));
    const logoSub = el("div", "", "Download or copy any coin image from Google, then upload or paste below to stamp a subtle transparent INA watermark:");
    logoSub.style.cssText = "font-size:0.68rem;color:#9aa3b2;margin:3px 0 7px;";
    step3.appendChild(logoSub);

    const artRow = el("div"); artRow.style.cssText = "display:flex;gap:8px;align-items:center;";
    const previewBox = el("div");
    previewBox.style.cssText = "width:68px;height:68px;border-radius:50%;border:1px dashed #ffb020;background:#151922;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;";
    if (stampedCoinDataUrl) {
      const pImg = el("img");
      pImg.src = stampedCoinDataUrl;
      pImg.style.cssText = "width:100%;height:100%;object-fit:cover;";
      previewBox.appendChild(pImg);
    } else {
      const pTxt = el("span", "", "INA Coin");
      pTxt.style.cssText = "font-size:0.6rem;color:#8c96a6;text-align:center;";
      previewBox.appendChild(pTxt);
    }

    const artCtrls = el("div"); artCtrls.style.cssText = "flex:1;display:flex;flex-direction:column;gap:5px;";
    const fileInput = el("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.display = "none";
    fileInput.onchange = e => { if (e.target.files && e.target.files[0]) stampCoinImage(e.target.files[0]); };

    const pickBtn = el("button", "", "Choose Google Image / Photo");
    pickBtn.style.cssText = "background:#1e2430;color:#ffd166;border:1px solid #ffd166;padding:6px 8px;font-size:0.67rem;";
    pickBtn.onclick = () => fileInput.click();

    const pasteZone = el("input");
    pasteZone.placeholder = "Or tap here & Paste copied image";
    pasteZone.style.cssText = "background:#151922;border:1px solid #323b4e;color:#cbd2df;padding:5px 7px;border-radius:6px;font-size:0.65rem;";
    pasteZone.onpaste = e => {
      const items = (e.clipboardData || e.originalEvent.clipboardData)?.items || [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          e.preventDefault();
          stampCoinImage(items[i].getAsFile());
          break;
        }
      }
    };

    artCtrls.append(fileInput, pickBtn, pasteZone);
    if (stampedCoinDataUrl) {
      const dlBtn = el("button", "", "\u2b07 Download Stamped INA Coin (PNG)");
      dlBtn.style.cssText = "background:#13251e;color:#86efac;border:1px solid #4ade80;padding:6px 8px;font-size:0.67rem;";
      dlBtn.onclick = downloadStampedCoin;
      artCtrls.appendChild(dlBtn);
    }
    artRow.append(previewBox, artCtrls);
    step3.appendChild(artRow);

    // Step 4: Fee Tier, Custom Ticker & 1-Tap Launch Blueprint
    const fRow = el("div"); fRow.style.cssText = "display:flex;gap:5px;margin:7px 0;";
    ["0.5% Entry / 10% Perf", "1.0% Entry / 20% Perf", "0% Entry / 15% Perf"].forEach(tier => {
      const fb = el("button", "", tier);
      fb.style.cssText = "flex:1;padding:5px 3px;font-size:0.61rem;border:1px solid " + (feeTier === tier ? "#FF0421;background:#FF0421;color:#fff;" : "#2d3545;background:#1e2430;color:#cbd2df;");
      fb.onclick = () => { feeTier = tier; renderSleeves(); };
      fRow.appendChild(fb);
    });

    const row = el("div"); row.style.cssText = "display:flex;gap:6px;margin:7px 0;";
    const inp = el("input"); inp.id = "customTickerInput"; inp.placeholder = "Your Ticker (e.g. MY/OP)";
    inp.value = customTickerVal;
    inp.oninput = e => { customTickerVal = e.target.value; };
    inp.style.cssText = "flex:1;background:#0d0f14;border:1px solid #323b4e;color:#fff;padding:8px;border-radius:8px;font-size:0.75rem;";
    const lBtn = el("button", "btn-connect", "1-Tap Blueprint"); lBtn.style.padding = "8px 11px"; lBtn.onclick = buildLaunchTicket;
    row.append(inp, lBtn);

    const chamberLink = el("a", "btn-cheap", "Open Chamber Vault Creator (" + selectedNetwork + ") \u2197");
    chamberLink.href = "https://chamberfi.com/explore";
    chamberLink.target = "_blank";
    chamberLink.rel = "noopener";

    const lMsg = el("div", "status-msg"); lMsg.id = "launchMsg"; lMsg.style.wordBreak = "break-word";

    // Optional Multi-Network DEX Listing & Revenue Pull-Tab
    const dexWrap = el("div"); dexWrap.style.marginTop = "8px";
    const dexTab = el("button", "pull-tab" + (dexGuideOpen ? " open" : ""));
    dexTab.innerHTML = "<span>&#9432; Optional: List on " + selectedNetwork + " DEXs &amp; Earn Fees</span><span class='pull-arrow'>&#9656;</span>";
    dexTab.onclick = () => { dexGuideOpen = !dexGuideOpen; renderSleeves(); };

    const dexBody = el("div", "info-bubble" + (dexGuideOpen ? " open" : ""));
    dexBody.style.maxHeight = "none";
    const d1 = el("div", "bubble-sec");
    d1.append(
      el("h4", "", "How Listing Increases Your Revenue"),
      el("p", "", "Once your initial 24-hour vault mint hold unlocks, pairing your ERC-20 vault token on a DEX lets traders buy instantly with zero wait while you earn 0.30%\u20131.00% swap fees + arbitrage volume fees on every trade.")
    );
    const d2 = el("div", "bubble-sec");
    d2.append(el("h4", "", "4-Step Multi-Network DEX Launch (" + selectedNetwork + ")"));
    const ul = el("ul");
    [
      "Copy your new Chamber Vault ERC-20 contract address after minting.",
      "Wait 24 hours for your initial minted shares to unlock.",
      "Tap a " + selectedNetwork + " DEX below, paste your Vault Token address, and pair with USDC, ETH, or native gas token.",
      "Set a 0.30% or 1.00% fee tier at $1.00 starting price and supply liquidity."
    ].forEach(txt => ul.appendChild(el("li", "", txt)));
    d2.appendChild(ul);

    const dexLinks = el("div"); dexLinks.style.marginTop = "6px";
    (NETWORK_DEX_MAP[selectedNetwork] || []).forEach(dx => {
      const a = el("a", "dex-chip", dx.name + " \u2197");
      a.href = dx.url;
      a.target = "_blank";
      a.rel = "noopener";
      dexLinks.appendChild(a);
    });
    d2.appendChild(dexLinks);
    dexBody.append(d1, d2);
    dexWrap.append(dexTab, dexBody);

    s2.append(handle2, head2, ownerCard, step1, step2, step3, fRow, row, lMsg, chamberLink, dexWrap);
  }
}

async function fetchLivePrices() {
  try {
    const res = await fetch(u("api." + "coingecko." + "com", "/api/v3/simple/price?ids=optimism,bitcoin,ethereum&vs_currencies=usd"));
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
    [1, 5, 10, 25].forEach(val => { const pb = el("button", "preset-btn", "$" + val); pb.onclick = () => setQty(i, val); presets.append(pb); });
    const actions = el("div", "actions"), mBtn = el("button", "btn-mint", "Vault Mint $1"), rBtn = el("button", "btn-dex", "Restricted");
    mBtn.onclick = () => mintBar(i);
    rBtn.disabled = true;
    rBtn.style.cssText = "opacity:0.42;cursor:not-allowed;border-color:#4b5563;color:#9ca3af;";
    const aBtn = el("button", "btn-add", "+ Wallet");
    aBtn.onclick = () => addToken(i);
    actions.append(mBtn, rBtn, aBtn);
    const msg = el("div", "status-msg"); msg.id = "msg-" + i;
    card.append(top, ctrls, presets, actions, msg);
    list.appendChild(card);
  });
  const dir = document.getElementById("officialDir"); dir.innerHTML = "";
  VAULTS.forEach(v => {
    const row = el("div", "dir-item"), links = el("div");
    const cLink = el("a", "", "Chamber"), sLink = el("a", "", "Scan");
    cLink.href = u("chamberfi." + "com", "/vault/" + v.address); cLink.target = "_blank"; cLink.rel = "noopener";
    sLink.href = u("optimistic." + "etherscan." + "io", "/address/" + v.address); sLink.target = "_blank"; sLink.rel = "noopener";
    links.append(cLink, document.createTextNode(" \u2022 "), sLink);
    row.append(el("div", "", plainTicker(v) + " \u2022 " + v.address.slice(0, 6) + "..." + v.address.slice(-4)), links);
    dir.appendChild(row);
  });
}

function setQty(i, val) { quantities[i] = Math.max(1, Math.floor(val)); updateCard(i); }

function updateCard(i) {
  const q = quantities[i];
  document.getElementById("qty-" + i).textContent = q + " " + (q === 1 ? "Bar" : "Bars") + " (" + getPayAmountDisplay(q) + ")";
  document.getElementById("est-" + i).textContent = "Est. " + (q * 0.995).toFixed(3) + " " + plainTicker(VAULTS[i]) + " shares";
  const mBtns = document.querySelectorAll(".btn-mint");
  if (mBtns[i]) mBtns[i].textContent = "Vault Mint $" + q;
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
    if (!price) { msgEl.textContent = "Waiting for live price feed—or use USDC."; return; }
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
