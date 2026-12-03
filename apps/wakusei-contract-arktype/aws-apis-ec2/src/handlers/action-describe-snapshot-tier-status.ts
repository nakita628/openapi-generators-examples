import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSnapshotTierStatus = os.getActionDescribeSnapshotTierStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSnapshotTierStatus = os.postActionDescribeSnapshotTierStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
