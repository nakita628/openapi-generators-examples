import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackSet = os.getActionDescribeStackSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackSet = os.postActionDescribeStackSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
