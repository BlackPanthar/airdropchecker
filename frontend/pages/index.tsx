import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>CosmosKit Airdrops - Find Your Unclaimed Airdrops</title>
        <meta name="description" content="Check all Cosmos chains for unclaimed airdrops in seconds" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
        {/* Navigation */}
        <nav className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-white">
              🧰 CosmosKit
            </div>
            <Link
              href="/check"
              className="bg-white text-purple-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Check Airdrops
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Find Your Unclaimed<br />
              <span className="text-yellow-400">Cosmos Airdrops</span>
            </h1>

            <p className="text-xl md:text-2xl text-purple-200 mb-12">
              Check 50+ Cosmos chains for unclaimed airdrops in 5 seconds.<br />
              Users have found over $10M in free money.
            </p>

            <div className="flex gap-4 justify-center">
              <Link
                href="/check"
                className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-lg text-xl font-bold hover:bg-yellow-300 transition transform hover:scale-105"
              >
                Check My Wallet →
              </Link>

              <button className="bg-purple-700 text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-purple-600 transition">
                Learn More
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 text-purple-200">
              <p className="text-sm mb-4">Trusted by 10,000+ Cosmonauts</p>
              <div className="flex gap-8 justify-center">
                <div>
                  <div className="text-3xl font-bold text-yellow-400">$10M+</div>
                  <div className="text-sm">Found</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-yellow-400">50+</div>
                  <div className="text-sm">Chains</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-yellow-400">10K+</div>
                  <div className="text-sm">Users</div>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="max-w-6xl mx-auto mt-32 grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-white mb-2">Instant Results</h3>
              <p className="text-purple-200">
                Get results in 5 seconds. No waiting, no complexity.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-white mb-2">100% Safe</h3>
              <p className="text-purple-200">
                Read-only access. We never ask for your private keys.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">All Chains</h3>
              <p className="text-purple-200">
                Checks every Cosmos chain. Never miss an airdrop again.
              </p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="max-w-4xl mx-auto mt-32">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              What Users Are Saying
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <p className="text-purple-100 mb-4">
                  "Found $2,400 in airdrops I didn't know about! This tool paid for itself 100x over."
                </p>
                <div className="text-yellow-400 font-semibold">- @cosmosmaxi</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <p className="text-purple-100 mb-4">
                  "Checked my wallet and found 5 unclaimed airdrops. Easiest money I've ever made."
                </p>
                <div className="text-yellow-400 font-semibold">- @junostaker</div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-12 mt-32 border-t border-white/10">
          <div className="text-center text-purple-300">
            <p className="mb-4">Built with 💜 for the Cosmos community</p>
            <div className="flex gap-6 justify-center">
              <a href="https://twitter.com/cosmoskit" className="hover:text-white transition">
                Twitter
              </a>
              <a href="https://discord.gg/cosmoskit" className="hover:text-white transition">
                Discord
              </a>
              <a href="https://github.com/cosmoskit" className="hover:text-white transition">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
