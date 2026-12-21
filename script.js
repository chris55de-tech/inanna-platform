const VAULTS = [
  { name: "IN / OP Power", network: "Optimism", type: "Power Box", shelf: "USDC (Deposit) • WETH / WBTC / tBTC / OP", address: "0x71cc418ae439fedb09f8821348cce20d0898946b" },
  { name: "IN/ARB/POWER", network: "Arbitrum One", type: "Power Box", shelf: "USDC (Deposit) • WETH / WBTC / tBTC / ARB", address: "0x7946ac1de2eb08efc5a68026c46acceb4b0d1003" },
  { name: "IN/ARB Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • ARB / WBTC / tBTC / WETH", address: "0xf817a19129e41172736ea51096170fc2a669b645" },
  { name: "IN/DHT Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • DHT / WBTC / tBTC / WETH", address: "0xc3fcea487b37c053f65931a955b45e7a879c420b" },
  { name: "IN/WETH Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • WETH / WBTC / tBTC", address: "0x2fb340cb22bf5279517a0682ce381ec1fd37a5ca" },
  { name: "IN/SPELL Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • SPELL / WBTC / tBTC / WETH", address: "0x1946c95c16ca8c26372dd85f360c5970fc61dda4" },
  { name: "IN/sol Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • SOL / WBTC / tBTC / WETH", address: "0x677b3e38e691fa9bccbb5494bca3edb5d3583b0d" },
  { name: "IN/btc Single", network: "Arbitrum One", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • WBTC / tBTC / WETH", address: "0xf3f5bf3bbdc779b761128fc1b320886db5889b6d" },
  { name: "iN/AV4 Build", network: "Arbitrum One", type: "Build Station", shelf: "USDC (Deposit) • ARB / Core Shelf", address: "0x78ad8e1bb35779a4ab8f8dd4f379730ccd59274c" },
  { name: "IN/CV4 Build", network: "Arbitrum One", type: "Build Station", shelf: "USDC (Deposit) • CRV / Core Shelf", address: "0x842eba6d4536eb06dcc216fd52708b329dc8ceb2" },
  { name: "In/SPELlV4 Build", network: "Arbitrum One", type: "Build Station", shelf: "USDC (Deposit) • SPELL / Core Shelf", address: "0x4e4706ead17f6b8c58616af9936c00c7312088d8" },
  { name: "In/wethv4 Build", network: "Arbitrum One", type: "Build Station", shelf: "USDC (Deposit) • WETH / Core Shelf", address: "0xb1ce84e7913074e980c25249db3ace8e362a43c3" },
  { name: "IN/SOLV4 Build", network: "Arbitrum One", type: "Build Station", shelf: "USDC (Deposit) • SOL / Core Shelf", address: "0x488a28cf5f5cccc8747979643e4839dfbe590cbf" },
  { name: "WPOL Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • WPOL / WBTC / WETH", address: "0xdf1e8e5b649edb3f662fab971b137932ff319656" },
  { name: "MANA Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • MANA / WBTC / WETH", address: "0x278e600e134ea206859cc80f07584929d3775be6" },
  { name: "iN/GRT Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • GRT / WBTC / WETH", address: "0x6637d625978b034c279e6f8537e0644b753536f6" },
  { name: "IN/SAND Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • SAND / WBTC / WETH", address: "0x8d08529c0b5950f3470d1ffd13f9e9cbe3f73f2e" },
  { name: "IN/GHST Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • GHST / WBTC / WETH", address: "0xc293fdd4413ae45cd961e5aeeb45dbaad222fd7d" },
  { name: "IN/SOL Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • SOL / WBTC / WETH", address: "0x95dd8145b705c8181fc716bcf470f42913b9c9c5" },
  { name: "IN/SUSHI Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • SUSHI / WBTC / WETH", address: "0x9886c3fa6f5a916abef295eb932fda35c6ab443d" },
  { name: "iN/LINK Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • LINK / WBTC / WETH", address: "0xa02c4c048f05db0c1aa298b8f93badc4229a7010" },
  { name: "IN/WETH Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • WETH / WBTC", address: "0xc02bf69c0383288ce49e8507d8f64a71f5e816ee" },
  { name: "IN/BTC Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • WBTC / WETH", address: "0xb1a6c8923482a1a3394c9d4ab2ca3e1a4f83e0b5" },
  { name: "IN/AAVE Single", network: "Polygon", type: "$1.00 Dollar Bar", shelf: "USDC (Deposit) • AAVE / WBTC / WETH", address: "0x9cb75aac835bdefcecd4a3673f272fc4bf2dea85" }
];

function shortAddr(addr) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

function netClass(net) {
  if (net === "Optimism") return "net-optimism";
  if (net === "Arbitrum One") return "net-arbitrum";
  return "net-polygon";
}

function renderVaults(filter = "all") {
  const grid = document.getElementById("vault-grid");
  if (!grid) return;
  const list = filter === "all" ? VAULTS : VAULTS.filter(v => v.network === filter);
  grid.innerHTML = list.map(v => `
    <div class="card">
      <div class="card-top">
        <span class="vault-title">${v.name}</span>
        <span class="net-badge ${netClass(v.network)}">${v.network}</span>
      </div>
      <div class="shelf-line">Shelf: ${v.shelf}</div>
      <div class="addr-row">
        <span>${shortAddr(v.address)}</span>
        <button class="copy-btn" data-addr="${v.address}">Copy</button>
      </div>
      <div class="meta-line">${v.type} &bull; Automated Share-Piling</div>
      <a class="mint-btn" href="https://chamberfi.com/vault/${v.address}" target="_blank" rel="noopener noreferrer">Mint / Open on Chamber &rarr;</a>
    </div>
  `).join("");

  grid.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(btn.dataset.addr);
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = "Copy"; }, 1200);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderVaults("all");
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderVaults(btn.dataset.filter);
    });
  });
});
