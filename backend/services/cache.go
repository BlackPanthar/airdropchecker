package services

import (
	"sync"
	"time"
)

// Cache is a simple in-memory cache with TTL
type Cache struct {
	data map[string]*CacheItem
	mu   sync.RWMutex
}

type CacheItem struct {
	Value      interface{}
	Expiration time.Time
}

func NewCache() *Cache {
	cache := &Cache{
		data: make(map[string]*CacheItem),
	}

	// Cleanup expired items every 10 minutes
	go cache.cleanup()

	return cache
}

func (c *Cache) Get(key string) interface{} {
	c.mu.RLock()
	defer c.mu.RUnlock()

	item, exists := c.data[key]
	if !exists {
		return nil
	}

	if time.Now().After(item.Expiration) {
		return nil
	}

	return item.Value
}

func (c *Cache) Set(key string, value interface{}, ttl time.Duration) {
	c.mu.Lock()
	defer c.mu.Unlock()

	c.data[key] = &CacheItem{
		Value:      value,
		Expiration: time.Now().Add(ttl),
	}
}

func (c *Cache) cleanup() {
	ticker := time.NewTicker(10 * time.Minute)
	defer ticker.Stop()

	for range ticker.C {
		c.mu.Lock()
		now := time.Now()
		for key, item := range c.data {
			if now.After(item.Expiration) {
				delete(c.data, key)
			}
		}
		c.mu.Unlock()
	}
}
