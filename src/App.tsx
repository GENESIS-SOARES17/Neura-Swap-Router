import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import SwapCard from './components/SwapCard'
import TokenStats from './components/TokenStats'
import RecentSwaps from './components/RecentSwaps'
import WalletBalance from './components/WalletBalance'
import BackgroundEffects from './components/BackgroundEffects'
import Footer from './components/Footer'
import { useStore } from './store/useStore'

function App() {
  const { isConnected } = useStore()

  useEffect(() => {
    document.title = 'NeuraSwap - Decentralized Token Exchange'
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundEffects />
      
      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="gradient-text">NeuraSwap</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              Swap tokens instantly on Neura Testnet with zero slippage and lightning-fast transactions
            </p>
          </motion.div>

          {/* Wallet Balance Card - Shows when connected */}
          {isConnected && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-md mx-auto mb-8"
            >
              <WalletBalance />
            </motion.div>
          )}

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <TokenStats />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <SwapCard />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1"
            >
              <RecentSwaps />
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default App
