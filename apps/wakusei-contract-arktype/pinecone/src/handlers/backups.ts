import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackups = os.getBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupsBackupId = os.getBackupsBackupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBackupsBackupId = os.deleteBackupsBackupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackupsBackupIdCreateIndex = os.postBackupsBackupIdCreateIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
