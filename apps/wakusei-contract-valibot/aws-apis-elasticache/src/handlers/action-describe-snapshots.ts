import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSnapshots = os.getActionDescribeSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSnapshots = os.postActionDescribeSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
