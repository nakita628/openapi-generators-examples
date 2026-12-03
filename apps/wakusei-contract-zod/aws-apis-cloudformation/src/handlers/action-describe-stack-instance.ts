import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackInstance = os.getActionDescribeStackInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeStackInstance = os.postActionDescribeStackInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
