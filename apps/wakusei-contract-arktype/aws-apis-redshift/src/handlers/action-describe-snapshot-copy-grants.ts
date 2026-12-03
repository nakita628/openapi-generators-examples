import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSnapshotCopyGrants = os.getActionDescribeSnapshotCopyGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSnapshotCopyGrants = os.postActionDescribeSnapshotCopyGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
