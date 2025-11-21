"use client";

import React from 'react';

export const OrderBookChart = ({ data }: { data: any }) => {
    if (!data) return <div className="h-64 flex items-center justify-center text-gray-500">No Data</div>;

    return (
        <div className="h-full w-full rounded-xl bg-black/20 border border-white/5 relative overflow-hidden flex items-center justify-center">
            {/* Mock Visualization of Order Book Imbalance */}
            <div className="w-full max-w-md px-8">
                <div className="flex justify-between text-xs text-gray-500 mb-2 font-mono">
                    <span>SELL PRESSURE</span>
                    <span>BUY PRESSURE</span>
                </div>

                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden relative backdrop-blur-sm">
                    {/* Center Marker */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/20 z-10" />

                    {/* Bar */}
                    <div
                        className={`h-full transition-all duration-500 ease-out ${data.obi >= 0 ? "bg-gradient-to-r from-blue-600 to-cyan-400" : "bg-gradient-to-r from-pink-600 to-red-500"}`}
                        style={{
                            width: `${Math.abs(data.obi) * 50}%`,
                            marginLeft: data.obi >= 0 ? '50%' : `${50 - (Math.abs(data.obi) * 50)}%`
                        }}
                    />
                </div>

                <div className="mt-4 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Imbalance Ratio</p>
                    <p className={`text-2xl font-mono font-bold ${data.obi >= 0 ? "text-cyan-400" : "text-red-400"} text-glow`}>
                        {data.obi.toFixed(4)}
                    </p>
                </div>
            </div>
        </div>
    );
};
