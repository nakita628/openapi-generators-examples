import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackSetOperation = os.getActionDescribeStackSetOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackSetOperation = os.postActionDescribeStackSetOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
