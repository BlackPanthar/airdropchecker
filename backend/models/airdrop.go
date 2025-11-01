package models

import "time"

// Airdrop represents an airdrop campaign
type Airdrop struct {
	ID           string    `json:"id"`
	Name         string    `json:"name"`
	Chain        string    `json:"chain"`
	ChainID      string    `json:"chain_id"`
	ContractAddr string    `json:"contract_addr"`
	RPC          string    `json:"rpc"`
	TokenDenom   string    `json:"token_denom"`
	SnapshotDate time.Time `json:"snapshot_date"`
	ClaimEndDate time.Time `json:"claim_end_date"`
	Status       string    `json:"status"` // "active", "ended", "upcoming"
	Description  string    `json:"description"`
	Website      string    `json:"website"`
	Logo         string    `json:"logo"`
}

// UnclaimedAirdrop represents an airdrop a user can claim
type UnclaimedAirdrop struct {
	AirdropID string  `json:"airdrop_id"`
	Name      string  `json:"name"`
	Chain     string  `json:"chain"`
	Amount    string  `json:"amount"`
	AmountUSD float64 `json:"amount_usd"`
	ClaimURL  string  `json:"claim_url"`
	Logo      string  `json:"logo"`
	ExpiresAt string  `json:"expires_at"`
}

// CheckRequest is the API request to check an address
type CheckRequest struct {
	Address string `json:"address"`
}

// CheckResponse is the API response with unclaimed airdrops
type CheckResponse struct {
	Address       string             `json:"address"`
	TotalUSD      float64            `json:"total_usd"`
	TotalAirdrops int                `json:"total_airdrops"`
	Airdrops      []UnclaimedAirdrop `json:"airdrops"`
	CachedAt      time.Time          `json:"cached_at"`
}
