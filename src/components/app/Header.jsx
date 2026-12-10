import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 font-black text-zinc-950">
            A
          </div>
          <span className="text-lg font-bold tracking-tight">
            AI Resume<span className="text-emerald-500">.</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
          <Link to="/app/dashboard" className="transition hover:text-white">
            Dashboard
          </Link>
          <Link
            to="/app/builder/new"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            New Resume
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
