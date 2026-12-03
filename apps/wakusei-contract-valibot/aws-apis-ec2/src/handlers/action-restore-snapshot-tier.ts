import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreSnapshotTier = os.getActionRestoreSnapshotTier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreSnapshotTier = os.postActionRestoreSnapshotTier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
