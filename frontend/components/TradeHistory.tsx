"use client";

import React from 'react';
import { Card } from "@/components/ui/card";

const MOCK_TRADES = [
    { id: 1, time: "10:23:45", symbol: "EURUSD", type: "BUY", price: 1.0923, profit: 12.50 },
    { id: 2, time: "10:15:12", symbol: "EURUSD", type: "SELL", price: 1.0945, profit: -5.20 },
    { id: 3, time: "09:58:33", symbol: "EURUSD", type: "BUY", price: 1.0910, profit: 8.40 },
    { id: 4, time: "09:45:00", symbol: "EURUSD", type: "SELL", price: 1.0930, profit: 15.00 },
];

export const TradeHistory = () => {
    return (
        <Card className="glass-card p-6 h-full">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest">Recent Trades</h2>
                <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                    +30.70 USD
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase border-b border-white/5">
                        <tr>
                            <th className="pb-3 pl-2">Time</th>
                            <th className="pb-3">Type</th>
                            <th className="pb-3">Price</th>
                            <th className="pb-3 text-right pr-2">P/L</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {MOCK_TRADES.map((trade) => (
                            <tr key={trade.id} className="hover:bg-white/5 transition-colors">
                                <td className="py-3 pl-2 font-mono text-gray-400">{trade.time}</td>
                                <td className="py-3">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${trade.type === "BUY" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                                        }`}>
                                        {trade.type}
                                    </span>
                                </td>
                                <td className="py-3 font-mono">{trade.price.toFixed(4)}</td>
                                <td className={`py-3 text-right pr-2 font-mono font-bold ${trade.profit >= 0 ? "text-green-400" : "text-red-400"
                                    }`}>
                                    {trade.profit > 0 ? "+" : ""}{trade.profit.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};
