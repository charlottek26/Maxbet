"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getClient, getContractAddress } from "@/lib/genlayer-client";
import { useWallet } from "@/lib/WalletContext";
import { toast } from "sonner";
import { ArrowRight, Calendar, Link as LinkIcon, Plus, Tag, Wallet } from "lucide-react";

const categories = [
  "crypto",
  "sports",
  "politics",
  "entertainment",
  "tech",
  "science",
  "other",
];

export default function CreatePage() {
  const router = useRouter();
  const { address, provider, connectWallet } = useWallet();
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("crypto");
  const [resolutionUrl, setResolutionUrl] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function formatAddress(addr: string) {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!question || !resolutionUrl || !deadline) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!address) {
      toast.info("Connecting wallet...");
      const connected = await connectWallet();
      if (!connected) return;
    }

    setIsSubmitting(true);
    try {
      const client = getClient(address as `0x${string}`, provider);
      const contractAddress = getContractAddress();

      if (!contractAddress) {
        toast.error("Contract address not configured");
        return;
      }

      const deadlineTimestamp = Math.floor(new Date(deadline).getTime() / 1000);

      const txHash = await client.writeContract({
        address: contractAddress as `0x${string}`,
        functionName: "create_prediction",
        args: [question, category, resolutionUrl, BigInt(deadlineTimestamp)],
        value: BigInt(0),
      });

      toast.success("Transaction sent! Waiting for confirmation...");

      await client.waitForTransactionReceipt({
        hash: txHash,
      });

      toast.success("Prediction created successfully!");
      router.push("/predictions");
    } catch (error: any) {
      console.error("Failed to create prediction:", error);
      toast.error(error.message || "Failed to create prediction");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 py-10 lg:grid-cols-[0.78fr_1.22fr]">
      <aside className="border border-white/10 bg-[#07100d]/90 p-6 lg:sticky lg:top-24 lg:h-fit">
        <p className="mb-4 text-xs font-bold uppercase text-[var(--accent)]">Create market</p>
        <h1 className="text-4xl font-black leading-tight text-white md:text-5xl">
          Compose a question that can settle cleanly.
        </h1>
        <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
          Use a clear YES/NO outcome, a public resolution source, and a deadline
          within the next 365 days.
        </p>

        <div className="mt-8 border border-white/10 bg-black/20 p-4">
          <div className="flex items-center gap-3">
            <Wallet className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <p className="text-sm font-bold text-white">
                {address ? "Wallet connected" : "Wallet not connected"}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {address ? formatAddress(address) : "Submit will request connection"}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <form onSubmit={handleSubmit} className="space-y-4 border border-white/10 bg-[#07100d]/90 p-5 md:p-7">
        <label className="block border border-white/10 bg-black/20 p-4">
          <span className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <Plus className="h-4 w-4 text-[var(--accent)]" />
            Question
          </span>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Will Bitcoin reach $100k by end of 2026?"
            className="input-field text-base"
            required
            maxLength={200}
          />
          <span className="mt-3 block text-xs text-[var(--muted)]">
            Maximum 200 characters. Keep it answerable with yes or no.
          </span>
        </label>

        <div className="border border-white/10 bg-black/20 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <Tag className="h-4 w-4 text-[var(--accent)]" />
            Category
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`border px-4 py-3 text-sm font-semibold transition ${
                  category === cat
                    ? "border-[var(--line-strong)] bg-[rgba(5,255,176,0.12)] text-[var(--accent)]"
                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-[var(--line-strong)] hover:text-white"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <label className="block border border-white/10 bg-black/20 p-4">
          <span className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <LinkIcon className="h-4 w-4 text-[var(--accent)]" />
            Resolution URL
          </span>
          <input
            type="url"
            value={resolutionUrl}
            onChange={(e) => setResolutionUrl(e.target.value)}
            placeholder="https://coingecko.com/en/coins/bitcoin"
            className="input-field text-base"
            required
          />
        </label>

        <label className="block border border-white/10 bg-black/20 p-4">
          <span className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <Calendar className="h-4 w-4 text-[var(--accent)]" />
            Deadline
          </span>
          <input
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="input-field text-base"
            required
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full gap-3 py-5 text-base"
        >
          {isSubmitting ? (
            <>
              <div className="h-5 w-5 animate-spin border-2 border-black/30 border-t-black" />
              Creating prediction...
            </>
          ) : (
            <>
              {!address ? "Connect wallet and create" : "Create prediction"}
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
