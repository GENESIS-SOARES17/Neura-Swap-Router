export interface Token {
  symbol: string
  name: string
  address: string
  decimals: number
  icon: string
  color: string
}

export const TOKENS: Token[] = [
  {
    symbol: 'WANKR',
    name: 'Wrapped ANKR',
    address: '0x422F5Eae5fEE0227FB31F149E690a73C4aD02dB8',
    decimals: 18,
    icon: '⚡',
    color: '#3B82F6',
  },
  {
    symbol: 'ztUSD',
    name: 'Zeta USD',
    address: '0x9423c6C914857e6DaAACe3b585f4640231505128',
    decimals: 18,
    icon: '💵',
    color: '#10B981',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    address: '0xaFafC2942bA7f1C47a9E453ea1a55be3C5a55652',
    decimals: 18,
    icon: '☀️',
    color: '#9945FF',
  },
  {
    symbol: 'POL',
    name: 'Polygon',
    address: '0x5Ac7435DC9Ca69C85Bfc09187D2D9BdC5cDEf711',
    decimals: 18,
    icon: '🔷',
    color: '#8247E5',
  },
  {
    symbol: 'SUI',
    name: 'Sui',
    address: '0x6a283F60975099f2B361607Faf8CF7a683e3F4e6',
    decimals: 18,
    icon: '💧',
    color: '#4DA2FF',
  },
]

export const CONTRACT_ADDRESS = '0x...' // Deploy and add your contract address

export const NEURA_TESTNET = {
  chainId: 1350216234,
  chainIdHex: '0x507aff5a',
  name: 'Neura Testnet',
  rpcUrl: 'https://rpc.ankr.com/neura_testnet',
  blockExplorer: 'https://explorer.neura.network',
  nativeCurrency: {
    name: 'ANKR',
    symbol: 'ANKR',
    decimals: 18,
  },
}
