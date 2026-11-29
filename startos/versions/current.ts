import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.1:0',
  releaseNotes: {
    en_US:
      'Flash POS can show the exact card debit, receive phone eCash with the merchant covering the mint fee, and pair automatic sweeps to the merchant’s Flash wallet. Fedimint Card POS can also control an owner-approved sweep. Existing wallets and paired sales registers carry forward.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
