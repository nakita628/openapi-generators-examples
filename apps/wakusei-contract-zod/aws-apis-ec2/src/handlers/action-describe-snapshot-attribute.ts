import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSnapshotAttribute = os.getActionDescribeSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSnapshotAttribute = os.postActionDescribeSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
