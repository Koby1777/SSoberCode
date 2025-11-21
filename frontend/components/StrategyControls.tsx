"use client";

import React, { useState } from 'react';
import { Card } from "@/components/ui/card";

export const StrategyControls = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [risk, setRisk] = useState(1.0);
    const [lotSize, setLotSize] = useState(0.01);

    const toggleStrategy = () => {
        setIsRunning(!isRunning);
        // TODO: Send WebSocket message to backend to start/stop
    };

    return (
        <Card className="glass-card p-6 h-full">
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">Strategy Controls</h2>

            <div className="space-y-6">
                {/* Status Toggle */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-sm font-medium text-gray-300">Active Status</span>
                    <button
                        onClick={toggleStrategy}
                        className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${isRunning
                                ? "bg-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                                : "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30"
                            }`}
                    >
                        {isRunning ? "RUNNING" : "STOPPED"}
                    </button>
                </div>

                {/* Parameters */}
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-500 mb-2 block">RISK PER TRADE (%)</label>
                        <input
                            type="number"
                            value={risk}
                            onChange={(e) => setRisk(parseFloat(e.target.value))}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="text-xs text-gray-500 mb-2 block">LOT SIZE</label>
                        <input
                            type="number"
                            value={lotSize}
                            onChange={(e) => setLotSize(parseFloat(e.target.value))}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                    <button className="p-3 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-all text-sm font-medium">
                        UPDATE CONFIG
                    </button>
                    <button className="p-3 rounded-lg bg-yellow-600/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-600/30 transition-all text-sm font-medium">
                        RESET
                    </button>
                </div>
            </div>
        </Card>
    );
};
