import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Search } from 'lucide-react'
import { TOKENS, Token } from '../config/tokens'
import { useStore } from '../store/useStore'

interface TokenSelectorProps {
  selectedToken: Token
  otherToken: Token
  onSelect: (token: Token) => void
  onClose: () => void
}

export default function TokenSelector({ selectedToken, otherToken, onSelect, onClose }: TokenSelectorProps) {
  const [search, setSearch] = useState('')
  const { balances } = useStore()

  const filteredTokens = TOKENS.filter(
    (token) =>
      token.symbol.toLowerCase().includes(search.toLowerCase()) ||
      token.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md glass rounded-3xl border border-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-xl font-semibold">Select Token</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-light transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or address"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-light border border-border focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Token List */}
        <div className="max-h-80 overflow-y-auto p-4 pt-0">
          {filteredTokens.map((token) => {
            const isSelected = token.address === selectedToken.address
            const isOther = token.address === otherToken.address
            const balance = balances[token.address] || '0.00'

            return (
              <motion.button
                key={token.address}
                onClick={() => !isOther && onSelect(token)}
                disabled={isOther}
                className={`w-full flex items-center justify-between p-4 rounded-xl mb-2 transition-all ${
                  isSelected
                    ? 'bg-primary/20 border border-primary/50'
                    : isOther
                    ? 'bg-surface/50 opacity-50 cursor-not-allowed'
                    : 'bg-surface-light hover:bg-surface border border-transparent hover:border-border'
                }`}
                whileHover={!isOther ? { scale: 1.02 } : {}}
                whileTap={!isOther ? { scale: 0.98 } : {}}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                    style={{ backgroundColor: `${token.color}20` }}
                  >
                    {token.icon}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">{token.symbol}</p>
                    <p className="text-sm text-gray-400">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono">{parseFloat(balance).toFixed(4)}</p>
                  {isSelected && (
                    <span className="text-xs text-primary">Selected</span>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}
