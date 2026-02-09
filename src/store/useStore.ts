import { create } from 'zustand'
import { TOKENS, Token } from '../config/tokens'

interface SwapHistory {
  id: string
  tokenIn: Token
  tokenOut: Token
  amountIn: string
  amountOut: string
  timestamp: number
  txHash: string
}

interface WalletState {
  address: string | null
  chainId: number | null
  isConnecting: boolean
  isConnected: boolean
  balances: Record<string, string>
  swapHistory: SwapHistory[]
  
  // Actions
  connect: () => Promise<void>
  disconnect: () => void
  updateBalances: () => Promise<void>
  addSwapToHistory: (swap: Omit<SwapHistory, 'id' | 'timestamp'>) => void
}

export const useStore = create<WalletState>((set, get) => ({
  address: null,
  chainId: null,
  isConnecting: false,
  isConnected: false,
  balances: {},
  swapHistory: [],

  connect: async () => {
    set({ isConnecting: true })
    
    try {
      if (typeof window.ethereum === 'undefined') {
        // Simulate connection for demo
        await new Promise(resolve => setTimeout(resolve, 1500))
        const mockAddress = '0x' + Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')
        
        set({
          address: mockAddress,
          chainId: 1350216234,
          isConnected: true,
          isConnecting: false,
        })
        
        // Generate mock balances
        const mockBalances: Record<string, string> = {}
        TOKENS.forEach(token => {
          mockBalances[token.address] = (Math.random() * 10000).toFixed(4)
        })
        set({ balances: mockBalances })
        
        return
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })

      const chainId = await window.ethereum.request({
        method: 'eth_chainId',
      })

      set({
        address: accounts[0],
        chainId: parseInt(chainId, 16),
        isConnected: true,
        isConnecting: false,
      })

      await get().updateBalances()
    } catch (error) {
      console.error('Failed to connect:', error)
      set({ isConnecting: false })
    }
  },

  disconnect: () => {
    set({
      address: null,
      chainId: null,
      isConnected: false,
      balances: {},
    })
  },

  updateBalances: async () => {
    const { address, isConnected } = get()
    if (!isConnected || !address) return

    // For demo, generate mock balances
    const mockBalances: Record<string, string> = {}
    TOKENS.forEach(token => {
      mockBalances[token.address] = (Math.random() * 10000).toFixed(4)
    })
    set({ balances: mockBalances })
  },

  addSwapToHistory: (swap) => {
    const newSwap: SwapHistory = {
      ...swap,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    }
    set(state => ({
      swapHistory: [newSwap, ...state.swapHistory].slice(0, 10),
    }))
  },
}))

// Extend window type for ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
      on: (event: string, callback: (...args: unknown[]) => void) => void
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void
    }
  }
}
