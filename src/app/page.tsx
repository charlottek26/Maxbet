"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle,
  Clock,
  Coins,
  Gauge,
  Globe,
  Lock,
  Plus,
  Shield,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const metrics = [
  { value: "0", label: "markets live", icon: Target },
  { value: "0", label: "total positions", icon: BarChart3 },
  { value: "0", label: "GEN volume", icon: Coins },
  { value: "0", label: "predictors", icon: Users },
];

const process = [
  {
    title: "Publish",
    text: "Create a binary market with a source URL and a deadline.",
    icon: Plus,
  },
  {
    title: "Price",
    text: "Users take yes or no positions with GEN before the close.",
    icon: Gauge,
  },
  {
    title: "Resolve",
    text: "GenLayer validators inspect real data and settle on-chain.",
    icon: Brain,
  },
  {
    title: "Settle",
    text: "Winners claim proportionally. Inconclusive markets refund.",
    icon: CheckCircle,
  },
];

const advantages = [
  {
    icon: Shield,
    title: "Oracleless resolution",
    text: "Outcomes are resolved by AI validators checking public sources.",
  },
  {
    icon: Lock,
    title: "Creator controls limited",
    text: "The contract blocks creators from betting on their own markets.",
  },
  {
    icon: Clock,
    title: "Deadline enforced",
    text: "Betting closes exactly at the deadline, and resolution opens after.",
  },
  {
    icon: Globe,
    title: "Any public source",
    text: "Use public webpages as resolution sources without a whitelist.",
  },
];

const categories = ["Crypto", "Sports", "Politics", "Entertainment", "Tech", "Science"];

export default function HomePage() {
  return (
    <div className="relative">
      <section className="grid min-h-[calc(100vh-8rem)] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 border border-[var(--line-strong)] bg-[rgba(5,255,176,0.06)] px-4 py-2 text-xs font-bold uppercase text-[var(--accent)]">
            <Zap className="h-4 w-4" />
            GenLayer AI consensus
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.96] text-white md:text-7xl lg:text-8xl">
            Markets that close with evidence.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)] md:text-xl">
            Maxbet is a clean prediction market interface for creating YES/NO markets,
            pricing outcomes with GEN, and resolving results through AI validators.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/predictions" className="btn-primary gap-2 px-7 py-4">
              Explore markets
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/create" className="btn-secondary gap-2 px-7 py-4">
              Create market
              <Plus className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="border border-white/10 bg-[#07100d]/90 p-5 lg:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase text-[var(--muted)]">Market desk</p>
              <h2 className="mt-1 text-2xl font-bold text-white">Maxbet Pulse</h2>
            </div>
            <TrendingUp className="h-8 w-8 text-[var(--accent)]" />
          </div>

          <div className="mt-5 space-y-3">
            {[
              ["BTC closes above target", "YES", "64%"],
              ["Finals MVP market", "NO", "51%"],
              ["AI model launch", "YES", "72%"],
            ].map(([name, side, price]) => (
              <div key={name} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border border-white/10 bg-white/[0.025] p-4">
                <span className="text-sm text-white">{name}</span>
                <span className="border border-[var(--line-strong)] px-2 py-1 text-xs text-[var(--accent)]">
                  {side}
                </span>
                <span className="text-lg font-black text-white">{price}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="border border-white/10 bg-black/20 p-4">
                  <Icon className="mb-5 h-5 w-5 text-[var(--accent)]" />
                  <div className="stat-value">{metric.value}</div>
                  <div className="stat-label">{metric.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-container border-t border-white/10">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase text-[var(--accent)]">Workflow</p>
            <h2 className="section-title">Four moves from question to payout.</h2>
            <p className="text-[var(--muted)]">
              The app keeps the flow direct: create the market, take a side, wait for
              the deadline, then settle through GenLayer.
            </p>
          </div>

          <div className="space-y-3">
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="grid gap-4 border border-white/10 bg-[#07100d]/80 p-5 md:grid-cols-[80px_56px_1fr] md:items-center">
                  <span className="text-sm text-[var(--muted)]">0{index + 1}</span>
                  <div className="feature-icon mb-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-container border-t border-white/10">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase text-[var(--accent)]">Why Maxbet</p>
            <h2 className="section-title">Built for sharp markets.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
            A cleaner interface for market creation, transparent resolution, and
            repeat betting without decorative noise getting in the way.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="feature-card">
                <Icon className="mb-8 h-6 w-6 text-[var(--accent)]" />
                <h3 className="mb-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-container border-t border-white/10 pb-24">
        <div className="grid gap-8 border border-white/10 bg-[#07100d]/90 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="mb-4 text-xs font-bold uppercase text-[var(--accent)]">Categories</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/predictions?category=${category.toLowerCase()}`}
                  className="border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition hover:border-[var(--line-strong)] hover:text-[var(--accent)]"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/create" className="btn-primary gap-2 px-8 py-4">
            Start predicting
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
