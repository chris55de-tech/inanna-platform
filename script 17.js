const INANNA_PLATFORM = {
  brand: "INANNA Platform",
  ownerManager: "0x6e219346Cc69584768467a29eA48c88c03B23c43",
  traderGasHook: "0xcd668E0f1CA37Ac4A07733b42f01A9433d42f052",
  fees: {
    entry: "0.5%",
    exit: "2%",
    performance: "8%",
    management: "2%"
  },
  splitEngine: {
    coreFloorLock: "60%",
    cargoReloadSharePiling: "20%",
    fuelStorageReserve: "20%",
    highBandSkim: "+12%",
    lowBandReload: "-8%"
  },
  networks: {
    optimism: {
      chainId: 10,
      label: "Optimism",
      explorer: "https://optimistic.etherscan.io/address/",
      vaults: [
        { name: "IN / OP Power", symbol: "INOPPWR", type: "Power Box", address: "0x71cc418ae439fedb09f8821348cce20d0898946b", assets: ["AAVE", "LINK", "OP", "DHT", "WETH", "WBTC", "tBTC"] }
      ]
    },
    arbitrum: {
      chainId: 42161,
      label: "Arbitrum One",
      explorer: "https://arbiscan.io/address/",
      vaults: [
        { name: "IN/ARB/POWER", symbol: "INARBPWR", type: "Power Box", address: "0x7946ac1de2eb08efc5a68026c46acceb4b0d1003", assets: ["ARB", "SOL", "SPELL", "CRV", "WETH", "WBNB", "LINK", "GMX", "WBTC", "tBTC"] },
        { name: "IN/ARB Single", symbol: "INARB", type: "$1.00 Single", address: "0xf817a19129e41172736ea51096170fc2a669b645", assets: ["ARB", "WBTC", "tBTC", "WETH"] },
        { name: "IN/DHT Single", symbol: "INDHT", type: "$1.00 Single", address: "0xc3fcea487b37c053f65931a955b45e7a879c420b", assets: ["DHT", "WBTC", "tBTC", "WETH"] },
        { name: "IN/WETH Single", symbol: "INWETH", type: "$1.00 Single", address: "0x2fb340cb22bf5279517a0682ce381ec1fd37a5ca", assets: ["WETH", "WBTC", "tBTC"] },
        { name: "IN/SPELL Single", symbol: "INSPELL", type: "$1.00 Single", address: "0x1946c95c16ca8c26372dd85f360c5970fc61dda4", assets: ["SPELL", "WBTC", "tBTC", "WETH"] },
        { name: "IN/SOL Single", symbol: "INSOL", type: "$1.00 Single", address: "0x677b3e38e691fa9bccbb5494bca3edb5d3583b0d", assets: ["SOL", "WBTC", "tBTC", "WETH"] },
        { name: "IN/BTC Single", symbol: "INBTC", type: "$1.00 Single", address: "0xf3f5bf3bbdc779b761128fc1b320886db5889b6d", assets: ["WBTC", "tBTC", "WETH"] }
      ]
    },
    polygon: {
      chainId: 137,
      label: "Polygon",
      explorer: "https://polygonscan.com/address/",
      vaults: [
        { name: "IN/GHST Single", symbol: "INGHST", type: "$1.00 Single", address: "0xc293fdd4413ae45cd961e5aeeb45dbaad222fd7d", assets: ["GHST", "WBTC", "WETH"] },
        { name: "IN/AAVE Single", symbol: "INAAVE", type: "$1.00 Single", address: "0x9cb75aac835bdefcecd4a3673f272fc4bf2dea85", assets: ["AAVE", "WBTC", "WETH"] },
        { name: "IN/SUSHI Single", symbol: "INSUSHI", type: "$1.00 Single", address: "0x9886c3fa6f5a916abef295eb932fda35c6ab443d", assets: ["SUSHI", "WBTC", "WETH"] },
        { name: "WPOL Single", symbol: "INWPOL", type: "$1.00 Single", address: "0xdf1e8e5b649edb3f662fab971b137932ff319656", assets: ["WPOL", "WBTC", "WETH"] },
        { name: "IN/WETH Single", symbol: "INWETHP", type: "$1.00 Single", address: "0xc02bf69c0383288ce49e8507d8f64a71f5e816ee", assets: ["WETH", "WBTC"] },
        { name: "IN/BTC Single", symbol: "INBTCP", type: "$1.00 Single", address: "0xb1a6c8923482a1a3394c9d4ab2ca3e1a4f83e0b5", assets: ["WBTC", "WETH"] },
        { name: "iN/LINK Single", symbol: "INLINKP", type: "$1.00 Single", address: "0xa02c4c048f05db0c1aa298b8f93badc4229a7010", assets: ["LINK", "WBTC", "WETH"] },
        { name: "IN/SOL Single", symbol: "INSOLP", type: "$1.00 Single", address: "0x95dd8145b705c8181fc716bcf470f42913b9c9c5", assets: ["SOL", "WBTC", "WETH"] },
        { name: "IN/SAND Single", symbol: "INSAND", type: "$1.00 Single", address: "0x8d08529c0b5950f3470d1ffd13f9e9cbe3f73f2e", assets: ["SAND", "WBTC", "WETH"] },
        { name: "iN/GRT Single", symbol: "INGRT", type: "$1.00 Single", address: "0x6637d625978b034c279e6f8537e0644b753536f6", assets: ["GRT", "WBTC", "WETH"] },
        { name: "IN/MANA Single", symbol: "INMANA", type: "$1.00 Single", address: "0x278e600e134ea206859cc80f07584929d3775be6", assets: ["MANA", "WBTC", "WETH"] }
      ]
    }
  }
};

function renderStorefront(selectedChain = "polygon") {
  const container = document.getElementById("vault-grid");
  const feeBadge = document.getElementById("fee-structure-badge");
  if (feeBadge) {
    feeBadge.textContent = `Fees: ${INANNA_PLATFORM.fees.entry} Entry • ${INANNA_PLATFORM.fees.exit} Exit • ${INANNA_PLATFORM.fees.performance} Perf • ${INANNA_PLATFORM.fees.management} Mgmt`;
  }
  if (!container) return;

  const net = INANNA_PLATFORM.networks[selectedChain] || INANNA_PLATFORM.networks.polygon;
  container.innerHTML = net.vaults.map((v) => `
    <div class="vault-card">
      <div class="vault-header">
        <span class="vault-badge">${net.label} • ${v.type}</span>
        <h3>${v.name} (${v.symbol})</h3>
      </div>
      <p class="vault-assets">Shelf: ${v.assets.join(" • ")}</p>
      <p class="vault-engine">Engine: 60% Share Floor • 20% Cargo Reload • 20% Fuel Tank</p>
      <div class="vault-actions">
        <a href="https://chamberfi.com/vault/${v.address}" target="_blank" rel="noopener" class="btn-mint">Mint $1.00 on Chamber</a>
        <a href="${net.explorer}${v.address}" target="_blank" rel="noopener" class="btn-scan">Verify Contract</a>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const selector = document.getElementById("network-selector");
  if (selector) {
    selector.addEventListener("change", (e) => renderStorefront(e.target.value));
    renderStorefront(selector.value || "polygon");
  } else {
    renderStorefront("polygon");
  }
});
