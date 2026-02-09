import { motion } from 'framer-motion'
import { Wallet, ChevronDown, ExternalLink, Copy, LogOut, Check } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store/useStore'
import { NEURA_TESTNET, TOKENS } from '../config/tokens'

export default function Header() {
  const { address, isConnected, isConnecting, connect, disconnect, balances } = useStore()
  const [showDropdown, setShowDropdown] = useState(false)
  const [copied, setCopied] = useState(false)

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Calculate total portfolio value
  const mockPrices: Record<string, number> = {
    'WANKR': 0.045,
    'ztUSD': 1.00,
    'SOL': 178.50,
    'POL': 0.52,
    'SUI': 4.25,
  }

  const totalValue = TOKENS.reduce((acc, token) => {
    const balance = parseFloat(balances[token.address] || '0')
    const price = mockPrices[token.symbol] || 0
    return acc + (balance * price)
  }, 0)

  return (
    <header className="relative z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="glass rounded-2xl border border-border/50 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">NeuraSwap</h1>
                <p className="text-xs text-gray-500">Neura Testnet</p>
              </div>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {['Swap', 'Pool', 'Stats', 'Docs'].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className={`text-sm font-medium transition-colors ${
                    index === 0 ? 'text-primary' : 'text-gray-400 hover:text-white'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* Wallet Connection */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {isConnected ? (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-light border border-border hover:border-primary/50 transition-all"
                  >
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <div className="text-left hidden sm:block">
                      <p className="font-mono text-sm">{formatAddress(address!)}</p>
                      <p className="text-xs text-gray-500">
                        ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <span className="font-mono text-sm sm:hidden">{formatAddress(address!)}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="absolute right-0 mt-2 w-80 glass rounded-xl border border-border overflow-hidden shadow-2xl"
                    >
                      {/* Portfolio Summary */}
                      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/10 to-secondary/10">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs text-gray-400">Total Balance</p>
                          <div className="flex items-center gap-1 text-xs text-success">
                            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                            Connected
                          </div>
                        </div>
                        <p className="text-2xl font-bold gradient-text">
                          ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{NEURA_TESTNET.name}</p>
                      </div>

                      {/* Token Balances */}
                      <div className="p-3 border-b border-border max-h-48 overflow-y-auto">
                        <p className="text-xs text-gray-500 mb-2 px-1">Token Balances</p>
                        <div className="space-y-1">
                          {TOKENS.map((token) => {
                            const balance = parseFloat(balances[token.address] || '0')
                            const price = mockPrices[token.symbol] || 0
                            const value = balance * price

                            return (
                              <div
                                key={token.address}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-light/50 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <div
                                    className="w-6 h-6 rounded-full flex items-center justify-center text-sm"
                                    style={{ backgroundColor: `${token.color}20` }}
                                  >
                                    {token.icon}
                                  </div>
                                  <span className="text-sm font-medium">{token.symbol}</span>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-mono">
                                    {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                  </p>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="p-2">
                        <button
                          onClick={copyAddress}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-light transition-colors text-left"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-success" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                          <span className="text-sm">{copied ? 'Copied!' : 'Copy Address'}</span>
                        </button>
                        
                        <a
                          href={`${NEURA_TESTNET.blockExplorer}/address/${address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-light transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">View on Explorer</span>
                        </a>
                        
                        <button
                          onClick={() => {
                            disconnect()
                            setShowDropdown(false)
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-error/10 transition-colors text-error"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Disconnect</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ) : (
                <button
                  onClick={connect}
                  disabled={isConnecting}
                  className="group relative px-6 py-2.5 rounded-xl font-medium overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent animate-gradient bg-[length:200%_200%]" />
                  <div className="absolute inset-[1px] bg-surface rounded-[10px] group-hover:bg-transparent transition-colors" />
                  <span className="relative flex items-center gap-2 text-sm">
                    <Wallet className="w-4 h-4" />
                    {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                  </span>
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  )
}
