# HFT Strategy & Dashboard

High-Frequency Trading (HFT) strategy engine with a Next.js dashboard.

## Prerequisites

- **Node.js** (LTS)
- **Python** (3.10+)
- **MetaTrader 5** (Terminal must be installed and logged in)

## Setup

### 1. Backend (Python)

Navigate to the `backend` directory:

```bash
cd backend
```

Create a virtual environment and install dependencies:

```bash
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

Configure environment variables:
Copy `.env.example` to `.env` and fill in your details.

Run the server:

```bash
uvicorn main:app --reload
```

### 2. Frontend (Next.js)

Navigate to the `frontend` directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure environment variables:
Copy `.env.local.example` to `.env.local` and add your Clerk/Supabase keys.

Run the development server:

```bash
npm run dev
```

## Architecture

- **Backend**: FastAPI, `MetaTrader5` python library.
- **Frontend**: Next.js, TailwindCSS, WebSocket.
- **Strategy**: Order Book analysis (Volume Delta, Imbalance).
