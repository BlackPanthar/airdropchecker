interface Airdrop {
  airdrop_id: string
  name: string
  chain: string
  amount: string
  amount_usd: number
  claim_url: string
  logo: string
  expires_at: string
}

interface ResultsData {
  address: string
  total_usd: number
  total_airdrops: number
  airdrops: Airdrop[]
  cached_at: string
}

interface Props {
  data: ResultsData
}

export default function AirdropResults({ data }: Props) {
  if (data.total_airdrops === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20 text-center">
        <div className="text-6xl mb-4">😔</div>
        <h3 className="text-2xl font-bold text-white mb-2">
          No Unclaimed Airdrops Found
        </h3>
        <p className="text-purple-200">
          Your wallet is all caught up! Check back later for new airdrops.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 text-purple-900">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              ${data.total_usd.toLocaleString()} Found! 🎉
            </h2>
            <p className="text-lg">
              {data.total_airdrops} unclaimed airdrop{data.total_airdrops !== 1 ? 's' : ''} waiting for you
            </p>
          </div>
          <div className="text-6xl">💰</div>
        </div>
      </div>

      {/* Airdrop List */}
      <div className="space-y-4">
        {data.airdrops.map((airdrop) => (
          <div
            key={airdrop.airdrop_id}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-yellow-400 transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {airdrop.logo && (
                  <img
                    src={airdrop.logo}
                    alt={airdrop.name}
                    className="w-12 h-12 rounded-full"
                  />
                )}
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {airdrop.name}
                  </h3>
                  <p className="text-purple-300">
                    {airdrop.chain.toUpperCase()} • Expires {airdrop.expires_at}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400">
                  ${airdrop.amount_usd.toLocaleString()}
                </div>
                <a
                  href={airdrop.claim_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 px-6 py-2 bg-yellow-400 text-purple-900 font-semibold rounded-lg hover:bg-yellow-300 transition"
                >
                  Claim Now →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Share Section */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
        <p className="text-purple-200 mb-4">
          Found value? Share CosmosKit with friends! 🚀
        </p>
        <div className="flex gap-3 justify-center">
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            Share on Twitter
          </button>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
            Share on Discord
          </button>
        </div>
      </div>
    </div>
  )
}
