'use client';

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mt-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">Q</span>
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Quellenangaben
            </span>
          </div>
          
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            © {currentYear} Alle Rechte vorbehalten. Julian Wolf.
          </div>
          
          <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <a 
              href="https://github.com/getSono" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
                <a 
                href="mailto:support@s.notjulian.me"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Kontakt
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
