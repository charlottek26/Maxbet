"use client";

import { useState } from "react";
import { getClient, getContractAddress } from "@/lib/genlayer-client";
import { useWallet } from "@/lib/WalletContext";
import { toast } from "sonner";
import { User, X, Loader2, Sparkles } from "lucide-react";

interface RegisterPopupProps {
  address: string;
  onRegistered: () => void;
  onClose: () => void;
}

export function RegisterPopup({ address, onRegistered, onClose }: RegisterPopupProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerName, setRegisterName] = useState("");
  const { provider } = useWallet();

  async function register() {
    if (!registerName.trim()) {
      toast.error("Please enter a name");
      return;
    }

    setIsRegistering(true);
    try {
      // Request accounts first
      if (provider) {
        await provider.request({ method: "eth_requestAccounts" });
      }

      const client = getClient(address as `0x${string}`, provider);
      const contractAddress = getContractAddress();

      const txHash = await client.writeContract({
        address: contractAddress as `0x${string}`,
        functionName: "register",
        args: [registerName],
        value: BigInt(0),
      });

      toast.success("Registering...");

      await client.waitForTransactionReceipt({
        hash: txHash,
      });

      toast.success("Registered successfully!");
      onRegistered();
    } catch (error: any) {
      console.error("Failed to register:", error);
      if (error.message?.includes("not been authorized") || error.code === 4001) {
        toast.error("Transaction rejected. Please approve in your wallet.");
      } else {
        toast.error(error.message || "Failed to register");
      }
    } finally {
      setIsRegistering(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md border border-white/10 bg-[#07100d] p-7 animate-fade-in-up">
        
        <button
          onClick={onClose}
          className="absolute right-4 top-4 border border-white/10 p-2 text-gray-400 transition-all hover:border-[var(--line-strong)] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[var(--line-strong)] bg-[rgba(5,255,176,0.08)]">
            <User className="h-8 w-8 text-[var(--accent)]" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-3">
            Welcome to <span className="gradient-text">Maxbet</span>!
          </h2>
          
          <p className="text-gray-400 mb-6">
            Create a username to start predicting and earning rewards
          </p>

          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={registerName}
              onChange={(e) => setRegisterName(e.target.value)}
              placeholder="Enter your username"
              className="input-field flex-1"
              maxLength={32}
              onKeyDown={(e) => e.key === "Enter" && register()}
            />
          </div>
          <p className="text-xs text-gray-500 -mt-3 mb-6">
            Username must be 1-32 characters
          </p>

          <button
            onClick={register}
            disabled={isRegistering || !registerName.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {isRegistering ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Registering...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Register Now
              </>
            )}
          </button>

          <p className="mt-4 text-xs text-gray-500">
            Connected: {address.slice(0, 6)}...{address.slice(-4)}
          </p>
        </div>
      </div>
    </div>
  );
}
