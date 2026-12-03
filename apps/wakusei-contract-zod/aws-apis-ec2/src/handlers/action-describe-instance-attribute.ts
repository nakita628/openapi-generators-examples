import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceAttribute = os.getActionDescribeInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstanceAttribute = os.postActionDescribeInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
