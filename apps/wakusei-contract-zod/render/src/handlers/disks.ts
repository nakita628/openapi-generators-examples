import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDisks = os.getDisks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDisks = os.postDisks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisksDiskId = os.getDisksDiskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDisksDiskId = os.deleteDisksDiskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDisksDiskId = os.patchDisksDiskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisksDiskIdSnapshots = os.getDisksDiskIdSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDisksDiskIdSnapshotsRestore = os.postDisksDiskIdSnapshotsRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
