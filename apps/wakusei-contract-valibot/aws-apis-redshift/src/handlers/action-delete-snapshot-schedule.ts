import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSnapshotSchedule = os.getActionDeleteSnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSnapshotSchedule = os.postActionDeleteSnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
