import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBSnapshots = os.getActionDescribeDBSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBSnapshots = os.postActionDescribeDBSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
