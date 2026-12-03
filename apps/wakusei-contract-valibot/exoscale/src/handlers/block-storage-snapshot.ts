import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlockStorageSnapshotId = os.getBlockStorageSnapshotId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBlockStorageSnapshotId = os.putBlockStorageSnapshotId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBlockStorageSnapshotId = os.deleteBlockStorageSnapshotId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBlockStorageSnapshot = os.getBlockStorageSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
