import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySnapshotCopyRetentionPeriod =
  os.getActionModifySnapshotCopyRetentionPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifySnapshotCopyRetentionPeriod =
  os.postActionModifySnapshotCopyRetentionPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
