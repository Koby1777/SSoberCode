import pandas as pd
import numpy as np
from strategy.hft_engine import HFTEngine, OrderBook, OrderBookLevel
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("Backtest")

def generate_mock_data(rows=100):
    """
    Generate mock trade data for backtesting.
    """
    data = {
        'time': pd.date_range(start='2024-01-01', periods=rows, freq='100ms'),
        'price': np.random.normal(1.1000, 0.0005, rows),
        'volume': np.random.randint(1, 100, rows),
        'direction': np.random.choice([1, -1], rows) # 1=Buy, -1=Sell
    }
    return pd.DataFrame(data)

def run_backtest():
    logger.info("Starting Backtest...")
    
    engine = HFTEngine()
    trades_df = generate_mock_data(1000)
    
    # 1. Test Volume Delta
    delta = engine.calculate_volume_delta(trades_df)
    logger.info(f"Total Volume Delta: {delta}")
    
    # 2. Test Capitulation
    is_capitulation = engine.detect_capitulation(trades_df, threshold=50000)
    logger.info(f"Capitulation Detected: {is_capitulation}")
    
    # 3. Test Order Book Imbalance (Mock Book)
    mock_book = OrderBook(
        bids=[OrderBookLevel(price=1.0999, volume=500), OrderBookLevel(price=1.0998, volume=300)],
        asks=[OrderBookLevel(price=1.1001, volume=200), OrderBookLevel(price=1.1002, volume=100)],
        timestamp=1234567890
    )
    
    obi = engine.analyze_order_book_imbalance(mock_book)
    logger.info(f"Order Book Imbalance: {obi:.4f}")
    
    logger.info("Backtest Complete.")

if __name__ == "__main__":
    run_backtest()
