import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchModifyClusterSnapshots = os.getActionBatchModifyClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchModifyClusterSnapshots =
  os.postActionBatchModifyClusterSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
