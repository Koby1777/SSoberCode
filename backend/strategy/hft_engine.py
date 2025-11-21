import pandas as pd
import numpy as np
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class OrderBookLevel:
    price: float
    volume: float

@dataclass
class OrderBook:
    bids: List[OrderBookLevel]
    asks: List[OrderBookLevel]
    timestamp: float

class HFTEngine:
    def __init__(self):
        self.order_books = []
        self.trades = []

    def calculate_volume_delta(self, trades_df: pd.DataFrame):
        """
        Calculate Volume Delta: Aggressive Buy Volume - Aggressive Sell Volume.
        Assumes trades_df has 'price', 'volume', and 'flag' (buy/sell).
        """
        if trades_df.empty:
            return 0.0
        
        # Simplified logic: 
        # If trade price >= ask, it's a buy (aggressor).
        # If trade price <= bid, it's a sell (aggressor).
        # In MT5, flags indicate direction.
        
        # For now, we'll assume a 'direction' column where 1 is buy, -1 is sell.
        if 'direction' not in trades_df.columns:
            return 0.0

        buy_vol = trades_df[trades_df['direction'] == 1]['volume'].sum()
        sell_vol = trades_df[trades_df['direction'] == -1]['volume'].sum()
        
        return buy_vol - sell_vol

    def detect_capitulation(self, trades_df: pd.DataFrame, threshold: float):
        """
        Detect volume spikes indicating capitulation.
        """
        if trades_df.empty:
            return False
            
        total_vol = trades_df['volume'].sum()
        if total_vol > threshold:
            return True
        return False

    def analyze_order_book_imbalance(self, book: OrderBook):
        """
        Calculate Order Book Imbalance (OBI).
        OBI = (Bid Vol - Ask Vol) / (Bid Vol + Ask Vol)
        """
        total_bid_vol = sum(level.volume for level in book.bids)
        total_ask_vol = sum(level.volume for level in book.asks)
        
        if total_bid_vol + total_ask_vol == 0:
            return 0.0
            
        return (total_bid_vol - total_ask_vol) / (total_bid_vol + total_ask_vol)

    def update_volume_profile(self, trades_df: pd.DataFrame):
        """
        Update the volume profile with new trades.
        """
        if not hasattr(self, 'volume_profile'):
            self.volume_profile = {}

        if trades_df.empty:
            return

        for _, row in trades_df.iterrows():
            price = row['price']
            volume = row['volume']
            
            # Round price to nearest tick (e.g., 0.00001 for EURUSD)
            # For simplicity, we use 5 decimal places
            price_key = round(price, 5)
            
            self.volume_profile[price_key] = self.volume_profile.get(price_key, 0.0) + volume

    def get_volume_profile_stats(self):
        """
        Return Point of Control (POC) and Value Area (VA).
        """
        if not hasattr(self, 'volume_profile') or not self.volume_profile:
            return {"poc": 0.0, "total_volume": 0.0}
            
        sorted_profile = sorted(self.volume_profile.items(), key=lambda x: x[1], reverse=True)
        poc_price = sorted_profile[0][0]
        total_volume = sum(self.volume_profile.values())
        
        return {
            "poc": poc_price,
            "total_volume": total_volume,
            "levels": len(self.volume_profile)
        }
