"use client";

import { useEffect, useState } from "react";
import { OrderBookChart } from "@/components/OrderBookChart";
import { StrategyControls } from "@/components/StrategyControls";
import { TradeHistory } from "@/components/TradeHistory";
import { Card } from "@/components/ui/card";

interface MarketData {
  symbol: string;
  bid: number;
  ask: number;
  time: number;
  volume_delta: number;
  obi: number;
}

export default function Dashboard() {
  const [data, setData] = useState<MarketData | null>(null);
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws";
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      setStatus("Connected");
    };

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        setData(parsed);
      } catch (e) {
        console.error("Failed to parse WS message", e);
      }
    };

    ws.onclose = () => {
      setStatus("Disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center p-12 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="z-10 w-full max-w-6xl flex justify-between items-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 text-glow">
          HFT<span className="font-light text-white/50">TERMINAL</span>
        </h1>
        "use client";

        import {useEffect, useState} from "react";
        import {OrderBookChart} from "@/components/OrderBookChart";
        import {Card} from "@/components/ui/card";
        import {StrategyControls} from "@/components/StrategyControls"; // Added import
        import {TradeHistory} from "@/components/TradeHistory"; // Added import

        interface MarketData {
          symbol: string;
        bid: number;
        ask: number;
        time: number;
        volume_delta: number;
        obi: number;
}

        export default function Dashboard() {
  const [data, setData] = useState<MarketData | null>(null);
        const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws");

    ws.onopen = () => {
          setStatus("Connected");
    };

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        setData(parsed);
      } catch (e) {
          console.error("Failed to parse WS message", e);
      }
    };

    ws.onclose = () => {
          setStatus("Disconnected");
    };

    return () => {
          ws.close();
    };
  }, []);

        return (
        <main className="flex min-h-screen flex-col items-center p-12 relative overflow-hidden">
          {/* Ambient Background Glow */}
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="z-10 w-full max-w-6xl flex justify-between items-center mb-12">
            <h1 className="text-4xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 text-glow">
              HFT<span className="font-light text-white/50">TERMINAL</span>
            </h1>
            <div className={`px-4 py-2 rounded-full glass flex items-center gap-2 transition-all duration-500 ${status === "Connected" ? "border-green-500/30 bg-green-500/10" : "border-red-500/30 bg-red-500/10"}`}>
              <div className={`w-2 h-2 rounded-full ${status === "Connected" ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
              <span className="text-xs font-medium tracking-wider uppercase">{status}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-7xl z-10">
            {/* Left Column: Market Data & Controls */}
            <div className="col-span-1 space-y-6">
              {/* Market Data Card */}
              <Card className="glass-card p-8 flex flex-col justify-between h-[350px]">
                <div>
                  <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">Market Data</h2>
                  {data ? (
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">SYMBOL</p>
                        <p className="text-3xl font-mono font-bold text-white">{data.symbol}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                          <p className="text-xs text-green-400/70 mb-1">BID</p>
                          <p className="text-xl font-mono text-green-400">{data.bid.toFixed(5)}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                          <p className="text-xs text-red-400/70 mb-1">ASK</p>
                          <p className="text-xl font-mono text-red-400">{data.ask.toFixed(5)}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">VOL DELTA</p>
                        <p className={`text-2xl font-mono ${data.volume_delta >= 0 ? "text-green-400" : "text-red-400"}`}>
                          {data.volume_delta > 0 ? "+" : ""}{data.volume_delta}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white/20"></div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Strategy Controls */}
              <StrategyControls />
            </div>

            {/* Right Column: Charts & History */}
            <div className="col-span-1 lg:col-span-2 space-y-6">
              {/* Order Flow Analysis Card */}
              <Card className="glass-card p-8 h-[400px]">
                <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">Order Flow Depth</h2>
                <OrderBookChart data={data} />
              </Card>

              {/* Trade History */}
              <TradeHistory />
            </div>
          </div>
        </main>
        );
}
