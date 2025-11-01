package services

import (
	"context"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"sync"
	"time"

	"cosmoskit/models"

	wasmtypes "github.com/CosmWasm/wasmd/x/wasm/types"
	"google.golang.org/grpc"
)

type AirdropChecker struct {
	airdrops   []models.Airdrop
	cache      *Cache
	rpcClients map[string]*grpc.ClientConn
	mu         sync.RWMutex
}

func NewAirdropChecker(cache *Cache) *AirdropChecker {
	return &AirdropChecker{
		airdrops:   []models.Airdrop{},
		cache:      cache,
		rpcClients: make(map[string]*grpc.ClientConn),
	}
}

// LoadAirdrops loads airdrop data from file or database
func (ac *AirdropChecker) LoadAirdrops() error {
	// Read from data/airdrops.json
	data, err := ioutil.ReadFile("data/airdrops.json")
	if err != nil {
		return err
	}

	var airdrops []models.Airdrop
	if err := json.Unmarshal(data, &airdrops); err != nil {
		return err
	}

	ac.mu.Lock()
	ac.airdrops = airdrops
	ac.mu.Unlock()

	return nil
}

// GetAirdrops returns all airdrops
func (ac *AirdropChecker) GetAirdrops() []models.Airdrop {
	ac.mu.RLock()
	defer ac.mu.RUnlock()

	return ac.airdrops
}

// CheckWallet checks all airdrops for a wallet address
func (ac *AirdropChecker) CheckWallet(address string) (*models.CheckResponse, error) {
	// Check cache first
	cacheKey := fmt.Sprintf("check:%s", address)
	if cached := ac.cache.Get(cacheKey); cached != nil {
		return cached.(*models.CheckResponse), nil
	}

	var unclaimed []models.UnclaimedAirdrop
	var wg sync.WaitGroup
	resultChan := make(chan models.UnclaimedAirdrop, len(ac.airdrops))

	// Check all active airdrops concurrently
	for _, airdrop := range ac.airdrops {
		if airdrop.Status != "active" {
			continue
		}

		wg.Add(1)
		go func(ad models.Airdrop) {
			defer wg.Done()

			// Query the airdrop contract
			amount, err := ac.queryAirdropContract(ad, address)
			if err != nil || amount == "" || amount == "0" {
				return
			}

			// Calculate USD value (simplified - in production, fetch real prices)
			usdValue := ac.calculateUSDValue(ad, amount)

			resultChan <- models.UnclaimedAirdrop{
				AirdropID: ad.ID,
				Name:      ad.Name,
				Chain:     ad.Chain,
				Amount:    amount,
				AmountUSD: usdValue,
				ClaimURL:  ac.generateClaimURL(ad),
				Logo:      ad.Logo,
				ExpiresAt: ad.ClaimEndDate.Format("2006-01-02"),
			}
		}(airdrop)
	}

	// Wait for all goroutines to complete
	wg.Wait()
	close(resultChan)

	// Collect results
	totalUSD := 0.0
	for result := range resultChan {
		unclaimed = append(unclaimed, result)
		totalUSD += result.AmountUSD
	}

	response := &models.CheckResponse{
		Address:       address,
		TotalUSD:      totalUSD,
		TotalAirdrops: len(unclaimed),
		Airdrops:      unclaimed,
		CachedAt:      time.Now(),
	}

	// Cache for 1 hour
	ac.cache.Set(cacheKey, response, time.Hour)

	return response, nil
}

// queryAirdropContract queries a CosmWasm contract for unclaimed amount
func (ac *AirdropChecker) queryAirdropContract(airdrop models.Airdrop, address string) (string, error) {
	// Get or create gRPC client
	client, err := ac.getGRPCClient(airdrop.RPC)
	if err != nil {
		return "", err
	}

	// Create Wasm query client
	wasmClient := wasmtypes.NewQueryClient(client)

	// Query the contract
	// Most airdrops use this query format:
	queryMsg := fmt.Sprintf(`{"get_airdrop":{"address":"%s"}}`, address)

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	resp, err := wasmClient.SmartContractState(ctx, &wasmtypes.QuerySmartContractStateRequest{
		Address:   airdrop.ContractAddr,
		QueryData: []byte(queryMsg),
	})
	if err != nil {
		return "", err
	}

	// Parse response (format varies by contract)
	var result map[string]interface{}
	if err := json.Unmarshal(resp.Data, &result); err != nil {
		return "", err
	}

	// Extract amount (this is simplified - actual format varies)
	if amount, ok := result["amount"].(string); ok {
		return amount, nil
	}

	return "", fmt.Errorf("amount not found in response")
}

// getGRPCClient gets or creates a gRPC client for an RPC endpoint
func (ac *AirdropChecker) getGRPCClient(rpc string) (*grpc.ClientConn, error) {
	ac.mu.RLock()
	if client, exists := ac.rpcClients[rpc]; exists {
		ac.mu.RUnlock()
		return client, nil
	}
	ac.mu.RUnlock()

	// Create new client
	conn, err := grpc.Dial(
		rpc,
		grpc.WithInsecure(),
		grpc.WithDefaultCallOptions(grpc.MaxCallRecvMsgSize(10*1024*1024)),
	)
	if err != nil {
		return nil, err
	}

	ac.mu.Lock()
	ac.rpcClients[rpc] = conn
	ac.mu.Unlock()

	return conn, nil
}

// calculateUSDValue calculates USD value of tokens (simplified)
func (ac *AirdropChecker) calculateUSDValue(airdrop models.Airdrop, amount string) float64 {
	// In production, fetch real prices from CoinGecko/DEX
	// For MVP, use hardcoded estimates

	priceEstimates := map[string]float64{
		"JUNO":   0.50,
		"OSMO":   0.80,
		"ATOM":   10.00,
		"STARS":  0.015,
		"HUAHUA": 0.00001,
	}

	// Convert amount string to float (simplified)
	// In production, handle different decimals properly
	amountFloat := 1000.0 // Placeholder

	price, exists := priceEstimates[airdrop.TokenDenom]
	if !exists {
		price = 0.10 // Default estimate
	}

	return amountFloat * price
}

// generateClaimURL generates the claim URL for an airdrop
func (ac *AirdropChecker) generateClaimURL(airdrop models.Airdrop) string {
	if airdrop.Website != "" {
		return airdrop.Website
	}

	// Default to block explorer
	return fmt.Sprintf("https://www.mintscan.io/%s/wasm/contract/%s",
		airdrop.Chain, airdrop.ContractAddr)
}
