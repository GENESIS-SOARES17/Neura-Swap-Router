import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownUp, Settings, Info, Loader2, Check, AlertCircle } from 'lucide-react'
import { useStore } from '../store/useStore'
import { TOKENS, Token } from '../config/tokens'
import TokenSelector from './TokenSelector'

type SwapStatus = 'idle' | 'approving' | 'swapping' | 'success' | 'error'

export default function SwapCard() {
  const { isConnected, connect, balances, addSwapToHistory } = useStore()
  const [tokenIn, setTokenIn] = useState<Token>(TOKENS[0])
  const [tokenOut, setTokenOut] = useState<Token>(TOKENS[1])
  const [amountIn, setAmountIn] = useState('')
  const [amountOut, setAmountOut] = useState('')
  const [slippage, setSlippage] = useState('0.5')
  const [showSettings, setShowSettings] = useState(false)
  const [showTokenSelector, setShowTokenSelector] = useState<'in' | 'out' | null>(null)
  const [swapStatus, setSwapStatus] = useState<SwapStatus>('idle')

  // Calculate output amount (1:1 rate for demo)
  useEffect(() => {
    if (amountIn && !isNaN(parseFloat(amountIn))) {
      const rate = 1 // 1:1 exchange rate
      setAmountOut((parseFloat(amountIn) * rate).toFixed(6))
    } else {
      setAmountOut('')
    }
  }, [amountIn, tokenIn, tokenOut])

  const handleSwapTokens = () => {
    const temp = tokenIn
    setTokenIn(tokenOut)
    setTokenOut(temp)
    setAmountIn(amountOut)
  }

  const handleSwap = async () => {
    if (!isConnected) {
      connect()
      return
    }

    setSwapStatus('approving')
    
    // Simulate approval
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSwapStatus('swapping')
    
    // Simulate swap
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setSwapStatus('success')
    
    // Add to history
    addSwapToHistory({
      tokenIn,
      tokenOut,
      amountIn,
      amountOut,
      txHash: '0x' + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
    })

    // Reset after delay
    setTimeout(() => {
      setSwapStatus('idle')
      setAmountIn('')
      setAmountOut('')
    }, 2000)
  }

  const getButtonContent = () => {
    if (!isConnected) {
      return 'Connect Wallet'
    }
    
    if (!amountIn || parseFloat(amountIn) === 0) {
      return 'Enter Amount'
    }

    const balance = balances[tokenIn.address] || '0'
    if (parseFloat(amountIn) > parseFloat(balance)) {
      return `Insufficient ${tokenIn.symbol} Balance`
    }

    switch (swapStatus) {
      case 'approving':
        return (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Approving {tokenIn.symbol}...
          </span>
        )
      case 'swapping':
        return (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Swapping...
          </span>
        )
      case 'success':
        return (
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            Swap Successful!
          </span>
        )
      case 'error':
        return (
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Swap Failed
          </span>
        )
      default:
        return 'Swap'
    }
  }

  const isButtonDisabled = () => {
    if (!isConnected) return false
    if (!amountIn || parseFloat(amountIn) === 0) return true
    if (swapStatus !== 'idle') return true
    const balance = balances[tokenIn.address] || '0'
    if (parseFloat(amountIn) > parseFloat(balance)) return true
    return false
  }

  return (
    <>
      <div className="glass rounded-3xl border border-border/50 p-6 gradient-border">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Swap</h2>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg hover:bg-surface-light transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <div className="p-4 rounded-xl bg-surface-light border border-border">
                <p className="text-sm text-gray-400 mb-2">Slippage Tolerance</p>
                <div className="flex gap-2">
                  {['0.1', '0.5', '1.0'].map((value) => (
                    <button
                      key={value}
                      onClick={() => setSlippage(value)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        slippage === value
                          ? 'bg-primary text-white'
                          : 'bg-surface hover:bg-border text-gray-400'
                      }`}
                    >
                      {value}%
                    </button>
                  ))}
                  <input
                    type="text"
                    value={slippage}
                    onChange={(e) => setSlippage(e.target.value)}
                    className="w-20 px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-center focus:outline-none focus:border-primary"
                    placeholder="Custom"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Token In */}
        <div className="p-4 rounded-2xl bg-surface-light border border-border mb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">You Pay</span>
            <span className="text-sm text-gray-400">
              Balance: {balances[tokenIn.address] || '0.00'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={amountIn}
              onChange={(e) => setAmountIn(e.target.value)}
              placeholder="0.00"
              className="flex-1 bg-transparent text-3xl font-semibold focus:outline-none"
            />
            <button
              onClick={() => setShowTokenSelector('in')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border hover:border-primary/50 transition-colors"
            >
              <span className="text-xl">{tokenIn.icon}</span>
              <span className="font-medium">{tokenIn.symbol}</span>
            </button>
          </div>
          {isConnected && (
            <button
              onClick={() => setAmountIn(balances[tokenIn.address] || '0')}
              className="mt-2 text-xs text-primary hover:text-primary/80 transition-colors"
            >
              MAX
            </button>
          )}
        </div>

        {/* Swap Button */}
        <div className="flex justify-center -my-3 relative z-10">
          <motion.button
            onClick={handleSwapTokens}
            className="p-3 rounded-xl bg-surface border border-border hover:border-primary/50 hover:bg-surface-light transition-all"
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowDownUp className="w-5 h-5 text-primary" />
          </motion.button>
        </div>

        {/* Token Out */}
        <div className="p-4 rounded-2xl bg-surface-light border border-border mt-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">You Receive</span>
            <span className="text-sm text-gray-400">
              Balance: {balances[tokenOut.address] || '0.00'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={amountOut}
              readOnly
              placeholder="0.00"
              className="flex-1 bg-transparent text-3xl font-semibold focus:outline-none text-gray-300"
            />
            <button
              onClick={() => setShowTokenSelector('out')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border hover:border-primary/50 transition-colors"
            >
              <span className="text-xl">{tokenOut.icon}</span>
              <span className="font-medium">{tokenOut.symbol}</span>
            </button>
          </div>
        </div>

        {/* Swap Details */}
        {amountIn && amountOut && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 rounded-xl bg-surface/50 border border-border/50"
          >
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400 flex items-center gap-1">
                Rate
                <Info className="w-3 h-3" />
              </span>
              <span>1 {tokenIn.symbol} = 1 {tokenOut.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400">Slippage Tolerance</span>
              <span>{slippage}%</span>
            </div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400">Minimum Received</span>
              <span>{(parseFloat(amountOut) * (1 - parseFloat(slippage) / 100)).toFixed(6)} {tokenOut.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Network Fee</span>
              <span className="text-success">~$0.01</span>
            </div>
          </motion.div>
        )}

        {/* Swap Button */}
        <motion.button
          onClick={handleSwap}
          disabled={isButtonDisabled()}
          className={`w-full mt-6 py-4 rounded-2xl font-semibold text-lg transition-all ${
            swapStatus === 'success'
              ? 'bg-success text-white'
              : swapStatus === 'error'
              ? 'bg-error text-white'
              : isButtonDisabled()
              ? 'bg-surface-light text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary to-secondary hover:opacity-90'
          }`}
          whileHover={!isButtonDisabled() ? { scale: 1.02 } : {}}
          whileTap={!isButtonDisabled() ? { scale: 0.98 } : {}}
        >
          {getButtonContent()}
        </motion.button>
      </div>

      {/* Token Selector Modal */}
      <AnimatePresence>
        {showTokenSelector && (
          <TokenSelector
            selectedToken={showTokenSelector === 'in' ? tokenIn : tokenOut}
            otherToken={showTokenSelector === 'in' ? tokenOut : tokenIn}
            onSelect={(token) => {
              if (showTokenSelector === 'in') {
                setTokenIn(token)
              } else {
                setTokenOut(token)
              }
              setShowTokenSelector(null)
            }}
            onClose={() => setShowTokenSelector(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
