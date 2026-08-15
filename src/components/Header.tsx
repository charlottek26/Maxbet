"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import { TrendingUp, Plus, Trophy, User, Menu, X, Wallet, LogOut, Copy, Check } from "lucide-react";
import { useWallet } from "@/lib/WalletContext";

const navItems = [
  { href: "/", label: "Home", icon: TrendingUp },
  { href: "/predictions", label: "Explore", icon: TrendingUp },
  { href: "/create", label: "Create", icon: Plus },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { address, connectWallet, disconnectWallet, loading } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleConnect() {
    setIsConnecting(true);
    await connectWallet();
    setIsConnecting(false);
  }

  async function copyAddress() {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function formatAddress(addr: string) {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050807]/90 backdrop-blur-md">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)] text-[var(--accent)] transition-colors group-hover:bg-[rgba(5,255,176,0.16)]">
              <span className="text-xl font-black">M</span>
            </div>
            <div className="leading-none">
              <span className="block text-xl font-black text-white">Maxbet</span>
              <span className="block text-[10px] uppercase text-[var(--muted)]">AI markets</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "relative flex items-center gap-2 border px-3 py-2 text-xs font-semibold uppercase transition-all duration-200",
                    isActive
                      ? "border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)] text-[var(--accent)]"
                      : "border-transparent text-gray-500 hover:border-white/10 hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Wallet */}
          <div className="flex items-center gap-4">
            {address ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={copyAddress}
                  className="flex items-center gap-2 border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-300 transition-all duration-200 hover:border-[var(--line-strong)] hover:text-white"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-teal-400" />
                  ) : (
                    <Copy className="w-4 h-4 transition-colors group-hover:text-[var(--accent)]" />
                  )}
                  <span className="hidden sm:inline font-mono">{formatAddress(address)}</span>
                </button>
                <button
                  onClick={disconnectWallet}
                  className="border border-transparent p-2.5 text-gray-400 transition-all duration-200 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                  title="Disconnect"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                disabled={isConnecting || loading}
                className="btn-primary flex items-center gap-2"
              >
                <Wallet className="w-4 h-4" />
                {isConnecting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Connecting...
                  </span>
                ) : (
                  "Connect Wallet"
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              className="border border-white/10 p-2.5 text-gray-400 transition-all hover:border-[var(--line-strong)] hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden space-y-2 border-t border-white/10 py-4 animate-slide-up">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 border px-4 py-3 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)] text-white"
                      : "border-white/10 text-gray-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
