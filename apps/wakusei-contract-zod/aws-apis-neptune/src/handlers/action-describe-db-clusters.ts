import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusters = os.getActionDescribeDBClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBClusters = os.postActionDescribeDBClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
