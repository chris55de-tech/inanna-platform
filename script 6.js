const VAULTS = [
  { name: "IN/OP Network", sub: "Optimism Dollar Bar", address: "0x2fd893307a81d7a4399798d728e574ecc24677c7", strategy: "Force-Build OP + Dual-BTC" },
  { name: "IN/OP Network BTC", sub: "Dual-BTC (WBTC + tBTC) Bar", address: "0xe842edebe8380ee292180ea19a825b6d77e6f74b", strategy: "Double-BTC Core" },
  { name: "IN/OP Network WETH", sub: "Ethereum Dollar Bar", address: "0xe21db57468c1322f9fcdeed986e40b131efd0c1f", strategy: "Core WETH + Dual-BTC" },
  { name: "IN/OP Network LINK", sub: "Chainlink Dollar Bar", address: "0xa8a1b449475f9930282114271af749c2e9f80f61", strategy: "Core LINK + Dual-BTC" },
  { name: "IN/OP Network UNI", sub: "Uniswap Dollar Bar", address: "0xda116f49b1004d8173bd714085255050be597a8e", strategy: "Core UNI + Dual-BTC" },
  { name: "IN/OP Network DHT", sub: "dHEDGE DAO Dollar Bar", address: "0x27a9e9b7697a02e20ff26dcae81abaadc746def7", strategy: "Ecosystem DHT + Dual-BTC" }
];

const EXTRA_STRATEGY_VAULTS = [
  { name: "Mother Vault 4", address: "0x1dba267f027563702752b5a72f4b249d553b6107", strategy: "Idle USDC Force-Build" },
  { name: "V5 Vault", address: "0x0018a0919df97c1c183be7d9fab693413998c207", strategy: "Balanced Force-Build" },
  { name: "KRKRA Vault", address: "0x3566948e6d2ebf1744a6e4312366a4c5e303d428", strategy: "Over-Supply -> OP/BTC" },
  { name: "A/IC Vault", address: "0x858e21213928a800601856bb14354042d8a89d86", strategy: "Over-Supply -> DHT/BTC" }
];

const quantities = VAULTS.map(() => 1);
let selectedPay = "USDC";
let selectedNet = "Optimism";
let selectedTrigger = "+5% Balanced";
let selectedSlices = ["IN/OP Network", "IN/OP Network BTC"];

function renderVaults() {
  const list = document.getElementById("vaultList");
  list.innerHTML = VAULTS.map((v, i) => `
    <div class="vault-card">
      <div class="vault-top">
        <div>
          <div class="vault-title">${v.name}</div>
          <div class="vault-sub">${v.sub} • ${v.address.slice(0, 6)}...${v.address.slice(-4)}</div>
        </div>
        <span class="unit-tag">$1.00 / Share</span>
      </div>
      <div class="vault-actions">
        <div class="qty-box">
          <button onclick="changeQty(${i}, -1)">-</button>
          <span id="qty-${i}">${quantities[i]}</span>
          <button onclick="changeQty(${i}, 1)">+</button>
        </div>
        <button class="btn-mint" onclick="mintVault(${i})">Vault Mint ($${quantities[i]})</button>
        <a class="btn-dex" href="https://chamberfi.com/vault/${v.address}" target="_blank" rel="noopener">Chamber ↗</a>
      </div>
    </div>
  `).join("");
}

function changeQty(idx, delta) {
  quantities[idx] = Math.max(1, quantities[idx] + delta);
  renderVaults();
}

function selectPay(sym, el) {
  selectedPay = sym;
  document.querySelectorAll(".pay-pill").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
}

function toggleGuide(forceOpen) {
  const bubble = document.getElementById("guideBubble");
  const arrow = document.getElementById("guideArrow");
  const open = typeof forceOpen === "boolean" ? forceOpen : !bubble.classList.contains("open");
  bubble.classList.toggle("open", open);
  arrow.textContent = open ? "▾" : "▸";
}

function openDrawer(id) {
  closeDrawers();
  document.getElementById(id).classList.add("open");
  if (id === "sleeve3") loadLiveComparables();
}

function closeDrawers() {
  document.querySelectorAll(".drawer").forEach(d => d.classList.remove("open"));
}

async function connectWallet() {
  if (!window.ethereum) {
    alert("Open this page inside your Web3 wallet browser (MetaMask or Coinbase Wallet) to connect.");
    return;
  }
  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0xa" }] });
    document.getElementById("connectBtn").textContent = accounts[0].slice(0, 6) + "..." + accounts[0].slice(-4);
  } catch (err) {
    alert("Connection note: " + err.message);
  }
}

function mintVault(idx) {
  const v = VAULTS[idx];
  window.open(`https://chamberfi.com/vault/${v.address}`, "_blank");
}

function renderSliceChips() {
  const box = document.getElementById("sliceChips");
  if (!box) return;
  box.innerHTML = VAULTS.map(v => {
    const active = selectedSlices.includes(v.name) ? "selected" : "";
    return `<div class="chip ${active}" onclick="toggleSlice('${v.name}')">${v.name}</div>`;
  }).join("");
}

function toggleSlice(name) {
  if (selectedSlices.includes(name)) {
    selectedSlices = selectedSlices.filter(s => s !== name);
  } else if (selectedSlices.length < 4) {
    selectedSlices.push(name);
  }
  renderSliceChips();
}

function selectNet(net, el) {
  selectedNet = net;
  document.querySelectorAll("#netChips .chip").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
}

function selectTrigger(trig, el) {
  selectedTrigger = trig;
  document.querySelectorAll("#triggerChips .chip").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
}

function drawDefaultCoin(img) {
  const canvas = document.getElementById("inaCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 120, 120);
  ctx.save();
  ctx.beginPath();
  ctx.arc(60, 60, 58, 0, Math.PI * 2);
  ctx.clip();
  if (img) {
    ctx.drawImage(img, 0, 0, 120, 120);
  } else {
    ctx.fillStyle = "#161b29";
    ctx.fillRect(0, 0, 120, 120);
  }
  ctx.fillStyle = "rgba(245, 185, 66, 0.42)";
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("INA", 104, 102);
  ctx.restore();
}

function handleLogoFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => drawDefaultCoin(img);
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function downloadStampedCoin() {
  const canvas = document.getElementById("inaCanvas");
  const link = document.createElement("a");
  link.download = "ina-stamped-coin.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function copyBlueprint() {
  const ticker = document.getElementById("customTicker").value || "MY/OP";
  const text = `INANNA Vault Blueprint | Network: ${selectedNet} | Ticker: ${ticker} | Slices: ${selectedSlices.join(", ")} | Trigger: ${selectedTrigger}`;
  navigator.clipboard?.writeText(text);
  window.open("https://chamberfi.com/explore", "_blank");
}

function copyQuickEngine() {
  const f1 = document.getElementById("feeder1").value || "Custom Feeder 1";
  const f2 = document.getElementById("feeder2").value || "Custom Feeder 2";
  const text = `INANNA 6-Slot Quick Engine (FORCE_BUILD_DOUBLE_BTC | neverSellCore=true): 20% WBTC + 20% tBTC + 25% OP + 15% DHT + 10% WETH + 10% Feeders (${f1}, ${f2})`;
  navigator.clipboard?.writeText(text);
  window.open("https://chamberfi.com/explore", "_blank");
}

async function loadLiveComparables() {
  const body = document.getElementById("compBody");
  if (!body) return;
  const all = [...VAULTS, ...EXTRA_STRATEGY_VAULTS];
  body.innerHTML = all.map(v => `
    <tr>
      <td><strong>${v.name}</strong></td>
      <td style="color:var(--muted)">${v.strategy}</td>
      <td id="price-${v.address}">$1.00</td>
      <td><a href="https://chamberfi.com/vault/${v.address}" target="_blank" style="color:var(--gold)">View ↗</a></td>
    </tr>
  `).join("");

  if (!window.ethers) return;
  const provider = new ethers.JsonRpcProvider("https://mainnet.optimism.io");
  const abi = ["function convertToAssets(uint256 shares) view returns (uint256)"];
  for (const v of all) {
    try {
      const contract = new ethers.Contract(v.address, abi, provider);
      const val = await contract.convertToAssets(ethers.parseUnits("1", 18));
      const formatted = Number(ethers.formatUnits(val, 6)).toFixed(4);
      const cell = document.getElementById(`price-${v.address}`);
      if (cell && Number(formatted) > 0) cell.textContent = `$${formatted}`;
    } catch (_) {}
  }
}

renderVaults();
renderSliceChips();
drawDefaultCoin();
