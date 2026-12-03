import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolderLocks = os.getFolderLocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolderLocks = os.postFolderLocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFolderLocksFolderLockId = os.deleteFolderLocksFolderLockId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
