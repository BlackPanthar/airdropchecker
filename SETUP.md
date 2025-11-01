# 🚀 CosmosKit Airdrops - Local Setup Complete!

## ✅ Environment Setup Status

Your development environment is **fully configured** and ready to use!

### What's Installed
- ✅ Backend Go dependencies
- ✅ Frontend npm packages
- ✅ Environment files configured
- ✅ Both servers tested and working

---

## 🏃 Quick Start Guide

### Run Backend Server

```bash
cd backend
go run main.go
```

The backend will start on **http://localhost:8080**

### Run Frontend Development Server

Open a **new terminal** window:

```bash
cd frontend
npm run dev
```

The frontend will start on **http://localhost:3000**

---

## 🧪 Test Your Setup

### 1. Check Backend Health

```bash
curl http://localhost:8080/health
# Expected: {"status":"ok"}
```

### 2. List Available Airdrops

```bash
curl http://localhost:8080/api/airdrops
# Returns 3 sample airdrops (Wynd, Bad Kids, ION)
```

### 3. Check a Wallet (Example)

```bash
curl -X POST http://localhost:8080/api/check \
  -H "Content-Type: application/json" \
  -d '{"address":"cosmos1abcdef..."}'
```

### 4. Open Frontend

Visit **http://localhost:3000** in your browser to see:
- Beautiful landing page
- "Check Airdrops" page with Keplr integration
- Airdrop results display

---

## 📁 Project Structure

```
cosmoskit-airdrops/
├── backend/                    # Go backend (Port 8080)
│   ├── main.go                # Server entry point
│   ├── handlers/              # HTTP request handlers
│   ├── models/                # Data structures
│   ├── services/              # Business logic
│   │   ├── checker.go         # Airdrop checking
│   │   └── cache.go           # Caching
│   └── data/
│       └── airdrops.json      # 3 sample airdrops
│
└── frontend/                   # Next.js frontend (Port 3000)
    ├── pages/
    │   ├── index.tsx          # Landing page
    │   └── check.tsx          # Checker page
    └── components/
        ├── WalletConnect.tsx  # Keplr integration
        └── AirdropResults.tsx # Results display
```

---

## 🎯 What Works Now

### Backend
- ✅ Health check endpoint
- ✅ List all airdrops
- ✅ Check wallet endpoint (structure ready)
- ✅ CORS enabled
- ✅ Logging middleware
- ✅ In-memory caching

### Frontend
- ✅ Landing page with features
- ✅ Check page with wallet input
- ✅ Keplr wallet connection
- ✅ Results display component
- ✅ Responsive design (Tailwind CSS)
- ✅ API integration

---

## ⚠️ Important Notes

### Current Limitations

The MVP has **placeholder logic** for:

1. **Contract Queries** - The `queryAirdropContract()` function needs real implementation
2. **Token Parsing** - Amount conversion is hardcoded (line 1000.0)
3. **USD Pricing** - Uses hardcoded price estimates

### To Make It Production-Ready

You'll need to implement:

```go
// backend/services/checker.go

// 1. Real contract queries
func (ac *AirdropChecker) queryAirdropContract(airdrop models.Airdrop, address string) (string, error) {
    // TODO: Implement actual gRPC query to CosmWasm contract
    // Different airdrops use different query formats:
    // - Some: {"get_airdrop":{"address":"..."}}
    // - Others: {"claim":{"address":"..."}}
    // - Check each airdrop's contract schema
}

// 2. Proper token parsing
func parseTokenAmount(amount string, decimals int) float64 {
    // TODO: Handle different decimal places
    // WYND: 6 decimals
    // OSMO: 6 decimals
    // STARS: 6 decimals
}

// 3. Real price fetching
func (ac *AirdropChecker) fetchTokenPrice(denom string) (float64, error) {
    // TODO: Integrate with CoinGecko API
    // https://api.coingecko.com/api/v3/simple/price?ids=wynd&vs_currencies=usd
}
```

---

## 🛠️ Development Tips

### Add New Airdrops

Edit `backend/data/airdrops.json`:

```json
{
  "id": "unique-id",
  "name": "Airdrop Name",
  "chain": "juno",
  "chain_id": "juno-1",
  "contract_addr": "juno1...",
  "rpc": "juno-grpc.polkachu.com:12690",
  "token_denom": "TOKEN",
  "snapshot_date": "2023-01-01T00:00:00Z",
  "claim_end_date": "2025-12-31T23:59:59Z",
  "status": "active",
  "description": "Description",
  "website": "https://...",
  "logo": "https://..."
}
```

Restart the backend to load new airdrops.

### Test with Real Addresses

1. Get a Cosmos address from Keplr
2. Use it in the check endpoint
3. Verify the response structure

### Frontend Development

Hot reload is enabled - just save files to see changes!

---

## 🐛 Troubleshooting

### Backend Won't Start

```bash
# Check if port 8080 is in use
lsof -i :8080

# Kill the process if needed
kill -9 <PID>

# Rebuild dependencies
cd backend
go mod tidy
go run main.go
```

### Frontend Build Errors

```bash
# Clear Next.js cache
cd frontend
rm -rf .next
npm install
npm run dev
```

### CORS Issues

The backend allows all origins (`AllowOrigins: "*"`). For production, update to your domain:

```go
// backend/main.go
app.Use(cors.New(cors.Config{
    AllowOrigins: "https://cosmoskit.io",
}))
```

---

## 🚀 Next Steps

### Week 1: Core Functionality
1. ✅ Set up project structure
2. ✅ Create landing page
3. ✅ Build checker page
4. 🔲 Implement real contract queries
5. 🔲 Add token price fetching
6. 🔲 Test with 5+ real airdrops

### Week 2: Polish & Launch
7. 🔲 Add more airdrops (target 20+)
8. 🔲 Improve error handling
9. 🔲 Add loading animations
10. 🔲 Deploy to Railway (backend)
11. 🔲 Deploy to Vercel (frontend)
12. 🔲 Launch on Twitter!

---

## 📚 Useful Resources

- **CosmWasm Docs**: https://docs.cosmwasm.com/
- **Cosmos SDK**: https://docs.cosmos.network/
- **Keplr API**: https://docs.keplr.app/
- **Next.js Docs**: https://nextjs.org/docs
- **Fiber Docs**: https://docs.gofiber.io/

---

## 🎉 You're All Set!

Both servers are configured and tested. Start coding and building your Cosmos airdrop checker!

**Questions?** Check the main README.md for deployment guides and API reference.

---

**Built with 💜 for the Cosmos ecosystem**
