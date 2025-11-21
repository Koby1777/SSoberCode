from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
import json
import logging
from connector.mt5_client import MT5Client
from strategy.hft_engine import HFTEngine, OrderBook

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("HFT_Main")

app = FastAPI(title="HFT Trading Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global instances
mt5_client = MT5Client()
hft_engine = HFTEngine()
active_connections: list[WebSocket] = []

class TradingViewSignal(BaseModel):
    symbol: str
    action: str # "buy" or "sell"
    price: float
    passphrase: str # Simple security

@app.on_event("startup")
async def startup_event():
    if mt5_client.connect():
        logger.info("MT5 Connected Successfully")
    else:
        logger.error("Failed to connect to MT5")
    
    # Start background polling
    asyncio.create_task(market_data_loop())

@app.on_event("shutdown")
async def shutdown_event():
    mt5_client.shutdown()

@app.get("/")
async def root():
    return {"status": "online", "mt5_connected": mt5_client.connected}

@app.post("/webhook/tradingview")
async def tradingview_webhook(signal: TradingViewSignal):
    """
    Receive signals from TradingView alerts.
    """
    # Basic security check (should be env var in production)
    if signal.passphrase != "secret123":
        raise HTTPException(status_code=401, detail="Invalid passphrase")
        
    logger.info(f"Received TV Signal: {signal}")
    
    # Execute order via MT5
    # volume = 0.01 # Default lot size
    # mt5_client.execute_order(signal.symbol, signal.action, volume, signal.price)
    
    return {"status": "received", "signal": signal}

async def market_data_loop():
    """
    Background task to fetch data from MT5, process it, and broadcast to frontend.
    """
    symbol = "EURUSD" # Default symbol for testing
    while True:
        if mt5_client.connected:
            # Fetch latest tick/book
            tick = mt5_client.get_order_book(symbol)
            
            # Fetch recent trades for analysis
            trades_df = mt5_client.get_recent_trades(symbol, count=100)
            
            if tick:
                # Update Strategy Engine
                if not trades_df.empty:
                    hft_engine.update_volume_profile(trades_df)
                    vol_delta = hft_engine.calculate_volume_delta(trades_df)
                    # Check for capitulation
                    is_capitulation = hft_engine.detect_capitulation(trades_df, threshold=100.0)
                else:
                    vol_delta = 0.0
                    is_capitulation = False

                # Construct data payload
                data = {
                    "symbol": symbol,
                    "bid": tick.bid,
                    "ask": tick.ask,
                    "time": tick.time,
                    "volume_delta": vol_delta,
                    "obi": 0.0, # Still placeholder as we don't have full L2
                    "capitulation": is_capitulation
                }
                
                # Broadcast to all connected clients
                await broadcast(json.dumps(data))
        
        await asyncio.sleep(0.1) # 100ms polling

async def broadcast(message: str):
    for connection in active_connections:
        try:
            await connection.send_text(message)
        except Exception:
            pass

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    active_connections.append(websocket)
    try:
        while True:
            # Keep connection open
            await websocket.receive_text()
    except WebSocketDisconnect:
        active_connections.remove(websocket)
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        if websocket in active_connections:
            active_connections.remove(websocket)
