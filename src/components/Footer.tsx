import { motion } from 'framer-motion'
import { Github, Twitter, MessageCircle, FileText } from 'lucide-react'

export default function Footer() {
  const links = [
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: MessageCircle, label: 'Discord', href: '#' },
    { icon: FileText, label: 'Docs', href: '#' },
  ]

  return (
    <footer className="mt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="glass rounded-2xl border border-border/50 p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
              <div>
                <h3 className="font-bold gradient-text">NeuraSwap</h3>
                <p className="text-xs text-gray-500">Powered by Neura Network</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {links.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="p-3 rounded-xl bg-surface-light border border-border hover:border-primary/50 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <link.icon className="w-5 h-5 text-gray-400" />
                </motion.a>
              ))}
            </div>

            <p className="text-sm text-gray-500">
              © 2025 NeuraSwap. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
