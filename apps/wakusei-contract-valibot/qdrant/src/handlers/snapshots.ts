import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSnapshots = os.getSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshots = os.postSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsSnapshotName = os.getSnapshotsSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnapshotsSnapshotName = os.deleteSnapshotsSnapshotName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
