import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.0:2',
  releaseNotes: {
    en_US:
      'Signed offline payments stay pending until independent settlement verification confirms the outcome. One till can keep a separate wallet for each federation, accept cards with holder-chosen PINs and run an encrypted Fedi payout companion for each enrolled wallet. After restoring a backup, review Fedi transfers before resuming delivery.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
