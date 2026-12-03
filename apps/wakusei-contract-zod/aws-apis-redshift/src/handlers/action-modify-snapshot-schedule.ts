import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySnapshotSchedule = os.getActionModifySnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifySnapshotSchedule = os.postActionModifySnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
