const fs = require('fs');
const axios = require('axios');
const { ethers } = require('ethers');

const config = JSON.parse(fs.readFileSync('./sweeper-config.json', 'utf8'));

const FALLBACK_RPCS = {
  optimism: process.env.OPTIMISM_RPC_URL || 'https://mainnet.optimism.io',
  arbitrum: process.env.ARBITRUM_RPC_URL || 'https://arb1.arbitrum.io/rpc',
  polygon: process.env.POLYGON_RPC_URL || 'https://polygon-bor-rpc.publicnode.com'
};

const CHAIN_IDS = {
  optimism: 10,
  arbitrum: 42161,
  polygon: 137
};

const USDC_ADDRESSES = {
  optimism: '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85',
  arbitrum: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
  polygon: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359'
};

const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function decimals() view returns (uint8)'
];

const PRIVATE_KEY = process.env.BOTTI5_PRIVATE_KEY || '';
const ONEINCH_API_KEY = process.env.ONEINCH_API_KEY || '';

function getProviderAndSigner(netKey) {
  const rpcUrl = FALLBACK_RPCS[netKey];
  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
  const signer = PRIVATE_KEY ? new ethers.Wallet(PRIVATE_KEY, provider) : null;
  return { provider, signer };
}

async function getOneInchQuoteAndSwap(chainId, fromToken, toToken, amountWei, fromAddress) {
  if (!ONEINCH_API_KEY) {
    return { ready: false, reason: 'Missing ONEINCH_API_KEY in Railway env' };
  }
  const url = `https://api.1inch.dev/swap/v6.0/${chainId}/swap`;
  const params = {
    src: fromToken,
    dst: toToken,
    amount: amountWei.toString(),
    from: fromAddress,
    slippage: 1,
    disableEstimate: true
  };
  const res = await axios.get(url, {
    params,
    headers: { Authorization: `Bearer ${ONEINCH_API_KEY}` }
  });
  return { ready: true, tx: res.data.tx, toAmount: res.data.toAmount };
}

async function scanNetwork(netKey, netData) {
  const { provider, signer } = getProviderAndSigner(netKey);
  const chainId = CHAIN_IDS[netKey];
  const traderAddr = config.traderWallet;

  try {
    const gasPriceWei = await provider.getGasPrice();
    const gasGwei = parseFloat(ethers.utils.formatUnits(gasPriceWei, 'gwei'));
    const nativeBalWei = await provider.getBalance(traderAddr);
    const nativeBal = parseFloat(ethers.utils.formatEther(nativeBalWei));

    console.log(`[FUEL:${netKey.toUpperCase()}] Gas=${gasGwei.toFixed(4)} gwei | Botti5 Bal=${nativeBal.toFixed(5)}`);

    const maxGasGwei = (config.ecoSweeping && config.ecoSweeping.maxGasGwei) || 0.5;
    if (gasGwei > maxGasGwei && netKey !== 'polygon') {
      console.log(`[ECO-BRAKE:${netKey.toUpperCase()}] Gas ${gasGwei.toFixed(3)} gwei above ceiling ${maxGasGwei}. Holding.`);
      return;
    }

    const usdcAddr = USDC_ADDRESSES[netKey];
    const usdcContract = new ethers.Contract(usdcAddr, ERC20_ABI, provider);

    for (const vault of netData.vaults) {
      if (vault.active === false) continue;
      try {
        const rawUsdc = await usdcContract.balanceOf(vault.address);
        const usdcAmount = parseFloat(ethers.utils.formatUnits(rawUsdc, 6));
        const minCargo = netKey === 'optimism' ? 1.0 : 0.5;

        if (usdcAmount >= minCargo) {
          console.log(`[CARGO:${netKey.toUpperCase()}] ${vault.name} (${vault.address}) has $${usdcAmount.toFixed(2)} USDC ready.`);
          if (signer && ONEINCH_API_KEY && vault.targetToken) {
            const coreShare = rawUsdc.mul(60).div(100);
            const swapPlan = await getOneInchQuoteAndSwap(chainId, usdcAddr, vault.targetToken, coreShare, traderAddr);
            if (swapPlan.ready) {
              console.log(`[1INCH-READY:${netKey.toUpperCase()}] Prepared 60% floor swap for ${vault.name}`);
            }
          }
        }
      } catch (vErr) {
        console.log(`[VAULT-WARN:${netKey.toUpperCase()}] ${vault.name}: ${vErr.message}`);
      }
    }
  } catch (err) {
    console.log(`[NET-ERR:${netKey.toUpperCase()}] ${err.message}`);
  }
}

async function runCycle() {
  console.log('--- INANNA Botti 5 Multi-Chain Sweep Cycle ---');
  for (const [netKey, netData] of Object.entries(config.networks || {})) {
    await scanNetwork(netKey, netData);
  }
}

runCycle();
setInterval(runCycle, (config.pollIntervalSeconds || 20) * 1000);
