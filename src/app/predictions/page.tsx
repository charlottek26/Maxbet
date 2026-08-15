"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getClient, getContractAddress } from "@/lib/genlayer-client";
import Link from "next/link";
import {
  Search,
  Clock,
  Users,
  Coins,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Sparkles,
  Plus,
} from "lucide-react";

interface Prediction {
  id: string;
  question: string;
  category: string;
  resolution_url: string;
  deadline: string;
  creator: string;
  resolved: boolean;
  result: string;
  analysis: string;
  total_yes: string;
  total_no: string;
  total_bets: string;
}

function PredictionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get("category");

  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFilter || "all"
  );

  const categories = [
    "all",
    "crypto",
    "sports",
    "politics",
    "entertainment",
    "tech",
    "science",
    "other",
  ];

  useEffect(() => {
    loadPredictions();
  }, []);

  async function loadPredictions() {
    try {
      const contractAddress = getContractAddress();

      if (!contractAddress) {
        setLoading(false);
        return;
      }

      const client = getClient();
      const totalResult = await client.readContract({
        address: contractAddress as `0x${string}`,
        functionName: "get_total_predictions",
        args: [],
      });

      const total = typeof totalResult === "bigint"
        ? Number(totalResult)
        : parseInt(totalResult as string);

      console.log("Total predictions on-chain:", total);

      const loaded: Prediction[] = [];

      for (let i = 0; i < total; i++) {
        try {
          const result = await client.readContract({
            address: contractAddress as `0x${string}`,
            functionName: "get_prediction",
            args: [String(i)],
          });

          if (typeof result === "string") {
            loaded.push(JSON.parse(result));
          } else if (typeof result === "object" && result !== null) {
            loaded.push(result as unknown as Prediction);
          }
        } catch (e) {
          console.error(`Failed to load prediction ${i}:`, e);
        }
      }

      console.log("Loaded predictions:", loaded.length);
      setPredictions(loaded.reverse());
    } catch (error) {
      console.error("Failed to load predictions:", error);
    } finally {
      setLoading(false);
    }
  }

  function formatDeadline(timestamp: string) {
    const date = new Date(parseInt(timestamp) * 1000);
    return date.toLocaleDateString();
  }

  function formatGEN(wei: string) {
    return (parseInt(wei) / 10 ** 18).toFixed(2);
  }

  function isDeadlinePassed(timestamp: string) {
    return Date.now() / 1000 > parseInt(timestamp);
  }

  const filteredPredictions = predictions.filter((p) => {
    const matchesSearch =
      p.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
      </div>
    );
  }

  return (
    <div className="py-10">
      {/* Header */}
      <div className="mb-8 grid gap-6 border border-white/10 bg-[#07100d]/90 p-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 border border-[var(--line-strong)] bg-[rgba(5,255,176,0.06)] px-3 py-2">
            <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            <span className="text-xs font-bold uppercase text-[var(--accent)]">
              {categoryFilter
                ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)}`
                : "All"}
            </span>
          </div>
          <h1 className="text-4xl font-black text-white md:text-5xl">
            {categoryFilter
              ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)} Predictions`
              : "All Predictions"}
          </h1>
        </div>
        <Link href="/create" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Prediction
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search predictions..."
            className="input-field pl-12"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? "border-[var(--line-strong)] bg-[rgba(5,255,176,0.12)] text-[var(--accent)]"
                  : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-[var(--line-strong)] hover:text-white"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Predictions Grid */}
      {filteredPredictions.length === 0 ? (
        <div className="border border-white/10 bg-[#07100d]/90 p-12 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)]">
            <AlertCircle className="h-8 w-8 text-[var(--accent)]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">
            No Predictions Found
          </h2>
          <p className="text-gray-400 max-w-md mx-auto mb-6">
            {predictions.length === 0
              ? "Be the first to create a prediction!"
              : "Try adjusting your filters"}
          </p>
          {predictions.length === 0 && (
            <Link href="/create" className="btn-primary inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create First Prediction
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPredictions.map((pred) => {
            const totalYes = parseInt(pred.total_yes);
            const totalNo = parseInt(pred.total_no);
            const total = totalYes + totalNo;
            const yesPercent = total > 0 ? (totalYes / total) * 100 : 50;
            const deadlinePassed = isDeadlinePassed(pred.deadline);

            return (
              <Link
                key={pred.id}
                href={`/predictions/${pred.id}`}
                className="group border border-white/10 bg-[#07100d]/90 p-5 transition hover:border-[var(--line-strong)]"
              >
                <div className="space-y-4">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between">
                    <span className="border border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                      {pred.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {pred.resolved && pred.result === "inconclusive" ? (
                        <AlertCircle className="w-5 h-5 text-gray-400" />
                      ) : pred.resolved ? (
                        pred.result === "yes" ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400" />
                        )
                      ) : deadlinePassed ? (
                        <Clock className="w-5 h-5 text-[var(--accent-2)]" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-400" />
                      )}
                      <span className="text-xs text-gray-400 font-medium">
                        {pred.resolved && pred.result === "inconclusive"
                          ? "Inconclusive"
                          : pred.resolved
                            ? pred.result.toUpperCase()
                            : deadlinePassed
                              ? "Pending"
                              : "Active"}
                      </span>
                    </div>
                  </div>

                  {/* Question */}
                  <h3 className="line-clamp-2 text-lg font-bold leading-relaxed text-white transition-colors group-hover:text-[var(--accent)]">
                    {pred.question}
                  </h3>

                  {/* Odds Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>YES {yesPercent.toFixed(0)}%</span>
                      <span>NO {(100 - yesPercent).toFixed(0)}%</span>
                    </div>
                    <div className="flex h-2 overflow-hidden bg-white/5">
                      <div
                        className="h-full bg-[var(--accent)] transition-all duration-500"
                        style={{ width: `${yesPercent}%` }}
                      />
                      <div
                        className="h-full bg-[var(--danger)] transition-all duration-500"
                        style={{ width: `${100 - yesPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/5">
                    <span className="flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5" />
                      {formatGEN(pred.total_bets)} GEN
                    </span>
                    <span>{formatDeadline(pred.deadline)}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function PredictionsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
        </div>
      }
    >
      <PredictionsContent />
    </Suspense>
  );
}
