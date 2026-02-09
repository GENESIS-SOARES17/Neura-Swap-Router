import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Activity, Droplets } from 'lucide-react'
import { TOKENS } from '../config/tokens'

export default function TokenStats() {
  const stats = TOKENS.map((token) => ({
    ...token,
    price: (Math.random() * 100 + 1).toFixed(2),
    change: (Math.random() * 20 - 10).toFixed(2),
    volume: (Math.random() * 1000000).toFixed(0),
    liquidity: (Math.random() * 5000000).toFixed(0),
  }))

  return (
    <div className="glass rounded-3xl border border-border/50 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Token Stats</h2>
        <Activity className="w-5 h-5 text-primary" />
      </div>

      <div className="space-y-4">
        {stats.map((token, index) => (
          <motion.div
            key={token.address}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-surface-light/50 border border-border/50 hover:border-primary/30 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{ backgroundColor: `${token.color}20` }}
                >
                  {token.icon}
                </div>
                <div>
                  <p className="font-semibold">{token.symbol}</p>
                  <p className="text-xs text-gray-500">{token.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-semibold">${token.price}</p>
                <div className={`flex items-center gap-1 text-xs ${
                  parseFloat(token.change) >= 0 ? 'text-success' : 'text-error'
                }`}>
                  {parseFloat(token.change) >= 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {token.change}%
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border/50">
              <div>
                <p className="text-xs text-gray-500 mb-1">24h Volume</p>
                <p className="text-sm font-mono">${parseInt(token.volume).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Droplets className="w-3 h-3" />
                  Liquidity
                </p>
                <p className="text-sm font-mono">${parseInt(token.liquidity).toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
