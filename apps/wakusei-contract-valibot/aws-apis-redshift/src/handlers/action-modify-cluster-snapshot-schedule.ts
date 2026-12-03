import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterSnapshotSchedule =
  os.getActionModifyClusterSnapshotSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyClusterSnapshotSchedule =
  os.postActionModifyClusterSnapshotSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
