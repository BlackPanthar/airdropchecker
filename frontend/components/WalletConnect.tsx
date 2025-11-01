import { useState } from 'react'

declare global {
  interface Window {
    keplr: any
  }
}

interface Props {
  onConnect: (address: string) => void
}

export default function WalletConnect({ onConnect }: Props) {
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState('')

  const connectKeplr = async () => {
    if (!window.keplr) {
      setError('Please install Keplr wallet extension')
      window.open('https://www.keplr.app/', '_blank')
      return
    }

    setConnecting(true)
    setError('')

    try {
      // Request connection
      await window.keplr.enable('cosmoshub-4')

      // Get the offline signer
      const offlineSigner = window.keplr.getOfflineSigner('cosmoshub-4')
      const accounts = await offlineSigner.getAccounts()

      if (accounts.length > 0) {
        onConnect(accounts[0].address)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect Keplr')
    } finally {
      setConnecting(false)
    }
  }

  return (
    <div>
      <button
        onClick={connectKeplr}
        disabled={connecting}
        className="w-full px-6 py-4 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500 transition disabled:opacity-50 flex items-center justify-center gap-3"
      >
        {connecting ? 'Connecting...' : 'Connect Keplr Wallet'}
      </button>

      {error && (
        <p className="mt-2 text-red-300 text-sm">{error}</p>
      )}
    </div>
  )
}
