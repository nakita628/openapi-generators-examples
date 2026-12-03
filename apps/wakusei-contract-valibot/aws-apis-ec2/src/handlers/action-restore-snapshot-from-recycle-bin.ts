import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreSnapshotFromRecycleBin =
  os.getActionRestoreSnapshotFromRecycleBin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreSnapshotFromRecycleBin =
  os.postActionRestoreSnapshotFromRecycleBin.handler(async ({ input }) => { throw new Error('Not implemented') })
