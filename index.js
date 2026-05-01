import express from 'express';
import { JsonRpcProvider, Contract, formatUnits } from 'ethers';

const app = express();
const PORT = process.env.PORT || 3000;

// Public RPC — swap RPC_URL for an Alchemy/Infura URL in production.
const RPC_URL = process.env.RPC_URL || 'https://ethereum-rpc.publicnode.com';

// USDC on Ethereum mainnet
const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
];

const provider = new JsonRpcProvider(RPC_URL);
const usdc = new Contract(USDC_ADDRESS, ERC20_ABI, provider);

app.get('/', (_req, res) => {
  res.send('<p>Go to <a href="/everdimensionApiTest">/everdimensionApiTest</a></p>');
});

app.get('/everdimensionApiTest', async (_req, res) => {
  try {
    const [name, symbol, decimals, totalSupply] = await Promise.all([
      usdc.name(),
      usdc.symbol(),
      usdc.decimals(),
      usdc.totalSupply(),
    ]);

    const result = {
      contract: USDC_ADDRESS,
      network: 'ethereum-mainnet',
      name,
      symbol,
      decimals: Number(decimals),
      totalSupply: totalSupply.toString(),
      totalSupplyFormatted: formatUnits(totalSupply, decimals),
    };

    console.log('[everdimensionApiTest] fetched USDC data:', result);
    res.json(result);
  } catch (err) {
    console.error('[everdimensionApiTest] error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Try: curl http://localhost:${PORT}/everdimensionApiTest`);
});
