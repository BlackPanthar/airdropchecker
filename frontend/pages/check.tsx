import { useState } from 'react'
import Head from 'next/head'
import axios from 'axios'
import WalletConnect from '../components/WalletConnect'
import AirdropResults from '../components/AirdropResults'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function Check() {
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  const handleCheck = async (walletAddress?: string) => {
    const addressToCheck = walletAddress || address

    if (!addressToCheck) {
      setError('Please enter a wallet address or connect Keplr')
      return
    }

    setLoading(true)
    setError('')
    setResults(null)

    try {
      const response = await axios.post(`${API_URL}/api/check`, {
        address: addressToCheck
      })

      setResults(response.data)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to check airdrops')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Check Airdrops - CosmosKit</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
        {/* Navigation */}
        <nav className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <a href="/" className="text-2xl font-bold text-white">
              🧰 CosmosKit
            </a>
            <div className="text-purple-200">
              Airdrop Checker
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Check Your Airdrops
              </h1>
              <p className="text-xl text-purple-200">
                Connect wallet or enter address to find unclaimed airdrops
              </p>
            </div>

            {/* Input Section */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8">
              {/* Keplr Connect */}
              <div className="mb-6">
                <WalletConnect onConnect={handleCheck} />
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-white/20"></div>
                <span className="text-purple-200 text-sm">OR</span>
                <div className="flex-1 h-px bg-white/20"></div>
              </div>

              {/* Manual Input */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Enter Cosmos Address
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="cosmos1..."
                    className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:border-yellow-400"
                  />
                  <button
                    onClick={() => handleCheck()}
                    disabled={loading}
                    className="px-8 py-3 bg-yellow-400 text-purple-900 font-bold rounded-lg hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Checking...' : 'Check'}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
                  {error}
                </div>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mb-4"></div>
                <p className="text-purple-200">Checking all chains...</p>
              </div>
            )}

            {/* Results */}
            {results && <AirdropResults data={results} />}
          </div>
        </main>
      </div>
    </>
  )
}
