import { dirname, join } from 'node:path'
import { writeFile } from 'node:fs/promises'
import { adminPassword } from './fileModels/adminPassword'
import { sdk } from './sdk'

// StartOS stops both daemons before copying these volumes. Keep the companion identity,
// encryption database and outbox in the same snapshot as its wallet and pending payouts.
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('main', 'startos').setPostRestore(async () => {
    const hold = join(dirname(adminPassword.path), 'fedi-restore-hold')
    try {
      await writeFile(hold, 'Reconcile Fedi payouts before resuming delivery.\n', {
        mode: 0o600,
        flag: 'wx',
      })
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
    }
  }),
)
