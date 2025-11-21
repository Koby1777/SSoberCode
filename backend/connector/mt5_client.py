import MetaTrader5 as mt5
import pandas as pd
from datetime import datetime
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class MT5Client:
    def __init__(self):
        self.connected = False

    def connect(self):
        if not mt5.initialize():
            logger.error("initialize() failed, error code =", mt5.last_error())
            self.connected = False
            return False
        
        self.connected = True
        logger.info(f"Connected to MT5: {mt5.terminal_info()}")
        return True

    def shutdown(self):
        mt5.shutdown()
        self.connected = False

    def get_symbol_info(self, symbol: str):
        if not self.connected:
            if not self.connect():
                return None
        
        info = mt5.symbol_info(symbol)
        if info is None:
            logger.error(f"{symbol} not found, can not call order_check()")
            return None
        
        if not info.visible:
            logger.warning(f"{symbol} is not visible, trying to switch on")
            if not mt5.symbol_select(symbol, True):
                logger.error(f"symbol_select({symbol}) failed, exit")
                return None
                
        return info

    def get_order_book(self, symbol: str):
        """
        Fetch the current Depth of Market (Order Book) for a symbol.
        Returns a tuple (bids, asks) or None.
        """
        if not self.connected:
            if not self.connect():
                return None

        # MT5 doesn't always expose full L2 via Python API easily, 
        # but we can try symbol_info_tick for L1 or specific DOM functions if available/wrapped.
        # Standard mt5 library mainly gives tick data. 
        # For full DOM, we might need to rely on tick flags or specific broker data.
        # Here we simulate fetching best bid/ask as a baseline.
        
        tick = mt5.symbol_info_tick(symbol)
        if tick is None:
            return None
            
        # In a real HFT scenario, we'd need the full DOM list.
        # The official python mt5 lib has limited DOM support compared to C++.
        # We will use what's available: tick data with flags.
        return tick

    def execute_order(self, symbol: str, action_type, volume, price=None):
        # Placeholder for order execution logic
        pass

    def get_recent_trades(self, symbol: str, count: int = 1000) -> pd.DataFrame:
        """
        Fetch recent ticks (trades) for a symbol.
        Returns a DataFrame with 'time', 'bid', 'ask', 'last', 'volume', 'flags'.
        """
        if not self.connected:
            if not self.connect():
                return pd.DataFrame()
        
        # Fetch ticks with trade info
        ticks = mt5.copy_ticks_from(symbol, datetime.now(), count, mt5.COPY_TICKS_ALL)
        
        if ticks is None:
            logger.warning(f"Failed to get ticks for {symbol}")
            return pd.DataFrame()
            
        df = pd.DataFrame(ticks)
        
        # Convert time to datetime
        if not df.empty:
            df['time'] = pd.to_datetime(df['time'], unit='s')
            
            # Map flags to direction (simplified)
            # MT5 flags: 32 (Buy), 64 (Sell) - check documentation for exact flags
            # For now, we'll use a heuristic or assume flags are present
            # TICK_FLAG_BUY = 32, TICK_FLAG_SELL = 64
            
            def get_direction(flag):
                if flag & mt5.TICK_FLAG_BUY:
                    return 1
                elif flag & mt5.TICK_FLAG_SELL:
                    return -1
                return 0
                
            df['direction'] = df['flags'].apply(get_direction)
            
            # Rename 'last' to 'price' for consistency with HFT engine
            df.rename(columns={'last': 'price'}, inplace=True)
            
        return df
