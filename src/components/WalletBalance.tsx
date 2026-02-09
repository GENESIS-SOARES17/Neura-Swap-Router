import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store/useStore'
import { TOKENS } from '../config/tokens'

export default function WalletBalance() {
  const { isConnected, balances, updateBalances } = useStore()
  const [isExpanded, setIsExpanded] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await updateBalances()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  // Calculate total portfolio value (mock USD values)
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

  if (!isConnected) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl border border-border/50 overflow-hidden"
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-light/30 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-gray-400">Portfolio Value</p>
            <p className="text-xl font-bold gradient-text">
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            onClick={(e) => {
              e.stopPropagation()
              handleRefresh()
            }}
            className="p-2 rounded-lg hover:bg-surface-light transition-colors"
            whileTap={{ scale: 0.9 }}
          >
            <RefreshCw className={`w-4 h-4 text-gray-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          </motion.button>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </div>

      {/* Token Balances */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-2">
              {TOKENS.map((token, index) => {
                const balance = parseFloat(balances[token.address] || '0')
                const price = mockPrices[token.symbol] || 0
                const value = balance * price

                return (
                  <motion.div
                    key={token.address}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-light/50 border border-border/30 hover:border-primary/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-lg"
                        style={{ backgroundColor: `${token.color}20` }}
                      >
                        {token.icon}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{token.symbol}</p>
                        <p className="text-xs text-gray-500">{token.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">
                        {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                      </p>
                      <p className="text-xs text-gray-500">
                        ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
