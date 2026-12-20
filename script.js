const VAULTS = [
  { name: "IN / OP Power", chain: "OPTIMISM", type: "Power", address: "0x71cc418ae439fedb09f8821348cce20d0898946b", assets: "USDC Entry • OP, WETH, WBTC, tBTC + OP Singles", explorer: "https://optimistic.etherscan.io/address/" },
  { name: "IN/ARB/POWER", chain: "ARBITRUM", type: "Power", address: "0x7946ac1de2eb08efc5a68026c46acceb4b0d1003", assets: "USDC Entry • ARB, SOL, SPELL, CRV, WETH, WBTC, tBTC", explorer: "https://arbiscan.io/address/" },
  { name: "IN/ARB Single", chain: "ARBITRUM", type: "Single", address: "0xf817a19129e41172736ea51096170fc2a669b645", assets: "USDC Entry • ARB + Core Floor", explorer: "https://arbiscan.io/address/" },
  { name: "IN/DHT Single", chain: "ARBITRUM", type: "Single", address: "0xc3fcea487b37c053f65931a955b45e7a879c420b", assets: "USDC Entry • DHT + Core Floor", explorer: "https://arbiscan.io/address/" },
  { name: "IN/WETH Single", chain: "ARBITRUM", type: "Single", address: "0x2fb340cb22bf5279517a0682ce381ec1fd37a5ca", assets: "USDC Entry • WETH + Double-BTC Core", explorer: "https://arbiscan.io/address/" },
  { name: "IN/SPELL Single", chain: "ARBITRUM", type: "Single", address: "0x1946c95c16ca8c26372dd85f360c5970fc61dda4", assets: "USDC Entry • SPELL + Core Floor", explorer: "https://arbiscan.io/address/" },
  { name: "IN/sol Single", chain: "ARBITRUM", type: "Single", address: "0x677b3e38e691fa9bccbb5494bca3edb5d3583b0d", assets: "USDC Entry • SOL + Core Floor", explorer: "https://arbiscan.io/address/" },
  { name: "IN/btc Single", chain: "ARBITRUM", type: "Single", address: "0xf3f5bf3bbdc779b761128fc1b320886db5889b6d", assets: "USDC Entry • WBTC & tBTC Core", explorer: "https://arbiscan.io/address/" },
  { name: "iN/AV4 Station", chain: "ARBITRUM", type: "Single", address: "0x78ad8e1bb35779a4ab8f8dd4f379730ccd59274c", assets: "USDC Entry • Build Station V4", explorer: "https://arbiscan.io/address/" },
  { name: "IN/CV4 Station", chain: "ARBITRUM", type: "Single", address: "0x842eba6d4536eb06dcc216fd52708b329dc8ceb2", assets: "USDC Entry • Curve Build Station V4", explorer: "https://arbiscan.io/address/" },
  { name: "In/SPELlV4 Station", chain: "ARBITRUM", type: "Single", address: "0x4e4706ead17f6b8c58616af9936c00c7312088d8", assets: "USDC Entry • SPELL Station V4", explorer: "https://arbiscan.io/address/" },
  { name: "In/wethv4 Station", chain: "ARBITRUM", type: "Single", address: "0xb1ce84e7913074e980c25249db3ace8e362a43c3", assets: "USDC Entry • WETH Station V4", explorer: "https://arbiscan.io/address/" },
  { name: "IN/SOLV4 Station", chain: "ARBITRUM", type: "Single", address: "0x488a28cf5f5cccc8747979643e4839dfbe590cbf", assets: "USDC Entry • SOL Station V4", explorer: "https://arbiscan.io/address/" },
  { name: "WPOL Single", chain: "POLYGON", type: "Single", address: "0xdf1e8e5b649edb3f662fab971b137932ff319656", assets: "USDC Entry • WPOL + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "MANA Single", chain: "POLYGON", type: "Single", address: "0x278e600e134ea206859cc80f07584929d3775be6", assets: "USDC Entry • MANA + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "iN/GRT Single", chain: "POLYGON", type: "Single", address: "0x6637d625978b034c279e6f8537e0644b753536f6", assets: "USDC Entry • GRT + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/SAND Single", chain: "POLYGON", type: "Single", address: "0x8d08529c0b5950f3470d1ffd13f9e9cbe3f73f2e", assets: "USDC Entry • SAND + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/GHST Single", chain: "POLYGON", type: "Single", address: "0xc293fdd4413ae45cd961e5aeeb45dbaad222fd7d", assets: "USDC Entry • GHST + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/SOL Single", chain: "POLYGON", type: "Single", address: "0x95dd8145b705c8181fc716bcf470f42913b9c9c5", assets: "USDC Entry • SOL + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/SUSHI Single", chain: "POLYGON", type: "Single", address: "0x9886c3fa6f5a916abef295eb932fda35c6ab443d", assets: "USDC Entry • SUSHI + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "iN/LINK Single", chain: "POLYGON", type: "Single", address: "0xa02c4c048f05db0c1aa298b8f93badc4229a7010", assets: "USDC Entry • LINK + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/WETH Single", chain: "POLYGON", type: "Single", address: "0xc02bf69c0383288ce49e8507d8f64a71f5e816ee", assets: "USDC Entry • WETH + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/BTC Single", chain: "POLYGON", type: "Single", address: "0xb1a6c8923482a1a3394c9d4ab2ca3e1a4f83e0b5", assets: "USDC Entry • WBTC + Core Floor", explorer: "https://polygonscan.com/address/" },
  { name: "IN/AAVE Single", chain: "POLYGON", type: "Single", address: "0x9cb75aac835bdefcecd4a3673f272fc4bf2dea85", assets: "USDC Entry • AAVE + Core Floor", explorer: "https://polygonscan.com/address/" }
];

const grid = document.getElementById("vaultGrid");
const tabs = document.querySelectorAll("#networkTabs button");
const connectBtn = document.getElementById("connectBtn");
const walletStatus = document.getElementById("walletStatus");

function renderVaults(filter = "ALL") {
  if (!grid) return;
  const list = filter === "ALL" ? VAULTS : VAULTS.filter(v => v.chain === filter);
  grid.innerHTML = list.map(v => `
    <article class="vault-card">
      <div>
        <div class="vault-top">
          <div>
            <div class="vault-title">${v.name}</div>
            <div class="meta">${v.chain} • $1.00 USDC Mint</div>
          </div>
          <span class="badge ${v.type.toLowerCase()}">${v.type}</span>
        </div>
        <p class="meta" style="margin:8px 0;">${v.assets}</p>
        <div class="addr">${v.address}</div>
      </div>
      <div class="actions">
        <a class="btn-mint" href="https://chamberfi.com/vault/${v.address}" target="_blank" rel="noopener">Mint on Chamber</a>
        <a class="btn-scan" href="${v.explorer}${v.address}" target="_blank" rel="noopener">Explorer</a>
      </div>
    </article>
  `).join("");
}

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active-tab"));
    btn.classList.add("active-tab");
    renderVaults(btn.dataset.net);
  });
});

if (connectBtn) {
  connectBtn.addEventListener("click", async () => {
    if (!window.ethereum) {
      alert("Open this page inside your Web3 wallet browser (or use WalletConnect) to connect.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      if (accounts && accounts[0]) {
        const a = accounts[0];
        walletStatus.textContent = `${a.slice(0, 6)}...${a.slice(-4)}`;
        connectBtn.textContent = "Connected";
      }
    } catch (err) {
      console.error(err);
    }
  });
}

renderVaults("ALL");
