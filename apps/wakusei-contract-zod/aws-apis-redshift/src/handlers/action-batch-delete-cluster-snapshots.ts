import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchDeleteClusterSnapshots = os.getActionBatchDeleteClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchDeleteClusterSnapshots =
  os.postActionBatchDeleteClusterSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
