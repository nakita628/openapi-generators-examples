import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSnapshotSchedule = os.getActionCreateSnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSnapshotSchedule = os.postActionCreateSnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
