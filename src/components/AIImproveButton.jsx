import React from 'react'
import { Sparkles } from 'lucide-react'

const AIImproveButton = ({ onClick, isLoading, disabled, label = 'Improve with AI', loadingLabel = 'Improving...' }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled || isLoading}
    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/10 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
  >
    {isLoading ? (
      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-400/30 border-t-emerald-400" />
    ) : (
      <Sparkles size={13} />
    )}
    <span>{isLoading ? loadingLabel : label}</span>
  </button>
)

export default AIImproveButton
