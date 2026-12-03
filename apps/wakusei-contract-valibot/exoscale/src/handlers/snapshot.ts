import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSnapshotIdExport = os.postSnapshotIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotId = os.getSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnapshotId = os.deleteSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshot = os.getSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnapshotIdPromote = os.postSnapshotIdPromote.handler(async ({ input }) => { throw new Error('Not implemented') })
