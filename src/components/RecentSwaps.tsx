import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Clock } from 'lucide-react'
import { useStore } from '../store/useStore'
import { NEURA_TESTNET } from '../config/tokens'

export default function RecentSwaps() {
  const { swapHistory, isConnected } = useStore()

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const formatTxHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-6)}`
  }

  return (
    <div className="glass rounded-3xl border border-border/50 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Recent Swaps</h2>
        <Clock className="w-5 h-5 text-primary" />
      </div>

      {!isConnected ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-gray-500" />
          </div>
          <p className="text-gray-400 mb-2">Connect your wallet</p>
          <p className="text-sm text-gray-500">to see your swap history</p>
        </div>
      ) : swapHistory.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center mb-4">
            <ArrowRight className="w-8 h-8 text-gray-500" />
          </div>
          <p className="text-gray-400 mb-2">No swaps yet</p>
          <p className="text-sm text-gray-500">Your swap history will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {swapHistory.map((swap, index) => (
            <motion.div
              key={swap.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-xl bg-surface-light/50 border border-border/50 hover:border-primary/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm -mr-2 z-10 border-2 border-surface-light"
                      style={{ backgroundColor: `${swap.tokenIn.color}30` }}
                    >
                      {swap.tokenIn.icon}
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 border-surface-light"
                      style={{ backgroundColor: `${swap.tokenOut.color}30` }}
                    >
                      {swap.tokenOut.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {swap.tokenIn.symbol} → {swap.tokenOut.symbol}
                    </p>
                    <p className="text-xs text-gray-500">{formatTime(swap.timestamp)}</p>
                  </div>
                </div>
                <a
                  href={`${NEURA_TESTNET.blockExplorer}/tx/${swap.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-surface transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </a>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-gray-500">Sent</p>
                  <p className="font-mono">{parseFloat(swap.amountIn).toFixed(4)} {swap.tokenIn.symbol}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-500" />
                <div className="text-right">
                  <p className="text-gray-500">Received</p>
                  <p className="font-mono text-success">{parseFloat(swap.amountOut).toFixed(4)} {swap.tokenOut.symbol}</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border/50">
                <p className="text-xs text-gray-500 font-mono">{formatTxHash(swap.txHash)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
