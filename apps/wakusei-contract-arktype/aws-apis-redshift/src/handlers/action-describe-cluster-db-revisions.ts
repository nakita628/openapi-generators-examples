import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterDbRevisions = os.getActionDescribeClusterDbRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClusterDbRevisions = os.postActionDescribeClusterDbRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
